import { FileInputSchema, FileOutputSchema } from 'corsair/http';
import { z } from 'zod';

// RevenueCat v2 defines open JSON for customer metadata, rule values and paywall components.
// Response objects preserve additions. List envelopes must still carry their items.
const numeric = z.union([z.number(), z.string()]);
const identifier = z.union([z.string(), z.number()]);
const segment = identifier.refine(
	(x) =>
		!['', '.', '..'].includes(String(x)) &&
		!/[\\/\x00-\x1f\x7f]/.test(String(x)),
);
const resultAccountBillingPeriod = z.looseObject({
	starts_at: numeric.nullish(),
	ends_at: numeric.nullish(),
});
const resultAccountBillingTrackedRevenue = z.looseObject({
	current_period_tracked_revenue: numeric.nullish(),
	last_30d_tracked_revenue: numeric.nullish(),
});
const resultAccountBilling = z.looseObject({
	object: z.string().nullish(),
	current_plan: z.string().nullish(),
	current_period: resultAccountBillingPeriod.nullish(),
	tracked_revenue: resultAccountBillingTrackedRevenue.nullish(),
	has_payment_method: z.boolean().nullish(),
});
const resultAccountBillingInvoice = z.looseObject({
	object: z.string().nullish(),
	id: identifier.nullish(),
	issued_at: numeric.nullish(),
	amount_due_cents: numeric.nullish(),
	subtotal_cents: numeric.nullish(),
	status: z.string().nullish(),
	period: resultAccountBillingPeriod.nullish(),
	pdf_url: z.string().nullable().nullish(),
});
const resultListAccountBillingInvoices = z.looseObject({
	object: z.string().nullish(),
	items: z.array(resultAccountBillingInvoice),
	next_page: z.string().nullable().nullish(),
	url: z.string().nullish(),
});
const resultAmazonApp = z.looseObject({
	object: z.string().nullish(),
	id: identifier.nullish(),
	name: z.string().nullish(),
	created_at: numeric.nullish(),
	type: z.literal('amazon'),
	project_id: identifier.nullish(),
	custom_url_scheme: z.string().nullish(),
	amazon: z
		.looseObject({ package_name: z.string().nullable().nullish() })
		.nullish(),
});
const resultAppStoreApp = z.looseObject({
	object: z.string().nullish(),
	id: identifier.nullish(),
	name: z.string().nullish(),
	created_at: numeric.nullish(),
	type: z.literal('app_store'),
	project_id: identifier.nullish(),
	custom_url_scheme: z.string().nullish(),
	app_store: z
		.looseObject({
			bundle_id: z.string().nullish(),
			app_store_connect_api_key_configured: z.boolean().nullish(),
			subscription_key_configured: z.boolean().nullish(),
			app_store_connect_vendor_number: z.string().nullable().nullish(),
			custom_url_scheme: z.string().nullish(),
		})
		.nullish(),
});
const resultMacAppStoreApp = z.looseObject({
	object: z.string().nullish(),
	id: identifier.nullish(),
	name: z.string().nullish(),
	created_at: numeric.nullish(),
	type: z.literal('mac_app_store'),
	project_id: identifier.nullish(),
	custom_url_scheme: z.string().nullish(),
	mac_app_store: z
		.looseObject({
			bundle_id: z.string().nullish(),
			custom_url_scheme: z.string().nullish(),
		})
		.nullish(),
});
const resultPlayStoreApp = z.looseObject({
	object: z.string().nullish(),
	id: identifier.nullish(),
	name: z.string().nullish(),
	created_at: numeric.nullish(),
	type: z.literal('play_store'),
	project_id: identifier.nullish(),
	custom_url_scheme: z.string().nullish(),
	play_store: z
		.looseObject({
			package_name: z.string().nullable().nullish(),
			play_service_account_credentials_configured: z.boolean().nullish(),
			custom_url_scheme: z.string().nullish(),
		})
		.nullish(),
});
const resultStripeApp = z.looseObject({
	object: z.string().nullish(),
	id: identifier.nullish(),
	name: z.string().nullish(),
	created_at: numeric.nullish(),
	type: z.literal('stripe'),
	project_id: identifier.nullish(),
	custom_url_scheme: z.string().nullish(),
	stripe: z
		.looseObject({ stripe_account_id: identifier.nullable().nullish() })
		.nullish(),
});
const resultRCBillingCurrency = z.string();
const resultRCBillingApp = z.looseObject({
	object: z.string().nullish(),
	id: identifier.nullish(),
	name: z.string().nullish(),
	created_at: numeric.nullish(),
	type: z.literal('rc_billing'),
	project_id: identifier.nullish(),
	custom_url_scheme: z.string().nullish(),
	rc_billing: z
		.looseObject({
			stripe_account_id: identifier.nullable().nullish(),
			seller_company_name: z.string().nullish(),
			app_name: z.string().nullish(),
			seller_company_support_email: z.string().nullable().nullish(),
			support_email: z.string().nullable().nullish(),
			default_currency: resultRCBillingCurrency.nullish(),
		})
		.nullish(),
});
const resultRokuApp = z.looseObject({
	object: z.string().nullish(),
	id: identifier.nullish(),
	name: z.string().nullish(),
	created_at: numeric.nullish(),
	type: z.literal('roku'),
	project_id: identifier.nullish(),
	custom_url_scheme: z.string().nullish(),
	roku: z
		.looseObject({
			roku_channel_id: identifier.nullable().nullish(),
			roku_channel_name: z.string().nullable().nullish(),
		})
		.nullish(),
});
const resultPaddleApp = z.looseObject({
	object: z.string().nullish(),
	id: identifier.nullish(),
	name: z.string().nullish(),
	created_at: numeric.nullish(),
	type: z.literal('paddle'),
	project_id: identifier.nullish(),
	custom_url_scheme: z.string().nullish(),
	paddle: z
		.looseObject({
			paddle_is_sandbox: z.boolean().nullish(),
			paddle_api_key: z.string().nullable().nullish(),
		})
		.nullish(),
});
const resultTestStoreApp = z.looseObject({
	object: z.string().nullish(),
	id: identifier.nullish(),
	name: z.string().nullish(),
	created_at: numeric.nullish(),
	type: z.literal('test_store'),
	project_id: identifier.nullish(),
	custom_url_scheme: z.string().nullish(),
});
const resultExternalApp = z.looseObject({
	object: z.string().nullish(),
	id: identifier.nullish(),
	name: z.string().nullish(),
	created_at: numeric.nullish(),
	type: z.literal('external'),
	project_id: identifier.nullish(),
	custom_url_scheme: z.string().nullish(),
});
const resultGalaxyApp = z.looseObject({
	object: z.string().nullish(),
	id: identifier.nullish(),
	name: z.string().nullish(),
	created_at: numeric.nullish(),
	type: z.literal('galaxy'),
	project_id: identifier.nullish(),
	custom_url_scheme: z.string().nullish(),
});
const resultApp = z.discriminatedUnion('type', [
	resultAmazonApp,
	resultAppStoreApp,
	resultMacAppStoreApp,
	resultPlayStoreApp,
	resultStripeApp,
	resultRCBillingApp,
	resultRokuApp,
	resultPaddleApp,
	resultTestStoreApp,
	resultExternalApp,
	resultGalaxyApp,
]);
// The published product examples use {} for an unexpanded embedded app.
// Only this exact placeholder may omit type. Top-level apps always carry it.
const embeddedApp = z.union([z.strictObject({}), resultApp]).nullish();
const resultListApps = z.looseObject({
	object: z.string().nullish(),
	items: z.array(resultApp),
	next_page: z.string().nullable().nullish(),
	url: z.string().nullish(),
});
const inputAmazonAppCreate = z.strictObject({
	name: z.string().min(1),
	type: z.enum(['amazon']),
	amazon: z.strictObject({
		package_name: z.string().min(1),
		shared_secret: z.string().optional(),
	}),
});
const inputAppStoreAppCreate = z.strictObject({
	name: z.string().min(1),
	type: z.enum(['app_store']),
	app_store: z.strictObject({
		bundle_id: identifier,
		shared_secret: z.string().min(1).optional(),
		subscription_private_key: z.string().min(1).optional(),
		subscription_key_id: identifier.optional(),
		subscription_key_issuer: z.string().min(1).optional(),
		app_store_connect_api_key: z.string().min(1).optional(),
		app_store_connect_api_key_id: identifier.optional(),
		app_store_connect_api_key_issuer: z.string().min(1).optional(),
		app_store_connect_vendor_number: z.string().min(1).optional(),
		copy_app_store_connect_api_key_from_app_id: identifier.optional(),
		copy_subscription_key_from_app_id: identifier.optional(),
	}),
});
const inputMacAppStoreAppCreate = z.strictObject({
	name: z.string().min(1),
	type: z.enum(['mac_app_store']),
	mac_app_store: z.strictObject({
		bundle_id: identifier,
		shared_secret: z.string().min(1).optional(),
	}),
});
const inputPlayStoreAppCreate = z.strictObject({
	name: z.string().min(1),
	type: z.enum(['play_store']),
	play_store: z.strictObject({
		package_name: z.string().min(1),
		play_service_account_credentials_json: z.string().min(1).optional(),
	}),
});
const inputStripeAppCreate = z.strictObject({
	name: z.string().min(1),
	type: z.enum(['stripe']),
	stripe: z
		.strictObject({ stripe_account_id: identifier.nullable().optional() })
		.optional(),
});
const inputRCBillingCurrency = z.enum([
	'USD',
	'EUR',
	'JPY',
	'GBP',
	'AUD',
	'CAD',
	'BRL',
	'KRW',
	'CNY',
	'MXN',
	'SEK',
	'PLN',
	'MYR',
	'PHP',
	'CHF',
	'SAR',
	'TWD',
	'NOK',
	'DKK',
	'THB',
	'NZD',
	'SGD',
	'HKD',
	'CZK',
	'AED',
	'CLP',
	'COP',
	'CRC',
	'GEL',
	'HUF',
	'IDR',
	'ILS',
	'IQD',
	'JOD',
	'KES',
	'KZT',
	'MAD',
	'PEN',
	'QAR',
	'RON',
	'RSD',
	'TZS',
	'VND',
	'ZAR',
	'TRY',
	'UAH',
]);
const inputRCBillingAppCreate = z.strictObject({
	name: z.string().min(1),
	type: z.enum(['rc_billing']),
	rc_billing: z
		.strictObject({
			stripe_account_id: identifier.nullable().optional(),
			app_name: z.string().min(1),
			support_email: z.string().min(1).nullable().optional(),
			default_currency: inputRCBillingCurrency.optional(),
		})
		.nullable()
		.optional(),
});
const inputRokuAppCreate = z.strictObject({
	name: z.string().min(1),
	type: z.enum(['roku']),
	roku: z
		.strictObject({
			roku_api_key: z.string().min(1).nullable().optional(),
			roku_channel_id: identifier.nullable().optional(),
			roku_channel_name: z.string().min(1).nullable().optional(),
		})
		.nullable()
		.optional(),
});
const inputPaddleAppCreate = z.strictObject({
	name: z.string().min(1),
	type: z.enum(['paddle']),
	paddle: z
		.strictObject({
			paddle_api_key: z.string().min(1).nullable().optional(),
			paddle_is_sandbox: z.boolean().nullable().optional(),
		})
		.nullable()
		.optional(),
});
const inputAppCreate = z.union([
	inputAmazonAppCreate,
	inputAppStoreAppCreate,
	inputMacAppStoreAppCreate,
	inputPlayStoreAppCreate,
	inputStripeAppCreate,
	inputRCBillingAppCreate,
	inputRokuAppCreate,
	inputPaddleAppCreate,
]);
const resultDeletedObject = z.looseObject({
	object: z.string().nullish(),
	id: identifier.nullish(),
	deleted_at: numeric.nullish(),
});
const inputUpdateAppRequest = z.strictObject({
	name: z.string().min(1).optional(),
	amazon: z
		.strictObject({
			package_name: z.string().min(1).optional(),
			shared_secret: z.string().nullable().optional(),
		})
		.optional(),
	app_store: z
		.strictObject({
			bundle_id: identifier.optional(),
			shared_secret: z.string().min(1).nullable().optional(),
			subscription_private_key: z.string().min(1).optional(),
			subscription_key_id: identifier.optional(),
			subscription_key_issuer: z.string().min(1).optional(),
			app_store_connect_api_key: z.string().min(1).optional(),
			app_store_connect_api_key_id: identifier.optional(),
			app_store_connect_api_key_issuer: z.string().min(1).optional(),
			app_store_connect_vendor_number: z.string().min(1).optional(),
			copy_app_store_connect_api_key_from_app_id: identifier.optional(),
			copy_subscription_key_from_app_id: identifier.optional(),
		})
		.optional(),
	mac_app_store: z
		.strictObject({
			bundle_id: identifier.optional(),
			shared_secret: z.string().min(1).nullable().optional(),
		})
		.optional(),
	play_store: z
		.strictObject({
			package_name: z.string().min(1).optional(),
			play_service_account_credentials_json: z.string().min(1).optional(),
		})
		.optional(),
	stripe: z
		.strictObject({ stripe_account_id: identifier.optional() })
		.optional(),
	rc_billing: z
		.strictObject({
			stripe_account_id: identifier.nullable().optional(),
			app_name: z.string().min(1).nullable().optional(),
			support_email: z.string().min(1).nullable().optional(),
			default_currency: inputRCBillingCurrency.optional(),
		})
		.optional(),
	roku: z
		.strictObject({
			roku_api_key: z.string().min(1).nullable().optional(),
			roku_channel_id: identifier.nullable().optional(),
			roku_channel_name: z.string().min(1).nullable().optional(),
		})
		.optional(),
	paddle: z
		.strictObject({
			paddle_api_key: z.string().min(1).nullable().optional(),
			paddle_is_sandbox: z.boolean().optional(),
		})
		.optional(),
});
const inputConfigureAppStoreServerNotificationsRequest = z.strictObject({
	environment: z.enum(['sandbox', 'production']).optional(),
	overwrite: z.boolean().optional(),
});
const resultAppStoreServerNotificationsConfiguration = z.looseObject({
	object: z.string().nullish(),
	app_id: identifier.nullish(),
	environment: z.string().nullish(),
	status: z.string().nullish(),
});
const resultPublicApiKey = z.looseObject({
	key: z.string().nullish(),
	object: z.string().nullish(),
	id: identifier.nullish(),
	environment: z.string().nullish(),
	app_id: identifier.nullish(),
	created_at: numeric.nullish(),
});
const resultListPublicApiKeys = z.looseObject({
	object: z.string().nullish(),
	items: z.array(resultPublicApiKey),
	next_page: z.string().nullable().nullish(),
	url: z.string().nullish(),
});
const resultStoreKitConfigFile = z.looseObject({
	object: z.string().nullish(),
	contents: z.record(z.string(), z.json()).nullish(),
});
const resultAudienceRuleCondition = z.looseObject({
	field: z.union([z.string(), z.string()]).nullish(),
	operator: z.string().nullish(),
	value: z.string().nullish(),
	currency: z.string().nullish(),
});
const resultAudienceRules = z.looseObject({
	groups: z
		.array(
			z.looseObject({
				conditions: z.array(resultAudienceRuleCondition).nullish(),
			}),
		)
		.nullish(),
});
const resultCurrency = z.string();
const resultAudiencePreviewStats = z.looseObject({
	total_customers: numeric.nullish(),
	active_subscriptions: numeric.nullish(),
	active_trials: numeric.nullish(),
	total_revenue: numeric.nullish(),
	currency: resultCurrency.nullish(),
	is_approximate: z.boolean().nullish(),
});
const resultAudienceSampleItem = z.looseObject({
	object: z.string().nullish(),
	app_user_id: identifier.nullish(),
	app_uuid: z.string().nullish(),
	email: z.string().nullable().nullish(),
	first_seen_at: numeric.nullable().nullish(),
	last_seen_at: numeric.nullable().nullish(),
	status: z.string().nullish(),
	total_spent: numeric.nullable().nullish(),
	currency: resultCurrency.nullish(),
	latest_product_name: z.string().nullable().nullish(),
});
const resultAudienceTargetingRuleReference = z.looseObject({
	object: z.string().nullish(),
	id: identifier.nullish(),
	display_name: z.string().nullish(),
	state: z.string().nullish(),
});
const resultAudienceExperimentReference = z.looseObject({
	object: z.string().nullish(),
	id: identifier.nullish(),
	display_name: z.string().nullish(),
	status: z.string().nullish(),
});
const resultAudienceUsedBy = z.looseObject({
	object: z.string().nullish(),
	targeting_rules: z.array(resultAudienceTargetingRuleReference).nullish(),
	experiments: z.array(resultAudienceExperimentReference).nullish(),
	messages: z
		.array(
			z.looseObject({
				object: z.string().nullish(),
				id: identifier.nullish(),
				display_name: z.string().nullish(),
				state: z.string().nullish(),
			}),
		)
		.nullish(),
});
const resultAudience = z.looseObject({
	object: z.string().nullish(),
	id: identifier.nullish(),
	project_id: identifier.nullish(),
	customer_list_id: identifier.nullish(),
	name: z.string().nullish(),
	rules: resultAudienceRules.nullish(),
	created_at: numeric.nullish(),
	updated_at: numeric.nullable().nullish(),
	stats: resultAudiencePreviewStats.nullish(),
	customer_sample: z.array(resultAudienceSampleItem).nullish(),
	used_by: resultAudienceUsedBy.nullish(),
});
const resultListAudiences = z.looseObject({
	object: z.string().nullish(),
	items: z.array(resultAudience),
	next_page: z.string().nullable().nullish(),
	url: z.string().nullish(),
});
const inputAudienceRuleCondition = z.strictObject({
	field: z.union([
		z.enum([
			'country',
			'customerId',
			'status',
			'customerListExportStatus',
			'originalAppUserId',
			'platform',
			'storefront',
			'locale',
			'appVersion',
			'sdkVersion',
			'sdkFlavor',
			'platformVersion',
			'lastSeenAt',
			'firstSeenAt',
			'firstPurchaseAt',
			'mostRecentPurchaseAt',
			'mostRecentRenewalAt',
			'latestExpirationAt',
			'trialStartAt',
			'trialEndAt',
			'subscriptionOptOutAt',
			'trialOptOutAt',
			'totalRenewals',
			'totalSpent',
			'totalAdImpressions',
			'totalAdRevenue',
			'totalRewardedAdCompletions',
			'lastAdImpressionAt',
			'lastRewardedAdCompletionAt',
			'latestProduct',
			'latestSubscriptionGroup',
			'latestOffer',
			'latestOfferType',
			'email',
			'displayName',
			'phoneNumber',
			'mediaSource',
			'campaign',
			'adGroup',
			'ad',
			'keyword',
			'creative',
			'idfa',
			'idfv',
			'gpsAdId',
			'priceExperimentId',
			'priceExperimentVariant',
			'hasActiveEntitlement',
			'activeEntitlements',
			'hasMadeSandboxPurchase',
			'hasMadeNonSubscriptionPurchase',
			'isRcPromo',
			'latestStore',
			'anyActiveStore',
			'latestStoreCountry',
			'latestOwnershipType',
			'latestPurchasedOffering',
			'latestAutoRenewIntent',
			'isCurrentlyTrialing',
			'latestEntitlements',
			'allPurchasedProductIds',
			'projectId',
			'projectName',
			'appConfigId',
			'lastSeenAppConfigId',
			'appConfigName',
			'appConfigStore',
		]),
		z.string(),
	]),
	operator: z.enum([
		'is',
		'isNot',
		'isAnyOf',
		'isNotAnyOf',
		'greaterThan',
		'greaterThanOrEqual',
		'lessThan',
		'lessThanOrEqual',
		'equal',
		'notEqual',
		'contains',
		'doesNotContain',
		'containsAnyOf',
		'before',
		'beforeOrOn',
		'on',
		'after',
		'afterOrOn',
		'within',
		'notWithin',
		'between',
		'notBetween',
		'isEmpty',
		'isNotEmpty',
	]),
	value: z.string().optional(),
	currency: z
		.enum([
			'USD',
			'EUR',
			'GBP',
			'AUD',
			'CAD',
			'JPY',
			'BRL',
			'KRW',
			'CNY',
			'MXN',
			'SEK',
			'PLN',
			'NZD',
			'CHF',
			'DKK',
			'HKD',
			'IDR',
			'INR',
			'KES',
			'MYR',
			'NOK',
			'PKR',
			'SGD',
			'TRY',
			'TWD',
			'ZAR',
		])
		.optional(),
});
const inputAudienceRules = z.strictObject({
	groups: z.array(
		z.strictObject({ conditions: z.array(inputAudienceRuleCondition) }),
	),
});
const inputCreateAudienceRequest = z.strictObject({
	name: z.string().min(1),
	rules: inputAudienceRules,
});
const inputAudiencePreviewById = z.strictObject({ audience_uuid: z.string() });
const inputAudiencePreviewByRules = z.strictObject({
	rules: inputAudienceRules,
});
const inputPreviewAudienceRequest = z.union([
	inputAudiencePreviewById,
	inputAudiencePreviewByRules,
]);
const resultAudiencePreview = z.looseObject({
	object: z.string().nullish(),
	stats: resultAudiencePreviewStats.nullish(),
	customer_sample: z.array(resultAudienceSampleItem).nullish(),
});
const resultAudienceFilterOption = z.looseObject({
	object: z.string().nullish(),
	id: identifier.nullish(),
	display_name: z.string().nullish(),
});
const resultAudienceFilterFieldOptions = z.looseObject({
	object: z.string().nullish(),
	field: z.union([z.string(), z.string()]).nullish(),
	options: z.array(resultAudienceFilterOption).nullish(),
	cardinality_exceeded: z.boolean().nullish(),
});
const resultListAudienceFilterOptions = z.looseObject({
	object: z.string().nullish(),
	items: z.array(resultAudienceFilterFieldOptions),
	next_page: z.string().nullable().nullish(),
	url: z.string().nullish(),
});
const inputUpdateAudienceRequest = z.strictObject({
	name: z.string().min(1).optional(),
	rules: inputAudienceRules.optional(),
});
const resultAuditLog = z.looseObject({
	object: z.string().nullish(),
	id: identifier.nullish(),
	project_id: identifier.nullish(),
	action_type: z.string().nullish(),
	target_type: z.string().nullish(),
	target_identifier: identifier.nullish(),
	actor_type: z.string().nullish(),
	actor_identifier: identifier.nullish(),
	occurred_at: numeric.nullish(),
	additional_data: z.record(z.string(), z.json()).nullish(),
});
const resultListAuditLogs = z.looseObject({
	object: z.string().nullish(),
	items: z.array(resultAuditLog),
	next_page: z.string().nullable().nullish(),
	url: z.string().nullish(),
});
const resultChartAnnotation = z.looseObject({
	object: z.string().nullish(),
	id: identifier.nullish(),
	description: z.string().nullish(),
	start_date: z.string().nullish(),
	end_date: z.string().nullable().nullish(),
});
const resultListChartAnnotations = z.looseObject({
	object: z.string().nullish(),
	items: z.array(resultChartAnnotation),
	next_page: z.string().nullable().nullish(),
	url: z.string().nullish(),
});
const inputCreateChartAnnotationRequest = z.strictObject({
	description: z.string().min(1),
	start_date: z.string(),
	end_date: z.string().nullable().optional(),
});
const inputUpdateChartAnnotationRequest = z.strictObject({
	description: z.string().min(1),
	start_date: z.string(),
	end_date: z.string().nullable().optional(),
});
const resultBenchmarkMetric = z.looseObject({
	object: z.string().nullish(),
	id: identifier.nullish(),
	metric_name: z.string().nullish(),
	metric_display_name: z.string().nullish(),
	app_id: identifier.nullish(),
	store: z.string().nullish(),
	app_category: z.string().nullable().nullish(),
	comparison_category: z.string().nullable().nullish(),
	is_eligible_for_benchmarking: z.boolean().nullish(),
	is_reverse_metric: z.boolean().nullish(),
	metric_value: numeric.nullable().nullish(),
	percentile_bucket: z.string().nullable().nullish(),
	updated_at: numeric.nullable().nullish(),
});
const resultBenchmarks = z.looseObject({
	object: z.string().nullish(),
	metrics: z.array(resultBenchmarkMetric).nullish(),
});
const resultChartSeries = z.looseObject({
	display_name: z.string().nullish(),
	description: z.string().nullable().nullish(),
	unit: z.string().nullish(),
	decimal_precision: numeric.nullish(),
	scale: z.string().nullish(),
	timeframe: z.string().nullish(),
	effect: z.string().nullish(),
	chartable: z.boolean().nullish(),
	tabulable: z.boolean().nullish(),
	is_total: z.boolean().nullish(),
	is_other: z.boolean().nullish(),
	nested_measures: z.array(z.json()).nullable().nullish(),
});
const resultChartData = z.looseObject({
	object: z.string().nullish(),
	category: z.string().nullish(),
	display_type: z.string().nullish(),
	display_name: z.string().nullish(),
	description: z.string().nullish(),
	documentation_link: z.string().nullable().nullish(),
	last_computed_at: numeric.nullable().nullish(),
	start_date: numeric.nullable().nullish(),
	end_date: numeric.nullable().nullish(),
	yaxis_currency: z.string().nullish(),
	filtering_allowed: z.boolean().nullish(),
	segmenting_allowed: z.boolean().nullish(),
	resolution: z.string().nullish(),
	values: z
		.array(
			z.union([
				z.array(
					z.union([
						numeric.nullable(),
						z.string(),
						z.array(numeric.nullable()),
					]),
				),
				z.record(z.string(), z.json()),
			]),
		)
		.nullish(),
	summary: z.record(z.string(), z.json()).nullable().nullish(),
	yaxis: z.string().nullish(),
	segments: z.array(resultChartSeries).nullable().nullish(),
	segments_limit: numeric.nullable().nullish(),
	periods: z.array(resultChartSeries).nullable().nullish(),
	measures: z.array(z.record(z.string(), z.json())).nullable().nullish(),
	user_selectors: z
		.union([z.record(z.string(), z.string()), z.null()])
		.nullish(),
	unsupported_params: z
		.looseObject({
			filters: z.array(z.string()).nullish(),
			segment: z.string().nullable().nullish(),
		})
		.nullable()
		.nullish(),
	annotations: z.array(resultChartAnnotation).nullish(),
});
const resultChartSegmentOption = z.looseObject({
	object: z.string().nullish(),
	id: identifier.nullish(),
	display_name: z.string().nullish(),
	group_display_name: z.string().nullable().nullish(),
});
const resultChartFilterOption = z.looseObject({
	object: z.string().nullish(),
	id: identifier.nullish(),
	display_name: z.string().nullish(),
	group_display_name: z.string().nullable().nullish(),
	options: z
		.array(
			z.looseObject({
				id: identifier.nullish(),
				display_name: z.string().nullish(),
			}),
		)
		.nullish(),
});
const resultChartOptions = z.looseObject({
	object: z.string().nullish(),
	resolutions: z
		.array(
			z.looseObject({
				id: identifier.nullish(),
				display_name: z.string().nullish(),
			}),
		)
		.nullish(),
	segments: z.array(resultChartSegmentOption).nullish(),
	filters: z.array(resultChartFilterOption).nullish(),
	user_selectors: z
		.union([
			z.record(
				z.string(),
				z.looseObject({
					default: z.string().nullish(),
					display_name: z.string().nullish(),
					options: z
						.array(
							z.looseObject({
								id: identifier.nullish(),
								display_name: z.string().nullish(),
							}),
						)
						.nullish(),
				}),
			),
			z.null(),
		])
		.nullish(),
});
const resultOverviewMetric = z.looseObject({
	object: z.string().nullish(),
	id: identifier.nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	unit: z.string().nullish(),
	period: z.string().nullish(),
	value: numeric.nullish(),
	last_updated_at: numeric.nullable().nullish(),
	last_updated_at_iso8601: z.string().nullable().nullish(),
});
const resultOverviewMetrics = z.looseObject({
	object: z.string().nullish(),
	metrics: z.array(resultOverviewMetric).nullish(),
	currency: z.string().nullish(),
});
const resultRevenueMetric = z.looseObject({
	object: z.string().nullish(),
	start_date: z.string().nullish(),
	end_date: z.string().nullish(),
	currency: z.string().nullish(),
	value: numeric.nullish(),
	revenue_type: z.string().nullish(),
});
const resultCollaborator = z.looseObject({
	object: z.string().nullish(),
	id: identifier.nullish(),
	name: z.string().nullable().nullish(),
	email: z.string().nullish(),
	role: z.string().nullish(),
	accepted_at: numeric.nullable().nullish(),
	has_mfa: z.boolean().nullish(),
});
const resultListCollaborators = z.looseObject({
	object: z.string().nullish(),
	items: z.array(resultCollaborator),
	next_page: z.string().nullable().nullish(),
	url: z.string().nullish(),
});
const resultCustomerEntitlement = z.looseObject({
	object: z.string().nullish(),
	entitlement_id: identifier.nullish(),
	expires_at: numeric.nullable().nullish(),
});
const resultListCustomerActiveEntitlements = z.looseObject({
	object: z.string().nullish(),
	items: z.array(resultCustomerEntitlement),
	next_page: z.string().nullable().nullish(),
	url: z.string().nullish(),
});
const resultCustomerCenterConfig = z.looseObject({
	object: z.string().nullish(),
	customer_center: z.record(z.string(), z.json()).nullish(),
});
const resultCustomerEvent = z.looseObject({
	object: z.string().nullish(),
	id: identifier.nullish(),
	app_id: identifier.nullable().nullish(),
	type: z.string().nullish(),
	body: z.record(z.string(), z.json()).nullish(),
	created_at: numeric.nullish(),
	occurred_at: numeric.nullable().nullish(),
});
const resultListCustomerEvents = z.looseObject({
	object: z.string().nullish(),
	items: z.array(resultCustomerEvent),
	next_page: z.string().nullable().nullish(),
	url: z.string().nullish(),
});
const resultMonetaryAmount = z.looseObject({
	currency: resultCurrency.nullish(),
	gross: numeric.nullish(),
	commission: numeric.nullish(),
	tax: numeric.nullish(),
	proceeds: numeric.nullish(),
});
const resultProductType = z.string();
const resultSubscriptionProduct = z
	.looseObject({
		duration: z.string().nullable().nullish(),
		grace_period_duration: z.string().nullable().nullish(),
		trial_duration: z.string().nullable().nullish(),
	})
	.nullable();
const resultOneTimeProduct = z
	.looseObject({ is_consumable: z.boolean().nullable().nullish() })
	.nullable();
const resultCountry = z.string().nullable();
const resultAmountMicros = numeric;
const resultIndicativePrice = z
	.looseObject({
		object: z.string().nullish(),
		currency: resultCurrency.nullish(),
		country: resultCountry.nullish(),
		amount_micros: resultAmountMicros.nullish(),
	})
	.nullable();
const resultProduct = z.looseObject({
	state: z.string().nullish(),
	object: z.string().nullish(),
	id: identifier.nullish(),
	store_identifier: identifier.nullish(),
	type: resultProductType.nullish(),
	subscription: resultSubscriptionProduct.nullish(),
	one_time: resultOneTimeProduct.nullish(),
	created_at: numeric.nullish(),
	app_id: identifier.nullish(),
	app: embeddedApp,
	indicative_price: resultIndicativePrice.nullish(),
	display_name: z.string().nullable().nullish(),
});
const resultEntitlement = z.looseObject({
	state: z.string().nullish(),
	object: z.string().nullish(),
	project_id: identifier.nullish(),
	id: identifier.nullish(),
	lookup_key: z.string().nullish(),
	display_name: z.string().nullish(),
	created_at: numeric.nullish(),
	products: z
		.looseObject({
			object: z.string().nullish(),
			items: z.array(resultProduct),
			next_page: z.string().nullable().nullish(),
			url: z.string().nullish(),
		})
		.nullable()
		.nullish(),
});
const resultEnvironment = z.string();
const resultOwnership = z.string();
const resultRedemption = z
	.looseObject({ object: z.string().nullish(), redeemed_at: numeric.nullish() })
	.nullable();
const resultPurchase = z.looseObject({
	object: z.string().nullish(),
	id: identifier.nullish(),
	customer_id: identifier.nullish(),
	original_customer_id: identifier.nullish(),
	product_id: identifier.nullish(),
	purchased_at: numeric.nullish(),
	revenue_in_usd: z.union([resultMonetaryAmount]).nullish(),
	quantity: numeric.nullish(),
	status: z.string().nullish(),
	presented_offering_id: identifier.nullable().nullish(),
	entitlements: z
		.looseObject({
			object: z.string().nullish(),
			items: z.array(resultEntitlement),
			next_page: z.string().nullable().nullish(),
			url: z.string().nullish(),
		})
		.nullish(),
	environment: resultEnvironment.nullish(),
	store: z.string().nullish(),
	store_purchase_identifier: identifier.nullish(),
	ownership: z.union([resultOwnership]).nullish(),
	country: resultCountry.nullish(),
	redemption: resultRedemption.nullish(),
});
const resultListPurchases = z.looseObject({
	object: z.string().nullish(),
	items: z.array(resultPurchase),
	next_page: z.string().nullable().nullish(),
	url: z.string().nullish(),
});
const resultSubscription = z.looseObject({
	object: z.string().nullish(),
	id: identifier.nullish(),
	customer_id: identifier.nullish(),
	original_customer_id: identifier.nullish(),
	product_id: identifier.nullable().nullish(),
	starts_at: numeric.nullish(),
	current_period_starts_at: numeric.nullish(),
	current_period_ends_at: numeric.nullable().nullish(),
	ends_at: numeric.nullable().nullish(),
	gives_access: z.boolean().nullish(),
	pending_payment: z.boolean().nullish(),
	auto_renewal_status: z.string().nullish(),
	status: z.string().nullish(),
	total_revenue_in_usd: z.union([resultMonetaryAmount]).nullish(),
	presented_offering_id: identifier.nullable().nullish(),
	entitlements: z
		.looseObject({
			object: z.string().nullish(),
			items: z.array(resultEntitlement),
			next_page: z.string().nullable().nullish(),
			url: z.string().nullish(),
		})
		.nullish(),
	environment: z.union([resultEnvironment]).nullish(),
	store: z.string().nullish(),
	store_subscription_identifier: identifier.nullish(),
	ownership: z.union([resultOwnership]).nullish(),
	pending_changes: z
		.looseObject({
			product: z
				.looseObject({
					state: z.string().nullish(),
					object: z.string().nullish(),
					id: identifier.nullish(),
					store_identifier: identifier.nullish(),
					type: resultProductType.nullish(),
					subscription: resultSubscriptionProduct.nullish(),
					one_time: resultOneTimeProduct.nullish(),
					created_at: numeric.nullish(),
					app_id: identifier.nullish(),
					app: embeddedApp,
					indicative_price: resultIndicativePrice.nullish(),
					display_name: z.string().nullable().nullish(),
				})
				.nullish(),
			current_period_starts_at: numeric.nullable().nullish(),
			current_period_ends_at: numeric.nullable().nullish(),
			store_subscription_identifier: identifier.nullable().nullish(),
			auto_renewal_status: z.string().nullish(),
			status: z.string().nullish(),
			pending_payment: z.boolean().nullable().nullish(),
			gives_access: z.boolean().nullable().nullish(),
		})
		.nullable()
		.nullish(),
	country: resultCountry.nullish(),
	management_url: z.string().nullable().nullish(),
	redemption: resultRedemption.nullish(),
	product_change: z
		.looseObject({
			status: z.string().nullish(),
			product_id: identifier.nullish(),
		})
		.nullish(),
});
const resultListSubscriptions = z.looseObject({
	object: z.string().nullish(),
	items: z.array(resultSubscription),
	next_page: z.string().nullable().nullish(),
	url: z.string().nullish(),
});
const resultExperimentEnrollment = z
	.looseObject({
		object: z.string().nullish(),
		id: identifier.nullish(),
		name: z.string().nullish(),
		variant: z.string().nullish(),
	})
	.nullable();
const resultCustomerAttribute = z.looseObject({
	object: z.string().nullish(),
	name: z.string().nullish(),
	value: z.string().nullable().nullish(),
	updated_at: numeric.nullish(),
});
const resultCustomer = z.looseObject({
	object: z.string().nullish(),
	id: identifier.nullish(),
	project_id: identifier.nullish(),
	first_seen_at: numeric.nullish(),
	last_seen_at: numeric.nullable().nullish(),
	last_seen_app_version: z.string().nullable().nullish(),
	last_seen_country: z.string().nullable().nullish(),
	last_seen_platform: z.string().nullable().nullish(),
	last_seen_platform_version: z.string().nullable().nullish(),
	active_entitlements: z
		.looseObject({
			object: z.string().nullish(),
			items: z.array(resultCustomerEntitlement),
			next_page: z.string().nullable().nullish(),
			url: z.string().nullish(),
		})
		.nullish(),
	experiment: resultExperimentEnrollment.nullish(),
	attributes: z
		.looseObject({
			object: z.string().nullish(),
			items: z.array(resultCustomerAttribute),
			next_page: z.string().nullable().nullish(),
			url: z.string().nullish(),
		})
		.nullish(),
});
const resultListCustomers = z.looseObject({
	object: z.string().nullish(),
	items: z.array(resultCustomer),
	next_page: z.string().nullable().nullish(),
	url: z.string().nullish(),
});
const inputCustomerAttributeReservedName = z.enum([
	'$ad',
	'$adGroup',
	'$adjustId',
	'$adjustWebUuid',
	'$airbridgeDeviceId',
	'$airshipChannelId',
	'$amazonAdId',
	'$amplitudeDeviceId',
	'$amplitudeUserId',
	'$appleRefundHandlingPreference',
	'$appleAdsAdGroupId',
	'$appleAdsAdId',
	'$appleAdsCampaignId',
	'$appleAdsCountryOrRegion',
	'$claimType',
	'$conversionType',
	'$appleAdsKeywordId',
	'$appleAdsOrgId',
	'$supplyPlacement',
	'$apnsTokens',
	'$appsflyerId',
	'$appsflyerSharingFilter',
	'$attConsentStatus',
	'$branchId',
	'$brazeAliasLabel',
	'$brazeAliasName',
	'$campaign',
	'$clevertapId',
	'$cookieConsent',
	'$creative',
	'$customerioId',
	'$displayName',
	'$email',
	'$fbAnonId',
	'$fcmTokens',
	'$firebaseAppInstanceId',
	'$firebaseClientId',
	'$firebaseSessionId',
	'$gpsAdId',
	'$idfa',
	'$idfv',
	'$ip',
	'$iterableCampaignId',
	'$iterableTemplateId',
	'$iterableUserId',
	'$keyword',
	'$kochavaDeviceId',
	'$limitDataSharing',
	'$mediaSource',
	'$mixpanelDistinctId',
	'$mparticleId',
	'$onesignalId',
	'$onesignalUserId',
	'$phoneNumber',
	'$posthogUserId',
	'$telemetryDeckUserId',
	'$telemetryDeckAppId',
	'telemetry_deck_user_id',
	'telemetry_deck_app_id',
	'$segmentId',
	'$solarEngineDistinctId',
	'$solarEngineAccountId',
	'$solarEngineVisitorId',
	'$singularDeviceId',
	'$tenjinId',
	'$deviceVersion',
	'$androidId',
	'$appstackId',
	'$fbc',
	'$fbp',
	'$intercomContactId',
	'$pageUrl',
	'$userAgent',
]);
const inputCustomerAttributeCustomName = z.string();
const inputCreateCustomerRequest = z.strictObject({
	id: identifier,
	attributes: z
		.array(
			z.strictObject({
				name: z.union([
					inputCustomerAttributeReservedName,
					inputCustomerAttributeCustomName,
				]),
				value: z.string(),
			}),
		)
		.optional(),
});
// Customer IDs are dynamic keys beside the fixed object discriminator.
const resultListBlockedCustomers = z
	.object({ object: z.literal('blocked_customer') })
	.catchall(z.looseObject({ updated_at_ms: z.number().int() }));
const inputAssignCustomerOfferingRequest = z.strictObject({
	offering_id: identifier.nullable(),
});
const inputGrantCustomerEntitlementRequest = z.strictObject({
	entitlement_id: identifier,
	expires_at: z.number().int(),
});
const inputRestorePurchaseByOrderIdRequest = z.strictObject({
	order_id: identifier,
});
const inputRevokeCustomerGrantedEntitlementRequest = z.strictObject({
	entitlement_id: identifier,
});
const inputTransferCustomerDataRequest = z.strictObject({
	target_customer_id: identifier,
	app_ids: z.array(z.string().min(1)).nullable().optional(),
});
const resultTransfer = z.looseObject({
	source_customer: resultCustomer.nullish(),
	target_customer: resultCustomer.nullish(),
});
const resultCustomerAlias = z.looseObject({
	object: z.string().nullish(),
	id: identifier.nullish(),
	created_at: numeric.nullish(),
});
const resultListCustomerAliases = z.looseObject({
	object: z.string().nullish(),
	items: z.array(resultCustomerAlias),
	next_page: z.string().nullable().nullish(),
	url: z.string().nullish(),
});
const resultListCustomerAttributes = z.looseObject({
	object: z.string().nullish(),
	items: z.array(resultCustomerAttribute),
	next_page: z.string().nullable().nullish(),
	url: z.string().nullish(),
});
const inputSetCustomerAttributesRequest = z.strictObject({
	attributes: z
		.array(
			z.strictObject({
				name: z.union([
					inputCustomerAttributeReservedName,
					inputCustomerAttributeCustomName,
				]),
				value: z.string().nullable(),
			}),
		)
		.min(1),
});
const resultDiscountPercentageVariant = z.looseObject({
	object: z.string().nullish(),
	id: identifier.nullish(),
	identifier: z.string().nullish(),
	customer_facing_name: z.string().nullish(),
	type: z.string().nullish(),
	duration_mode: z.string().nullish(),
	eligibility: z.string().nullish(),
	time_window: z.string().nullable().nullish(),
	disabled_at: numeric.nullable().nullish(),
	percentage: numeric.nullish(),
	created_at: numeric.nullish(),
	updated_at: numeric.nullish(),
});
const resultDiscountFixedAmountVariant = z.looseObject({
	object: z.string().nullish(),
	id: identifier.nullish(),
	identifier: z.string().nullish(),
	customer_facing_name: z.string().nullish(),
	type: z.string().nullish(),
	duration_mode: z.string().nullish(),
	eligibility: z.string().nullish(),
	time_window: z.string().nullable().nullish(),
	disabled_at: numeric.nullable().nullish(),
	fixed_amount: z.record(z.string(), numeric).nullish(),
	created_at: numeric.nullish(),
	updated_at: numeric.nullish(),
});
const resultDiscount = z.union([
	resultDiscountPercentageVariant,
	resultDiscountFixedAmountVariant,
]);
const resultListDiscounts = z.looseObject({
	object: z.string().nullish(),
	items: z.array(resultDiscount),
	next_page: z.string().nullable().nullish(),
	url: z.string().nullish(),
});
const inputCreateDiscountRequest = z.strictObject({
	identifier: z.string().min(1),
	customer_facing_name: z.string().min(1),
	type: z.enum(['percentage', 'fixed_amount']),
	percentage: z.number().int().optional(),
	fixed_amounts: z
		.record(
			z.string(),
			z.strictObject({ currency: z.string().min(1), amount: z.number() }),
		)
		.optional(),
	duration_mode: z.enum(['one_time', 'time_window', 'forever']),
	eligibility: z.enum([
		'everyone',
		'never_purchased',
		'never_subscribed',
		'never_subscribed_to_the_same_product',
	]),
	time_window: z.string().optional(),
	product_identifiers: z.array(z.string()).optional(),
});
const inputUpdateDiscountOfferRequest = z.strictObject({
	customer_facing_name: z.string().min(1).optional(),
	type: z.enum(['percentage', 'fixed_amount']).optional(),
	percentage: z.number().int().optional(),
	fixed_amounts: z
		.record(
			z.string(),
			z.strictObject({ currency: z.string().min(1), amount: z.number() }),
		)
		.optional(),
	duration_mode: z.enum(['one_time', 'time_window', 'forever']).optional(),
	eligibility: z
		.enum([
			'everyone',
			'never_purchased',
			'never_subscribed',
			'never_subscribed_to_the_same_product',
		])
		.optional(),
	time_window: z.string().optional(),
	product_identifiers: z.array(z.string()).optional(),
});
const resultDiscountCode = z.looseObject({
	object: z.string().nullish(),
	code: z.string().nullish(),
	created_at: numeric.nullish(),
});
const resultListDiscountCodes = z.looseObject({
	object: z.string().nullish(),
	items: z.array(resultDiscountCode),
	next_page: z.string().nullable().nullish(),
	url: z.string().nullish(),
});
const inputCreateDiscountCodesRequest = z.strictObject({
	codes: z.array(z.string().min(1)).min(1),
});
const resultDiscountCodes = z.array(resultDiscountCode);
const resultListEntitlements = z.looseObject({
	object: z.string().nullish(),
	items: z.array(resultEntitlement),
	next_page: z.string().nullable().nullish(),
	url: z.string().nullish(),
});
const inputCreateEntitlementRequest = z.strictObject({
	lookup_key: z.string().min(1),
	display_name: z.string().min(1),
});
const inputUpdateEntitlementRequest = z.strictObject({
	display_name: z.string().min(1),
});
const inputProductId = z.string().min(1);
const inputAttachProductsToEntitlementRequest = z.strictObject({
	product_ids: z.array(inputProductId),
});
const inputDetachProductsFromEntitlementRequest = z.strictObject({
	product_ids: z.array(inputProductId),
});
const resultProductsFromEntitlement = z.looseObject({
	object: z.string().nullish(),
	items: z.array(resultProduct),
	next_page: z.string().nullable().nullish(),
	url: z.string().nullish(),
});
const resultIAMReservedAttributeDefaults = z.looseObject({
	read_permission: z.string().nullable().nullish(),
	effective_read_permission: z.string().nullish(),
});
const resultIAMCustomAttributeDefaults = z.looseObject({
	read_permission: z.string().nullable().nullish(),
	effective_read_permission: z.string().nullish(),
	write_permission: z.string().nullable().nullish(),
	effective_write_permission: z.string().nullish(),
});
const resultIAMCustomAttributeOverride = z.looseObject({
	key: z.string().nullish(),
	read_permission: z.string().nullable().nullish(),
	effective_read_permission: z.string().nullish(),
	write_permission: z.string().nullable().nullish(),
	effective_write_permission: z.string().nullish(),
});
const resultIAMAttributePermissions = z.looseObject({
	object: z.string().nullish(),
	reserved_defaults: resultIAMReservedAttributeDefaults.nullish(),
	custom_defaults: resultIAMCustomAttributeDefaults.nullish(),
	custom_overrides: z.array(resultIAMCustomAttributeOverride).nullish(),
});
const inputUpdateIAMAttributePermissionsRequest = z.strictObject({
	reserved_defaults: z
		.strictObject({ read_permission: z.string().nullable() })
		.optional(),
	custom_defaults: z
		.strictObject({
			read_permission: z.string().nullable().optional(),
			write_permission: z.string().nullable().optional(),
		})
		.optional(),
	custom_overrides: z
		.array(
			z.strictObject({
				key: z.string(),
				read_permission: z.string().nullable().optional(),
				write_permission: z.string().nullable().optional(),
			}),
		)
		.min(1)
		.optional(),
});
const resultIAMEmailOtpAuthenticationMethod = z.looseObject({
	object: z.string().nullish(),
	id: identifier.nullish(),
	name: z.string().nullish(),
	created_at: numeric.nullish(),
	updated_at: numeric.nullish(),
	type: z.string().nullish(),
	sender_name: z.string().nullable().nullish(),
	reply_to_email: z.string().nullable().nullish(),
	code_expiration_minutes: numeric.nullish(),
});
const resultIAMMagicLinkAuthenticationMethod = z.looseObject({
	object: z.string().nullish(),
	id: identifier.nullish(),
	name: z.string().nullish(),
	created_at: numeric.nullish(),
	updated_at: numeric.nullish(),
	type: z.string().nullish(),
	sender_name: z.string().nullable().nullish(),
	reply_to_email: z.string().nullable().nullish(),
	magic_link_expiration_minutes: numeric.nullish(),
});
const resultIAMOidcAuthenticationMethod = z.looseObject({
	object: z.string().nullish(),
	id: identifier.nullish(),
	name: z.string().nullish(),
	created_at: numeric.nullish(),
	updated_at: numeric.nullish(),
	type: z.string().nullish(),
	issuer_url: z.string().nullish(),
	client_id: identifier.nullable().nullish(),
	has_client_secret: z.boolean().nullish(),
	oidc_configuration_url: z.string().nullish(),
	jwks_url: z.string().nullish(),
	token_endpoint: z.string().nullable().nullish(),
	authorization_endpoint: z.string().nullable().nullish(),
	requested_scopes: z.array(z.string()).nullish(),
	app_user_id_claim: z.string().nullable().nullish(),
	authorization_params: z.record(z.string(), z.string()).nullish(),
	id_token_iat_freshness_seconds: numeric.nullable().nullish(),
});
const resultIAMGoogleAuthenticationMethod = z.looseObject({
	object: z.string().nullish(),
	id: identifier.nullish(),
	name: z.string().nullish(),
	created_at: numeric.nullish(),
	updated_at: numeric.nullish(),
	type: z.string().nullish(),
	client_id: identifier.nullish(),
	id_token_iat_freshness_seconds: numeric.nullable().nullish(),
});
const resultIAMAppleAuthenticationMethod = z.looseObject({
	object: z.string().nullish(),
	id: identifier.nullish(),
	name: z.string().nullish(),
	created_at: numeric.nullish(),
	updated_at: numeric.nullish(),
	type: z.string().nullish(),
	app_ids: z.array(z.string()).nullable().nullish(),
	primary_app_id: identifier.nullable().nullish(),
	services_id: identifier.nullable().nullish(),
	id_token_iat_freshness_seconds: numeric.nullable().nullish(),
});
const resultIAMFacebookAuthenticationMethod = z.looseObject({
	object: z.string().nullish(),
	id: identifier.nullish(),
	name: z.string().nullish(),
	created_at: numeric.nullish(),
	updated_at: numeric.nullish(),
	type: z.string().nullish(),
	facebook_app_id: identifier.nullish(),
	has_app_secret: z.boolean().nullish(),
	id_token_iat_freshness_seconds: numeric.nullable().nullish(),
});
const resultIAMFirebaseAuthenticationMethod = z.looseObject({
	object: z.string().nullish(),
	id: identifier.nullish(),
	name: z.string().nullish(),
	created_at: numeric.nullish(),
	updated_at: numeric.nullish(),
	type: z.string().nullish(),
	firebase_project_id: identifier.nullish(),
	auth_domain: z.string().nullish(),
});
const resultIAMAuthenticationMethod = z.union([
	resultIAMEmailOtpAuthenticationMethod,
	resultIAMMagicLinkAuthenticationMethod,
	resultIAMOidcAuthenticationMethod,
	resultIAMGoogleAuthenticationMethod,
	resultIAMAppleAuthenticationMethod,
	resultIAMFacebookAuthenticationMethod,
	resultIAMFirebaseAuthenticationMethod,
]);
const resultListIAMAuthenticationMethods = z.looseObject({
	object: z.string().nullish(),
	items: z.array(resultIAMAuthenticationMethod),
	next_page: z.string().nullable().nullish(),
	url: z.string().nullish(),
});
const inputCreateIAMEmailOtpAuthenticationMethodRequest = z.strictObject({
	name: z.string().min(1),
	type: z.enum(['email_otp']),
	sender_name: z.string().min(1).nullable().optional(),
	reply_to_email: z.string().nullable().optional(),
	code_expiration_minutes: z.number().int().nullable().optional(),
});
const inputCreateIAMMagicLinkAuthenticationMethodRequest = z.strictObject({
	name: z.string().min(1),
	type: z.enum(['magic_link']),
	sender_name: z.string().min(1).nullable().optional(),
	reply_to_email: z.string().nullable().optional(),
	magic_link_expiration_minutes: z.number().int().nullable().optional(),
});
const inputCreateIAMOidcAuthenticationMethodRequest = z.strictObject({
	name: z.string().min(1),
	type: z.enum(['oidc']),
	issuer_url: z.string().min(1),
	client_id: identifier.nullable().optional(),
	client_secret: z.string().nullable().optional(),
	requested_scopes: z.array(z.string().min(1)).nullable().optional(),
	app_user_id_claim: z.string().nullable().optional(),
	authorization_params: z
		.union([z.record(z.string(), z.string()), z.null()])
		.optional(),
	id_token_iat_freshness_seconds: z.number().int().nullable().optional(),
});
const inputCreateIAMGoogleAuthenticationMethodRequest = z.strictObject({
	name: z.string().min(1),
	type: z.enum(['google']),
	client_id: identifier,
	id_token_iat_freshness_seconds: z.number().int().nullable().optional(),
});
const inputCreateIAMAppleAuthenticationMethodRequest = z.strictObject({
	name: z.string().min(1),
	type: z.enum(['apple']),
	app_ids: z.array(z.string().min(1)).nullable().optional(),
	primary_app_id: identifier.nullable().optional(),
	services_id: identifier.nullable().optional(),
	id_token_iat_freshness_seconds: z.number().int().nullable().optional(),
});
const inputCreateIAMFacebookAuthenticationMethodRequest = z.strictObject({
	name: z.string().min(1),
	type: z.enum(['facebook']),
	facebook_app_id: identifier,
	app_secret: z.string().min(1).nullable().optional(),
	id_token_iat_freshness_seconds: z.number().int().nullable().optional(),
});
const inputCreateIAMFirebaseAuthenticationMethodRequest = z.strictObject({
	name: z.string().min(1),
	type: z.enum(['firebase']),
	firebase_project_id: identifier,
	api_key: z.string().min(1),
	auth_domain: z.string().min(1),
});
const inputCreateIAMAuthenticationMethodRequest = z.union([
	inputCreateIAMEmailOtpAuthenticationMethodRequest,
	inputCreateIAMMagicLinkAuthenticationMethodRequest,
	inputCreateIAMOidcAuthenticationMethodRequest,
	inputCreateIAMGoogleAuthenticationMethodRequest,
	inputCreateIAMAppleAuthenticationMethodRequest,
	inputCreateIAMFacebookAuthenticationMethodRequest,
	inputCreateIAMFirebaseAuthenticationMethodRequest,
]);
const inputUpdateIAMAuthenticationMethodRequest = z.strictObject({
	name: z.string().min(1).optional(),
	sender_name: z.string().min(1).nullable().optional(),
	reply_to_email: z.string().nullable().optional(),
	code_expiration_minutes: z.number().int().nullable().optional(),
	magic_link_expiration_minutes: z.number().int().nullable().optional(),
	issuer_url: z.string().min(1).optional(),
	client_id: identifier.nullable().optional(),
	client_secret: z.string().nullable().optional(),
	requested_scopes: z.array(z.string().min(1)).nullable().optional(),
	app_user_id_claim: z.string().nullable().optional(),
	authorization_params: z
		.union([z.record(z.string(), z.string()), z.null()])
		.optional(),
	id_token_iat_freshness_seconds: z.number().int().nullable().optional(),
	app_ids: z.array(z.string().min(1)).nullable().optional(),
	primary_app_id: identifier.nullable().optional(),
	services_id: identifier.nullable().optional(),
	facebook_app_id: identifier.optional(),
	app_secret: z.string().min(1).nullable().optional(),
	firebase_project_id: identifier.optional(),
	api_key: z.string().min(1).optional(),
	auth_domain: z.string().min(1).optional(),
});
const resultIAMSettings = z.looseObject({
	object: z.string().nullish(),
	migration_mode: z.string().nullable().nullish(),
	effective_migration_mode: z.string().nullish(),
	anonymous_migration_mode: z.string().nullish(),
	sdk_virtual_currency_spend_enabled: z.boolean().nullish(),
	signing_algorithm: z.string().nullable().nullish(),
	default_signing_algorithm: z.string().nullish(),
});
const inputUpdateIAMSettingsRequest = z.strictObject({
	migration_mode: z.enum(['dual', 'protected', 'authenticat_only']).optional(),
	anonymous_migration_mode: z
		.enum(['disabled', 'rc_prefix', 'custom'])
		.optional(),
	sdk_virtual_currency_spend_enabled: z.boolean().optional(),
	signing_algorithm: z.enum(['default', 'RS256', 'ES256', 'ES384']).optional(),
});
const resultWebhookIntegration = z.looseObject({
	object: z.string().nullish(),
	id: identifier.nullish(),
	project_id: identifier.nullish(),
	name: z.string().nullish(),
	url: z.string().nullish(),
	environment: z.string().nullable().nullish(),
	event_types: z.array(z.string()).nullable().nullish(),
	app_id: identifier.nullable().nullish(),
	status: z.string().nullish(),
	created_at: numeric.nullish(),
});
const resultListWebhookIntegrations = z.looseObject({
	object: z.string().nullish(),
	items: z.array(resultWebhookIntegration),
	next_page: z.string().nullable().nullish(),
	url: z.string().nullish(),
});
const inputWebhookEventType = z.enum([
	'initial_purchase',
	'renewal',
	'product_change',
	'cancellation',
	'billing_issue',
	'non_renewing_purchase',
	'uncancellation',
	'transfer',
	'subscription_paused',
	'expiration',
	'subscription_extended',
	'invoice_issuance',
	'temporary_entitlement_grant',
	'refund_reversed',
	'virtual_currency_transaction',
	'purchase_redeemed',
	'experiment_exposure',
]);
const inputCreateWebhookIntegrationInput = z.strictObject({
	name: z.string().min(1),
	url: z.string(),
	authorization_header: z.string().nullable().optional(),
	environment: z.string().nullable().optional(),
	event_types: z.array(inputWebhookEventType).min(1).nullable().optional(),
	app_id: identifier.nullable().optional(),
	status: z.enum(['active', 'disabled']).optional(),
});
const inputUpdateWebhookIntegrationInput = z.strictObject({
	name: z.string().min(1).optional(),
	url: z.string().optional(),
	authorization_header: z.string().nullable().optional(),
	environment: z.string().nullable().optional(),
	event_types: z.array(inputWebhookEventType).min(1).nullable().optional(),
	app_id: identifier.nullable().optional(),
	status: z.enum(['active', 'disabled']).optional(),
});
const resultInvoiceLineItem = z.looseObject({
	object: z.string().nullish(),
	product_identifier: identifier.nullish(),
	product_display_name: z.string().nullable().nullish(),
	product_duration: z.string().nullable().nullish(),
	quantity: numeric.nullish(),
	unit_amount: resultMonetaryAmount.nullish(),
});
const resultInvoice = z.looseObject({
	object: z.string().nullish(),
	id: identifier.nullish(),
	total_amount: resultMonetaryAmount.nullish(),
	line_items: z.array(resultInvoiceLineItem).nullish(),
	issued_at: numeric.nullish(),
	paid_at: numeric.nullable().nullish(),
	invoice_url: z.string().nullable().nullish(),
});
const resultListCustomerInvoices = z.looseObject({
	object: z.string().nullish(),
	items: z.array(resultInvoice),
	next_page: z.string().nullable().nullish(),
	url: z.string().nullish(),
});
const resultOfferingMetadata = z.record(z.string(), z.json()).nullable();
const resultEligibilityCriteria = z.string();
const resultPackageProductAssociation = z.looseObject({
	product: resultProduct.nullish(),
	eligibility_criteria: resultEligibilityCriteria.nullish(),
});
const resultPackage = z.looseObject({
	object: z.string().nullish(),
	id: identifier.nullish(),
	lookup_key: z.string().nullish(),
	display_name: z.string().nullish(),
	position: numeric.nullable().nullish(),
	created_at: numeric.nullish(),
	products: z
		.looseObject({
			object: z.string().nullish(),
			items: z.array(resultPackageProductAssociation),
			next_page: z.string().nullable().nullish(),
			url: z.string().nullish(),
		})
		.nullish(),
});
const resultOffering = z.looseObject({
	state: z.string().nullish(),
	object: z.string().nullish(),
	id: identifier.nullish(),
	lookup_key: z.string().nullish(),
	display_name: z.string().nullish(),
	is_current: z.boolean().nullish(),
	created_at: numeric.nullish(),
	project_id: identifier.nullish(),
	paywall_id: identifier.nullable().nullish(),
	default_flow_id: identifier.nullable().nullish(),
	metadata: resultOfferingMetadata.nullish(),
	packages: z
		.looseObject({
			object: z.string().nullish(),
			items: z.array(resultPackage),
			next_page: z.string().nullable().nullish(),
			url: z.string().nullish(),
		})
		.nullable()
		.nullish(),
});
const resultListOfferings = z.looseObject({
	object: z.string().nullish(),
	items: z.array(resultOffering),
	next_page: z.string().nullable().nullish(),
	url: z.string().nullish(),
});
const inputOfferingMetadata = z.record(z.string(), z.json()).nullable();
const inputCreateOfferingRequest = z.strictObject({
	lookup_key: z.string().min(1),
	display_name: z.string().min(1),
	metadata: inputOfferingMetadata.optional(),
});
const inputUpdateOfferingRequest = z.strictObject({
	display_name: z.string().min(1).optional(),
	is_current: z.boolean().optional(),
	metadata: inputOfferingMetadata.optional(),
});
const inputUnarchiveOfferingRequest = z.strictObject({
	unarchive_referenced_entities: z.boolean().optional(),
});
const resultListPackages = z.looseObject({
	object: z.string().nullish(),
	items: z.array(resultPackage),
	next_page: z.string().nullable().nullish(),
	url: z.string().nullish(),
});
const inputCreatePackagesRequest = z.strictObject({
	lookup_key: z.string().min(1),
	display_name: z.string().min(1),
	position: z.number().int().optional(),
});
const inputUpdatePackageRequest = z.strictObject({
	display_name: z.string().min(1).optional(),
	position: z.number().int().optional(),
});
const inputEligibilityCriteria = z.enum([
	'all',
	'google_sdk_lt_6',
	'google_sdk_ge_6',
]);
const inputPackageProductIDAssociation = z.strictObject({
	product_id: identifier,
	eligibility_criteria: inputEligibilityCriteria,
});
const inputAttachProductsToPackageRequest = z.strictObject({
	products: z.array(inputPackageProductIDAssociation),
});
const inputDetachProductsFromPackageRequest = z.strictObject({
	product_ids: z.array(inputProductId),
});
const resultProductsFromPackage = z.looseObject({
	object: z.string().nullish(),
	items: z.array(resultPackageProductAssociation),
	next_page: z.string().nullable().nullish(),
	url: z.string().nullish(),
});
const resultFont = z.looseObject({
	object: z.string().nullish(),
	id: identifier.nullish(),
	name: z.string().nullish(),
	family_name: z.string().nullish(),
	style: z.string().nullish(),
	weight: numeric.nullish(),
	url: z.string().nullish(),
	font_key: z.string().nullish(),
});
const resultListFonts = z.looseObject({
	object: z.string().nullish(),
	items: z.array(resultFont),
	next_page: z.string().nullable().nullish(),
	url: z.string().nullish(),
});
const inputCreateFontRequest = z.strictObject({
	filename: z.string().min(1),
	content_type: z.enum(['font/ttf', 'font/otf']),
	file_data_base64: z.string().min(1),
});
const resultMediaAssetFormat = z.looseObject({
	object: z.string().nullish(),
	object_name: z.string().nullish(),
	size: numeric.nullish(),
	width: numeric.nullable().nullish(),
	height: numeric.nullable().nullish(),
});
const resultMediaAsset = z.looseObject({
	object: z.string().nullish(),
	id: identifier.nullish(),
	object_name: z.string().nullish(),
	original_name: z.string().nullish(),
	original_size: numeric.nullish(),
	original_width: numeric.nullable().nullish(),
	original_height: numeric.nullable().nullish(),
	formats: z
		.union([z.record(z.string(), resultMediaAssetFormat), z.null()])
		.nullish(),
	alt_text: z.string().nullable().nullish(),
	is_decorative: z.boolean().nullish(),
	asset_base_url: z.string().nullable().nullish(),
	asset_type: z.string().nullish(),
	video_metadata: z.record(z.string(), z.json()).nullable().nullish(),
	transcoding_status: z.string().nullable().nullish(),
});
const resultListMediaAssets = z.looseObject({
	object: z.string().nullish(),
	items: z.array(resultMediaAsset),
	next_page: z.string().nullable().nullish(),
	url: z.string().nullish(),
});
const inputCreateMediaAssetRequest = z.strictObject({
	filename: z.string().min(1),
	content_type: z.enum([
		'image/jpeg',
		'image/png',
		'image/avif',
		'image/heic',
		'image/heif',
		'image/webp',
	]),
	file_data_base64: z.string().min(1),
});
const inputAttachOfferingToPaywallRequest = z.strictObject({
	offering_id: identifier,
});
const resultStateDeclarationBooleanVariant = z.looseObject({
	type: z.string().nullish(),
	default: z.boolean().nullish(),
});
const resultStateDeclarationIntegerVariant = z.looseObject({
	type: z.string().nullish(),
	default: numeric.nullish(),
});
const resultStateDeclarationDoubleVariant = z.looseObject({
	type: z.string().nullish(),
	default: numeric.nullish(),
});
const resultStateDeclarationStringVariant = z.looseObject({
	type: z.string().nullish(),
	default: z.string().nullish(),
});
const resultStateDeclaration = z.union([
	resultStateDeclarationBooleanVariant,
	resultStateDeclarationIntegerVariant,
	resultStateDeclarationDoubleVariant,
	resultStateDeclarationStringVariant,
]);
const resultPaywallComponentsVersion = z
	.looseObject({
		revision: numeric.nullable().nullish(),
		components_config: z.record(z.string(), z.json()).nullable().nullish(),
		default_locale: z.string().nullable().nullish(),
		components_localizations: z
			.record(z.string(), z.record(z.string(), z.json()))
			.nullish(),
		automatically_scale_font_size: z.boolean().nullish(),
		state_declarations: z
			.union([z.record(z.string(), resultStateDeclaration), z.null()])
			.nullish(),
		fonts: z.record(z.string(), z.json()).nullable().nullish(),
	})
	.nullable();
const resultPaywallComponents = z.looseObject({
	published: resultPaywallComponentsVersion.nullish(),
	draft: resultPaywallComponentsVersion.nullish(),
});
const resultPaywall = z.looseObject({
	object: z.string().nullish(),
	id: identifier.nullish(),
	name: z.string().nullable().nullish(),
	offering_id: identifier.nullable().nullish(),
	created_at: numeric.nullish(),
	published_at: numeric.nullable().nullish(),
	automatically_scale_font_size: z.boolean().nullish(),
	revision: numeric.nullish(),
	offering: resultOffering.nullish(),
	components: resultPaywallComponents.nullish(),
});
const inputDuplicatePaywallRequest = z.strictObject({
	name: z.string().min(1).optional(),
	source_version: z.enum(['draft', 'published']).optional(),
	offering: z
		.strictObject({
			lookup_key: z.string().min(1),
			display_name: z.string().min(1),
		})
		.optional(),
});
const inputCreatePaywallVersionRequest = z.strictObject({
	name: z.string().min(1),
});
const resultPaywallVersion = z.looseObject({
	object: z.string().nullish(),
	id: identifier.nullish(),
	name: z.string().nullish(),
	revision: numeric.nullish(),
	created_at: numeric.nullish(),
	components_config: z.record(z.string(), z.json()).nullable().nullish(),
	components_localizations: z
		.union([z.record(z.string(), z.record(z.string(), z.json())), z.null()])
		.nullish(),
	default_locale: z.string().nullable().nullish(),
	automatically_scale_font_size: z.boolean().nullish(),
	exit_offers: z.record(z.string(), z.json()).nullable().nullish(),
	state_declarations: z
		.union([z.record(z.string(), resultStateDeclaration), z.null()])
		.nullish(),
	play_store_product_change_mode: z
		.record(z.string(), z.json())
		.nullable()
		.nullish(),
});
const resultListPaywalls = z.looseObject({
	object: z.string().nullish(),
	items: z.array(resultPaywall),
	next_page: z.string().nullable().nullish(),
	url: z.string().nullish(),
});
const inputPaywallDraftCreate = z.strictObject({
	offering_id: identifier.nullable().optional(),
	name: z.string().min(1).nullable().optional(),
	components_config: z.record(z.string(), z.json()),
	components_localizations: z.record(
		z.string(),
		z.record(z.string(), z.json()),
	),
	default_locale: z.string().min(1).optional(),
	automatically_scale_font_size: z.boolean().optional(),
});
const inputCreatePaywallRequest = z.union([
	z.strictObject({
		offering_id: identifier,
		automatically_scale_font_size: z.boolean().optional(),
	}),
	inputPaywallDraftCreate,
]);
const inputStateDeclarationInputBooleanVariant = z.strictObject({
	type: z.enum(['boolean']),
	default: z.boolean(),
});
const inputStateDeclarationInputIntegerVariant = z.strictObject({
	type: z.enum(['integer']),
	default: z.number().int(),
});
const inputStateDeclarationInputDoubleVariant = z.strictObject({
	type: z.enum(['double']),
	default: z.number(),
});
const inputStateDeclarationInputStringVariant = z.strictObject({
	type: z.enum(['string']),
	default: z.string(),
});
const inputStateDeclarationInput = z.union([
	inputStateDeclarationInputBooleanVariant,
	inputStateDeclarationInputIntegerVariant,
	inputStateDeclarationInputDoubleVariant,
	inputStateDeclarationInputStringVariant,
]);
const inputPaywallDraftUpdate = z.strictObject({
	revision: z.number().int(),
	components_config: z.record(z.string(), z.json()).optional(),
	components_localizations: z
		.record(z.string(), z.record(z.string(), z.json()))
		.optional(),
	default_locale: z.string().min(1).optional(),
	offering_id: identifier.nullable().optional(),
	name: z.string().min(1).nullable().optional(),
	automatically_scale_font_size: z.boolean().optional(),
	exit_offers: z.record(z.string(), z.json()).nullable().optional(),
	state_declarations: z
		.union([z.record(z.string(), inputStateDeclarationInput), z.null()])
		.optional(),
	play_store_product_change_mode: z
		.record(z.string(), z.json())
		.nullable()
		.optional(),
});
const resultListProducts = z.looseObject({
	object: z.string().nullish(),
	items: z.array(resultProduct),
	next_page: z.string().nullable().nullish(),
	url: z.string().nullish(),
});
const inputProductType = z.enum([
	'subscription',
	'one_time',
	'consumable',
	'non_consumable',
	'non_renewing_subscription',
]);
const inputDuration = z.enum(['P1W', 'P1M', 'P2M', 'P3M', 'P6M', 'P1Y']);
const inputProductSubscriptionInput = z
	.strictObject({ duration: inputDuration })
	.nullable();
const inputCreateProductRequest = z.strictObject({
	store_identifier: identifier,
	price_identifier: identifier.nullable().optional(),
	app_id: identifier,
	type: inputProductType,
	display_name: z.string().min(1).nullable().optional(),
	subscription: inputProductSubscriptionInput.optional(),
	title: z.string().min(1).nullable().optional(),
});
const inputUpdateProductRequest = z.strictObject({
	display_name: z.string().optional(),
	type: inputProductType.optional(),
});
const inputCreateAppStoreConnectSubscriptionInput = z.strictObject({
	duration: z.enum([
		'ONE_WEEK',
		'ONE_MONTH',
		'TWO_MONTHS',
		'THREE_MONTHS',
		'SIX_MONTHS',
		'ONE_YEAR',
	]),
	subscription_group_name: z.string().min(1),
	subscription_group_id: identifier.nullable().optional(),
});
const inputCreateAppStoreConnectInAppPurchaseInput = z.record(
	z.string(),
	z.json(),
);
const inputCreateProductInStoreRequest = z.strictObject({
	store_information: z
		.union([
			inputCreateAppStoreConnectSubscriptionInput,
			inputCreateAppStoreConnectInAppPurchaseInput,
		])
		.optional(),
});
const resultStoreProduct = z.looseObject({
	object: z.string().nullish(),
	id: identifier.nullish(),
	name: z.string().nullable().nullish(),
	product_identifier: identifier.nullish(),
});
const resultStoreProductCreation = z.looseObject({
	created_product: resultStoreProduct.nullish(),
});
const resultProject = z.looseObject({
	object: z.string().nullish(),
	id: identifier.nullish(),
	name: z.string().nullish(),
	created_at: numeric.nullish(),
	icon_url: z.string().nullable().nullish(),
	icon_url_large: z.string().nullable().nullish(),
});
const resultListProjects = z.looseObject({
	object: z.string().nullish(),
	items: z.array(resultProject),
	next_page: z.string().nullable().nullish(),
	url: z.string().nullish(),
});
const inputProjectCreate = z.strictObject({
	name: z.string().min(1),
	organization_id: identifier.nullable().optional(),
});
const resultCustomerCenterFeedbackSurveyOption = z.looseObject({
	id: identifier.nullish(),
	title_key: z.string().nullish(),
	promotional_offer_key: z.string().nullable().nullish(),
});
const resultCustomerCenterFeedbackSurvey = z.looseObject({
	title_key: z.string().nullish(),
	options: z.array(resultCustomerCenterFeedbackSurveyOption).nullish(),
});
const resultCustomerCenterMissingPurchasePath = z.looseObject({
	id: identifier.nullish(),
	type: z.string().nullish(),
	title_key: z.string().nullish(),
	preliminary_action: z.string().nullable().nullish(),
	promotional_offer_key: z.string().nullable().nullish(),
	feedback_survey: z
		.union([resultCustomerCenterFeedbackSurvey, z.null()])
		.nullish(),
});
const resultCustomerCenterRefundRequestPath = z.looseObject({
	id: identifier.nullish(),
	type: z.string().nullish(),
	title_key: z.string().nullish(),
	preliminary_action: z.string().nullable().nullish(),
	promotional_offer_key: z.string().nullable().nullish(),
	feedback_survey: z
		.union([resultCustomerCenterFeedbackSurvey, z.null()])
		.nullish(),
	refund_window: z.string().nullish(),
});
const resultCustomerCenterChangePlansPath = z.looseObject({
	id: identifier.nullish(),
	type: z.string().nullish(),
	title_key: z.string().nullish(),
	preliminary_action: z.string().nullable().nullish(),
	promotional_offer_key: z.string().nullable().nullish(),
	feedback_survey: z
		.union([resultCustomerCenterFeedbackSurvey, z.null()])
		.nullish(),
});
const resultCustomerCenterCancelPath = z.looseObject({
	id: identifier.nullish(),
	type: z.string().nullish(),
	title_key: z.string().nullish(),
	preliminary_action: z.string().nullable().nullish(),
	promotional_offer_key: z.string().nullable().nullish(),
	feedback_survey: z
		.union([resultCustomerCenterFeedbackSurvey, z.null()])
		.nullish(),
});
const resultCustomerCenterCustomUrlPath = z.looseObject({
	id: identifier.nullish(),
	type: z.string().nullish(),
	title_key: z.string().nullish(),
	preliminary_action: z.string().nullable().nullish(),
	promotional_offer_key: z.string().nullable().nullish(),
	feedback_survey: z
		.union([resultCustomerCenterFeedbackSurvey, z.null()])
		.nullish(),
	url_key: z.string().nullish(),
	open_method: z.string().nullish(),
});
const resultCustomerCenterCustomActionPath = z.looseObject({
	id: identifier.nullish(),
	type: z.string().nullish(),
	title_key: z.string().nullish(),
	preliminary_action: z.string().nullable().nullish(),
	promotional_offer_key: z.string().nullable().nullish(),
	feedback_survey: z
		.union([resultCustomerCenterFeedbackSurvey, z.null()])
		.nullish(),
	action_identifier: identifier.nullish(),
});
const resultCustomerCenterManagementPath = z.union([
	resultCustomerCenterMissingPurchasePath,
	resultCustomerCenterRefundRequestPath,
	resultCustomerCenterChangePlansPath,
	resultCustomerCenterCancelPath,
	resultCustomerCenterCustomUrlPath,
	resultCustomerCenterCustomActionPath,
]);
const resultCustomerCenterManagementScreen = z.looseObject({
	type: z.string().nullish(),
	title_key: z.string().nullish(),
	paths: z.array(resultCustomerCenterManagementPath).nullish(),
});
const resultCustomerCenterNoActivePath = z.union([
	resultCustomerCenterMissingPurchasePath,
	resultCustomerCenterCustomUrlPath,
	resultCustomerCenterCustomActionPath,
]);
const resultCustomerCenterScreenOffering = z.looseObject({
	type: z.string().nullish(),
	offering_id: identifier.nullable().nullish(),
});
const resultCustomerCenterNoActiveScreen = z.looseObject({
	type: z.string().nullish(),
	title_key: z.string().nullish(),
	subtitle_key: z.string().nullish(),
	paths: z.array(resultCustomerCenterNoActivePath).nullish(),
	offering: z.union([resultCustomerCenterScreenOffering, z.null()]).nullish(),
});
const resultCustomerCenterScreens = z.looseObject({
	MANAGEMENT: resultCustomerCenterManagementScreen.nullish(),
	NO_ACTIVE: resultCustomerCenterNoActiveScreen.nullish(),
});
const resultCustomerCenterTheme = z.looseObject({
	accent_color: z.string().nullable().nullish(),
	background_color: z.string().nullable().nullish(),
	button_background_color: z.string().nullable().nullish(),
	button_text_color: z.string().nullable().nullish(),
	text_color: z.string().nullable().nullish(),
});
const resultCustomerCenterAppearance = z.looseObject({
	light: resultCustomerCenterTheme.nullish(),
	dark: resultCustomerCenterTheme.nullish(),
});
const resultCustomerCenterLocalization = z.looseObject({
	default: z.string().nullish(),
	supported: z.array(z.string()).nullish(),
	localized_strings: z
		.record(z.string(), z.record(z.string(), z.string()))
		.nullish(),
});
const resultCustomerCenterPromotionalOfferEligibility = z.looseObject({
	amount_in_seconds: numeric.nullish(),
	comparison: z.string().nullish(),
	condition_type: z.string().nullish(),
});
const resultCustomerCenterPromotionalOfferProductMapping = z.looseObject({
	app_id: identifier.nullish(),
	product_id: identifier.nullish(),
	store_offer_identifier: identifier.nullish(),
});
const resultCustomerCenterCrossProductPromotion = z.looseObject({
	app_id: identifier.nullish(),
	origin_product_id: identifier.nullish(),
	target_product_id: identifier.nullish(),
	store_offer_identifier: identifier.nullish(),
});
const resultCustomerCenterPromotionalOffer = z.looseObject({
	title_key: z.string().nullish(),
	subtitle_key: z.string().nullish(),
	eligibility: z
		.array(resultCustomerCenterPromotionalOfferEligibility)
		.nullish(),
	ios_offer_id: identifier.nullable().nullish(),
	product_mapping: z
		.array(resultCustomerCenterPromotionalOfferProductMapping)
		.nullish(),
	cross_product_promotions: z
		.array(resultCustomerCenterCrossProductPromotion)
		.nullish(),
});
const resultCustomerCenterSupportCustomerDetails = z.looseObject({
	app_user_id: z.boolean().nullish(),
	country: z.boolean().nullish(),
	total_spent: z.boolean().nullish(),
	user_since: z.boolean().nullish(),
	last_seen_app_version: z.boolean().nullish(),
	last_opened: z.boolean().nullish(),
	active_entitlements: z.boolean().nullish(),
	email: z.boolean().nullish(),
	ip: z.boolean().nullish(),
	att_consent: z.boolean().nullish(),
	idfa: z.boolean().nullish(),
	idfv: z.boolean().nullish(),
	facebook_anon_id: z.boolean().nullish(),
	device_version: z.boolean().nullish(),
});
const resultCustomerCenterSupportTickets = z.looseObject({
	allow_creation: z.boolean().nullish(),
	customer_type: z.string().nullish(),
	customer_details: resultCustomerCenterSupportCustomerDetails.nullish(),
});
const resultCustomerCenterSupport = z.looseObject({
	email: z.string().nullish(),
	support_tickets: resultCustomerCenterSupportTickets.nullish(),
	should_warn_customer_to_update: z.boolean().nullish(),
	display_purchase_history_link: z.boolean().nullish(),
	display_user_details_section: z.boolean().nullish(),
	display_virtual_currencies: z.boolean().nullish(),
});
const resultCustomerCenterChangePlansProduct = z.looseObject({
	product_id: identifier.nullish(),
	selected: z.boolean().nullish(),
});
const resultCustomerCenterChangePlansGroup = z.looseObject({
	group_id: identifier.nullish(),
	group_name: z.string().nullish(),
	products: z.array(resultCustomerCenterChangePlansProduct).nullish(),
});
const resultCustomerCenter = z.looseObject({
	object: z.string().nullish(),
	screens: resultCustomerCenterScreens.nullish(),
	appearance: resultCustomerCenterAppearance.nullish(),
	localization: resultCustomerCenterLocalization.nullish(),
	promotional_offers: z
		.record(z.string(), resultCustomerCenterPromotionalOffer)
		.nullish(),
	support: resultCustomerCenterSupport.nullish(),
	change_plans: z.array(resultCustomerCenterChangePlansGroup).nullish(),
});
const inputCustomerCenterFeedbackSurveyOption = z.strictObject({
	id: identifier,
	title_key: z.string(),
	promotional_offer_key: z.string().nullable().optional(),
});
const inputCustomerCenterFeedbackSurvey = z.strictObject({
	title_key: z.string(),
	options: z.array(inputCustomerCenterFeedbackSurveyOption).min(1),
});
const inputCustomerCenterMissingPurchasePath = z.strictObject({
	id: identifier,
	type: z.enum(['MISSING_PURCHASE']),
	title_key: z.string(),
	preliminary_action: z.string().nullable().optional(),
	promotional_offer_key: z.string().nullable().optional(),
	feedback_survey: z
		.union([inputCustomerCenterFeedbackSurvey, z.null()])
		.optional(),
});
const inputCustomerCenterRefundRequestPath = z.strictObject({
	id: identifier,
	type: z.enum(['REFUND_REQUEST']),
	title_key: z.string(),
	preliminary_action: z.string().nullable().optional(),
	promotional_offer_key: z.string().nullable().optional(),
	feedback_survey: z
		.union([inputCustomerCenterFeedbackSurvey, z.null()])
		.optional(),
	refund_window: z.enum(['forever', 'P1W', 'P2W', 'P1M', 'P90D']).optional(),
});
const inputCustomerCenterChangePlansPath = z.strictObject({
	id: identifier,
	type: z.enum(['CHANGE_PLANS']),
	title_key: z.string(),
	preliminary_action: z.string().nullable().optional(),
	promotional_offer_key: z.string().nullable().optional(),
	feedback_survey: z
		.union([inputCustomerCenterFeedbackSurvey, z.null()])
		.optional(),
});
const inputCustomerCenterCancelPath = z.strictObject({
	id: identifier,
	type: z.enum(['CANCEL']),
	title_key: z.string(),
	preliminary_action: z.string().nullable().optional(),
	promotional_offer_key: z.string().nullable().optional(),
	feedback_survey: z
		.union([inputCustomerCenterFeedbackSurvey, z.null()])
		.optional(),
});
const inputCustomerCenterCustomUrlPath = z.strictObject({
	id: identifier,
	type: z.enum(['CUSTOM_URL']),
	title_key: z.string(),
	preliminary_action: z.string().nullable().optional(),
	promotional_offer_key: z.string().nullable().optional(),
	feedback_survey: z
		.union([inputCustomerCenterFeedbackSurvey, z.null()])
		.optional(),
	url_key: z.string(),
	open_method: z.enum(['IN_APP', 'EXTERNAL']),
});
const inputCustomerCenterCustomActionPath = z.strictObject({
	id: identifier,
	type: z.enum(['CUSTOM_ACTION']),
	title_key: z.string(),
	preliminary_action: z.string().nullable().optional(),
	promotional_offer_key: z.string().nullable().optional(),
	feedback_survey: z
		.union([inputCustomerCenterFeedbackSurvey, z.null()])
		.optional(),
	action_identifier: identifier,
});
const inputCustomerCenterManagementPath = z.union([
	inputCustomerCenterMissingPurchasePath,
	inputCustomerCenterRefundRequestPath,
	inputCustomerCenterChangePlansPath,
	inputCustomerCenterCancelPath,
	inputCustomerCenterCustomUrlPath,
	inputCustomerCenterCustomActionPath,
]);
const inputCustomerCenterManagementScreen = z.strictObject({
	type: z.enum(['MANAGEMENT']),
	title_key: z.string(),
	paths: z.array(inputCustomerCenterManagementPath),
});
const inputCustomerCenterNoActivePath = z.union([
	inputCustomerCenterMissingPurchasePath,
	inputCustomerCenterCustomUrlPath,
	inputCustomerCenterCustomActionPath,
]);
const inputCustomerCenterScreenOffering = z.strictObject({
	type: z.enum(['CURRENT', 'SPECIFIC']),
	offering_id: identifier.nullable().optional(),
});
const inputCustomerCenterNoActiveScreen = z.strictObject({
	type: z.enum(['NO_ACTIVE']),
	title_key: z.string(),
	subtitle_key: z.string(),
	paths: z.array(inputCustomerCenterNoActivePath),
	offering: z.union([inputCustomerCenterScreenOffering, z.null()]).optional(),
});
const inputCustomerCenterScreens = z.strictObject({
	MANAGEMENT: inputCustomerCenterManagementScreen,
	NO_ACTIVE: inputCustomerCenterNoActiveScreen,
});
const inputCustomerCenterTheme = z.strictObject({
	accent_color: z.string().nullable().optional(),
	background_color: z.string().nullable().optional(),
	button_background_color: z.string().nullable().optional(),
	button_text_color: z.string().nullable().optional(),
	text_color: z.string().nullable().optional(),
});
const inputCustomerCenterAppearance = z.strictObject({
	light: inputCustomerCenterTheme,
	dark: inputCustomerCenterTheme,
});
const inputCustomerCenterLocalizationUpdate = z.strictObject({
	localized_strings: z.record(
		z.string(),
		z.union([z.record(z.string(), z.string().min(1).nullable()), z.null()]),
	),
});
const inputCustomerCenterPromotionalOfferEligibility = z.strictObject({
	amount_in_seconds: z.number().int(),
	comparison: z.enum(['GREATER', 'SMALLER']),
	condition_type: z.enum(['FIRST_SEEN', 'TIME_SINCE_FIRST_PURCHASE']),
});
const inputCustomerCenterPromotionalOfferProductMapping = z.strictObject({
	app_id: identifier,
	product_id: identifier,
	store_offer_identifier: identifier,
});
const inputCustomerCenterCrossProductPromotion = z.strictObject({
	app_id: identifier,
	origin_product_id: identifier,
	target_product_id: identifier,
	store_offer_identifier: identifier,
});
const inputCustomerCenterPromotionalOffer = z.strictObject({
	title_key: z.string(),
	subtitle_key: z.string(),
	eligibility: z
		.array(inputCustomerCenterPromotionalOfferEligibility)
		.optional(),
	ios_offer_id: identifier.nullable().optional(),
	product_mapping: z
		.array(inputCustomerCenterPromotionalOfferProductMapping)
		.optional(),
	cross_product_promotions: z
		.array(inputCustomerCenterCrossProductPromotion)
		.optional(),
});
const inputCustomerCenterSupportCustomerDetails = z.strictObject({
	app_user_id: z.boolean().optional(),
	country: z.boolean().optional(),
	total_spent: z.boolean().optional(),
	user_since: z.boolean().optional(),
	last_seen_app_version: z.boolean().optional(),
	last_opened: z.boolean().optional(),
	active_entitlements: z.boolean().optional(),
	email: z.boolean().optional(),
	ip: z.boolean().optional(),
	att_consent: z.boolean().optional(),
	idfa: z.boolean().optional(),
	idfv: z.boolean().optional(),
	facebook_anon_id: z.boolean().optional(),
	device_version: z.boolean().optional(),
});
const inputCustomerCenterSupportTickets = z.strictObject({
	allow_creation: z.boolean().optional(),
	customer_type: z.enum(['active', 'not_active', 'none', 'all']).optional(),
	customer_details: inputCustomerCenterSupportCustomerDetails.optional(),
});
const inputCustomerCenterSupport = z.strictObject({
	email: z.string(),
	support_tickets: inputCustomerCenterSupportTickets.optional(),
	should_warn_customer_to_update: z.boolean().optional(),
	display_purchase_history_link: z.boolean().optional(),
	display_user_details_section: z.boolean().optional(),
	display_virtual_currencies: z.boolean().optional(),
});
const inputCustomerCenterChangePlansProduct = z.strictObject({
	product_id: identifier,
	selected: z.boolean(),
});
const inputCustomerCenterChangePlansGroup = z.strictObject({
	group_id: identifier,
	group_name: z.string(),
	products: z.array(inputCustomerCenterChangePlansProduct),
});
const inputUpdateProjectCustomerCenterRequest = z.strictObject({
	screens: inputCustomerCenterScreens.optional(),
	appearance: inputCustomerCenterAppearance.optional(),
	localization: inputCustomerCenterLocalizationUpdate.optional(),
	promotional_offers: z
		.record(z.string(), inputCustomerCenterPromotionalOffer)
		.optional(),
	support: inputCustomerCenterSupport.optional(),
	change_plans: z.array(inputCustomerCenterChangePlansGroup).optional(),
});
const resultSecretApiKey = z.looseObject({
	object: z.string().nullish(),
	id: identifier.nullish(),
	label: z.string().nullish(),
	api_version: z.string().nullish(),
	permissions: z.array(z.string()).nullish(),
	created_at: numeric.nullish(),
});
const resultListSecretApiKeys = z.looseObject({
	object: z.string().nullish(),
	items: z.array(resultSecretApiKey),
	url: z.string().nullish(),
	next_page: z.string().nullable().nullish(),
});
const inputCreateSecretApiKeyRequest = z.strictObject({
	label: z.string().min(1),
	permissions: z.array(z.string()).min(1),
});
const resultCreatedSecretApiKey = z.looseObject({
	object: z.string().nullish(),
	id: identifier.nullish(),
	label: z.string().nullish(),
	api_version: z.string().nullish(),
	permissions: z.array(z.string()).nullish(),
	created_at: numeric.nullish(),
	key: z.string().nullish(),
});
const resultRevokedSecretApiKey = z.looseObject({
	object: z.string().nullish(),
	id: identifier.nullish(),
	revoked_at: numeric.nullish(),
});
const inputReissueRedemptionLinkRequest = z.strictObject({
	send_email: z.boolean().optional(),
});
const resultRedemptionLink = z.looseObject({
	object: z.string().nullish(),
	redemption_url: z.string().nullish(),
	expires_at: numeric.nullable().nullish(),
	email_sent: z.boolean().nullish(),
});
const resultSubscriptionTransaction = z.looseObject({
	object: z.string().nullish(),
	id: identifier.nullish(),
	purchased_at: numeric.nullish(),
	product_store_identifier: identifier.nullish(),
	revenue_in_local_currency: z
		.union([z.null(), resultMonetaryAmount])
		.nullish(),
	revenue_in_usd: z.union([z.null(), resultMonetaryAmount]).nullish(),
	expiration_date: numeric.nullable().nullish(),
	effective_expiration_date: numeric.nullable().nullish(),
});
const resultListSubscriptionTransaction = z.looseObject({
	object: z.string().nullish(),
	items: z.array(resultSubscriptionTransaction),
	next_page: z.string().nullable().nullish(),
	url: z.string().nullish(),
});
const inputRefundSubscriptionTransactionRequest = z.strictObject({
	revoke: z.boolean().optional(),
});
const inputExtendSubscriptionByDuration = z.strictObject({
	extend_by_days: z.number().int(),
	extend_reason_code: z
		.enum([
			'undeclared',
			'customer_satisfaction',
			'other',
			'service_issue_or_outage',
		])
		.optional(),
});
const inputExtendSubscriptionUntilDate = z.strictObject({
	extend_until_ms: z.number().int(),
	extend_reason_code: z
		.enum([
			'undeclared',
			'customer_satisfaction',
			'other',
			'service_issue_or_outage',
		])
		.optional(),
});
const inputExtendSubscriptionRequest = z.union([
	inputExtendSubscriptionByDuration,
	inputExtendSubscriptionUntilDate,
]);
const resultVirtualCurrencyBalance = z.looseObject({
	object: z.string().nullish(),
	currency_code: z.string().nullish(),
	balance: numeric.nullish(),
	description: z.string().nullable().nullish(),
	name: z.string().nullish(),
});
const resultListVirtualCurrenciesBalances = z.looseObject({
	object: z.string().nullish(),
	items: z.array(resultVirtualCurrencyBalance),
	next_page: z.string().nullable().nullish(),
	url: z.string().nullish(),
});
const inputCreateVirtualCurrenciesTransactionRequest = z.strictObject({
	adjustments: z.record(z.string(), z.number().int()),
	reference: z.string().nullable().optional(),
});
const inputUpdateVirtualCurrenciesBalanceRequest = z.strictObject({
	adjustments: z.record(z.string(), z.number().int()),
	reference: z.string().nullable().optional(),
});
const resultProductId = z.string();
const resultVirtualCurrencyProductGrant = z.looseObject({
	object: z.string().nullish(),
	product_ids: z.array(resultProductId).nullish(),
	amount: numeric.nullish(),
	trial_amount: numeric.nullish(),
	expire_at_cycle_end: z.boolean().nullish(),
});
const resultVirtualCurrency = z.looseObject({
	state: z.string().nullish(),
	object: z.string().nullish(),
	project_id: identifier.nullish(),
	code: z.string().nullish(),
	name: z.string().nullish(),
	created_at: numeric.nullish(),
	description: z.string().nullable().nullish(),
	product_grants: z
		.array(resultVirtualCurrencyProductGrant)
		.nullable()
		.nullish(),
});
const resultListVirtualCurrencies = z.looseObject({
	object: z.string().nullish(),
	items: z.array(resultVirtualCurrency),
	next_page: z.string().nullable().nullish(),
	url: z.string().nullish(),
});
const inputVirtualCurrencyProductGrantInput = z.strictObject({
	product_ids: z.array(inputProductId).min(1),
	amount: z.number().int(),
	trial_amount: z.number().int().nullable().optional(),
	expire_at_cycle_end: z.boolean().nullable().optional(),
});
const inputCreateVirtualCurrencyRequest = z.strictObject({
	code: z.string().min(1),
	name: z.string().min(1),
	description: z.string().min(1).nullable().optional(),
	product_grants: z
		.array(inputVirtualCurrencyProductGrantInput)
		.nullable()
		.optional(),
});
const inputUpdateVirtualCurrencyRequest = z.strictObject({
	name: z.string().min(1).optional(),
	description: z.string().min(1).nullable().optional(),
	product_grants: z
		.array(inputVirtualCurrencyProductGrantInput)
		.nullable()
		.optional(),
});
export const revenuecatEndpointInputSchemas = {
	'account.getBilling': z.strictObject({}),
	'account.listInvoices': z.strictObject({
		starting_after: z.string().optional(),
		limit: z.number().int().optional(),
	}),
	'apps.list': z.strictObject({
		project_id: segment,
		starting_after: z.string().optional(),
		limit: z.number().int().optional(),
	}),
	'apps.create': z.strictObject({ project_id: segment, body: inputAppCreate }),
	'apps.delete': z.strictObject({ project_id: segment, app_id: segment }),
	'apps.get': z.strictObject({ project_id: segment, app_id: segment }),
	'apps.update': z.strictObject({
		project_id: segment,
		app_id: segment,
		body: inputUpdateAppRequest,
	}),
	'apps.rename': z.strictObject({
		project_id: segment,
		app_id: segment,
		body: z.strictObject({ name: z.string().min(1) }),
	}),
	'apps.configureStoreNotifications': z.strictObject({
		project_id: segment,
		app_id: segment,
		body: inputConfigureAppStoreServerNotificationsRequest.optional(),
	}),
	'apps.listPublicKeys': z.strictObject({
		starting_after: z.string().min(1).optional(),
		limit: z.number().int().positive().optional(),
		project_id: segment,
		app_id: segment,
	}),
	'apps.getStoreKitConfig': z.strictObject({
		project_id: segment,
		app_id: segment,
	}),
	'audiences.list': z.strictObject({
		starting_after: z.string().min(1).optional(),
		limit: z.number().int().positive().optional(),
		project_id: segment,
	}),
	'audiences.create': z.strictObject({
		project_id: segment,
		body: inputCreateAudienceRequest,
	}),
	'audiences.preview': z.strictObject({
		project_id: segment,
		sort_by: z
			.enum([
				'status',
				'latest_auto_renew_intent',
				'first_seen_at',
				'last_seen_at',
				'total_spent',
			])
			.optional(),
		sort_direction: z.enum(['asc', 'desc']).optional(),
		body: inputPreviewAudienceRequest,
	}),
	'audiences.getFilterOptions': z.strictObject({
		project_id: segment,
		fields: z
			.array(
				z.union([
					z.enum([
						'mediaSource',
						'campaign',
						'adGroup',
						'ad',
						'keyword',
						'creative',
						'priceExperimentId',
						'latestProduct',
						'latestSubscriptionGroup',
						'customAttribute',
					]),
					z.string(),
				]),
			)
			.min(1),
	}),
	'audiences.get': z.strictObject({
		project_id: segment,
		audience_id: segment,
		expand: z.array(z.enum(['stats', 'customer_sample', 'used_by'])).optional(),
	}),
	'audiences.update': z.strictObject({
		project_id: segment,
		audience_id: segment,
		body: inputUpdateAudienceRequest,
	}),
	'audiences.rename': z.strictObject({
		project_id: segment,
		audience_id: segment,
		body: z.strictObject({ name: z.string().min(1) }),
	}),
	'audit.listLogs': z.strictObject({
		project_id: segment,
		starting_after: z.string().optional(),
		start_date: z.string().optional(),
		end_date: z.string().optional(),
		limit: z.number().int().optional(),
	}),
	'charts.listAnnotations': z.strictObject({
		project_id: segment,
		start_date: z.string().optional(),
		end_date: z.string().optional(),
		starting_after: z.string().optional(),
		limit: z.number().int().optional(),
	}),
	'charts.createAnnotation': z.strictObject({
		project_id: segment,
		body: inputCreateChartAnnotationRequest,
	}),
	'charts.deleteAnnotation': z.strictObject({
		project_id: segment,
		annotation_id: segment,
	}),
	'charts.updateAnnotation': z.strictObject({
		project_id: segment,
		annotation_id: segment,
		body: inputUpdateChartAnnotationRequest,
	}),
	'charts.getBenchmarks': z.strictObject({
		project_id: segment,
		app_id: identifier.optional(),
		comparison_category: z
			.enum([
				'business',
				'education',
				'gaming',
				'health_and_fitness',
				'media_and_entertainment',
				'photo_and_video',
				'productivity',
				'shopping',
				'social_and_lifestyle',
				'travel',
				'utilities',
			])
			.optional(),
	}),
	'charts.getData': z.strictObject({
		project_id: segment,
		chart_name: segment,
		realtime: z.boolean().optional(),
		filters: z.string().optional(),
		selectors: z.string().optional(),
		aggregate: z
			.array(z.enum(['average', 'total']))
			.min(1)
			.optional(),
		currency: z
			.enum([
				'USD',
				'EUR',
				'GBP',
				'AUD',
				'CAD',
				'JPY',
				'BRL',
				'KRW',
				'CNY',
				'MXN',
				'SEK',
				'PLN',
				'NZD',
				'CHF',
				'DKK',
				'HKD',
				'IDR',
				'INR',
				'KES',
				'MYR',
				'NOK',
				'PKR',
				'SGD',
				'TRY',
				'TWD',
				'ZAR',
			])
			.optional(),
		resolution: z.string().optional(),
		start_date: z.string().optional(),
		end_date: z.string().optional(),
		expand_periods: z.boolean().optional(),
		segment: z.string().optional(),
		limit_num_segments: z.number().int().optional(),
		include_annotations: z.boolean().optional(),
	}),
	'charts.getOptions': z.strictObject({
		project_id: segment,
		chart_name: segment,
		realtime: z.boolean().optional(),
	}),
	'charts.getOverviewMetrics': z.strictObject({
		project_id: segment,
		currency: z
			.enum([
				'USD',
				'EUR',
				'GBP',
				'AUD',
				'CAD',
				'JPY',
				'BRL',
				'KRW',
				'CNY',
				'MXN',
				'SEK',
				'PLN',
				'NZD',
				'CHF',
				'DKK',
				'HKD',
				'IDR',
				'INR',
				'KES',
				'MYR',
				'NOK',
				'PKR',
				'SGD',
				'TRY',
				'TWD',
				'ZAR',
			])
			.optional(),
	}),
	'charts.getRevenueMetric': z.strictObject({
		project_id: segment,
		start_date: z.string(),
		end_date: z.string(),
		currency: z
			.enum([
				'USD',
				'EUR',
				'GBP',
				'AUD',
				'CAD',
				'JPY',
				'BRL',
				'KRW',
				'CNY',
				'MXN',
				'SEK',
				'PLN',
				'NZD',
				'CHF',
				'DKK',
				'HKD',
				'IDR',
				'INR',
				'KES',
				'MYR',
				'NOK',
				'PKR',
				'SGD',
				'TRY',
				'TWD',
				'ZAR',
			])
			.optional(),
		revenue_type: z
			.enum(['revenue', 'revenue_net_of_taxes', 'proceeds'])
			.optional(),
	}),
	'collaborators.list': z.strictObject({
		project_id: segment,
		starting_after: z.string().optional(),
		limit: z.number().int().optional(),
	}),
	'customers.listActiveEntitlements': z.strictObject({
		project_id: segment,
		customer_id: segment,
		starting_after: z.string().optional(),
		limit: z.number().int().optional(),
	}),
	'customers.getCenterConfig': z.strictObject({
		project_id: segment,
		customer_id: segment,
		platform: z
			.enum(['app_store', 'play_store', 'mac_app_store', 'stripe', 'amazon'])
			.optional(),
		locale: z.string().optional(),
	}),
	'customers.listEvents': z.strictObject({
		project_id: segment,
		customer_id: segment,
		environment: z.enum(['sandbox', 'production']).optional(),
		starting_after: z.string().optional(),
		limit: z.number().int().optional(),
	}),
	'customers.listPurchases': z.strictObject({
		project_id: segment,
		customer_id: segment,
		environment: z.enum(['sandbox', 'production']).optional(),
		starting_after: z.string().optional(),
		limit: z.number().int().optional(),
		expand: z.array(z.enum(['items.redemption'])).optional(),
	}),
	'customers.listSubscriptions': z.strictObject({
		project_id: segment,
		customer_id: segment,
		environment: z.enum(['sandbox', 'production']).optional(),
		starting_after: z.string().optional(),
		limit: z.number().int().optional(),
		expand: z.array(z.enum(['items.redemption'])).optional(),
	}),
	'customers.list': z.strictObject({
		project_id: segment,
		starting_after: z.string().optional(),
		limit: z.number().int().optional(),
		search: z.string().min(1).optional(),
	}),
	'customers.create': z.strictObject({
		project_id: segment,
		body: inputCreateCustomerRequest,
	}),
	'customers.listBlocked': z.strictObject({
		starting_after: z.string().min(1).optional(),
		limit: z.number().int().positive().optional(),
		project_id: segment,
	}),
	'customers.unblock': z.strictObject({
		project_id: segment,
		customer_id: segment,
	}),
	'customers.block': z.strictObject({
		project_id: segment,
		customer_id: segment,
	}),
	'customers.delete': z.strictObject({
		project_id: segment,
		customer_id: segment,
	}),
	'customers.get': z.strictObject({
		project_id: segment,
		customer_id: segment,
		expand: z.array(z.enum(['attributes'])).optional(),
	}),
	'customers.assignOffering': z.strictObject({
		project_id: segment,
		customer_id: segment,
		body: inputAssignCustomerOfferingRequest,
	}),
	'customers.grantEntitlement': z.strictObject({
		project_id: segment,
		customer_id: segment,
		body: inputGrantCustomerEntitlementRequest,
	}),
	'customers.restorePurchase': z.strictObject({
		project_id: segment,
		customer_id: segment,
		body: inputRestorePurchaseByOrderIdRequest,
	}),
	'customers.revokeEntitlement': z.strictObject({
		project_id: segment,
		customer_id: segment,
		body: inputRevokeCustomerGrantedEntitlementRequest,
	}),
	'customers.transferData': z.strictObject({
		project_id: segment,
		customer_id: segment,
		body: inputTransferCustomerDataRequest,
	}),
	'customers.listAliases': z.strictObject({
		project_id: segment,
		customer_id: segment,
		starting_after: z.string().optional(),
		limit: z.number().int().optional(),
	}),
	'customers.listAttributes': z.strictObject({
		project_id: segment,
		customer_id: segment,
		starting_after: z.string().optional(),
		limit: z.number().int().optional(),
	}),
	'customers.setAttributes': z.strictObject({
		project_id: segment,
		customer_id: segment,
		body: inputSetCustomerAttributesRequest,
	}),
	'discounts.list': z.strictObject({
		project_id: segment,
		starting_after: z.string().optional(),
		limit: z.number().int().optional(),
	}),
	'discounts.create': z.strictObject({
		project_id: segment,
		body: inputCreateDiscountRequest,
	}),
	'discounts.delete': z.strictObject({
		project_id: segment,
		discount_id: segment,
	}),
	'discounts.get': z.strictObject({
		project_id: segment,
		discount_id: segment,
	}),
	'discounts.update': z.strictObject({
		project_id: segment,
		discount_id: segment,
		body: inputUpdateDiscountOfferRequest,
	}),
	'discounts.rename': z.strictObject({
		project_id: segment,
		discount_id: segment,
		body: z.strictObject({ customer_facing_name: z.string().min(1) }),
	}),
	'discounts.disable': z.strictObject({
		project_id: segment,
		discount_id: segment,
	}),
	'discounts.enable': z.strictObject({
		project_id: segment,
		discount_id: segment,
	}),
	'discounts.listCodes': z.strictObject({
		project_id: segment,
		discount_id: segment,
		starting_after: z.string().optional(),
		limit: z.number().int().optional(),
	}),
	'discounts.createCodes': z.strictObject({
		project_id: segment,
		discount_id: segment,
		body: inputCreateDiscountCodesRequest,
	}),
	'discounts.deleteCode': z.strictObject({
		project_id: segment,
		discount_id: segment,
		discount_code: segment,
	}),
	'entitlements.list': z.strictObject({
		project_id: segment,
		starting_after: z.string().optional(),
		limit: z.number().int().optional(),
		expand: z.array(z.enum(['items.product'])).optional(),
	}),
	'entitlements.create': z.strictObject({
		project_id: segment,
		body: inputCreateEntitlementRequest,
	}),
	'entitlements.delete': z.strictObject({
		project_id: segment,
		entitlement_id: segment,
	}),
	'entitlements.get': z.strictObject({
		project_id: segment,
		entitlement_id: segment,
		expand: z.array(z.enum(['product'])).optional(),
	}),
	'entitlements.update': z.strictObject({
		project_id: segment,
		entitlement_id: segment,
		body: inputUpdateEntitlementRequest,
	}),
	'entitlements.archive': z.strictObject({
		project_id: segment,
		entitlement_id: segment,
	}),
	'entitlements.attachProducts': z.strictObject({
		project_id: segment,
		entitlement_id: segment,
		body: inputAttachProductsToEntitlementRequest,
	}),
	'entitlements.detachProducts': z.strictObject({
		project_id: segment,
		entitlement_id: segment,
		body: inputDetachProductsFromEntitlementRequest,
	}),
	'entitlements.unarchive': z.strictObject({
		project_id: segment,
		entitlement_id: segment,
	}),
	'entitlements.listProducts': z.strictObject({
		project_id: segment,
		entitlement_id: segment,
		starting_after: z.string().optional(),
		limit: z.number().int().optional(),
	}),
	'iam.getAttributePermissions': z.strictObject({ project_id: segment }),
	'iam.updateAttributePermissions': z.strictObject({
		project_id: segment,
		body: inputUpdateIAMAttributePermissionsRequest,
	}),
	'iam.listAuthenticationMethods': z.strictObject({
		project_id: segment,
		starting_after: z.string().optional(),
		limit: z.number().int().optional(),
	}),
	'iam.createAuthenticationMethod': z.strictObject({
		project_id: segment,
		body: inputCreateIAMAuthenticationMethodRequest,
	}),
	'iam.deleteAuthenticationMethod': z.strictObject({
		project_id: segment,
		authentication_method_id: segment,
	}),
	'iam.getAuthenticationMethod': z.strictObject({
		project_id: segment,
		authentication_method_id: segment,
	}),
	'iam.updateAuthenticationMethod': z.strictObject({
		project_id: segment,
		authentication_method_id: segment,
		body: inputUpdateIAMAuthenticationMethodRequest,
	}),
	'iam.getSettings': z.strictObject({ project_id: segment }),
	'iam.updateSettings': z.strictObject({
		project_id: segment,
		body: inputUpdateIAMSettingsRequest,
	}),
	'webhooks.list': z.strictObject({
		project_id: segment,
		starting_after: z.string().optional(),
		limit: z.number().int().optional(),
	}),
	'webhooks.create': z.strictObject({
		project_id: segment,
		body: inputCreateWebhookIntegrationInput,
	}),
	'webhooks.delete': z.strictObject({
		project_id: segment,
		webhook_integration_id: segment,
	}),
	'webhooks.get': z.strictObject({
		project_id: segment,
		webhook_integration_id: segment,
	}),
	'webhooks.update': z.strictObject({
		project_id: segment,
		webhook_integration_id: segment,
		body: inputUpdateWebhookIntegrationInput,
	}),
	'invoices.list': z.strictObject({
		project_id: segment,
		customer_id: segment,
		starting_after: z.string().optional(),
		limit: z.number().int().optional(),
	}),
	'invoices.download': z.strictObject({
		project_id: segment,
		customer_id: segment,
		invoice_id: segment,
	}),
	'offerings.list': z.strictObject({
		project_id: segment,
		starting_after: z.string().optional(),
		limit: z.number().int().optional(),
		expand: z
			.array(z.enum(['items.package', 'items.package.product']))
			.optional(),
	}),
	'offerings.create': z.strictObject({
		project_id: segment,
		body: inputCreateOfferingRequest,
	}),
	'offerings.delete': z.strictObject({
		project_id: segment,
		offering_id: segment,
	}),
	'offerings.get': z.strictObject({
		project_id: segment,
		offering_id: segment,
		expand: z.array(z.enum(['package', 'package.product'])).optional(),
	}),
	'offerings.update': z.strictObject({
		project_id: segment,
		offering_id: segment,
		body: inputUpdateOfferingRequest,
	}),
	'offerings.editDetails': z.strictObject({
		project_id: segment,
		offering_id: segment,
		body: z.strictObject({ display_name: z.string().min(1) }),
	}),
	'offerings.archive': z.strictObject({
		project_id: segment,
		offering_id: segment,
	}),
	'offerings.unarchive': z.strictObject({
		project_id: segment,
		offering_id: segment,
		body: inputUnarchiveOfferingRequest.optional(),
	}),
	'packages.list': z.strictObject({
		project_id: segment,
		offering_id: segment,
		starting_after: z.string().optional(),
		limit: z.number().int().optional(),
		expand: z.array(z.enum(['items.product'])).optional(),
	}),
	'packages.create': z.strictObject({
		project_id: segment,
		offering_id: segment,
		body: inputCreatePackagesRequest,
	}),
	'packages.delete': z.strictObject({
		project_id: segment,
		package_id: segment,
	}),
	'packages.get': z.strictObject({
		project_id: segment,
		package_id: segment,
		expand: z.array(z.enum(['product'])).optional(),
	}),
	'packages.update': z.strictObject({
		project_id: segment,
		package_id: segment,
		body: inputUpdatePackageRequest,
	}),
	'packages.attachProducts': z.strictObject({
		project_id: segment,
		package_id: segment,
		body: inputAttachProductsToPackageRequest,
	}),
	'packages.detachProducts': z.strictObject({
		project_id: segment,
		package_id: segment,
		body: inputDetachProductsFromPackageRequest,
	}),
	'packages.listProducts': z.strictObject({
		project_id: segment,
		package_id: segment,
		starting_after: z.string().optional(),
		limit: z.number().int().optional(),
	}),
	'assets.listFonts': z.strictObject({
		project_id: segment,
		starting_after: z.string().optional(),
		limit: z.number().int().optional(),
	}),
	'assets.createFont': z.strictObject({
		project_id: segment,
		body: z.union([
			inputCreateFontRequest,
			z.strictObject({
				file: FileInputSchema,
				filename: z.string().optional(),
				content_type: z.string().optional(),
			}),
		]),
	}),
	'assets.listMediaAssets': z.strictObject({
		project_id: segment,
		starting_after: z.string().optional(),
		limit: z.number().int().optional(),
	}),
	'assets.createMediaAsset': z.strictObject({
		project_id: segment,
		body: z.union([
			inputCreateMediaAssetRequest,
			z.strictObject({
				file: FileInputSchema,
				filename: z.string().optional(),
				content_type: z.string().optional(),
			}),
		]),
	}),
	'paywalls.attachOffering': z.strictObject({
		project_id: segment,
		paywall_id: segment,
		body: inputAttachOfferingToPaywallRequest,
	}),
	'paywalls.detachOffering': z.strictObject({
		project_id: segment,
		paywall_id: segment,
	}),
	'paywalls.duplicate': z.strictObject({
		project_id: segment,
		paywall_id: segment,
		body: inputDuplicatePaywallRequest.optional(),
	}),
	'paywalls.publish': z.strictObject({
		project_id: segment,
		paywall_id: segment,
	}),
	'paywalls.unpublish': z.strictObject({
		project_id: segment,
		paywall_id: segment,
	}),
	'paywalls.createVersion': z.strictObject({
		project_id: segment,
		paywall_id: segment,
		body: inputCreatePaywallVersionRequest,
	}),
	'paywalls.getVersion': z.strictObject({
		project_id: segment,
		paywall_id: segment,
		version_id: segment,
	}),
	'paywalls.list': z.strictObject({
		project_id: segment,
		starting_after: z.string().optional(),
		limit: z.number().int().optional(),
		expand: z.array(z.enum(['items.offering'])).optional(),
	}),
	'paywalls.create': z.strictObject({
		project_id: segment,
		body: inputCreatePaywallRequest,
	}),
	'paywalls.delete': z.strictObject({
		project_id: segment,
		paywall_id: segment,
	}),
	'paywalls.get': z.strictObject({
		project_id: segment,
		paywall_id: segment,
		expand: z.array(z.enum(['offering', 'components'])).optional(),
	}),
	'paywalls.update': z.strictObject({
		project_id: segment,
		paywall_id: segment,
		body: inputPaywallDraftUpdate,
	}),
	'paywalls.rename': z.strictObject({
		project_id: segment,
		paywall_id: segment,
		body: z.strictObject({
			revision: z.number().int(),
			name: z.string().min(1).nullable(),
		}),
	}),
	'products.list': z.strictObject({
		project_id: segment,
		app_id: identifier.optional(),
		starting_after: z.string().optional(),
		limit: z.number().int().optional(),
		expand: z.array(z.enum(['items.app', 'items.indicative_price'])).optional(),
	}),
	'products.create': z.strictObject({
		project_id: segment,
		body: inputCreateProductRequest,
	}),
	'products.delete': z.strictObject({
		project_id: segment,
		product_id: segment,
	}),
	'products.get': z.strictObject({
		project_id: segment,
		product_id: segment,
		expand: z.array(z.enum(['app', 'indicative_price'])).optional(),
	}),
	'products.update': z.strictObject({
		project_id: segment,
		product_id: segment,
		expand: z.array(z.enum(['app', 'indicative_price'])).optional(),
		body: inputUpdateProductRequest,
	}),
	'products.rename': z.strictObject({
		project_id: segment,
		product_id: segment,
		expand: z.array(z.enum(['app', 'indicative_price'])).optional(),
		body: z.strictObject({ display_name: z.string() }),
	}),
	'products.archive': z.strictObject({
		project_id: segment,
		product_id: segment,
	}),
	'products.unarchive': z.strictObject({
		project_id: segment,
		product_id: segment,
	}),
	'products.createInStore': z.strictObject({
		project_id: segment,
		product_id: segment,
		body: inputCreateProductInStoreRequest.optional(),
	}),
	'projects.list': z.strictObject({
		starting_after: z.string().optional(),
		limit: z.number().int().optional(),
	}),
	'projects.create': z.strictObject({ body: inputProjectCreate }),
	'projects.getCustomerCenter': z.strictObject({
		project_id: segment,
		locales: z.array(z.string()).optional(),
	}),
	'projects.updateCustomerCenter': z.strictObject({
		project_id: segment,
		locales: z.array(z.string()).optional(),
		body: inputUpdateProjectCustomerCenterRequest,
	}),
	'projects.listSecretApiKeys': z.strictObject({
		project_id: segment,
		limit: z.number().int().optional(),
		starting_after: z.string().optional(),
	}),
	'projects.createSecretApiKey': z.strictObject({
		project_id: segment,
		body: inputCreateSecretApiKeyRequest,
	}),
	'projects.revokeSecretApiKey': z.strictObject({
		project_id: segment,
		secret_api_key_id: segment,
	}),
	'projects.getSecretApiKey': z.strictObject({
		project_id: segment,
		secret_api_key_id: segment,
	}),
	'purchases.search': z.strictObject({
		project_id: segment,
		store_purchase_identifier: identifier,
		expand: z.array(z.enum(['items.redemption'])).optional(),
	}),
	'purchases.get': z.strictObject({
		project_id: segment,
		purchase_id: segment,
		expand: z.array(z.enum(['redemption'])).optional(),
	}),
	'purchases.refund': z.strictObject({
		project_id: segment,
		purchase_id: segment,
	}),
	'purchases.reissueRedemptionLink': z.strictObject({
		project_id: segment,
		purchase_id: segment,
		body: inputReissueRedemptionLinkRequest,
	}),
	'purchases.listEntitlements': z.strictObject({
		project_id: segment,
		purchase_id: segment,
		starting_after: z.string().optional(),
		limit: z.number().int().optional(),
	}),
	'subscriptions.listStoreTransactions': z.strictObject({
		project_id: segment,
		subscription_id: segment,
		starting_after: z.string().optional(),
		limit: z.number().int().optional(),
		sort: z.enum(['id', 'purchased_at']).optional(),
		direction: z.enum(['asc', 'desc']).optional(),
	}),
	'subscriptions.refundStoreTransaction': z.strictObject({
		project_id: segment,
		subscription_id: segment,
		transaction_id: segment,
		body: inputRefundSubscriptionTransactionRequest.optional(),
	}),
	'subscriptions.search': z.strictObject({
		project_id: segment,
		store_subscription_identifier: identifier,
		include_scheduled: z.boolean().optional(),
		expand: z.array(z.enum(['items.redemption'])).optional(),
	}),
	'subscriptions.get': z.strictObject({
		project_id: segment,
		subscription_id: segment,
		expand: z.array(z.enum(['redemption'])).optional(),
	}),
	'subscriptions.cancel': z.strictObject({
		project_id: segment,
		subscription_id: segment,
	}),
	'subscriptions.extend': z.strictObject({
		project_id: segment,
		subscription_id: segment,
		body: inputExtendSubscriptionRequest,
	}),
	'subscriptions.refund': z.strictObject({
		project_id: segment,
		subscription_id: segment,
	}),
	'subscriptions.reissueRedemptionLink': z.strictObject({
		project_id: segment,
		subscription_id: segment,
		body: inputReissueRedemptionLinkRequest,
	}),
	'subscriptions.listEntitlements': z.strictObject({
		project_id: segment,
		subscription_id: segment,
		starting_after: z.string().optional(),
		limit: z.number().int().optional(),
	}),
	'currencies.listBalances': z.strictObject({
		project_id: segment,
		customer_id: segment,
		include_empty_balances: z.boolean().optional(),
		starting_after: z.string().optional(),
		limit: z.number().int().optional(),
	}),
	'currencies.createTransaction': z.strictObject({
		project_id: segment,
		customer_id: segment,
		'Idempotency-Key': z
			.string()
			.regex(/^[!-~]+$/)
			.optional(),
		include_empty_balances: z.boolean().optional(),
		body: inputCreateVirtualCurrenciesTransactionRequest,
	}),
	'currencies.updateBalance': z.strictObject({
		project_id: segment,
		customer_id: segment,
		'Idempotency-Key': z
			.string()
			.regex(/^[!-~]+$/)
			.optional(),
		include_empty_balances: z.boolean().optional(),
		body: inputUpdateVirtualCurrenciesBalanceRequest,
	}),
	'currencies.list': z.strictObject({
		project_id: segment,
		starting_after: z.string().optional(),
		limit: z.number().int().optional(),
	}),
	'currencies.create': z.strictObject({
		project_id: segment,
		body: inputCreateVirtualCurrencyRequest,
	}),
	'currencies.delete': z.strictObject({
		project_id: segment,
		virtual_currency_code: segment,
	}),
	'currencies.get': z.strictObject({
		project_id: segment,
		virtual_currency_code: segment,
	}),
	'currencies.update': z.strictObject({
		project_id: segment,
		virtual_currency_code: segment,
		body: inputUpdateVirtualCurrencyRequest,
	}),
	'currencies.editDetails': z.strictObject({
		project_id: segment,
		virtual_currency_code: segment,
		body: z.strictObject({
			name: z.string().min(1),
			description: z.string().min(1).nullable().optional(),
		}),
	}),
	'currencies.archive': z.strictObject({
		project_id: segment,
		virtual_currency_code: segment,
	}),
	'currencies.unarchive': z.strictObject({
		project_id: segment,
		virtual_currency_code: segment,
	}),
};
export const revenuecatEndpointOutputSchemas = {
	'account.getBilling': resultAccountBilling,
	'account.listInvoices': resultListAccountBillingInvoices,
	'apps.list': resultListApps,
	'apps.create': resultApp,
	'apps.delete': resultDeletedObject,
	'apps.get': resultApp,
	'apps.update': resultApp,
	'apps.rename': resultApp,
	'apps.configureStoreNotifications':
		resultAppStoreServerNotificationsConfiguration,
	'apps.listPublicKeys': resultListPublicApiKeys,
	'apps.getStoreKitConfig': resultStoreKitConfigFile,
	'audiences.list': resultListAudiences,
	'audiences.create': resultAudience,
	'audiences.preview': resultAudiencePreview,
	'audiences.getFilterOptions': resultListAudienceFilterOptions,
	'audiences.get': resultAudience,
	'audiences.update': resultAudience,
	'audiences.rename': resultAudience,
	'audit.listLogs': resultListAuditLogs,
	'charts.listAnnotations': resultListChartAnnotations,
	'charts.createAnnotation': resultChartAnnotation,
	'charts.deleteAnnotation': resultDeletedObject,
	'charts.updateAnnotation': resultChartAnnotation,
	'charts.getBenchmarks': resultBenchmarks,
	'charts.getData': resultChartData,
	'charts.getOptions': resultChartOptions,
	'charts.getOverviewMetrics': resultOverviewMetrics,
	'charts.getRevenueMetric': resultRevenueMetric,
	'collaborators.list': resultListCollaborators,
	'customers.listActiveEntitlements': resultListCustomerActiveEntitlements,
	'customers.getCenterConfig': resultCustomerCenterConfig,
	'customers.listEvents': resultListCustomerEvents,
	'customers.listPurchases': resultListPurchases,
	'customers.listSubscriptions': resultListSubscriptions,
	'customers.list': resultListCustomers,
	'customers.create': resultCustomer,
	'customers.listBlocked': resultListBlockedCustomers,
	'customers.unblock': z.null(),
	'customers.block': z.null(),
	'customers.delete': resultDeletedObject,
	'customers.get': resultCustomer,
	'customers.assignOffering': z.null(),
	'customers.grantEntitlement': resultCustomer,
	'customers.restorePurchase': resultCustomer,
	'customers.revokeEntitlement': resultCustomer,
	'customers.transferData': resultTransfer,
	'customers.listAliases': resultListCustomerAliases,
	'customers.listAttributes': resultListCustomerAttributes,
	'customers.setAttributes': resultListCustomerAttributes,
	'discounts.list': resultListDiscounts,
	'discounts.create': resultDiscount,
	'discounts.delete': resultDeletedObject,
	'discounts.get': resultDiscount,
	'discounts.update': resultDiscount,
	'discounts.rename': resultDiscount,
	'discounts.disable': resultDiscount,
	'discounts.enable': resultDiscount,
	'discounts.listCodes': resultListDiscountCodes,
	'discounts.createCodes': resultDiscountCodes,
	'discounts.deleteCode': resultDeletedObject,
	'entitlements.list': resultListEntitlements,
	'entitlements.create': resultEntitlement,
	'entitlements.delete': resultDeletedObject,
	'entitlements.get': resultEntitlement,
	'entitlements.update': resultEntitlement,
	'entitlements.archive': resultEntitlement,
	'entitlements.attachProducts': resultEntitlement,
	'entitlements.detachProducts': resultEntitlement,
	'entitlements.unarchive': resultEntitlement,
	'entitlements.listProducts': resultProductsFromEntitlement,
	'iam.getAttributePermissions': resultIAMAttributePermissions,
	'iam.updateAttributePermissions': resultIAMAttributePermissions,
	'iam.listAuthenticationMethods': resultListIAMAuthenticationMethods,
	'iam.createAuthenticationMethod': resultIAMAuthenticationMethod,
	'iam.deleteAuthenticationMethod': resultDeletedObject,
	'iam.getAuthenticationMethod': resultIAMAuthenticationMethod,
	'iam.updateAuthenticationMethod': resultIAMAuthenticationMethod,
	'iam.getSettings': resultIAMSettings,
	'iam.updateSettings': resultIAMSettings,
	'webhooks.list': resultListWebhookIntegrations,
	'webhooks.create': resultWebhookIntegration,
	'webhooks.delete': resultDeletedObject,
	'webhooks.get': resultWebhookIntegration,
	'webhooks.update': resultWebhookIntegration,
	'invoices.list': resultListCustomerInvoices,
	'invoices.download': FileOutputSchema,
	'offerings.list': resultListOfferings,
	'offerings.create': resultOffering,
	'offerings.delete': resultDeletedObject,
	'offerings.get': resultOffering,
	'offerings.update': resultOffering,
	'offerings.editDetails': resultOffering,
	'offerings.archive': resultOffering,
	'offerings.unarchive': resultOffering,
	'packages.list': resultListPackages,
	'packages.create': resultPackage,
	'packages.delete': resultDeletedObject,
	'packages.get': resultPackage,
	'packages.update': resultPackage,
	'packages.attachProducts': resultPackage,
	'packages.detachProducts': resultPackage,
	'packages.listProducts': resultProductsFromPackage,
	'assets.listFonts': resultListFonts,
	'assets.createFont': resultFont,
	'assets.listMediaAssets': resultListMediaAssets,
	'assets.createMediaAsset': resultMediaAsset,
	'paywalls.attachOffering': resultPaywall,
	'paywalls.detachOffering': resultPaywall,
	'paywalls.duplicate': resultPaywall,
	'paywalls.publish': resultPaywall,
	'paywalls.unpublish': resultPaywall,
	'paywalls.createVersion': resultPaywallVersion,
	'paywalls.getVersion': resultPaywallVersion,
	'paywalls.list': resultListPaywalls,
	'paywalls.create': resultPaywall,
	'paywalls.delete': resultDeletedObject,
	'paywalls.get': resultPaywall,
	'paywalls.update': resultPaywall,
	'paywalls.rename': resultPaywall,
	'products.list': resultListProducts,
	'products.create': resultProduct,
	'products.delete': resultDeletedObject,
	'products.get': resultProduct,
	'products.update': resultProduct,
	'products.rename': resultProduct,
	'products.archive': resultProduct,
	'products.unarchive': resultProduct,
	'products.createInStore': resultStoreProductCreation,
	'projects.list': resultListProjects,
	'projects.create': resultProject,
	'projects.getCustomerCenter': resultCustomerCenter,
	'projects.updateCustomerCenter': resultCustomerCenter,
	'projects.listSecretApiKeys': resultListSecretApiKeys,
	'projects.createSecretApiKey': resultCreatedSecretApiKey,
	'projects.revokeSecretApiKey': resultRevokedSecretApiKey,
	'projects.getSecretApiKey': resultSecretApiKey,
	'purchases.search': resultListPurchases,
	'purchases.get': resultPurchase,
	'purchases.refund': resultPurchase,
	'purchases.reissueRedemptionLink': resultRedemptionLink,
	'purchases.listEntitlements': resultListEntitlements,
	'subscriptions.listStoreTransactions': resultListSubscriptionTransaction,
	'subscriptions.refundStoreTransaction': resultSubscriptionTransaction,
	'subscriptions.search': resultListSubscriptions,
	'subscriptions.get': resultSubscription,
	'subscriptions.cancel': resultSubscription,
	'subscriptions.extend': resultSubscription,
	'subscriptions.refund': resultSubscription,
	'subscriptions.reissueRedemptionLink': resultRedemptionLink,
	'subscriptions.listEntitlements': resultListEntitlements,
	'currencies.listBalances': resultListVirtualCurrenciesBalances,
	'currencies.createTransaction': resultListVirtualCurrenciesBalances,
	'currencies.updateBalance': resultListVirtualCurrenciesBalances,
	'currencies.list': resultListVirtualCurrencies,
	'currencies.create': resultVirtualCurrency,
	'currencies.delete': resultDeletedObject,
	'currencies.get': resultVirtualCurrency,
	'currencies.update': resultVirtualCurrency,
	'currencies.editDetails': resultVirtualCurrency,
	'currencies.archive': resultVirtualCurrency,
	'currencies.unarchive': resultVirtualCurrency,
};
