// Generated from stripe/openapi@19469236f0bc (2026-11-18.endive). Run the Stripe generator to update.
// Entries are StripeOperation values; manifest.ts reads them.
export const operationData0: Record<string, () => unknown> = {
	'account.get': () => ({
		id: 'account.get',
		method: 'GET',
		path: '/v1/account',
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
		output: { $ref: 'account' },
		empty: false,
		bodyAlternatives: [],
	}),
	'accountLinks.create': () => ({
		id: 'accountLinks.create',
		method: 'POST',
		path: '/v1/account_links',
		request: 'form',
		response: 'json',
		fields: [
			['account', 'body', 'account'],
			['collect', 'body', 'collect'],
			['collection_options', 'body', 'collection_options'],
			['expand', 'body', 'expand'],
			['refresh_url', 'body', 'refresh_url'],
			['return_url', 'body', 'return_url'],
			['type', 'body', 'type'],
		],
		input: {
			type: 'object',
			properties: {
				account: {
					type: 'string',
					description:
						'The identifier of the account to create an account link for.',
					maxLength: 5000,
				},
				collect: {
					type: 'string',
					description:
						'The collect parameter is deprecated. Use `collection_options` instead.',
					enum: ['currently_due', 'eventually_due'],
				},
				collection_options: {
					type: 'object',
					description:
						'Specifies the requirements that Stripe collects from connected accounts in the Connect Onboarding flow.',
					properties: {
						fields: {
							type: 'string',
							description:
								"Specifies whether the platform collects only currently_due requirements (`currently_due`) or both currently_due and eventually_due requirements (`eventually_due`). If you don't specify `collection_options`, the default value is `currently_due`.",
							enum: ['currently_due', 'eventually_due'],
						},
						future_requirements: {
							type: 'string',
							description:
								'Specifies whether the platform collects future_requirements in addition to requirements in Connect Onboarding. The default value is `omit`.',
							enum: ['include', 'omit'],
						},
					},
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
				refresh_url: {
					type: 'string',
					description:
						"The URL the user will be redirected to if the account link is expired, has been previously-visited, or is otherwise invalid. The URL you specify should attempt to generate a new account link with the same parameters used to create the original account link, then redirect the user to the new account link's URL so they can continue with Connect Onboarding. If a new account link cannot be generated or the redirect fails you should display a useful error to the user.",
				},
				return_url: {
					type: 'string',
					description:
						'The URL that the user will be redirected to upon leaving or completing the linked flow.',
				},
				type: {
					type: 'string',
					description:
						"The type of account link the user is requesting. You can create Account Links of type `account_update` only for connected accounts where your platform is responsible for collecting requirements, including Custom accounts. You can't create them for accounts that have access to a Stripe-hosted Dashboard. If you use [Connect embedded components](https://docs.stripe.com/connect/get-started-connect-embedded-components), you can include components that allow your connected accounts to update their own information. For an account without Stripe-hosted Dashboard access where Stripe is liable for...",
					enum: ['account_onboarding', 'account_update'],
				},
			},
			required: ['account', 'type'],
		},
		output: { $ref: 'account_link' },
		empty: false,
		bodyAlternatives: [],
	}),
	'accountSessions.create': () => ({
		id: 'accountSessions.create',
		method: 'POST',
		path: '/v1/account_sessions',
		request: 'form',
		response: 'json',
		fields: [
			['account', 'body', 'account'],
			['components', 'body', 'components'],
			['expand', 'body', 'expand'],
		],
		input: {
			type: 'object',
			properties: {
				account: {
					type: 'string',
					description:
						'The identifier of the account to create an Account Session for.',
				},
				components: {
					type: 'object',
					description:
						'Each key of the dictionary represents an embedded component, and each embedded component maps to its configuration (e.g. whether it has been enabled or not).',
					properties: {
						account_management: {
							type: 'object',
							description:
								'Configuration for the [account management](https://docs.stripe.com/connect/supported-embedded-components/account-management/) embedded component.',
							required: ['enabled'],
							properties: {
								enabled: {
									type: 'boolean',
									description: 'Whether the embedded component is enabled.',
								},
								features: {
									type: 'object',
									description:
										'The list of features enabled in the embedded component.',
									properties: {
										disable_stripe_user_authentication: {
											type: 'boolean',
											description:
												"Whether Stripe user authentication is disabled. This value can only be `true` for accounts where `controller.requirement_collection` is `application` for the account. The default value is the opposite of the `external_account_collection` value. For example, if you don't set `external_account_collection`, it defaults to `true` and `disable_stripe_user_authentication` defaults to `false`.",
										},
										external_account_collection: {
											type: 'boolean',
											description:
												'Whether external account collection is enabled. This feature can only be `false` for accounts where you’re responsible for collecting updated information when requirements are due or change, like Custom accounts. The default value for this feature is `true`.',
										},
									},
								},
							},
						},
						account_onboarding: {
							type: 'object',
							description:
								'Configuration for the [account onboarding](https://docs.stripe.com/connect/supported-embedded-components/account-onboarding/) embedded component.',
							required: ['enabled'],
							properties: {
								enabled: {
									type: 'boolean',
									description: 'Whether the embedded component is enabled.',
								},
								features: {
									type: 'object',
									description:
										'The list of features enabled in the embedded component.',
									properties: {
										disable_stripe_user_authentication: {
											type: 'boolean',
											description:
												"Whether Stripe user authentication is disabled. This value can only be `true` for accounts where `controller.requirement_collection` is `application` for the account. The default value is the opposite of the `external_account_collection` value. For example, if you don't set `external_account_collection`, it defaults to `true` and `disable_stripe_user_authentication` defaults to `false`.",
										},
										external_account_collection: {
											type: 'boolean',
											description:
												'Whether external account collection is enabled. This feature can only be `false` for accounts where you’re responsible for collecting updated information when requirements are due or change, like Custom accounts. The default value for this feature is `true`.',
										},
									},
								},
							},
						},
						balance_report: {
							type: 'object',
							description:
								'Configuration for the [balance report](https://docs.stripe.com/connect/supported-embedded-components/financial-reports#balance-report) embedded component.',
							required: ['enabled'],
							properties: {
								enabled: {
									type: 'boolean',
									description: 'Whether the embedded component is enabled.',
								},
								features: {
									type: 'object',
									description:
										'An empty list, because this embedded component has no features.',
									properties: {},
								},
							},
						},
						balances: {
							type: 'object',
							description:
								'Configuration for the [balances](https://docs.stripe.com/connect/supported-embedded-components/balances/) embedded component.',
							required: ['enabled'],
							properties: {
								enabled: {
									type: 'boolean',
									description: 'Whether the embedded component is enabled.',
								},
								features: {
									type: 'object',
									description:
										'The list of features enabled in the embedded component.',
									properties: {
										disable_stripe_user_authentication: {
											type: 'boolean',
											description:
												"Whether Stripe user authentication is disabled. This value can only be `true` for accounts where `controller.requirement_collection` is `application` for the account. The default value is the opposite of the `external_account_collection` value. For example, if you don't set `external_account_collection`, it defaults to `true` and `disable_stripe_user_authentication` defaults to `false`.",
										},
										edit_payout_schedule: {
											type: 'boolean',
											description:
												'Whether to allow payout schedule to be changed. Defaults to `true` when `controller.losses.payments` is set to `stripe` for the account, otherwise `false`.',
										},
										external_account_collection: {
											type: 'boolean',
											description:
												'Whether external account collection is enabled. This feature can only be `false` for accounts where you’re responsible for collecting updated information when requirements are due or change, like Custom accounts. The default value for this feature is `true`.',
										},
										instant_payouts: {
											type: 'boolean',
											description:
												'Whether instant payouts are enabled for this component.',
										},
										standard_payouts: {
											type: 'boolean',
											description:
												'Whether to allow creation of standard payouts. Defaults to `true` when `controller.losses.payments` is set to `stripe` for the account, otherwise `false`.',
										},
									},
								},
							},
						},
						disputes_list: {
							type: 'object',
							description:
								'Configuration for the [disputes list](https://docs.stripe.com/connect/supported-embedded-components/disputes-list/) embedded component.',
							required: ['enabled'],
							properties: {
								enabled: {
									type: 'boolean',
									description: 'Whether the embedded component is enabled.',
								},
								features: {
									type: 'object',
									description:
										'The list of features enabled in the embedded component.',
									properties: {
										capture_payments: {
											type: 'boolean',
											description:
												'Whether to allow capturing and cancelling payment intents. This is `true` by default.',
										},
										destination_on_behalf_of_charge_management: {
											type: 'boolean',
											description:
												'Whether connected accounts can manage destination charges that are created on behalf of them. This is `false` by default.',
										},
										dispute_management: {
											type: 'boolean',
											description:
												'Whether responding to disputes is enabled, including submitting evidence and accepting disputes. This is `true` by default.',
										},
										refund_management: {
											type: 'boolean',
											description:
												'Whether sending refunds is enabled. This is `true` by default.',
										},
										smart_disputes_management: {
											type: 'boolean',
											description:
												'Whether to allow connected accounts to submit disputes using Smart Disputes. Defaults to the value of `dispute_management`.',
										},
									},
								},
							},
						},
						documents: {
							type: 'object',
							description:
								'Configuration for the [documents](https://docs.stripe.com/connect/supported-embedded-components/documents/) embedded component.',
							required: ['enabled'],
							properties: {
								enabled: {
									type: 'boolean',
									description: 'Whether the embedded component is enabled.',
								},
								features: {
									type: 'object',
									description:
										'An empty list, because this embedded component has no features.',
									properties: {},
								},
							},
						},
						financial_account: {
							type: 'object',
							description:
								'Configuration for the [financial account](https://docs.stripe.com/connect/supported-embedded-components/financial-account/) embedded component.',
							required: ['enabled'],
							properties: {
								enabled: {
									type: 'boolean',
									description: 'Whether the embedded component is enabled.',
								},
								features: {
									type: 'object',
									description:
										'The list of features enabled in the embedded component.',
									properties: {
										disable_stripe_user_authentication: {
											type: 'boolean',
											description:
												"Whether Stripe user authentication is disabled. This value can only be `true` for accounts where `controller.requirement_collection` is `application` for the account. The default value is the opposite of the `external_account_collection` value. For example, if you don't set `external_account_collection`, it defaults to `true` and `disable_stripe_user_authentication` defaults to `false`.",
										},
										external_account_collection: {
											type: 'boolean',
											description:
												'Whether external account collection is enabled. This feature can only be `false` for accounts where you’re responsible for collecting updated information when requirements are due or change, like Custom accounts. The default value for this feature is `true`.',
										},
										send_money: {
											type: 'boolean',
											description: 'Whether to allow sending money.',
										},
										transfer_balance: {
											type: 'boolean',
											description: 'Whether to allow transferring balance.',
										},
									},
								},
							},
						},
						financial_account_transactions: {
							type: 'object',
							description:
								'Configuration for the [financial account transactions](https://docs.stripe.com/connect/supported-embedded-components/financial-account-transactions/) embedded component.',
							required: ['enabled'],
							properties: {
								enabled: {
									type: 'boolean',
									description: 'Whether the embedded component is enabled.',
								},
								features: {
									type: 'object',
									description:
										'The list of features enabled in the embedded component.',
									properties: {
										card_spend_dispute_management: {
											type: 'boolean',
											description:
												'Whether to allow card spend dispute management features.',
										},
									},
								},
							},
						},
						instant_payouts_promotion: {
							type: 'object',
							description:
								'Configuration for the [instant payouts promotion](https://docs.stripe.com/connect/supported-embedded-components/instant-payouts-promotion/) embedded component.',
							required: ['enabled'],
							properties: {
								enabled: {
									type: 'boolean',
									description: 'Whether the embedded component is enabled.',
								},
								features: {
									type: 'object',
									description:
										'The list of features enabled in the embedded component.',
									properties: {
										disable_stripe_user_authentication: {
											type: 'boolean',
											description:
												"Whether Stripe user authentication is disabled. This value can only be `true` for accounts where `controller.requirement_collection` is `application` for the account. The default value is the opposite of the `external_account_collection` value. For example, if you don't set `external_account_collection`, it defaults to `true` and `disable_stripe_user_authentication` defaults to `false`.",
										},
										external_account_collection: {
											type: 'boolean',
											description:
												'Whether external account collection is enabled. This feature can only be `false` for accounts where you’re responsible for collecting updated information when requirements are due or change, like Custom accounts. The default value for this feature is `true`.',
										},
										instant_payouts: {
											type: 'boolean',
											description:
												'Whether instant payouts are enabled for this component.',
										},
									},
								},
							},
						},
						issuing_card: {
							type: 'object',
							description:
								'Configuration for the [issuing card](https://docs.stripe.com/connect/supported-embedded-components/issuing-card/) embedded component.',
							required: ['enabled'],
							properties: {
								enabled: {
									type: 'boolean',
									description: 'Whether the embedded component is enabled.',
								},
								features: {
									type: 'object',
									description:
										'The list of features enabled in the embedded component.',
									properties: {
										card_management: {
											type: 'boolean',
											description: 'Whether to allow card management features.',
										},
										card_spend_dispute_management: {
											type: 'boolean',
											description:
												'Whether to allow card spend dispute management features.',
										},
										cardholder_management: {
											type: 'boolean',
											description:
												'Whether to allow cardholder management features.',
										},
										spend_control_management: {
											type: 'boolean',
											description:
												'Whether to allow spend control management features.',
										},
									},
								},
							},
						},
						issuing_cards_list: {
							type: 'object',
							description:
								'Configuration for the [issuing cards list](https://docs.stripe.com/connect/supported-embedded-components/issuing-cards-list/) embedded component.',
							required: ['enabled'],
							properties: {
								enabled: {
									type: 'boolean',
									description: 'Whether the embedded component is enabled.',
								},
								features: {
									type: 'object',
									description:
										'The list of features enabled in the embedded component.',
									properties: {
										card_management: {
											type: 'boolean',
											description: 'Whether to allow card management features.',
										},
										card_spend_dispute_management: {
											type: 'boolean',
											description:
												'Whether to allow card spend dispute management features.',
										},
										cardholder_management: {
											type: 'boolean',
											description:
												'Whether to allow cardholder management features.',
										},
										disable_stripe_user_authentication: {
											type: 'boolean',
											description:
												"Whether Stripe user authentication is disabled. This value can only be `true` for accounts where `controller.requirement_collection` is `application` for the account. The default value is the opposite of the `external_account_collection` value. For example, if you don't set `external_account_collection`, it defaults to `true` and `disable_stripe_user_authentication` defaults to `false`.",
										},
										spend_control_management: {
											type: 'boolean',
											description:
												'Whether to allow spend control management features.',
										},
									},
								},
							},
						},
						notification_banner: {
							type: 'object',
							description:
								'Configuration for the [notification banner](https://docs.stripe.com/connect/supported-embedded-components/notification-banner/) embedded component.',
							required: ['enabled'],
							properties: {
								enabled: {
									type: 'boolean',
									description: 'Whether the embedded component is enabled.',
								},
								features: {
									type: 'object',
									description:
										'The list of features enabled in the embedded component.',
									properties: {
										disable_stripe_user_authentication: {
											type: 'boolean',
											description:
												"Whether Stripe user authentication is disabled. This value can only be `true` for accounts where `controller.requirement_collection` is `application` for the account. The default value is the opposite of the `external_account_collection` value. For example, if you don't set `external_account_collection`, it defaults to `true` and `disable_stripe_user_authentication` defaults to `false`.",
										},
										external_account_collection: {
											type: 'boolean',
											description:
												'Whether external account collection is enabled. This feature can only be `false` for accounts where you’re responsible for collecting updated information when requirements are due or change, like Custom accounts. The default value for this feature is `true`.',
										},
									},
								},
							},
						},
						payment_details: {
							type: 'object',
							description:
								'Configuration for the [payment details](https://docs.stripe.com/connect/supported-embedded-components/payment-details/) embedded component.',
							required: ['enabled'],
							properties: {
								enabled: {
									type: 'boolean',
									description: 'Whether the embedded component is enabled.',
								},
								features: {
									type: 'object',
									description:
										'The list of features enabled in the embedded component.',
									properties: {
										capture_payments: {
											type: 'boolean',
											description:
												'Whether to allow capturing and cancelling payment intents. This is `true` by default.',
										},
										destination_on_behalf_of_charge_management: {
											type: 'boolean',
											description:
												'Whether connected accounts can manage destination charges that are created on behalf of them. This is `false` by default.',
										},
										dispute_management: {
											type: 'boolean',
											description:
												'Whether responding to disputes is enabled, including submitting evidence and accepting disputes. This is `true` by default.',
										},
										refund_management: {
											type: 'boolean',
											description:
												'Whether sending refunds is enabled. This is `true` by default.',
										},
										smart_disputes_management: {
											type: 'boolean',
											description:
												'Whether to allow connected accounts to submit disputes using Smart Disputes. Defaults to the value of `dispute_management`.',
										},
									},
								},
							},
						},
						payment_disputes: {
							type: 'object',
							description:
								'Configuration for the [payment disputes](https://docs.stripe.com/connect/supported-embedded-components/payment-disputes/) embedded component.',
							required: ['enabled'],
							properties: {
								enabled: {
									type: 'boolean',
									description: 'Whether the embedded component is enabled.',
								},
								features: {
									type: 'object',
									description:
										'The list of features enabled in the embedded component.',
									properties: {
										destination_on_behalf_of_charge_management: {
											type: 'boolean',
											description:
												'Whether connected accounts can manage destination charges that are created on behalf of them. This is `false` by default.',
										},
										dispute_management: {
											type: 'boolean',
											description:
												'Whether responding to disputes is enabled, including submitting evidence and accepting disputes. This is `true` by default.',
										},
										refund_management: {
											type: 'boolean',
											description:
												'Whether sending refunds is enabled. This is `true` by default.',
										},
										smart_disputes_management: {
											type: 'boolean',
											description:
												'Whether to allow connected accounts to submit disputes using Smart Disputes. Defaults to the value of `dispute_management`.',
										},
									},
								},
							},
						},
						payment_method_settings: {
							type: 'object',
							description:
								'Configuration for the [payment method settings](https://docs.stripe.com/connect/supported-embedded-components/payment-method-settings/) embedded component.',
							required: ['enabled'],
							properties: {
								enabled: {
									type: 'boolean',
									description: 'Whether the embedded component is enabled.',
								},
								features: {
									type: 'object',
									description:
										'The list of features enabled in the embedded component.',
									properties: {
										disable_stripe_user_authentication: {
											type: 'boolean',
											description:
												'Whether Stripe user authentication is disabled. This value can only be `true` for accounts where `controller.requirement_collection` is `application` for the account. This is `false` by default.',
										},
									},
								},
							},
						},
						payments: {
							type: 'object',
							description:
								'Configuration for the [payments](https://docs.stripe.com/connect/supported-embedded-components/payments/) embedded component.',
							required: ['enabled'],
							properties: {
								enabled: {
									type: 'boolean',
									description: 'Whether the embedded component is enabled.',
								},
								features: {
									type: 'object',
									description:
										'The list of features enabled in the embedded component.',
									properties: {
										capture_payments: {
											type: 'boolean',
											description:
												'Whether to allow capturing and cancelling payment intents. This is `true` by default.',
										},
										destination_on_behalf_of_charge_management: {
											type: 'boolean',
											description:
												'Whether connected accounts can manage destination charges that are created on behalf of them. This is `false` by default.',
										},
										dispute_management: {
											type: 'boolean',
											description:
												'Whether responding to disputes is enabled, including submitting evidence and accepting disputes. This is `true` by default.',
										},
										refund_management: {
											type: 'boolean',
											description:
												'Whether sending refunds is enabled. This is `true` by default.',
										},
										smart_disputes_management: {
											type: 'boolean',
											description:
												'Whether to allow connected accounts to submit disputes using Smart Disputes. Defaults to the value of `dispute_management`.',
										},
									},
								},
							},
						},
						payout_details: {
							type: 'object',
							description:
								'Configuration for the [payout details](https://docs.stripe.com/connect/supported-embedded-components/payout-details/) embedded component.',
							required: ['enabled'],
							properties: {
								enabled: {
									type: 'boolean',
									description: 'Whether the embedded component is enabled.',
								},
								features: {
									type: 'object',
									description:
										'An empty list, because this embedded component has no features.',
									properties: {},
								},
							},
						},
						payout_reconciliation_report: {
							type: 'object',
							description:
								'Configuration for the [payout reconciliation report](https://docs.stripe.com/connect/supported-embedded-components/financial-reports#payout-reconciliation-report) embedded component.',
							required: ['enabled'],
							properties: {
								enabled: {
									type: 'boolean',
									description: 'Whether the embedded component is enabled.',
								},
								features: {
									type: 'object',
									description:
										'An empty list, because this embedded component has no features.',
									properties: {},
								},
							},
						},
						payouts: {
							type: 'object',
							description:
								'Configuration for the [payouts](https://docs.stripe.com/connect/supported-embedded-components/payouts/) embedded component.',
							required: ['enabled'],
							properties: {
								enabled: {
									type: 'boolean',
									description: 'Whether the embedded component is enabled.',
								},
								features: {
									type: 'object',
									description:
										'The list of features enabled in the embedded component.',
									properties: {
										disable_stripe_user_authentication: {
											type: 'boolean',
											description:
												"Whether Stripe user authentication is disabled. This value can only be `true` for accounts where `controller.requirement_collection` is `application` for the account. The default value is the opposite of the `external_account_collection` value. For example, if you don't set `external_account_collection`, it defaults to `true` and `disable_stripe_user_authentication` defaults to `false`.",
										},
										edit_payout_schedule: {
											type: 'boolean',
											description:
												'Whether to allow payout schedule to be changed. Defaults to `true` when `controller.losses.payments` is set to `stripe` for the account, otherwise `false`.',
										},
										external_account_collection: {
											type: 'boolean',
											description:
												'Whether external account collection is enabled. This feature can only be `false` for accounts where you’re responsible for collecting updated information when requirements are due or change, like Custom accounts. The default value for this feature is `true`.',
										},
										instant_payouts: {
											type: 'boolean',
											description:
												'Whether instant payouts are enabled for this component.',
										},
										standard_payouts: {
											type: 'boolean',
											description:
												'Whether to allow creation of standard payouts. Defaults to `true` when `controller.losses.payments` is set to `stripe` for the account, otherwise `false`.',
										},
									},
								},
							},
						},
						payouts_list: {
							type: 'object',
							description:
								'Configuration for the [payouts list](https://docs.stripe.com/connect/supported-embedded-components/payouts-list/) embedded component.',
							required: ['enabled'],
							properties: {
								enabled: {
									type: 'boolean',
									description: 'Whether the embedded component is enabled.',
								},
								features: {
									type: 'object',
									description:
										'An empty list, because this embedded component has no features.',
									properties: {},
								},
							},
						},
						reporting_chart: {
							type: 'object',
							description:
								'Configuration for the [reporting chart](https://docs.stripe.com/connect/supported-embedded-components/reporting-chart/) embedded component.',
							required: ['enabled'],
							properties: {
								enabled: {
									type: 'boolean',
									description: 'Whether the embedded component is enabled.',
								},
								features: {
									type: 'object',
									description:
										'An empty list, because this embedded component has no features.',
									properties: {},
								},
							},
						},
						tax_registrations: {
							type: 'object',
							description:
								'Configuration for the [tax registrations](https://docs.stripe.com/connect/supported-embedded-components/tax-registrations/) embedded component.',
							required: ['enabled'],
							properties: {
								enabled: {
									type: 'boolean',
									description: 'Whether the embedded component is enabled.',
								},
								features: {
									type: 'object',
									description:
										'An empty list, because this embedded component has no features.',
									properties: {},
								},
							},
						},
						tax_settings: {
							type: 'object',
							description:
								'Configuration for the [tax settings](https://docs.stripe.com/connect/supported-embedded-components/tax-settings/) embedded component.',
							required: ['enabled'],
							properties: {
								enabled: {
									type: 'boolean',
									description: 'Whether the embedded component is enabled.',
								},
								features: {
									type: 'object',
									description:
										'An empty list, because this embedded component has no features.',
									properties: {},
								},
							},
						},
						terminal_hardware_orders: {
							type: 'object',
							description:
								'Configuration for the [Terminal hardware orders](https://docs.stripe.com/connect/supported-embedded-components/terminal-hardware-orders/) embedded component.',
							required: ['enabled'],
							properties: {
								enabled: {
									type: 'boolean',
									description: 'Whether the embedded component is enabled.',
								},
								features: {
									type: 'object',
									description:
										'An empty list, because this embedded component has no features.',
									properties: {},
								},
							},
						},
						terminal_hardware_shop: {
							type: 'object',
							description:
								'Configuration for the [Terminal hardware shop](https://docs.stripe.com/connect/supported-embedded-components/terminal-hardware-shop/) embedded component.',
							required: ['enabled'],
							properties: {
								enabled: {
									type: 'boolean',
									description: 'Whether the embedded component is enabled.',
								},
								features: {
									type: 'object',
									description:
										'An empty list, because this embedded component has no features.',
									properties: {},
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
			},
			required: ['account', 'components'],
		},
		output: { $ref: 'account_session' },
		empty: false,
		bodyAlternatives: [],
	}),
	'accounts.create': () => ({
		id: 'accounts.create',
		method: 'POST',
		path: '/v1/accounts',
		request: 'form',
		response: 'json',
		fields: [
			['account_token', 'body', 'account_token'],
			['business_profile', 'body', 'business_profile'],
			['business_type', 'body', 'business_type'],
			['capabilities', 'body', 'capabilities'],
			['company', 'body', 'company'],
			['controller', 'body', 'controller'],
			['country', 'body', 'country'],
			['default_currency', 'body', 'default_currency'],
			['documents', 'body', 'documents'],
			['email', 'body', 'email'],
			['expand', 'body', 'expand'],
			['external_account', 'body', 'external_account'],
			['groups', 'body', 'groups'],
			['individual', 'body', 'individual'],
			['metadata', 'body', 'metadata'],
			['settings', 'body', 'settings'],
			['tos_acceptance', 'body', 'tos_acceptance'],
			['type', 'body', 'type'],
		],
		input: {
			type: 'object',
			properties: {
				account_token: {
					type: 'string',
					description:
						'An [account token](https://docs.stripe.com/api#create_account_token), used to securely provide details to the account.',
					maxLength: 5000,
				},
				business_profile: {
					type: 'object',
					description: 'Business information about the account.',
					properties: {
						annual_revenue: {
							type: 'object',
							description:
								"The applicant's gross annual revenue for its preceding fiscal year.",
							required: ['amount', 'currency', 'fiscal_year_end'],
							properties: {
								amount: {
									type: 'integer',
									description:
										'A non-negative integer representing the amount in the [smallest currency unit](https://docs.stripe.com/currencies#zero-decimal).',
								},
								currency: {
									type: 'string',
									format: 'currency',
									description:
										'Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).',
								},
								fiscal_year_end: {
									type: 'string',
									description:
										'The close-out date of the preceding fiscal year in ISO 8601 format. E.g. 2023-12-31 for the 31st of December, 2023.',
									maxLength: 5000,
								},
							},
						},
						estimated_worker_count: {
							type: 'integer',
							description:
								'An estimated upper bound of employees, contractors, vendors, etc. currently working for the business.',
						},
						mcc: {
							type: 'string',
							description:
								'[The merchant category code for the account](https://docs.stripe.com/connect/setting-mcc). MCCs are used to classify businesses based on the goods or services they provide.',
							maxLength: 4,
						},
						minority_owned_business_designation: {
							type: 'array',
							description:
								'Whether the business is a minority-owned, women-owned, and/or LGBTQI+ -owned business.',
							items: {
								type: 'string',
								enum: [
									'lgbtqi_owned_business',
									'minority_owned_business',
									'none_of_these_apply',
									'prefer_not_to_answer',
									'women_owned_business',
								],
							},
						},
						monthly_estimated_revenue: {
							type: 'object',
							description:
								'An estimate of the monthly revenue of the business. Only accepted for accounts in Brazil and India.',
							required: ['amount', 'currency'],
							properties: {
								amount: {
									type: 'integer',
									description:
										'A non-negative integer representing how much to charge in the [smallest currency unit](https://docs.stripe.com/currencies#zero-decimal).',
								},
								currency: {
									type: 'string',
									format: 'currency',
									description:
										'Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).',
								},
							},
						},
						name: {
							type: 'string',
							description: 'The customer-facing business name.',
							maxLength: 5000,
						},
						product_description: {
							type: 'string',
							description:
								'Internal-only description of the product sold by, or service provided by, the business. Used by Stripe for risk and underwriting purposes.',
							maxLength: 40000,
						},
						specified_commercial_transactions_act_url: {
							description:
								"A link to the business's publicly available terms related to the Specified Commercial Transaction Act. Used by the Checkout product and for Japanese payment methods.",
							anyOf: [{ type: 'string' }, { type: 'string', enum: [''] }],
						},
						support_address: {
							type: 'object',
							description:
								'A publicly available mailing address for sending support issues to.',
							properties: {
								city: {
									type: 'string',
									description: 'City, district, suburb, town, or village.',
									maxLength: 100,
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
									maxLength: 200,
								},
								line2: {
									type: 'string',
									description:
										'Address line 2, such as the apartment, suite, unit, or building.',
									maxLength: 200,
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
						},
						support_email: {
							type: 'string',
							description:
								'A publicly available email address for sending support issues to.',
							maxLength: 800,
						},
						support_phone: {
							type: 'string',
							description:
								'A publicly available phone number to call with support issues.',
							maxLength: 5000,
						},
						support_url: {
							description:
								'A publicly available website for handling support issues.',
							anyOf: [{ type: 'string' }, { type: 'string', enum: [''] }],
						},
						url: {
							type: 'string',
							description: "The business's publicly available website.",
						},
					},
				},
				business_type: {
					type: 'string',
					description:
						'The business type. Once you create an [Account Link](https://docs.stripe.com/api/account_links) or [Account Session](https://docs.stripe.com/api/account_sessions), this property can only be updated for accounts where [controller.requirement_collection](https://docs.stripe.com/api/accounts/object#account_object-controller-requirement_collection) is `application`, which includes Custom accounts.',
					enum: ['company', 'government_entity', 'individual', 'non_profit'],
				},
				capabilities: {
					type: 'object',
					description:
						'Each key of the dictionary represents a capability, and each capability maps to its settings (for example, whether it has been requested or not). Each capability is inactive until you have provided its specific requirements and Stripe has verified them. An account might have some of its requested capabilities be active and some be inactive. Required when [account.controller.stripe_dashboard.type](https://docs.stripe.com/api/accounts/create#create_account-controller-dashboard-type) is `none`, which includes Custom accounts.',
					properties: {
						acss_debit_payments: {
							type: 'object',
							description: 'The acss_debit_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						affirm_payments: {
							type: 'object',
							description: 'The affirm_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						afterpay_clearpay_payments: {
							type: 'object',
							description: 'The afterpay_clearpay_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						alma_payments: {
							type: 'object',
							description: 'The alma_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						amazon_pay_payments: {
							type: 'object',
							description: 'The amazon_pay_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						app_distribution: {
							type: 'object',
							description: 'The app_distribution capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						au_becs_debit_payments: {
							type: 'object',
							description: 'The au_becs_debit_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						bacs_debit_payments: {
							type: 'object',
							description: 'The bacs_debit_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						bancontact_payments: {
							type: 'object',
							description: 'The bancontact_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						bank_transfer_payments: {
							type: 'object',
							description: 'The bank_transfer_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						billie_payments: {
							type: 'object',
							description: 'The billie_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						bizum_payments: {
							type: 'object',
							description: 'The bizum_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						blik_payments: {
							type: 'object',
							description: 'The blik_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						blik_recurring_payments: {
							type: 'object',
							description: 'The blik_recurring_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						boleto_payments: {
							type: 'object',
							description: 'The boleto_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						card_issuing: {
							type: 'object',
							description: 'The card_issuing capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						card_payments: {
							type: 'object',
							description: 'The card_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						cartes_bancaires_payments: {
							type: 'object',
							description: 'The cartes_bancaires_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						cashapp_payments: {
							type: 'object',
							description: 'The cashapp_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						crypto_payments: {
							type: 'object',
							description: 'The crypto_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						eps_payments: {
							type: 'object',
							description: 'The eps_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						fpx_payments: {
							type: 'object',
							description: 'The fpx_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						gb_bank_transfer_payments: {
							type: 'object',
							description: 'The gb_bank_transfer_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						giropay_payments: {
							type: 'object',
							description: 'The giropay_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						grabpay_payments: {
							type: 'object',
							description: 'The grabpay_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						ideal_payments: {
							type: 'object',
							description: 'The ideal_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						india_international_payments: {
							type: 'object',
							description: 'The india_international_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						jcb_payments: {
							type: 'object',
							description: 'The jcb_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						jp_bank_transfer_payments: {
							type: 'object',
							description: 'The jp_bank_transfer_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						kakao_pay_payments: {
							type: 'object',
							description: 'The kakao_pay_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						klarna_payments: {
							type: 'object',
							description: 'The klarna_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						konbini_payments: {
							type: 'object',
							description: 'The konbini_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						kr_card_payments: {
							type: 'object',
							description: 'The kr_card_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						legacy_payments: {
							type: 'object',
							description: 'The legacy_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						link_payments: {
							type: 'object',
							description: 'The link_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						mb_way_payments: {
							type: 'object',
							description: 'The mb_way_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						mobilepay_payments: {
							type: 'object',
							description: 'The mobilepay_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						multibanco_payments: {
							type: 'object',
							description: 'The multibanco_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						mx_bank_transfer_payments: {
							type: 'object',
							description: 'The mx_bank_transfer_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						naver_pay_payments: {
							type: 'object',
							description: 'The naver_pay_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						nz_bank_account_becs_debit_payments: {
							type: 'object',
							description:
								'The nz_bank_account_becs_debit_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						oxxo_payments: {
							type: 'object',
							description: 'The oxxo_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						p24_payments: {
							type: 'object',
							description: 'The p24_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						pay_by_bank_payments: {
							type: 'object',
							description: 'The pay_by_bank_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						payco_payments: {
							type: 'object',
							description: 'The payco_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						paynow_payments: {
							type: 'object',
							description: 'The paynow_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						paypay_payments: {
							type: 'object',
							description: 'The paypay_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						payto_payments: {
							type: 'object',
							description: 'The payto_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						pix_payments: {
							type: 'object',
							description: 'The pix_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						promptpay_payments: {
							type: 'object',
							description: 'The promptpay_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						revolut_pay_payments: {
							type: 'object',
							description: 'The revolut_pay_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						samsung_pay_payments: {
							type: 'object',
							description: 'The samsung_pay_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						satispay_payments: {
							type: 'object',
							description: 'The satispay_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						scalapay_payments: {
							type: 'object',
							description: 'The scalapay_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						sepa_bank_transfer_payments: {
							type: 'object',
							description: 'The sepa_bank_transfer_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						sepa_debit_payments: {
							type: 'object',
							description: 'The sepa_debit_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						sequra_payments: {
							type: 'object',
							description: 'The sequra_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						sofort_payments: {
							type: 'object',
							description: 'The sofort_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						sunbit_payments: {
							type: 'object',
							description: 'The sunbit_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						swish_payments: {
							type: 'object',
							description: 'The swish_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						tax_reporting_us_1099_k: {
							type: 'object',
							description: 'The tax_reporting_us_1099_k capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						tax_reporting_us_1099_misc: {
							type: 'object',
							description: 'The tax_reporting_us_1099_misc capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						transfers: {
							type: 'object',
							description: 'The transfers capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						treasury: {
							type: 'object',
							description: 'The treasury capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						twint_payments: {
							type: 'object',
							description: 'The twint_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						upi_payments: {
							type: 'object',
							description: 'The upi_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						us_bank_account_ach_payments: {
							type: 'object',
							description: 'The us_bank_account_ach_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						us_bank_transfer_payments: {
							type: 'object',
							description: 'The us_bank_transfer_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						wero_payments: {
							type: 'object',
							description: 'The wero_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
						zip_payments: {
							type: 'object',
							description: 'The zip_payments capability.',
							properties: {
								requested: {
									type: 'boolean',
									description:
										'Passing true requests the capability for the account, if it is not already requested. A requested capability may not immediately become active. Any requirements to activate the capability are returned in the `requirements` arrays.',
								},
							},
						},
					},
				},
				company: {
					type: 'object',
					description:
						'Information about the company or business. This field is available for any `business_type`. Once you create an [Account Link](https://docs.stripe.com/api/account_links) or [Account Session](https://docs.stripe.com/api/account_sessions), this property can only be updated for accounts where [controller.requirement_collection](https://docs.stripe.com/api/accounts/object#account_object-controller-requirement_collection) is `application`, which includes Custom accounts.',
					properties: {
						address: {
							type: 'object',
							description: "The company's primary address.",
							properties: {
								city: {
									type: 'string',
									description: 'City, district, suburb, town, or village.',
									maxLength: 100,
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
									maxLength: 200,
								},
								line2: {
									type: 'string',
									description:
										'Address line 2, such as the apartment, suite, unit, or building.',
									maxLength: 200,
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
						},
						address_kana: {
							type: 'object',
							description:
								"The Kana variation of the company's primary address (Japan only).",
							properties: {
								city: {
									type: 'string',
									description: 'City or ward.',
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
									description: 'Block or building number.',
									maxLength: 5000,
								},
								line2: {
									type: 'string',
									description: 'Building details.',
									maxLength: 5000,
								},
								postal_code: {
									type: 'string',
									description: 'Postal code.',
									maxLength: 5000,
								},
								state: {
									type: 'string',
									description: 'Prefecture.',
									maxLength: 5000,
								},
								town: {
									type: 'string',
									description: 'Town or cho-me.',
									maxLength: 5000,
								},
							},
						},
						address_kanji: {
							type: 'object',
							description:
								"The Kanji variation of the company's primary address (Japan only).",
							properties: {
								city: {
									type: 'string',
									description: 'City or ward.',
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
									description: 'Block or building number.',
									maxLength: 5000,
								},
								line2: {
									type: 'string',
									description: 'Building details.',
									maxLength: 5000,
								},
								postal_code: {
									type: 'string',
									description: 'Postal code.',
									maxLength: 5000,
								},
								state: {
									type: 'string',
									description: 'Prefecture.',
									maxLength: 5000,
								},
								town: {
									type: 'string',
									description: 'Town or cho-me.',
									maxLength: 5000,
								},
							},
						},
						administrative_address: {
							type: 'object',
							description: 'The location where the business is administered.',
							properties: {
								city: {
									type: 'string',
									description: 'City, district, suburb, town, or village.',
									maxLength: 100,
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
									maxLength: 200,
								},
								line2: {
									type: 'string',
									description:
										'Address line 2, such as the apartment, suite, unit, or building.',
									maxLength: 200,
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
						},
						directors_provided: {
							type: 'boolean',
							description:
								"Whether the company's directors have been provided. Set this Boolean to `true` after creating all the company's directors with [the Persons API](https://docs.stripe.com/api/persons) for accounts with a `relationship.director` requirement. This value is not automatically set to `true` after creating directors, so it needs to be updated to indicate all directors have been provided.",
						},
						directorship_declaration: {
							type: 'object',
							description:
								'This hash is used to attest that the directors information provided to Stripe is both current and correct.',
							properties: {
								date: {
									type: 'integer',
									format: 'unix-time',
									description:
										'The Unix timestamp marking when the directorship declaration attestation was made.',
								},
								ip: {
									type: 'string',
									description:
										'The IP address from which the directorship declaration attestation was made.',
								},
								user_agent: {
									type: 'string',
									description:
										'The user agent of the browser from which the directorship declaration attestation was made.',
									maxLength: 5000,
								},
							},
						},
						executives_provided: {
							type: 'boolean',
							description:
								"Whether the company's executives have been provided. Set this Boolean to `true` after creating all the company's executives with [the Persons API](https://docs.stripe.com/api/persons) for accounts with a `relationship.executive` requirement.",
						},
						export_license_id: {
							type: 'string',
							description:
								'The export license ID number of the company, also referred as Import Export Code (India only).',
							maxLength: 5000,
						},
						export_purpose_code: {
							type: 'string',
							description:
								'The purpose code to use for export transactions (India only).',
							maxLength: 5000,
						},
						name: {
							type: 'string',
							description: "The company's legal name.",
							maxLength: 200,
						},
						name_kana: {
							type: 'string',
							description:
								"The Kana variation of the company's legal name (Japan only).",
							maxLength: 200,
						},
						name_kanji: {
							type: 'string',
							description:
								"The Kanji variation of the company's legal name (Japan only).",
							maxLength: 200,
						},
						owners_provided: {
							type: 'boolean',
							description:
								"Whether the company's owners have been provided. Set this Boolean to `true` after creating all the company's owners with [the Persons API](https://docs.stripe.com/api/persons) for accounts with a `relationship.owner` requirement.",
						},
						ownership_declaration: {
							type: 'object',
							description:
								'This hash is used to attest that the beneficial owner information provided to Stripe is both current and correct.',
							properties: {
								date: {
									type: 'integer',
									format: 'unix-time',
									description:
										'The Unix timestamp marking when the beneficial owner attestation was made.',
								},
								ip: {
									type: 'string',
									description:
										'The IP address from which the beneficial owner attestation was made.',
								},
								user_agent: {
									type: 'string',
									description:
										'The user agent of the browser from which the beneficial owner attestation was made.',
									maxLength: 5000,
								},
							},
						},
						ownership_exemption_reason: {
							type: 'string',
							description:
								'This value is used to determine if a business is exempt from providing ultimate beneficial owners. See [this support article](https://support.stripe.com/questions/exemption-from-providing-ownership-details) and [changelog](https://docs.stripe.com/changelog/acacia/2025-01-27/ownership-exemption-reason-accounts-api) for more details.',
							enum: [
								'',
								'qualified_entity_exceeds_ownership_threshold',
								'qualifies_as_financial_institution',
							],
						},
						phone: {
							type: 'string',
							description:
								"The company's phone number (used for verification).",
							maxLength: 5000,
						},
						physical_address: {
							type: 'object',
							description:
								'A location where the business has a meaningful physical operating presence.',
							properties: {
								city: {
									type: 'string',
									description: 'City, district, suburb, town, or village.',
									maxLength: 100,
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
									maxLength: 200,
								},
								line2: {
									type: 'string',
									description:
										'Address line 2, such as the apartment, suite, unit, or building.',
									maxLength: 200,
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
						},
						principal_place_of_business: {
							type: 'object',
							description:
								'The primary location where the business conducts operations.',
							properties: {
								city: {
									type: 'string',
									description: 'City, district, suburb, town, or village.',
									maxLength: 100,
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
									maxLength: 200,
								},
								line2: {
									type: 'string',
									description:
										'Address line 2, such as the apartment, suite, unit, or building.',
									maxLength: 200,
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
						},
						registration_date: {
							description: 'When the business was incorporated or registered.',
							anyOf: [
								{
									type: 'object',
									required: ['day', 'month', 'year'],
									properties: {
										day: {
											type: 'integer',
											description: 'The day of registration, between 1 and 31.',
										},
										month: {
											type: 'integer',
											description:
												'The month of registration, between 1 and 12.',
										},
										year: {
											type: 'integer',
											description: 'The four-digit year of registration.',
										},
									},
								},
								{ type: 'string', enum: [''] },
							],
						},
						registration_number: {
							type: 'string',
							description:
								'The identification number given to a company when it is registered or incorporated, if distinct from the identification number used for filing taxes. (Examples are the CIN for companies and LLP IN for partnerships in India, and the Company Registration Number in Hong Kong).',
							maxLength: 5000,
						},
						representative_declaration: {
							type: 'object',
							description:
								'This hash is used to attest that the representative is authorized to act as the representative of their legal entity.',
							properties: {
								date: {
									type: 'integer',
									format: 'unix-time',
									description:
										'The Unix timestamp marking when the representative declaration attestation was made.',
								},
								ip: {
									type: 'string',
									description:
										'The IP address from which the representative declaration attestation was made.',
								},
								user_agent: {
									type: 'string',
									description:
										'The user agent of the browser from which the representative declaration attestation was made.',
									maxLength: 5000,
								},
							},
						},
						structure: {
							type: 'string',
							description:
								'The category identifying the legal structure of the company or legal entity. See [Business structure](https://docs.stripe.com/connect/identity-verification#business-structure) for more details. Pass an empty string to unset this value.',
							enum: [
								'',
								'free_zone_establishment',
								'free_zone_llc',
								'government_instrumentality',
								'governmental_unit',
								'incorporated_non_profit',
								'incorporated_partnership',
								'limited_liability_partnership',
								'llc',
								'multi_member_llc',
								'private_company',
								'private_corporation',
								'private_partnership',
								'public_company',
								'public_corporation',
								'public_partnership',
								'registered_charity',
								'single_member_llc',
								'sole_establishment',
								'sole_proprietorship',
								'tax_exempt_government_instrumentality',
								'unincorporated_association',
								'unincorporated_non_profit',
								'unincorporated_partnership',
							],
						},
						tax_id: {
							type: 'string',
							description:
								'The business ID number of the company, as appropriate for the company’s country. (Examples are an Employer ID Number in the U.S., a Business Number in Canada, or a Company Number in the UK.) Changing this value requires that the account re-accept the [terms of service](https://docs.stripe.com/api/accounts/object#account_object-tos_acceptance).',
							maxLength: 5000,
						},
						tax_id_registrar: {
							type: 'string',
							description:
								'The jurisdiction in which the `tax_id` is registered (Germany-based companies only).',
							maxLength: 5000,
						},
						vat_id: {
							type: 'string',
							description: 'The VAT number of the company.',
							maxLength: 5000,
						},
						verification: {
							type: 'object',
							description:
								'Information on the verification state of the company.',
							properties: {
								document: {
									type: 'object',
									description: 'A document verifying the business.',
									properties: {
										back: {
											type: 'string',
											description:
												'The back of a document returned by a [file upload](https://docs.stripe.com/api#create_file) with a `purpose` value of `additional_verification`. The uploaded file needs to be a color image (smaller than 8,000px by 8,000px), in JPG, PNG, or PDF format, and less than 10 MB in size.',
											maxLength: 500,
										},
										front: {
											type: 'string',
											description:
												'The front of a document returned by a [file upload](https://docs.stripe.com/api#create_file) with a `purpose` value of `additional_verification`. The uploaded file needs to be a color image (smaller than 8,000px by 8,000px), in JPG, PNG, or PDF format, and less than 10 MB in size.',
											maxLength: 500,
										},
									},
								},
							},
						},
					},
				},
				controller: {
					type: 'object',
					description:
						"Configures the account's Dashboard access, loss liability, requirements collection, and Stripe fee responsibility.",
					properties: {
						fees: {
							type: 'object',
							description:
								'A hash of configuration for who pays Stripe fees for product usage on this account.',
							properties: {
								payer: {
									type: 'string',
									description:
										'Controls who pays Stripe fees for direct charges and other pricing-control-eligible Stripe products. Setting `controller.losses.payments=application` requires `controller.fees.payer=application`. For destination charges and separate charges and transfers, Stripe bills the platform regardless of this setting. Defaults to `account`. Learn more about [fee behavior on connected accounts](https://docs.stripe.com/connect/direct-charges-fee-payer-behavior), including application fees and pricing considerations.',
									enum: ['account', 'application'],
								},
							},
						},
						losses: {
							type: 'object',
							description:
								'A hash of configuration for products that have negative balance liability, and whether Stripe or a Connect application is responsible for them.',
							properties: {
								payments: {
									type: 'string',
									description:
										'Controls who is responsible for payment-related negative balances on this account. The platform remains liable for negative balances on its own account. To use Stripe negative balance liability, your integration must meet [Managed Risk requirements](https://docs.stripe.com/connect/risk-management/managed-risk). Defaults to `stripe`.',
									enum: ['application', 'stripe'],
								},
							},
						},
						requirement_collection: {
							type: 'string',
							description:
								'A value indicating responsibility for collecting updated information when requirements on the account are due or change. Defaults to `stripe`.',
							enum: ['application', 'stripe'],
						},
						stripe_dashboard: {
							type: 'object',
							description:
								'A hash of configuration for Stripe-hosted dashboards.',
							properties: {
								type: {
									type: 'string',
									description:
										'Whether this account should have access to the full Stripe Dashboard (`full`), to the Express Dashboard (`express`), or to no Stripe-hosted dashboard (`none`). Defaults to `full`.',
									enum: ['express', 'full', 'none'],
								},
							},
						},
					},
				},
				country: {
					type: 'string',
					description:
						"The country in which the account holder resides, or in which the business is legally established. This should be an ISO 3166-1 alpha-2 country code. For example, if you are in the United States and the business for which you're creating an account is legally represented in Canada, you would use `CA` as the country for the account being created. Available countries include [Stripe's global markets](https://stripe.com/global) as well as countries where [cross-border payouts](https://stripe.com/docs/connect/cross-border-payouts) are supported.",
					maxLength: 5000,
				},
				default_currency: {
					type: 'string',
					format: 'currency',
					description:
						"Three-letter ISO currency code representing the default currency for the account. This must be a currency that [Stripe supports in the account's country](https://docs.stripe.com/payouts).",
				},
				documents: {
					type: 'object',
					description:
						'Documents that may be submitted to satisfy various informational requests.',
					properties: {
						bank_account_ownership_verification: {
							type: 'object',
							description:
								'One or more documents that support the [Bank account ownership verification](https://support.stripe.com/questions/bank-account-ownership-verification) requirement. Must be a document associated with the account’s primary active bank account that displays the last 4 digits of the account number, either a statement or a check.',
							properties: {
								files: {
									type: 'array',
									description:
										'One or more document ids returned by a [file upload](https://docs.stripe.com/api#create_file) with a `purpose` value of `account_requirement`.',
									items: { type: 'string', maxLength: 500 },
								},
							},
						},
						company_license: {
							type: 'object',
							description:
								"One or more documents that demonstrate proof of a company's license to operate.",
							properties: {
								files: {
									type: 'array',
									description:
										'One or more document ids returned by a [file upload](https://docs.stripe.com/api#create_file) with a `purpose` value of `account_requirement`.',
									items: { type: 'string', maxLength: 500 },
								},
							},
						},
						company_memorandum_of_association: {
							type: 'object',
							description:
								"One or more documents showing the company's governing document (for example, a memorandum of association, constitution, or articles of association).",
							properties: {
								files: {
									type: 'array',
									description:
										'One or more document ids returned by a [file upload](https://docs.stripe.com/api#create_file) with a `purpose` value of `account_requirement`.',
									items: { type: 'string', maxLength: 500 },
								},
							},
						},
						company_ministerial_decree: {
							type: 'object',
							description:
								"(Certain countries only) One or more documents showing the ministerial decree legalizing the company's establishment.",
							properties: {
								files: {
									type: 'array',
									description:
										'One or more document ids returned by a [file upload](https://docs.stripe.com/api#create_file) with a `purpose` value of `account_requirement`.',
									items: { type: 'string', maxLength: 500 },
								},
							},
						},
						company_registration_verification: {
							type: 'object',
							description:
								"One or more documents that demonstrate proof of a company's registration with the appropriate local authorities.",
							properties: {
								files: {
									type: 'array',
									description:
										'One or more document ids returned by a [file upload](https://docs.stripe.com/api#create_file) with a `purpose` value of `account_requirement`.',
									items: { type: 'string', maxLength: 500 },
								},
							},
						},
						company_tax_id_verification: {
							type: 'object',
							description:
								"One or more documents that demonstrate proof of a company's tax ID.",
							properties: {
								files: {
									type: 'array',
									description:
										'One or more document ids returned by a [file upload](https://docs.stripe.com/api#create_file) with a `purpose` value of `account_requirement`.',
									items: { type: 'string', maxLength: 500 },
								},
							},
						},
						proof_of_address: {
							type: 'object',
							description:
								'One or more documents that demonstrate proof of address.',
							properties: {
								files: {
									type: 'array',
									description:
										'One or more document ids returned by a [file upload](https://docs.stripe.com/api#create_file) with a `purpose` value of `account_requirement`.',
									items: { type: 'string', maxLength: 500 },
								},
							},
						},
						proof_of_business_presence: {
							type: 'object',
							description:
								'One or more documents that demonstrate proof of business presence.',
							properties: {
								files: {
									type: 'array',
									description:
										'One or more document ids returned by a [file upload](https://docs.stripe.com/api#create_file) with a `purpose` value of `account_requirement`.',
									items: { type: 'string', maxLength: 500 },
								},
							},
						},
						proof_of_ultimate_beneficial_ownership: {
							type: 'object',
							description:
								'One or more documents that demonstrate proof of ultimate beneficial ownership.',
							properties: {
								files: {
									type: 'array',
									description:
										'One or more document ids returned by a [file upload](https://docs.stripe.com/api#create_file) with a `purpose` value of `account_requirement`.',
									items: { type: 'string', maxLength: 500 },
								},
								signer: {
									type: 'object',
									description:
										'Information regarding the person signing the document if applicable.',
									properties: {
										person: {
											type: 'string',
											description:
												'The token of the person signing the document, if applicable.',
											maxLength: 5000,
										},
									},
								},
							},
						},
					},
				},
				email: {
					type: 'string',
					description:
						"The email address of the account holder. This is only to make the account easier to identify to you. If [controller.requirement_collection](https://docs.stripe.com/api/accounts/object#account_object-controller-requirement_collection) is `application`, which includes Custom accounts, Stripe doesn't email the account without your consent.",
					maxLength: 800,
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
				external_account: {
					type: 'string',
					description:
						'A card or bank account to attach to the account for receiving [payouts](https://docs.stripe.com/connect/bank-debit-card-payouts) (you won’t be able to use it for top-ups). You can provide either a token, like the ones returned by [Stripe.js](https://docs.stripe.com/js), or a dictionary, as documented in the `external_account` parameter for [bank account](https://docs.stripe.com/api#account_create_bank_account) creation. By default, providing an external account sets it as the new default external account for its currency, and deletes the old default if one exists. To add additional...',
					maxLength: 5000,
				},
				groups: {
					type: 'object',
					description:
						'A hash of account group type to tokens. These are account groups this account should be added to.',
					properties: {
						payments_pricing: {
							description:
								'The group the account is in to determine their payments pricing, and null if the account is on customized pricing. [See the Platform pricing tool documentation](https://docs.stripe.com/connect/platform-pricing-tools) for details.',
							anyOf: [
								{ type: 'string', maxLength: 5000 },
								{ type: 'string', enum: [''] },
							],
						},
					},
				},
				individual: {
					type: 'object',
					description:
						'Information about the person represented by the account. This field is null unless `business_type` is set to `individual`. Once you create an [Account Link](https://docs.stripe.com/api/account_links) or [Account Session](https://docs.stripe.com/api/account_sessions), this property can only be updated for accounts where [controller.requirement_collection](https://docs.stripe.com/api/accounts/object#account_object-controller-requirement_collection) is `application`, which includes Custom accounts.',
					properties: {
						address: {
							type: 'object',
							description: "The individual's primary address.",
							properties: {
								city: {
									type: 'string',
									description: 'City, district, suburb, town, or village.',
									maxLength: 100,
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
									maxLength: 200,
								},
								line2: {
									type: 'string',
									description:
										'Address line 2, such as the apartment, suite, unit, or building.',
									maxLength: 200,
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
						},
						address_kana: {
							type: 'object',
							description:
								"The Kana variation of the individual's primary address (Japan only).",
							properties: {
								city: {
									type: 'string',
									description: 'City or ward.',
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
									description: 'Block or building number.',
									maxLength: 5000,
								},
								line2: {
									type: 'string',
									description: 'Building details.',
									maxLength: 5000,
								},
								postal_code: {
									type: 'string',
									description: 'Postal code.',
									maxLength: 5000,
								},
								state: {
									type: 'string',
									description: 'Prefecture.',
									maxLength: 5000,
								},
								town: {
									type: 'string',
									description: 'Town or cho-me.',
									maxLength: 5000,
								},
							},
						},
						address_kanji: {
							type: 'object',
							description:
								"The Kanji variation of the individual's primary address (Japan only).",
							properties: {
								city: {
									type: 'string',
									description: 'City or ward.',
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
									description: 'Block or building number.',
									maxLength: 5000,
								},
								line2: {
									type: 'string',
									description: 'Building details.',
									maxLength: 5000,
								},
								postal_code: {
									type: 'string',
									description: 'Postal code.',
									maxLength: 5000,
								},
								state: {
									type: 'string',
									description: 'Prefecture.',
									maxLength: 5000,
								},
								town: {
									type: 'string',
									description: 'Town or cho-me.',
									maxLength: 5000,
								},
							},
						},
						dob: {
							description: "The individual's date of birth.",
							anyOf: [
								{
									type: 'object',
									required: ['day', 'month', 'year'],
									properties: {
										day: {
											type: 'integer',
											description: 'The day of birth, between 1 and 31.',
										},
										month: {
											type: 'integer',
											description: 'The month of birth, between 1 and 12.',
										},
										year: {
											type: 'integer',
											description: 'The four-digit year of birth.',
										},
									},
								},
								{ type: 'string', enum: [''] },
							],
						},
						email: {
							type: 'string',
							description: "The individual's email address.",
							maxLength: 800,
						},
						first_name: {
							type: 'string',
							description: "The individual's first name.",
							maxLength: 100,
						},
						first_name_kana: {
							type: 'string',
							description:
								"The Kana variation of the individual's first name (Japan only).",
							maxLength: 5000,
						},
						first_name_kanji: {
							type: 'string',
							description:
								"The Kanji variation of the individual's first name (Japan only).",
							maxLength: 5000,
						},
						full_name_aliases: {
							description:
								'A list of alternate names or aliases that the individual is known by.',
							anyOf: [
								{ type: 'array', items: { type: 'string', maxLength: 300 } },
								{ type: 'string', enum: [''] },
							],
						},
						gender: { type: 'string', description: "The individual's gender" },
						id_number: {
							type: 'string',
							description:
								"The government-issued ID number of the individual, as appropriate for the representative's country. (Examples are a Social Security Number in the U.S., or a Social Insurance Number in Canada). Instead of the number itself, you can also provide a [PII token created with Stripe.js](https://docs.stripe.com/js/tokens/create_token?type=pii).",
							maxLength: 5000,
						},
						id_number_secondary: {
							type: 'string',
							description:
								"The government-issued secondary ID number of the individual, as appropriate for the representative's country, will be used for enhanced verification checks. In Thailand, this would be the laser code found on the back of an ID card. Instead of the number itself, you can also provide a [PII token created with Stripe.js](https://docs.stripe.com/js/tokens/create_token?type=pii).",
							maxLength: 5000,
						},
						last_name: {
							type: 'string',
							description: "The individual's last name.",
							maxLength: 100,
						},
						last_name_kana: {
							type: 'string',
							description:
								"The Kana variation of the individual's last name (Japan only).",
							maxLength: 5000,
						},
						last_name_kanji: {
							type: 'string',
							description:
								"The Kanji variation of the individual's last name (Japan only).",
							maxLength: 5000,
						},
						maiden_name: {
							type: 'string',
							description: "The individual's maiden name.",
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
						phone: {
							type: 'string',
							description: "The individual's phone number.",
						},
						political_exposure: {
							type: 'string',
							description:
								'Indicates if the person or any of their representatives, family members, or other closely related persons, declares that they hold or have held an important public job or function, in any jurisdiction.',
							enum: ['existing', 'none'],
						},
						registered_address: {
							type: 'object',
							description: "The individual's registered address.",
							properties: {
								city: {
									type: 'string',
									description: 'City, district, suburb, town, or village.',
									maxLength: 100,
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
									maxLength: 200,
								},
								line2: {
									type: 'string',
									description:
										'Address line 2, such as the apartment, suite, unit, or building.',
									maxLength: 200,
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
						},
						relationship: {
							type: 'object',
							description:
								'Describes the person’s relationship to the account.',
							properties: {
								director: {
									type: 'boolean',
									description:
										"Whether the person is a director of the account's legal entity. Directors are typically members of the governing board of the company, or responsible for ensuring the company meets its regulatory obligations.",
								},
								executive: {
									type: 'boolean',
									description:
										'Whether the person has significant responsibility to control, manage, or direct the organization.',
								},
								owner: {
									type: 'boolean',
									description:
										'Whether the person is an owner of the account’s legal entity.',
								},
								percent_ownership: {
									description:
										"The percent owned by the person of the account's legal entity.",
									anyOf: [{ type: 'number' }, { type: 'string', enum: [''] }],
								},
								title: {
									type: 'string',
									description:
										"The person's title (e.g., CEO, Support Engineer).",
									maxLength: 5000,
								},
							},
						},
						ssn_last_4: {
							type: 'string',
							description:
								"The last four digits of the individual's Social Security Number (U.S. only).",
							maxLength: 5000,
						},
						verification: {
							type: 'object',
							description:
								"The individual's verification document information.",
							properties: {
								additional_document: {
									type: 'object',
									description:
										'A document showing address, either a passport, local ID card, or utility bill from a well-known utility company.',
									properties: {
										back: {
											type: 'string',
											description:
												'The back of an ID returned by a [file upload](https://docs.stripe.com/api#create_file) with a `purpose` value of `identity_document`. The uploaded file needs to be a color image (smaller than 8,000px by 8,000px), in JPG, PNG, or PDF format, and less than 10 MB in size.',
											maxLength: 500,
										},
										front: {
											type: 'string',
											description:
												'The front of an ID returned by a [file upload](https://docs.stripe.com/api#create_file) with a `purpose` value of `identity_document`. The uploaded file needs to be a color image (smaller than 8,000px by 8,000px), in JPG, PNG, or PDF format, and less than 10 MB in size.',
											maxLength: 500,
										},
									},
								},
								document: {
									type: 'object',
									description:
										'An identifying document, either a passport or local ID card.',
									properties: {
										back: {
											type: 'string',
											description:
												'The back of an ID returned by a [file upload](https://docs.stripe.com/api#create_file) with a `purpose` value of `identity_document`. The uploaded file needs to be a color image (smaller than 8,000px by 8,000px), in JPG, PNG, or PDF format, and less than 10 MB in size.',
											maxLength: 500,
										},
										front: {
											type: 'string',
											description:
												'The front of an ID returned by a [file upload](https://docs.stripe.com/api#create_file) with a `purpose` value of `identity_document`. The uploaded file needs to be a color image (smaller than 8,000px by 8,000px), in JPG, PNG, or PDF format, and less than 10 MB in size.',
											maxLength: 500,
										},
									},
								},
							},
						},
					},
				},
				metadata: {
					description:
						'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.',
					anyOf: [
						{ type: 'object', additionalProperties: { type: 'string' } },
						{ type: 'string', enum: [''] },
					],
				},
				settings: {
					type: 'object',
					description:
						'Options for customizing how the account functions within Stripe.',
					properties: {
						bacs_debit_payments: {
							type: 'object',
							description: 'Settings specific to Bacs Direct Debit.',
							properties: {
								display_name: {
									type: 'string',
									description:
										'The Bacs Direct Debit Display Name for this account. For payments made with Bacs Direct Debit, this name appears on the mandate as the statement descriptor. Mobile banking apps display it as the name of the business. To use custom branding, set the Bacs Direct Debit Display Name during or right after creation. Custom branding incurs an additional monthly fee for the platform. If you don\'t set the display name before requesting Bacs capability, it\'s automatically set as "Stripe" and the account is onboarded to Stripe branding, which is free.',
								},
							},
						},
						branding: {
							type: 'object',
							description:
								"Settings used to apply the account's branding to email receipts, invoices, Checkout, and other products.",
							properties: {
								icon: {
									type: 'string',
									description:
										'(ID of a [file upload](https://stripe.com/docs/guides/file-upload)) An icon for the account. Must be square and at least 128px x 128px.',
									maxLength: 5000,
								},
								logo: {
									type: 'string',
									description:
										"(ID of a [file upload](https://stripe.com/docs/guides/file-upload)) A logo for the account that will be used in Checkout instead of the icon and without the account's name next to it if provided. Must be at least 128px x 128px.",
									maxLength: 5000,
								},
								primary_color: {
									type: 'string',
									description:
										'A CSS hex color value representing the primary branding color for this account.',
									maxLength: 5000,
								},
								secondary_color: {
									type: 'string',
									description:
										'A CSS hex color value representing the secondary branding color for this account.',
									maxLength: 5000,
								},
							},
						},
						card_issuing: {
							type: 'object',
							description:
								"Settings specific to the account's use of the Card Issuing product.",
							properties: {
								tos_acceptance: {
									type: 'object',
									description:
										"Details on the account's acceptance of the [Stripe Issuing Terms and Disclosures](https://docs.stripe.com/issuing/connect/tos_acceptance).",
									properties: {
										date: {
											type: 'integer',
											format: 'unix-time',
											description:
												'The Unix timestamp marking when the account representative accepted the service agreement.',
										},
										ip: {
											type: 'string',
											description:
												'The IP address from which the account representative accepted the service agreement.',
										},
										user_agent: {
											description:
												'The user agent of the browser from which the account representative accepted the service agreement.',
											anyOf: [
												{ type: 'string', maxLength: 5000 },
												{ type: 'string', enum: [''] },
											],
										},
									},
								},
							},
						},
						card_payments: {
							type: 'object',
							description: 'Settings specific to card charging on the account.',
							properties: {
								decline_on: {
									type: 'object',
									description:
										'Automatically declines certain charge types regardless of whether the card issuer accepted or declined the charge.',
									properties: {
										avs_failure: {
											type: 'boolean',
											description:
												'Whether Stripe automatically declines charges with an incorrect ZIP or postal code. This setting only applies when a ZIP or postal code is provided and they fail bank verification.',
										},
										cvc_failure: {
											type: 'boolean',
											description:
												'Whether Stripe automatically declines charges with an incorrect CVC. This setting only applies when a CVC is provided and it fails bank verification.',
										},
									},
								},
								statement_descriptor_prefix: {
									type: 'string',
									description:
										'The default text that appears on credit card statements when a charge is made. This field prefixes any dynamic `statement_descriptor` specified on the charge. `statement_descriptor_prefix` is useful for maximizing descriptor space for the dynamic portion.',
									maxLength: 10,
								},
								statement_descriptor_prefix_kana: {
									description:
										'The Kana variation of the default text that appears on credit card statements when a charge is made (Japan only). This field prefixes any dynamic `statement_descriptor_suffix_kana` specified on the charge. `statement_descriptor_prefix_kana` is useful for maximizing descriptor space for the dynamic portion.',
									anyOf: [
										{ type: 'string', maxLength: 10 },
										{ type: 'string', enum: [''] },
									],
								},
								statement_descriptor_prefix_kanji: {
									description:
										'The Kanji variation of the default text that appears on credit card statements when a charge is made (Japan only). This field prefixes any dynamic `statement_descriptor_suffix_kanji` specified on the charge. `statement_descriptor_prefix_kanji` is useful for maximizing descriptor space for the dynamic portion.',
									anyOf: [
										{ type: 'string', maxLength: 10 },
										{ type: 'string', enum: [''] },
									],
								},
							},
						},
						invoices: {
							type: 'object',
							description:
								'Settings specific to the account’s use of Invoices.',
							properties: {
								hosted_payment_method_save: {
									type: 'string',
									description:
										'Whether to save the payment method after a payment is completed for a one-time invoice or a subscription invoice when the customer already has a default payment method on the hosted invoice page.',
									enum: ['always', 'never', 'offer'],
								},
							},
						},
						payments: {
							type: 'object',
							description:
								'Settings that apply across payment methods for charging on the account.',
							properties: {
								statement_descriptor: {
									type: 'string',
									description:
										"The default text that appears on statements for non-card charges outside of Japan. For card charges, if you don't set a `statement_descriptor_prefix`, this text is also used as the statement descriptor prefix. In that case, if concatenating the statement descriptor suffix causes the combined statement descriptor to exceed 22 characters, we truncate the `statement_descriptor` text to limit the full descriptor to 22 characters. For more information about statement descriptors and their requirements, see the [account settings...",
									maxLength: 22,
								},
								statement_descriptor_kana: {
									type: 'string',
									description:
										'The Kana variation of `statement_descriptor` used for charges in Japan. Japanese statement descriptors have [special requirements](https://docs.stripe.com/get-started/account/statement-descriptors#set-japanese-statement-descriptors).',
									maxLength: 22,
								},
								statement_descriptor_kanji: {
									type: 'string',
									description:
										'The Kanji variation of `statement_descriptor` used for charges in Japan. Japanese statement descriptors have [special requirements](https://docs.stripe.com/get-started/account/statement-descriptors#set-japanese-statement-descriptors).',
									maxLength: 22,
								},
							},
						},
						payouts: {
							type: 'object',
							description: "Settings specific to the account's payouts.",
							properties: {
								debit_negative_balances: {
									type: 'boolean',
									description:
										'A Boolean indicating whether Stripe should try to reclaim negative balances from an attached bank account. For details, see [Understanding Connect Account Balances](https://docs.stripe.com/connect/account-balances).',
								},
								schedule: {
									type: 'object',
									description:
										'Details on when funds from charges are available, and when they are paid out to an external account. For details, see our [Setting Bank and Debit Card Payouts](https://docs.stripe.com/connect/bank-transfers#payout-information) documentation.',
									properties: {
										delay_days: {
											description:
												'The number of days charge funds are held before being paid out. May also be set to `minimum`, representing the lowest available value for the account country. Default is `minimum`. The `delay_days` parameter remains at the last configured value if `interval` is `manual`. [Learn more about controlling payout delay days](https://docs.stripe.com/connect/manage-payout-schedule).',
											anyOf: [
												{ type: 'string', enum: ['minimum'], maxLength: 5000 },
												{ type: 'integer' },
											],
										},
										interval: {
											type: 'string',
											description:
												'How frequently available funds are paid out. One of: `daily`, `manual`, `weekly`, or `monthly`. Default is `daily`.',
											enum: ['daily', 'manual', 'monthly', 'weekly'],
											maxLength: 5000,
										},
										monthly_anchor: {
											type: 'integer',
											description:
												'The day of the month when available funds are paid out, specified as a number between 1--31. Payouts nominally scheduled between the 29th and 31st of the month are instead sent on the last day of a shorter month. Required and applicable only if `interval` is `monthly`.',
										},
										monthly_payout_days: {
											type: 'array',
											description:
												'The days of the month when available funds are paid out, specified as an array of numbers between 1--31. Payouts nominally scheduled between the 29th and 31st of the month are instead sent on the last day of a shorter month. Required and applicable only if `interval` is `monthly` and `monthly_anchor` is not set.',
											items: { type: 'integer' },
										},
										weekly_anchor: {
											type: 'string',
											description:
												'The day of the week when available funds are paid out, specified as `monday`, `tuesday`, etc. Required and applicable only if `interval` is `weekly`.',
											enum: [
												'friday',
												'monday',
												'saturday',
												'sunday',
												'thursday',
												'tuesday',
												'wednesday',
											],
											maxLength: 5000,
										},
										weekly_payout_days: {
											type: 'array',
											description:
												'The days of the week when available funds are paid out, specified as an array, e.g., [`monday`, `tuesday`]. Required and applicable only if `interval` is `weekly`.',
											items: {
												type: 'string',
												enum: [
													'friday',
													'monday',
													'thursday',
													'tuesday',
													'wednesday',
												],
											},
										},
									},
								},
								statement_descriptor: {
									type: 'string',
									description:
										"The text that appears on the bank account statement for payouts. If not set, this defaults to the platform's bank descriptor as set in the Dashboard.",
									maxLength: 22,
								},
							},
						},
						paypay_payments: {
							type: 'object',
							description: 'Settings specific to the PayPay payments method.',
							properties: {
								additional_files: {
									type: 'array',
									description:
										'Additional files that are required to support the onboarding process of your business.',
									items: { type: 'string', maxLength: 5000 },
								},
								goods_type: {
									type: 'string',
									description:
										'The type of goods your business sells. Use `digital_content` if you sell digital content. Use `other` for all other types of goods or services.',
									enum: ['digital_content', 'other'],
								},
								site: {
									type: 'object',
									description: "Details regarding your business's website.",
									properties: {
										accessible: {
											type: 'object',
											description:
												"Additional information about your business's website.",
											properties: {},
										},
										in_development: {
											type: 'object',
											description:
												"Additional information about your business's website.",
											required: ['password'],
											properties: {
												password: {
													type: 'string',
													description:
														"The password needed to access your business's website.",
													maxLength: 5000,
												},
												username: {
													type: 'string',
													description:
														"The username needed to access your business's website.",
													maxLength: 5000,
												},
											},
										},
										restricted: {
											type: 'object',
											description:
												"Additional information about your business's website.",
											properties: {
												payment_flow_file: {
													type: 'string',
													description:
														'The file explaining the payment flow for your business.',
													maxLength: 5000,
												},
											},
										},
										type: {
											type: 'string',
											description: "The status of your business's website.",
											enum: ['accessible', 'in_development', 'restricted'],
										},
									},
								},
							},
						},
						sepa_debit_payments: {
							type: 'object',
							description: 'Settings specific to SEPA Direct Debit payments.',
							properties: {
								creditor_id: {
									type: 'string',
									description:
										'The business creditor id for european payments.',
								},
							},
						},
						treasury: {
							type: 'object',
							description:
								"Settings specific to the account's Treasury FinancialAccounts.",
							properties: {
								tos_acceptance: {
									type: 'object',
									description:
										"Details on the account's acceptance of the Stripe Treasury Services Agreement.",
									properties: {
										date: {
											type: 'integer',
											format: 'unix-time',
											description:
												'The Unix timestamp marking when the account representative accepted the service agreement.',
										},
										ip: {
											type: 'string',
											description:
												'The IP address from which the account representative accepted the service agreement.',
										},
										user_agent: {
											description:
												'The user agent of the browser from which the account representative accepted the service agreement.',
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
				tos_acceptance: {
					type: 'object',
					description:
						"Details on the account's acceptance of the [Stripe Services Agreement](https://docs.stripe.com/connect/updating-accounts#tos-acceptance). This property can only be updated for accounts where [controller.requirement_collection](https://docs.stripe.com/api/accounts/object#account_object-controller-requirement_collection) is `application`, which includes Custom accounts. This property defaults to a `full` service agreement when empty.",
					properties: {
						date: {
							type: 'integer',
							format: 'unix-time',
							description:
								'The Unix timestamp marking when the account representative accepted their service agreement.',
						},
						ip: {
							type: 'string',
							description:
								'The IP address from which the account representative accepted their service agreement.',
						},
						service_agreement: {
							type: 'string',
							description: "The user's service agreement type.",
							maxLength: 5000,
						},
						user_agent: {
							type: 'string',
							description:
								'The user agent of the browser from which the account representative accepted their service agreement.',
							maxLength: 5000,
						},
					},
				},
				type: {
					type: 'string',
					description:
						'The `type` parameter is deprecated. Use [`controller`](https://docs.stripe.com/api/accounts/create#create_account-controller) instead to configure dashboard access, fee payer, loss liability, and requirement collection.',
					enum: ['custom', 'express', 'standard'],
				},
			},
			required: [],
		},
		output: { $ref: 'account' },
		empty: false,
		bodyAlternatives: [],
	}),
	'accounts.createExternalAccount': () => ({
		id: 'accounts.createExternalAccount',
		method: 'POST',
		path: '/v1/accounts/{account}/external_accounts',
		request: 'form',
		response: 'json',
		fields: [
			['account', 'path', 'account'],
			['default_for_currency', 'body', 'default_for_currency'],
			['expand', 'body', 'expand'],
			['external_account', 'body', 'external_account'],
			['metadata', 'body', 'metadata'],
		],
		input: {
			type: 'object',
			properties: {
				account: { type: 'string', maxLength: 5000 },
				default_for_currency: {
					type: 'boolean',
					description:
						'When set to true, or if this is the first external account added in this currency, this account becomes the default external account for its currency.',
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
				external_account: {
					type: 'string',
					description:
						"A token, like the ones returned by [Stripe.js](https://docs.stripe.com/js) or a dictionary containing a user's external account details (with the options shown below). Please refer to full [documentation](https://stripe.com/docs/api/external_accounts) instead.",
					maxLength: 5000,
				},
				metadata: {
					type: 'object',
					description:
						'Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.',
					additionalProperties: { type: 'string' },
				},
			},
			required: ['account', 'external_account'],
		},
		output: { $ref: 'external_account' },
		empty: false,
		bodyAlternatives: [],
	}),
	'accounts.createLoginLink': () => ({
		id: 'accounts.createLoginLink',
		method: 'POST',
		path: '/v1/accounts/{account}/login_links',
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
		output: { $ref: 'login_link' },
		empty: false,
		bodyAlternatives: [],
	}),
	'accounts.createPerson': () => ({
		id: 'accounts.createPerson',
		method: 'POST',
		path: '/v1/accounts/{account}/persons',
		request: 'form',
		response: 'json',
		fields: [
			['account', 'path', 'account'],
			['additional_tos_acceptances', 'body', 'additional_tos_acceptances'],
			['address', 'body', 'address'],
			['address_kana', 'body', 'address_kana'],
			['address_kanji', 'body', 'address_kanji'],
			['dob', 'body', 'dob'],
			['documents', 'body', 'documents'],
			['email', 'body', 'email'],
			['expand', 'body', 'expand'],
			['first_name', 'body', 'first_name'],
			['first_name_kana', 'body', 'first_name_kana'],
			['first_name_kanji', 'body', 'first_name_kanji'],
			['full_name_aliases', 'body', 'full_name_aliases'],
			['gender', 'body', 'gender'],
			['id_number', 'body', 'id_number'],
			['id_number_secondary', 'body', 'id_number_secondary'],
			['last_name', 'body', 'last_name'],
			['last_name_kana', 'body', 'last_name_kana'],
			['last_name_kanji', 'body', 'last_name_kanji'],
			['maiden_name', 'body', 'maiden_name'],
			['metadata', 'body', 'metadata'],
			['nationality', 'body', 'nationality'],
			['person_token', 'body', 'person_token'],
			['phone', 'body', 'phone'],
			['political_exposure', 'body', 'political_exposure'],
			['registered_address', 'body', 'registered_address'],
			['relationship', 'body', 'relationship'],
			['ssn_last_4', 'body', 'ssn_last_4'],
			['us_cfpb_data', 'body', 'us_cfpb_data'],
			['verification', 'body', 'verification'],
		],
		input: {
			type: 'object',
			properties: {
				account: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
				additional_tos_acceptances: {
					type: 'object',
					description:
						"Details on the legal guardian's or authorizer's acceptance of the required Stripe agreements.",
					properties: {
						account: {
							type: 'object',
							description:
								"Details on the legal guardian's acceptance of the main Stripe service agreement.",
							properties: {
								date: {
									type: 'integer',
									format: 'unix-time',
									description:
										'The Unix timestamp marking when the account representative accepted the service agreement.',
								},
								ip: {
									type: 'string',
									description:
										'The IP address from which the account representative accepted the service agreement.',
								},
								user_agent: {
									description:
										'The user agent of the browser from which the account representative accepted the service agreement.',
									anyOf: [
										{ type: 'string', maxLength: 5000 },
										{ type: 'string', enum: [''] },
									],
								},
							},
						},
					},
				},
				address: {
					type: 'object',
					description: "The person's address.",
					properties: {
						city: {
							type: 'string',
							description: 'City, district, suburb, town, or village.',
							maxLength: 100,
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
							maxLength: 200,
						},
						line2: {
							type: 'string',
							description:
								'Address line 2, such as the apartment, suite, unit, or building.',
							maxLength: 200,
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
				},
				address_kana: {
					type: 'object',
					description:
						"The Kana variation of the person's address (Japan only).",
					properties: {
						city: {
							type: 'string',
							description: 'City or ward.',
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
							description: 'Block or building number.',
							maxLength: 5000,
						},
						line2: {
							type: 'string',
							description: 'Building details.',
							maxLength: 5000,
						},
						postal_code: {
							type: 'string',
							description: 'Postal code.',
							maxLength: 5000,
						},
						state: {
							type: 'string',
							description: 'Prefecture.',
							maxLength: 5000,
						},
						town: {
							type: 'string',
							description: 'Town or cho-me.',
							maxLength: 5000,
						},
					},
				},
				address_kanji: {
					type: 'object',
					description:
						"The Kanji variation of the person's address (Japan only).",
					properties: {
						city: {
							type: 'string',
							description: 'City or ward.',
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
							description: 'Block or building number.',
							maxLength: 5000,
						},
						line2: {
							type: 'string',
							description: 'Building details.',
							maxLength: 5000,
						},
						postal_code: {
							type: 'string',
							description: 'Postal code.',
							maxLength: 5000,
						},
						state: {
							type: 'string',
							description: 'Prefecture.',
							maxLength: 5000,
						},
						town: {
							type: 'string',
							description: 'Town or cho-me.',
							maxLength: 5000,
						},
					},
				},
				dob: {
					description: "The person's date of birth.",
					anyOf: [
						{
							type: 'object',
							required: ['day', 'month', 'year'],
							properties: {
								day: {
									type: 'integer',
									description: 'The day of birth, between 1 and 31.',
								},
								month: {
									type: 'integer',
									description: 'The month of birth, between 1 and 12.',
								},
								year: {
									type: 'integer',
									description: 'The four-digit year of birth.',
								},
							},
						},
						{ type: 'string', enum: [''] },
					],
				},
				documents: {
					type: 'object',
					description:
						'Documents that may be submitted to satisfy various informational requests.',
					properties: {
						company_authorization: {
							type: 'object',
							description:
								'One or more documents that demonstrate proof that this person is authorized to represent the company.',
							properties: {
								files: {
									type: 'array',
									description:
										'One or more document ids returned by a [file upload](https://docs.stripe.com/api#create_file) with a `purpose` value of `account_requirement`.',
									items: {
										anyOf: [
											{ type: 'string', maxLength: 500 },
											{ type: 'string', enum: [''] },
										],
									},
								},
							},
						},
						passport: {
							type: 'object',
							description:
								"One or more documents showing the person's passport page with photo and personal data.",
							properties: {
								files: {
									type: 'array',
									description:
										'One or more document ids returned by a [file upload](https://docs.stripe.com/api#create_file) with a `purpose` value of `account_requirement`.',
									items: {
										anyOf: [
											{ type: 'string', maxLength: 500 },
											{ type: 'string', enum: [''] },
										],
									},
								},
							},
						},
						visa: {
							type: 'object',
							description:
								"One or more documents showing the person's visa required for living in the country where they are residing.",
							properties: {
								files: {
									type: 'array',
									description:
										'One or more document ids returned by a [file upload](https://docs.stripe.com/api#create_file) with a `purpose` value of `account_requirement`.',
									items: {
										anyOf: [
											{ type: 'string', maxLength: 500 },
											{ type: 'string', enum: [''] },
										],
									},
								},
							},
						},
					},
				},
				email: {
					type: 'string',
					description: "The person's email address.",
					maxLength: 800,
				},
				expand: {
					type: 'array',
					description:
						'Specifies which fields in the response should be expanded.',
					items: { type: 'string', maxLength: 5000 },
				},
				first_name: {
					type: 'string',
					description: "The person's first name.",
					maxLength: 5000,
				},
				first_name_kana: {
					type: 'string',
					description:
						"The Kana variation of the person's first name (Japan only).",
					maxLength: 5000,
				},
				first_name_kanji: {
					type: 'string',
					description:
						"The Kanji variation of the person's first name (Japan only).",
					maxLength: 5000,
				},
				full_name_aliases: {
					description:
						'A list of alternate names or aliases that the person is known by.',
					anyOf: [
						{ type: 'array', items: { type: 'string', maxLength: 5000 } },
						{ type: 'string', enum: [''] },
					],
				},
				gender: {
					type: 'string',
					description:
						'The person\'s gender (International regulations require either "male" or "female").',
				},
				id_number: {
					type: 'string',
					description:
						"The person's ID number, as appropriate for their country. For example, a social security number in the U.S., social insurance number in Canada, etc. Instead of the number itself, you can also provide a [PII token provided by Stripe.js](https://docs.stripe.com/js/tokens/create_token?type=pii). Changing this value for the account's representative requires that the account re-accept the [terms of service](https://docs.stripe.com/api/accounts/object#account_object-tos_acceptance).",
					maxLength: 5000,
				},
				id_number_secondary: {
					type: 'string',
					description:
						"The person's secondary ID number, as appropriate for their country, will be used for enhanced verification checks. In Thailand, this would be the laser code found on the back of an ID card. Instead of the number itself, you can also provide a [PII token provided by Stripe.js](https://docs.stripe.com/js/tokens/create_token?type=pii). Changing this value for the account's representative requires that the account re-accept the [terms of service](https://docs.stripe.com/api/accounts/object#account_object-tos_acceptance).",
					maxLength: 5000,
				},
				last_name: {
					type: 'string',
					description: "The person's last name.",
					maxLength: 5000,
				},
				last_name_kana: {
					type: 'string',
					description:
						"The Kana variation of the person's last name (Japan only).",
					maxLength: 5000,
				},
				last_name_kanji: {
					type: 'string',
					description:
						"The Kanji variation of the person's last name (Japan only).",
					maxLength: 5000,
				},
				maiden_name: {
					type: 'string',
					description: "The person's maiden name.",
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
				nationality: {
					type: 'string',
					description:
						'The country where the person is a national. Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)), or "XX" if unavailable.',
					maxLength: 5000,
				},
				person_token: {
					type: 'string',
					description:
						'A [person token](https://docs.stripe.com/connect/account-tokens), used to securely provide details to the person.',
					maxLength: 5000,
				},
				phone: { type: 'string', description: "The person's phone number." },
				political_exposure: {
					type: 'string',
					description:
						'Indicates if the person or any of their representatives, family members, or other closely related persons, declares that they hold or have held an important public job or function, in any jurisdiction.',
					enum: ['existing', 'none'],
				},
				registered_address: {
					type: 'object',
					description: "The person's registered address.",
					properties: {
						city: {
							type: 'string',
							description: 'City, district, suburb, town, or village.',
							maxLength: 100,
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
							maxLength: 200,
						},
						line2: {
							type: 'string',
							description:
								'Address line 2, such as the apartment, suite, unit, or building.',
							maxLength: 200,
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
				},
				relationship: {
					type: 'object',
					description:
						"The relationship that this person has with the account's legal entity.",
					properties: {
						authorizer: {
							type: 'boolean',
							description:
								"Whether the person is the authorizer of the account's representative.",
						},
						director: {
							type: 'boolean',
							description:
								"Whether the person is a director of the account's legal entity. Directors are typically members of the governing board of the company, or responsible for ensuring the company meets its regulatory obligations.",
						},
						executive: {
							type: 'boolean',
							description:
								'Whether the person has significant responsibility to control, manage, or direct the organization.',
						},
						legal_guardian: {
							type: 'boolean',
							description:
								"Whether the person is the legal guardian of the account's representative.",
						},
						owner: {
							type: 'boolean',
							description:
								'Whether the person is an owner of the account’s legal entity.',
						},
						percent_ownership: {
							description:
								"The percent owned by the person of the account's legal entity.",
							anyOf: [{ type: 'number' }, { type: 'string', enum: [''] }],
						},
						representative: {
							type: 'boolean',
							description:
								'Whether the person is authorized as the primary representative of the account. This is the person nominated by the business to provide information about themselves, and general information about the account. There can only be one representative at any given time. At the time the account is created, this person should be set to the person responsible for opening the account.',
						},
						title: {
							type: 'string',
							description: "The person's title (e.g., CEO, Support Engineer).",
							maxLength: 5000,
						},
					},
				},
				ssn_last_4: {
					type: 'string',
					description:
						"The last four digits of the person's Social Security number (U.S. only). Changing this value for the account's representative requires that the account re-accept the [terms of service](https://docs.stripe.com/api/accounts/object#account_object-tos_acceptance).",
				},
				us_cfpb_data: {
					type: 'object',
					description: 'Demographic data related to the person.',
					properties: {
						ethnicity_details: {
							type: 'object',
							description: 'The persons ethnicity details',
							properties: {
								ethnicity: {
									type: 'array',
									description: 'The persons ethnicity',
									items: {
										type: 'string',
										enum: [
											'cuban',
											'hispanic_or_latino',
											'mexican',
											'not_hispanic_or_latino',
											'other_hispanic_or_latino',
											'prefer_not_to_answer',
											'puerto_rican',
										],
									},
								},
								ethnicity_other: {
									type: 'string',
									description:
										'Please specify your origin, when other is selected.',
									maxLength: 5000,
								},
							},
						},
						race_details: {
							type: 'object',
							description: 'The persons race details',
							properties: {
								race: {
									type: 'array',
									description: 'The persons race.',
									items: {
										type: 'string',
										enum: [
											'african_american',
											'american_indian_or_alaska_native',
											'asian',
											'asian_indian',
											'black_or_african_american',
											'chinese',
											'ethiopian',
											'filipino',
											'guamanian_or_chamorro',
											'haitian',
											'jamaican',
											'japanese',
											'korean',
											'native_hawaiian',
											'native_hawaiian_or_other_pacific_islander',
											'nigerian',
											'other_asian',
											'other_black_or_african_american',
											'other_pacific_islander',
											'prefer_not_to_answer',
											'samoan',
											'somali',
											'vietnamese',
											'white',
										],
									},
								},
								race_other: {
									type: 'string',
									description:
										'Please specify your race, when other is selected.',
									maxLength: 5000,
								},
							},
						},
						self_identified_gender: {
							type: 'string',
							description: 'The persons self-identified gender',
							maxLength: 5000,
						},
					},
				},
				verification: {
					type: 'object',
					description: "The person's verification status.",
					properties: {
						additional_document: {
							type: 'object',
							description:
								'A document showing address, either a passport, local ID card, or utility bill from a well-known utility company.',
							properties: {
								back: {
									type: 'string',
									description:
										'The back of an ID returned by a [file upload](https://docs.stripe.com/api#create_file) with a `purpose` value of `identity_document`. The uploaded file needs to be a color image (smaller than 8,000px by 8,000px), in JPG, PNG, or PDF format, and less than 10 MB in size.',
									maxLength: 500,
								},
								front: {
									type: 'string',
									description:
										'The front of an ID returned by a [file upload](https://docs.stripe.com/api#create_file) with a `purpose` value of `identity_document`. The uploaded file needs to be a color image (smaller than 8,000px by 8,000px), in JPG, PNG, or PDF format, and less than 10 MB in size.',
									maxLength: 500,
								},
							},
						},
						document: {
							type: 'object',
							description:
								'An identifying document, either a passport or local ID card.',
							properties: {
								back: {
									type: 'string',
									description:
										'The back of an ID returned by a [file upload](https://docs.stripe.com/api#create_file) with a `purpose` value of `identity_document`. The uploaded file needs to be a color image (smaller than 8,000px by 8,000px), in JPG, PNG, or PDF format, and less than 10 MB in size.',
									maxLength: 500,
								},
								front: {
									type: 'string',
									description:
										'The front of an ID returned by a [file upload](https://docs.stripe.com/api#create_file) with a `purpose` value of `identity_document`. The uploaded file needs to be a color image (smaller than 8,000px by 8,000px), in JPG, PNG, or PDF format, and less than 10 MB in size.',
									maxLength: 500,
								},
							},
						},
					},
				},
			},
			required: ['account'],
		},
		output: { $ref: 'person' },
		empty: false,
		bodyAlternatives: [],
	}),
	'accounts.delete': () => ({
		id: 'accounts.delete',
		method: 'DELETE',
		path: '/v1/accounts/{account}',
		request: 'none',
		response: 'json',
		fields: [['account', 'path', 'account']],
		input: {
			type: 'object',
			properties: {
				account: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
			},
			required: ['account'],
		},
		output: { $ref: 'deleted_account' },
		empty: false,
		bodyAlternatives: [],
	}),
	'accounts.deleteExternalAccount': () => ({
		id: 'accounts.deleteExternalAccount',
		method: 'DELETE',
		path: '/v1/accounts/{account}/external_accounts/{id}',
		request: 'none',
		response: 'json',
		fields: [
			['account', 'path', 'account'],
			['id', 'path', 'id'],
		],
		input: {
			type: 'object',
			properties: {
				account: { type: 'string', maxLength: 5000 },
				id: {
					type: 'string',
					description:
						'Unique identifier for the external account to be deleted.',
				},
			},
			required: ['account', 'id'],
		},
		output: { $ref: 'deleted_external_account' },
		empty: false,
		bodyAlternatives: [],
	}),
	'accounts.deletePerson': () => ({
		id: 'accounts.deletePerson',
		method: 'DELETE',
		path: '/v1/accounts/{account}/persons/{person}',
		request: 'none',
		response: 'json',
		fields: [
			['account', 'path', 'account'],
			['person', 'path', 'person'],
		],
		input: {
			type: 'object',
			properties: {
				account: { type: 'string', maxLength: 5000 },
				person: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
			},
			required: ['account', 'person'],
		},
		output: { $ref: 'deleted_person' },
		empty: false,
		bodyAlternatives: [],
	}),
	'accounts.get': () => ({
		id: 'accounts.get',
		method: 'GET',
		path: '/v1/accounts/{account}',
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
		output: { $ref: 'account' },
		empty: false,
		bodyAlternatives: [],
	}),
	'accounts.getCapability': () => ({
		id: 'accounts.getCapability',
		method: 'GET',
		path: '/v1/accounts/{account}/capabilities/{capability}',
		request: 'none',
		response: 'json',
		fields: [
			['account', 'path', 'account'],
			['capability', 'path', 'capability'],
			['expand', 'query', 'expand'],
		],
		input: {
			type: 'object',
			properties: {
				account: { type: 'string', maxLength: 5000 },
				capability: {
					type: 'string',
					description: 'Unique identifier for the object.',
				},
				expand: {
					type: 'array',
					items: { type: 'string', maxLength: 5000 },
					description:
						'Specifies which fields in the response should be expanded.',
				},
			},
			required: ['account', 'capability'],
		},
		output: { $ref: 'capability' },
		empty: false,
		bodyAlternatives: [],
	}),
	'accounts.getExternalAccount': () => ({
		id: 'accounts.getExternalAccount',
		method: 'GET',
		path: '/v1/accounts/{account}/external_accounts/{id}',
		request: 'none',
		response: 'json',
		fields: [
			['account', 'path', 'account'],
			['expand', 'query', 'expand'],
			['id', 'path', 'id'],
		],
		input: {
			type: 'object',
			properties: {
				account: { type: 'string', maxLength: 5000 },
				expand: {
					type: 'array',
					items: { type: 'string', maxLength: 5000 },
					description:
						'Specifies which fields in the response should be expanded.',
				},
				id: {
					type: 'string',
					description:
						'Unique identifier for the external account to be retrieved.',
				},
			},
			required: ['account', 'id'],
		},
		output: { $ref: 'external_account' },
		empty: false,
		bodyAlternatives: [],
	}),
	'accounts.getPerson': () => ({
		id: 'accounts.getPerson',
		method: 'GET',
		path: '/v1/accounts/{account}/persons/{person}',
		request: 'none',
		response: 'json',
		fields: [
			['account', 'path', 'account'],
			['expand', 'query', 'expand'],
			['person', 'path', 'person'],
		],
		input: {
			type: 'object',
			properties: {
				account: { type: 'string', maxLength: 5000 },
				expand: {
					type: 'array',
					items: { type: 'string', maxLength: 5000 },
					description:
						'Specifies which fields in the response should be expanded.',
				},
				person: {
					type: 'string',
					maxLength: 5000,
					description: 'Unique identifier for the object.',
				},
			},
			required: ['account', 'person'],
		},
		output: { $ref: 'person' },
		empty: false,
		bodyAlternatives: [],
	}),
	'accounts.list': () => ({
		id: 'accounts.list',
		method: 'GET',
		path: '/v1/accounts',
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
						'Only return connected accounts that were created during the given date interval.',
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
				data: { type: 'array', items: { $ref: 'account' } },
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
					pattern: '^/v1/accounts',
				},
			},
		},
		empty: false,
		bodyAlternatives: [],
	}),
	'accounts.listCapabilities': () => ({
		id: 'accounts.listCapabilities',
		method: 'GET',
		path: '/v1/accounts/{account}/capabilities',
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
		output: {
			type: 'object',
			description: '',
			required: ['data', 'has_more', 'object', 'url'],
			properties: {
				data: { type: 'array', items: { $ref: 'capability' } },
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
	'accounts.listExternalAccounts': () => ({
		id: 'accounts.listExternalAccounts',
		method: 'GET',
		path: '/v1/accounts/{account}/external_accounts',
		request: 'none',
		response: 'json',
		fields: [
			['account', 'path', 'account'],
			['ending_before', 'query', 'ending_before'],
			['expand', 'query', 'expand'],
			['limit', 'query', 'limit'],
			['object', 'query', 'object'],
			['starting_after', 'query', 'starting_after'],
		],
		input: {
			type: 'object',
			properties: {
				account: { type: 'string', maxLength: 5000 },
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
				object: {
					type: 'string',
					enum: ['bank_account', 'card'],
					maxLength: 5000,
					description:
						'Filter external accounts according to a particular object type.',
				},
				starting_after: {
					type: 'string',
					description:
						'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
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
					description:
						'The list contains all external accounts that have been attached to the Stripe account. These may be bank accounts or cards.',
					items: { $ref: 'external_account' },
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
	'accounts.listPersons': () => ({
		id: 'accounts.listPersons',
		method: 'GET',
		path: '/v1/accounts/{account}/persons',
		request: 'none',
		response: 'json',
		fields: [
			['account', 'path', 'account'],
			['ending_before', 'query', 'ending_before'],
			['expand', 'query', 'expand'],
			['limit', 'query', 'limit'],
			['relationship', 'query', 'relationship'],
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
				relationship: {
					type: 'object',
					properties: {
						authorizer: {
							type: 'boolean',
							description:
								"A filter on the list of people returned based on whether these people are authorizers of the account's representative.",
						},
						director: {
							type: 'boolean',
							description:
								"A filter on the list of people returned based on whether these people are directors of the account's company.",
						},
						executive: {
							type: 'boolean',
							description:
								"A filter on the list of people returned based on whether these people are executives of the account's company.",
						},
						legal_guardian: {
							type: 'boolean',
							description:
								"A filter on the list of people returned based on whether these people are legal guardians of the account's representative.",
						},
						owner: {
							type: 'boolean',
							description:
								"A filter on the list of people returned based on whether these people are owners of the account's company.",
						},
						representative: {
							type: 'boolean',
							description:
								"A filter on the list of people returned based on whether these people are the representative of the account's company.",
						},
					},
					description:
						"Filters on the list of people returned based on the person's relationship to the account's company.",
				},
				starting_after: {
					type: 'string',
					maxLength: 5000,
					description:
						'A cursor for use in pagination. `starting_after` is an object ID that defines your place in the list. For instance, if you make a list request and receive 100 objects, ending with `obj_foo`, your subsequent call can include `starting_after=obj_foo` in order to fetch the next page of the list.',
				},
			},
			required: ['account'],
		},
		output: {
			type: 'object',
			description: '',
			required: ['data', 'has_more', 'object', 'url'],
			properties: {
				data: { type: 'array', items: { $ref: 'person' } },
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
	'accounts.reject': () => ({
		id: 'accounts.reject',
		method: 'POST',
		path: '/v1/accounts/{account}/reject',
		request: 'form',
		response: 'json',
		fields: [
			['account', 'path', 'account'],
			['expand', 'body', 'expand'],
			['payouts_action', 'body', 'payouts_action'],
			['reason', 'body', 'reason'],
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
				payouts_action: {
					type: 'string',
					description:
						'Whether to pause payouts on the account as part of the rejection. Defaults to `pause`. Use `none` to leave payouts enabled.',
					enum: ['none', 'pause'],
				},
				reason: {
					type: 'string',
					description:
						'The reason for rejecting the account. Can be `fraud_payment_method_casher`, `fraud_payment_method_tester`, `fraud_no_intent_to_fulfill`, `fraud_other`, `credit`, `terms_of_service`, or `other`.',
					enum: [
						'credit',
						'fraud_no_intent_to_fulfill',
						'fraud_other',
						'fraud_payment_method_casher',
						'fraud_payment_method_tester',
						'other',
						'terms_of_service',
					],
				},
			},
			required: ['account', 'reason'],
		},
		output: { $ref: 'account' },
		empty: false,
		bodyAlternatives: [],
	}),
	'accounts.unreject': () => ({
		id: 'accounts.unreject',
		method: 'POST',
		path: '/v1/accounts/{account}/unreject',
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
		output: { $ref: 'account' },
		empty: false,
		bodyAlternatives: [],
	}),
};
