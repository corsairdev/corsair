import { z } from 'zod';

/** The reply of a change that may also stay blank. It has to carry one of the names the API documents. */
const told = <S extends z.ZodRawShape>(shape: S) =>
	z
		.looseObject(shape)
		.refine(
			(value) => Object.keys(shape).some((name) => name in value),
			'Not a documented reply',
		);
/** Ids are accepted as text or as a number, so one read from a reply works as it is. */
const id = z.union([z.string().min(1), z.number()]);
// Replies: a number or text is accepted where the API documents either, so a loose field never hides a result.
const text = z.union([z.string(), z.number()]);
const count = z.union([z.number(), z.string()]);
const flag = z.union([z.boolean(), z.number(), z.string()]);
// Values the API reference leaves open: custom fields and settings that differ per account.
const open = z.json();
// Named values that differ per account.
const map = z.record(z.string(), z.json());

/** A user ID that can travel in a header. */
const headerText = () =>
	z
		.string()
		.regex(
			/^[!-~]([ -~]*[!-~])?$/,
			'Only plain letters, digits and signs. For other user IDs give profile_id',
		);
const jsonText = () =>
	z.string().refine((value) => {
		try {
			JSON.parse(value);
			return true;
		} catch {
			return false;
		}
	}, 'Give valid JSON as text');
const ORDER = 'The last day is before the first';
const ordered = ([first, last]: string[]) =>
	first === undefined || last === undefined || first <= last;
/** Names Adapty Mail uses for its own events. */
const OWN_EVENTS = [
	'created',
	'updated',
	'email_confirmed',
	'suppressed',
	'deleted',
	'subscription_started',
	'subscription_renewed',
	'subscription_renewal_cancelled',
	'subscription_renewal_reactivated',
	'billing_issue_detected',
	'entered_grace_period',
	'subscription_refunded',
	'subscription_expired',
	'non_subscription_purchase',
	'non_subscription_purchase_refunded',
];

const srvCustomAttributeReply = z.looseObject({
	key: text.nullish(),
	value: z.union([text, count]).nullish(),
});
const srvOfferReply = z.looseObject({
	category: text.nullish(),
	type: text.nullish(),
	id: id.nullish(),
});
const srvAccessLevelReply = z.looseObject({
	access_level_id: id.nullish(),
	store: text.nullish(),
	store_product_id: id.nullish(),
	store_base_plan_id: id.nullish(),
	store_transaction_id: id.nullish(),
	store_original_transaction_id: id.nullish(),
	offer: srvOfferReply.nullish(),
	starts_at: text.nullish(),
	purchased_at: text.nullish(),
	originally_purchased_at: text.nullish(),
	expires_at: text.nullish(),
	renewal_cancelled_at: text.nullish(),
	billing_issue_detected_at: text.nullish(),
	is_in_grace_period: flag.nullish(),
	cancellation_reason: text.nullish(),
});
const srvSubscriptionCommitmentReply = z.looseObject({
	will_renew: flag.nullish(),
	billing_period_number: count.nullish(),
	total_billing_periods: count.nullish(),
	expires_at: text.nullish(),
});
const srvSubscriptionReply = z.looseObject({
	store: text.nullish(),
	store_product_id: id.nullish(),
	store_base_plan_id: id.nullish(),
	store_transaction_id: id.nullish(),
	store_original_transaction_id: id.nullish(),
	offer: srvOfferReply.nullish(),
	environment: text.nullish(),
	purchased_at: text.nullish(),
	originally_purchased_at: text.nullish(),
	expires_at: text.nullish(),
	renewal_cancelled_at: text.nullish(),
	billing_issue_detected_at: text.nullish(),
	is_in_grace_period: flag.nullish(),
	cancellation_reason: text.nullish(),
	commitment: srvSubscriptionCommitmentReply.nullish(),
});
const srvNonSubscriptionReply = z.looseObject({
	purchase_id: id.nullish(),
	store: text.nullish(),
	store_product_id: id.nullish(),
	store_base_plan_id: id.nullish(),
	store_transaction_id: id.nullish(),
	store_original_transaction_id: id.nullish(),
	purchased_at: text.nullish(),
	environment: text.nullish(),
	is_refund: flag.nullish(),
	is_consumable: flag.nullish(),
});
const srvProfileReply = z.looseObject({
	app_id: id.nullish(),
	profile_id: id.nullish(),
	customer_user_id: id.nullish(),
	total_revenue_usd: count.nullish(),
	segment_hash: text.nullish(),
	timestamp: count.nullish(),
	custom_attributes: z.array(srvCustomAttributeReply).nullish(),
	access_levels: z.array(srvAccessLevelReply).nullish(),
	subscriptions: z.array(srvSubscriptionReply).nullish(),
	non_subscriptions: z.array(srvNonSubscriptionReply).nullish(),
});
const srvRefundSaverSettingsResponseReply = z.looseObject({
	profile_id: id.nullish(),
	settings: z
		.looseObject({ consent: flag.nullish(), custom_preference: text.nullish() })
		.nullish(),
});
const srvIntegrationIdentifiersResponseReply = z.looseObject({
	adjust_device_id: id.nullish(),
	airbridge_device_id: id.nullish(),
	amplitude_device_id: id.nullish(),
	amplitude_user_id: id.nullish(),
	appmetrica_device_id: id.nullish(),
	appmetrica_profile_id: id.nullish(),
	appsflyer_id: id.nullish(),
	branch_id: id.nullish(),
	facebook_anonymous_id: id.nullish(),
	firebase_app_instance_id: id.nullish(),
	mixpanel_user_id: id.nullish(),
	one_signal_player_id: id.nullish(),
	one_signal_subscription_id: id.nullish(),
	posthog_distinct_user_id: id.nullish(),
	pushwoosh_hwid: text.nullish(),
	tenjin_analytics_installation_id: id.nullish(),
});
const srvPaywallListItemReply = z.looseObject({
	title: text.nullish(),
	paywall_id: id.nullish(),
	use_paywall_builder: flag.nullish(),
	use_paywall_builder_legacy: flag.nullish(),
	updated_at: text.nullish(),
	created_at: text.nullish(),
	state: text.nullish(),
	is_deleted: flag.nullish(),
	web_purchase_url: text.nullish(),
	products: z
		.array(
			z.looseObject({
				product_id: id.nullish(),
				title: text.nullish(),
				product_set: text.nullish(),
				offer: z
					.looseObject({
						product_offer_id: id.nullish(),
						title: text.nullish(),
					})
					.nullish(),
			}),
		)
		.nullish(),
});
const srvVirtualCurrencyExpiringAmountReply = z.looseObject({
	amount: count.nullish(),
	expires_at: text.nullish(),
});
const srvVirtualCurrencyBalanceExpiryReply = z.looseObject({
	non_expiring: count.nullish(),
	expiring: z.array(srvVirtualCurrencyExpiringAmountReply).nullish(),
	expiring_later: count.nullish(),
	expired: count.nullish(),
});
const srvVirtualCurrencyProfileBalanceItemReply = z.looseObject({
	code: text.nullish(),
	name: text.nullish(),
	balance: count.nullish(),
	held: count.nullish(),
	available: count.nullish(),
	expiry: srvVirtualCurrencyBalanceExpiryReply.nullish(),
});
const srvVirtualCurrencyBalanceChangeReply = z.looseObject({
	currency_code: text.nullish(),
	amount: count.nullish(),
	balance_after: count.nullish(),
});
const srvVirtualCurrencyTransactionsHistoryItemReply = z.looseObject({
	transaction_id: id.nullish(),
	transaction_type: text.nullish(),
	items: z.array(srvVirtualCurrencyBalanceChangeReply).nullish(),
	metadata: z.record(z.string(), text).nullish(),
	operation: text.nullish(),
	feature: text.nullish(),
	customer_placement_id: id.nullish(),
	reference_id: id.nullish(),
	is_sandbox: flag.nullish(),
	store: text.nullish(),
	store_transaction_id: id.nullish(),
	created_at: text.nullish(),
});
const srvVirtualCurrencyHistoryPaginationReply = z.looseObject({
	next_cursor: text.nullish(),
});
const srvVirtualCurrencyBalanceSnapshotReply = z.looseObject({
	code: text.nullish(),
	name: text.nullish(),
	balance: count.nullish(),
	held: count.nullish(),
	available: count.nullish(),
});
const anaMetricDataReply = z.looseObject({
	data: z.array(map).nullish(),
	value: count.nullish(),
	value_from: count.nullish(),
	value_to: count.nullish(),
	compare_value_from: count.nullish(),
	compare_value_to: count.nullish(),
	title: text.nullish(),
	type: text.nullish(),
	default_aggregation: text.nullish(),
	description: text.nullish(),
	metric_name: text.nullish(),
	is_json: flag.nullish(),
	unit: text.nullish(),
	recommended_period: z
		.looseObject({
			date_from: text.nullish(),
			date_to: text.nullish(),
			period_unit: text.nullish(),
		})
		.nullish(),
});
const anaCohortValueReply = z.looseObject({
	arpas_usd: count.nullish(),
	appas_usd: count.nullish(),
	anrpas_usd: count.nullish(),
	anrppu_usd: count.nullish(),
	apppu_usd: count.nullish(),
	arppu_usd: count.nullish(),
	anrpu_usd: count.nullish(),
	appu_usd: count.nullish(),
	arpu_usd: count.nullish(),
	installs: count.nullish(),
	period: count.nullish(),
	revenue_usd: count.nullish(),
	proceeds_usd: count.nullish(),
	net_revenue_usd: count.nullish(),
	revenue_relative: count.nullish(),
	proceeds_relative: count.nullish(),
	net_revenue_relative: count.nullish(),
	subscriptions: count.nullish(),
	subscriptions_relative: count.nullish(),
	subscribers: count.nullish(),
	subscribers_relative: count.nullish(),
	currently_active_period: flag.nullish(),
});
const anaCohortSegmentReply = z.looseObject({
	segment_start_date: text.nullish(),
	type: text.nullish(),
	title: text.nullish(),
	total_installs: count.nullish(),
	total_subscriptions: count.nullish(),
	total_paid_subscribers: count.nullish(),
	total_revenue_usd: count.nullish(),
	total_proceeds_usd: count.nullish(),
	total_net_revenue_usd: count.nullish(),
	total_anrpas_usd: count.nullish(),
	total_appas_usd: count.nullish(),
	total_arpas_usd: count.nullish(),
	total_anrppu_usd: count.nullish(),
	total_apppu_usd: count.nullish(),
	total_arppu_usd: count.nullish(),
	total_anrpu_usd: count.nullish(),
	total_appu_usd: count.nullish(),
	total_arpu_usd: count.nullish(),
	predict: map.nullish(),
	values: z.array(anaCohortValueReply).nullish(),
});
const anaFunnelValueReply = z.looseObject({
	period: count.nullish(),
	title: text.nullish(),
	value: count.nullish(),
	value_relative: count.nullish(),
	relative_changes: count.nullish(),
	following_changes: z
		.looseObject({
			title: text.nullish(),
			value: count.nullish(),
			value_relative: count.nullish(),
		})
		.nullish(),
	churn_reason_title: text.nullish(),
	churn_reasons: z.array(map).nullish(),
	values: z.array(map).nullish(),
});
const anaFunnelSegmentReply = z.looseObject({
	title: text.nullish(),
	type: text.nullish(),
	values: z.array(anaFunnelValueReply).nullish(),
});
const anaLtvdataReply = z.looseObject({
	title: text.nullish(),
	type: text.nullish(),
	value: count.nullish(),
	values: z.array(map).nullish(),
	cohort_size: count.nullish(),
});
const anaLtvmetricReply = z.looseObject({
	data: z.array(anaLtvdataReply).nullish(),
	description: text.nullish(),
	value: count.nullish(),
	unit: text.nullish(),
	title: text.nullish(),
});
const anaLtvdataResponseReply = z.looseObject({
	revenue: anaLtvmetricReply.nullish(),
	proceeds: anaLtvmetricReply.nullish(),
	net_revenue: anaLtvmetricReply.nullish(),
});
const anaPaywallPlacementInfoReply = z.looseObject({
	developer_id: id.nullish(),
	placement_name: text.nullish(),
	audience_name: text.nullish(),
	segment_name: text.nullish(),
	cross_placement_ab_test_name: text.nullish(),
	ab_test_name: text.nullish(),
	paywall_name: text.nullish(),
});
const anaOnboardingPlacementInfoReply = z.looseObject({
	developer_id: id.nullish(),
	placement_name: text.nullish(),
	audience_name: text.nullish(),
	segment_name: text.nullish(),
	cross_placement_ab_test_name: text.nullish(),
	ab_test_name: text.nullish(),
	onboarding_name: text.nullish(),
});
const anaFlowPlacementInfoReply = z.looseObject({
	developer_id: id.nullish(),
	placement_name: text.nullish(),
	audience_name: text.nullish(),
	segment_name: text.nullish(),
	cross_placement_ab_test_name: text.nullish(),
	ab_test_name: text.nullish(),
	flow_name: text.nullish(),
});
const anaPlacementInfoResponseReply = z.looseObject({
	paywall_placements: z.array(anaPaywallPlacementInfoReply).nullish(),
	onboarding_placements: z.array(anaOnboardingPlacementInfoReply).nullish(),
	flow_placements: z.array(anaFlowPlacementInfoReply).nullish(),
});
const webOfferReply = z.looseObject({
	category: text.nullish(),
	type: text.nullish(),
	id: id.nullish(),
});
const webProductReply = z.looseObject({
	title: text.nullish(),
	is_consumable: flag.nullish(),
	adapty_product_id: id.nullish(),
	vendor_product_id: id.nullish(),
	introductory_offer_eligibility: flag.nullish(),
	promotional_offer_eligibility: flag.nullish(),
	base_plan_id: id.nullish(),
	offer: webOfferReply.nullish(),
});
const webRemoteConfigReply = z.looseObject({
	lang: text.nullish(),
	data: text.nullish(),
});

export const adaptyEndpointInputSchemas = {
	'profiles.get': z
		.strictObject({
			customer_user_id: headerText()
				.optional()
				.describe('Your own ID of the user. Give this or profile_id'),
			profile_id: z
				.uuid()
				.optional()
				.describe('Adapty ID of the profile. Give this or customer_user_id'),
		})
		.refine(
			(value) =>
				(value.customer_user_id === undefined) !==
				(value.profile_id === undefined),
			'Give customer_user_id or profile_id, one of the two',
		),
	'profiles.create': z
		.strictObject({
			first_name: z.string().min(1).optional().describe('First name'),
			last_name: z.string().min(1).optional().describe('Last name'),
			gender: z.enum(['f', 'm', 'o']).optional().describe('Gender'),
			email: z.email().optional().describe('Email address'),
			phone_number: z.string().min(1).optional().describe('Phone number'),
			birthday: z.iso.date().optional().describe('Birthday'),
			ip_country: z
				.string()
				.regex(/^[A-Z]{2}$/, 'Two capital letters')
				.optional()
				.describe('Country the user is in, two letters'),
			ip_v4_address: z.ipv4().optional().describe('IPv4 address'),
			store_country: z
				.string()
				.regex(/^[A-Z]{2}$/, 'Two capital letters')
				.optional()
				.describe('Country of the app store account, two letters'),
			store: z
				.enum(['app_store', 'play_store', 'stripe', 'adapty', 'paddle'])
				.optional()
				.describe('Where the user makes purchases'),
			store_account_token: z.uuid().optional().describe('Store account token'),
			att_status: z
				.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3)])
				.optional()
				.describe(
					'App Tracking Transparency: 0 not determined, 1 restricted, 2 denied, 3 authorized',
				),
			analytics_disabled: z
				.boolean()
				.optional()
				.describe('true opts the user out of external analytics'),
			custom_attributes: z
				.array(
					z.strictObject({
						key: z
							.string()
							.regex(
								/^[A-Za-z0-9._-]{1,30}$/,
								'Up to 30 letters, digits, dashes, points and underscores',
							),
						value: z.union([z.string().max(50), z.number()]),
					}),
				)
				.min(1)
				.max(30)
				.optional()
				.describe(
					'Up to 30 attributes of your own. A value is text up to 50 characters, or a number',
				),
			installation_meta: z
				.strictObject({
					device_id: z.uuid(),
					device: z.string().optional(),
					locale: z.string().optional(),
					os: z.string().optional(),
					platform: z
						.enum(['iOS', 'macOS', 'iPadOS', 'Android', 'visionOS', 'web'])
						.optional(),
					timezone: z.string().optional(),
					user_agent: z.string().optional(),
					app_build: z.string().optional(),
					app_version: z.string().optional(),
					adapty_sdk_version: z.string().optional(),
					idfa: z.string().optional(),
					idfv: z.string().optional(),
					advertising_id: z.string().optional(),
					android_id: z.string().optional(),
					android_app_set_id: z.string().optional(),
				})
				.describe(
					'Installation of the app. device_id is the UUID of the user device in your own data, so ask for it if you have none',
				),
			customer_user_id: headerText()
				.optional()
				.describe('Your own ID of the user. Give this or profile_id'),
			profile_id: z
				.uuid()
				.optional()
				.describe('Adapty ID of the profile. Give this or customer_user_id'),
			platform: z
				.enum(['iOS', 'macOS', 'iPadOS', 'visionOS', 'Android', 'web'])
				.optional()
				.describe('Platform the user has the app on'),
		})
		.refine(
			(value) =>
				(value.customer_user_id === undefined) !==
				(value.profile_id === undefined),
			'Give customer_user_id or profile_id, one of the two',
		),
	'profiles.update': z
		.strictObject({
			first_name: z.string().min(1).optional().describe('First name'),
			last_name: z.string().min(1).optional().describe('Last name'),
			gender: z.enum(['f', 'm', 'o']).optional().describe('Gender'),
			email: z.email().optional().describe('Email address'),
			phone_number: z.string().min(1).optional().describe('Phone number'),
			birthday: z.iso.date().optional().describe('Birthday'),
			ip_country: z
				.string()
				.regex(/^[A-Z]{2}$/, 'Two capital letters')
				.optional()
				.describe('Country the user is in, two letters'),
			ip_v4_address: z.ipv4().optional().describe('IPv4 address'),
			store_country: z
				.string()
				.regex(/^[A-Z]{2}$/, 'Two capital letters')
				.optional()
				.describe('Country of the app store account, two letters'),
			store: z
				.enum(['app_store', 'play_store', 'stripe', 'adapty', 'paddle'])
				.optional()
				.describe('Where the user makes purchases'),
			store_account_token: z.uuid().optional().describe('Store account token'),
			att_status: z
				.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3)])
				.optional()
				.describe(
					'App Tracking Transparency: 0 not determined, 1 restricted, 2 denied, 3 authorized',
				),
			custom_attributes: z
				.array(
					z.strictObject({
						key: z
							.string()
							.regex(
								/^[A-Za-z0-9._-]{1,30}$/,
								'Up to 30 letters, digits, dashes, points and underscores',
							),
						value: z.union([z.string().max(50), z.number()]),
					}),
				)
				.min(1)
				.max(30)
				.optional()
				.describe(
					'Up to 30 attributes of your own. A value is text up to 50 characters, or a number',
				),
			installation_meta: z
				.strictObject({
					device_id: z.uuid(),
					device: z.string().optional(),
					locale: z.string().optional(),
					os: z.string().optional(),
					platform: z
						.enum(['iOS', 'macOS', 'iPadOS', 'Android', 'visionOS', 'web'])
						.optional(),
					timezone: z.string().optional(),
					user_agent: z.string().optional(),
					app_build: z.string().optional(),
					app_version: z.string().optional(),
					adapty_sdk_version: z.string().optional(),
					idfa: z.string().optional(),
					idfv: z.string().optional(),
					advertising_id: z.string().optional(),
					android_id: z.string().optional(),
					android_app_set_id: z.string().optional(),
				})
				.optional()
				.describe(
					'Installation of the app. Adapty documents it as required here too: if a change is refused without it, ask the user for the device_id, a UUID',
				),
			customer_user_id: headerText()
				.optional()
				.describe('Your own ID of the user. Give this or profile_id'),
			profile_id: z
				.uuid()
				.optional()
				.describe('Adapty ID of the profile. Give this or customer_user_id'),
			platform: z
				.enum(['iOS', 'macOS', 'iPadOS', 'visionOS', 'Android', 'web'])
				.optional()
				.describe('Platform the user has the app on'),
		})
		.refine(
			(value) =>
				(value.customer_user_id === undefined) !==
				(value.profile_id === undefined),
			'Give customer_user_id or profile_id, one of the two',
		)
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, v]) =>
						!['customer_user_id', 'profile_id', 'platform'].includes(name) &&
						v !== undefined,
				),
			'Give at least one value to save',
		),
	'profiles.setAnalyticsDisabled': z
		.strictObject({
			analytics_disabled: z
				.boolean()
				.describe('true opts the user out, false opts the user in again'),
			installation_meta: z
				.strictObject({
					device_id: z.uuid(),
					device: z.string().optional(),
					locale: z.string().optional(),
					os: z.string().optional(),
					platform: z
						.enum(['iOS', 'macOS', 'iPadOS', 'Android', 'visionOS', 'web'])
						.optional(),
					timezone: z.string().optional(),
					user_agent: z.string().optional(),
					app_build: z.string().optional(),
					app_version: z.string().optional(),
					adapty_sdk_version: z.string().optional(),
					idfa: z.string().optional(),
					idfv: z.string().optional(),
					advertising_id: z.string().optional(),
					android_id: z.string().optional(),
					android_app_set_id: z.string().optional(),
				})
				.optional()
				.describe(
					'Installation of the app. Adapty documents it as required here too: if a change is refused without it, ask the user for the device_id, a UUID',
				),
			customer_user_id: headerText()
				.optional()
				.describe('Your own ID of the user. Give this or profile_id'),
			profile_id: z
				.uuid()
				.optional()
				.describe('Adapty ID of the profile. Give this or customer_user_id'),
			platform: z
				.enum(['iOS', 'macOS', 'iPadOS', 'visionOS', 'Android', 'web'])
				.optional()
				.describe('Platform the user has the app on'),
		})
		.refine(
			(value) =>
				(value.customer_user_id === undefined) !==
				(value.profile_id === undefined),
			'Give customer_user_id or profile_id, one of the two',
		),
	'profiles.delete': z
		.strictObject({
			customer_user_id: headerText()
				.optional()
				.describe('Your own ID of the user. Give this or profile_id'),
			profile_id: z
				.uuid()
				.optional()
				.describe('Adapty ID of the profile. Give this or customer_user_id'),
		})
		.refine(
			(value) =>
				(value.customer_user_id === undefined) !==
				(value.profile_id === undefined),
			'Give customer_user_id or profile_id, one of the two',
		),
	'accessLevels.grant': z
		.strictObject({
			access_level_id: id.describe(
				'ID of the access level, from the Access Levels page',
			),
			starts_at: z.iso
				.datetime({ offset: true })
				.optional()
				.describe('When the access starts, at once if you leave it out'),
			expires_at: z.iso
				.datetime({ offset: true })
				.nullable()
				.describe('When it ends. null gives access for life'),
			customer_user_id: headerText()
				.optional()
				.describe('Your own ID of the user. Give this or profile_id'),
			profile_id: z
				.uuid()
				.optional()
				.describe('Adapty ID of the profile. Give this or customer_user_id'),
		})
		.refine(
			(value) =>
				(value.customer_user_id === undefined) !==
				(value.profile_id === undefined),
			'Give customer_user_id or profile_id, one of the two',
		)
		.refine(
			(value) =>
				!value.starts_at ||
				!value.expires_at ||
				Date.parse(value.starts_at) < Date.parse(value.expires_at),
			'expires_at is not after starts_at',
		),
	'accessLevels.revoke': z
		.strictObject({
			access_level_id: id.describe(
				'ID of the access level, from the Access Levels page',
			),
			revoke_at: z.iso
				.datetime({ offset: true })
				.optional()
				.describe('When the access ends. Leave out to end it now'),
			customer_user_id: headerText()
				.optional()
				.describe('Your own ID of the user. Give this or profile_id'),
			profile_id: z
				.uuid()
				.optional()
				.describe('Adapty ID of the profile. Give this or customer_user_id'),
		})
		.refine(
			(value) =>
				(value.customer_user_id === undefined) !==
				(value.profile_id === undefined),
			'Give customer_user_id or profile_id, one of the two',
		),
	'purchases.recordOneTime': z
		.strictObject({
			store: z
				.string()
				.min(1)
				.describe(
					'app_store, play_store, stripe, paddle, or the ID of a custom store',
				),
			environment: z
				.enum(['Production', 'Sandbox'])
				.describe('Production counts in revenue. Sandbox is for tests'),
			store_product_id: id.describe('Product ID in the store'),
			store_transaction_id: z
				.string()
				.min(1)
				.max(50)
				.describe(
					'ID of this transaction in the store. A new ID counts as a new transaction',
				),
			store_original_transaction_id: id.describe(
				'ID of the first transaction of the chain. The same as store_transaction_id for a first purchase',
			),
			is_family_shared: z
				.boolean()
				.optional()
				.describe('Bought through family sharing'),
			price: z
				.strictObject({
					country: z.string().regex(/^[A-Z]{2}$/),
					currency: z.string().regex(/^[A-Z]{3}$/),
					value: z.number().min(0),
					fee_amount: z.number().min(0).optional(),
					tax_amount: z.number().min(0).optional(),
				})
				.refine(
					(price) =>
						(price.fee_amount === undefined) ===
						(price.tax_amount === undefined),
					'Give fee_amount and tax_amount together, or neither',
				)
				.refine(
					(price) =>
						!(price.fee_amount || price.tax_amount) ||
						(price.fee_amount ?? 0) + (price.tax_amount ?? 0) < price.value,
					'fee_amount and tax_amount together must be less than value',
				)
				.describe(
					'What the user paid, tax included, in whole units of the currency such as 9.99. fee_amount is what the store keeps, tax_amount the tax: give both or neither. Repeat them on updates, refunds and second tries: with another value and without them, Adapty goes back to its default fee and no tax',
				),
			purchased_at: z.iso
				.datetime({ offset: true })
				.describe('When the purchase was made'),
			variation_id: id
				.nullable()
				.optional()
				.describe('Variation of the A/B test'),
			offer: z
				.strictObject({
					category: z.enum([
						'introductory',
						'promotional',
						'offer_code',
						'win_back',
						'retention',
					]),
					type: z.enum(['free_trial', 'pay_as_you_go', 'pay_up_front']),
					id: z.string().min(1).optional(),
				})
				.refine(
					(offer) => offer.category === 'introductory' || offer.id,
					'Every offer except an introductory one needs its id',
				)
				.nullable()
				.optional()
				.describe('Offer the user bought with'),
			refunded_at: z.iso
				.datetime({ offset: true })
				.nullable()
				.optional()
				.describe(
					'When the purchase was refunded. This records a refund, it does not make one',
				),
			cancellation_reason: z
				.enum([
					'billing_error',
					'cancelled_by_developer',
					'new_subscription_replace',
					'price_increase',
					'product_was_not_available',
					'refund',
					'unknown',
					'upgraded',
					'voluntarily_cancelled',
					'adapty_revoked',
				])
				.nullable()
				.optional()
				.describe('Why it was cancelled'),
			customer_user_id: headerText()
				.optional()
				.describe('Your own ID of the user. Give this or profile_id'),
			profile_id: z
				.uuid()
				.optional()
				.describe('Adapty ID of the profile. Give this or customer_user_id'),
		})
		.refine(
			(value) =>
				(value.customer_user_id === undefined) !==
				(value.profile_id === undefined),
			'Give customer_user_id or profile_id, one of the two',
		),
	'purchases.recordSubscription': z
		.strictObject({
			store: z
				.string()
				.min(1)
				.describe(
					'app_store, play_store, stripe, paddle, or the ID of a custom store',
				),
			environment: z
				.enum(['Production', 'Sandbox'])
				.describe('Production counts in revenue. Sandbox is for tests'),
			store_product_id: id.describe('Product ID in the store'),
			store_transaction_id: z
				.string()
				.min(1)
				.max(50)
				.describe(
					'ID of this transaction in the store. A new ID counts as a new transaction',
				),
			store_original_transaction_id: id.describe(
				'ID of the first transaction of the chain. The same as store_transaction_id for a first purchase',
			),
			is_family_shared: z
				.boolean()
				.optional()
				.describe('Bought through family sharing'),
			price: z
				.strictObject({
					country: z.string().regex(/^[A-Z]{2}$/),
					currency: z.string().regex(/^[A-Z]{3}$/),
					value: z.number().min(0),
					fee_amount: z.number().min(0).optional(),
					tax_amount: z.number().min(0).optional(),
				})
				.refine(
					(price) =>
						(price.fee_amount === undefined) ===
						(price.tax_amount === undefined),
					'Give fee_amount and tax_amount together, or neither',
				)
				.refine(
					(price) =>
						!(price.fee_amount || price.tax_amount) ||
						(price.fee_amount ?? 0) + (price.tax_amount ?? 0) < price.value,
					'fee_amount and tax_amount together must be less than value',
				)
				.describe(
					'What the user paid, tax included, in whole units of the currency such as 9.99. fee_amount is what the store keeps, tax_amount the tax: give both or neither. Repeat them on updates, refunds and second tries: with another value and without them, Adapty goes back to its default fee and no tax',
				),
			purchased_at: z.iso
				.datetime({ offset: true })
				.describe('When the purchase was made'),
			variation_id: id
				.nullable()
				.optional()
				.describe('Variation of the A/B test'),
			offer: z
				.strictObject({
					category: z.enum([
						'introductory',
						'promotional',
						'offer_code',
						'win_back',
						'retention',
					]),
					type: z.enum(['free_trial', 'pay_as_you_go', 'pay_up_front']),
					id: z.string().min(1).optional(),
				})
				.refine(
					(offer) => offer.category === 'introductory' || offer.id,
					'Every offer except an introductory one needs its id',
				)
				.nullable()
				.optional()
				.describe('Offer the user bought with'),
			refunded_at: z.iso
				.datetime({ offset: true })
				.nullable()
				.optional()
				.describe(
					'When the purchase was refunded. This records a refund, it does not make one',
				),
			cancellation_reason: z
				.enum([
					'billing_error',
					'cancelled_by_developer',
					'new_subscription_replace',
					'price_increase',
					'product_was_not_available',
					'refund',
					'unknown',
					'upgraded',
					'voluntarily_cancelled',
					'adapty_revoked',
				])
				.nullable()
				.optional()
				.describe('Why it was cancelled'),
			originally_purchased_at: z.iso
				.datetime({ offset: true })
				.describe('When the subscription first started'),
			expires_at: z.iso
				.datetime({ offset: true })
				.describe('When the paid period ends'),
			renew_status: z.boolean().describe('Whether it will renew'),
			renew_status_changed_at: z.iso
				.datetime({ offset: true })
				.nullable()
				.optional()
				.describe('When renew_status changed'),
			billing_issue_detected_at: z.iso
				.datetime({ offset: true })
				.nullable()
				.optional()
				.describe('When a payment failed. null when it is solved'),
			grace_period_expires_at: z.iso
				.datetime({ offset: true })
				.nullable()
				.optional()
				.describe('When the grace period ends'),
			customer_user_id: headerText()
				.optional()
				.describe('Your own ID of the user. Give this or profile_id'),
			profile_id: z
				.uuid()
				.optional()
				.describe('Adapty ID of the profile. Give this or customer_user_id'),
		})
		.refine(
			(value) =>
				(value.customer_user_id === undefined) !==
				(value.profile_id === undefined),
			'Give customer_user_id or profile_id, one of the two',
		)
		.refine(
			(value) =>
				Date.parse(value.originally_purchased_at) <=
				Date.parse(value.purchased_at),
			'originally_purchased_at is after purchased_at',
		)
		.refine(
			(value) => Date.parse(value.expires_at) >= Date.parse(value.purchased_at),
			'expires_at is before purchased_at',
		),
	'purchases.importStripe': z.strictObject({
		customer_user_id: id.describe('Your own ID of the user'),
		stripe_token: z
			.string()
			.regex(
				/^(sub|pi)_\w+$/,
				'A Stripe subscription (sub_) or payment intent (pi_) ID',
			)
			.describe(
				'Stripe ID of the subscription (sub_) or the payment intent (pi_)',
			),
	}),
	'purchases.importPaddle': z.strictObject({
		customer_user_id: id.describe('Your own ID of the user'),
		paddle_token: z
			.string()
			.regex(
				/^(txn|sub)_\w+$/,
				'A Paddle transaction (txn_) or subscription (sub_) ID',
			)
			.describe(
				'Paddle ID of the transaction (txn_) or the subscription (sub_)',
			),
	}),
	'refundSaver.get': z
		.strictObject({
			customer_user_id: headerText()
				.optional()
				.describe('Your own ID of the user. Give this or profile_id'),
			profile_id: z
				.uuid()
				.optional()
				.describe('Adapty ID of the profile. Give this or customer_user_id'),
		})
		.refine(
			(value) =>
				(value.customer_user_id === undefined) !==
				(value.profile_id === undefined),
			'Give customer_user_id or profile_id, one of the two',
		),
	'refundSaver.update': z
		.strictObject({
			custom_preference: z
				.enum(['no_preference', 'grant', 'grant_prorated', 'decline'])
				.optional()
				.describe(
					'grant: approve every request. grant_prorated: approve the part not used yet, App Store only. no_preference: leave it to the store. decline: ask the store to refuse',
				),
			consent: z
				.boolean()
				.optional()
				.describe(
					'true only if this user agreed to share their data with Apple',
				),
			customer_user_id: headerText()
				.optional()
				.describe('Your own ID of the user. Give this or profile_id'),
			profile_id: z
				.uuid()
				.optional()
				.describe('Adapty ID of the profile. Give this or customer_user_id'),
		})
		.refine(
			(value) =>
				(value.customer_user_id === undefined) !==
				(value.profile_id === undefined),
			'Give customer_user_id or profile_id, one of the two',
		)
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, v]) =>
						!['customer_user_id', 'profile_id', 'platform'].includes(name) &&
						v !== undefined,
				),
			'Give at least one value to save',
		),
	'integrationIds.get': z
		.strictObject({
			customer_user_id: headerText()
				.optional()
				.describe('Your own ID of the user. Give this or profile_id'),
			profile_id: z
				.uuid()
				.optional()
				.describe('Adapty ID of the profile. Give this or customer_user_id'),
		})
		.refine(
			(value) =>
				(value.customer_user_id === undefined) !==
				(value.profile_id === undefined),
			'Give customer_user_id or profile_id, one of the two',
		),
	'integrationIds.set': z
		.strictObject({
			adjust_device_id: id.optional().describe('Adjust device ID'),
			airbridge_device_id: id.optional().describe('Airbridge device ID'),
			amplitude_device_id: id.optional().describe('Amplitude device ID'),
			amplitude_user_id: id.optional().describe('Amplitude user ID'),
			appmetrica_device_id: id.optional().describe('AppMetrica device ID'),
			appmetrica_profile_id: id.optional().describe('AppMetrica profile ID'),
			appsflyer_id: id.optional().describe('AppsFlyer ID'),
			branch_id: id.optional().describe('Branch ID'),
			facebook_anonymous_id: id.optional().describe('Facebook anonymous ID'),
			firebase_app_instance_id: id
				.optional()
				.describe('Firebase app instance ID'),
			mixpanel_user_id: id.optional().describe('Mixpanel user ID'),
			one_signal_player_id: id
				.optional()
				.describe('OneSignal player ID, the older kind'),
			one_signal_subscription_id: id
				.optional()
				.describe('OneSignal subscription ID'),
			posthog_distinct_user_id: id.optional().describe('PostHog distinct ID'),
			pushwoosh_hwid: z
				.string()
				.min(1)
				.optional()
				.describe('Pushwoosh hardware ID'),
			tenjin_analytics_installation_id: id
				.optional()
				.describe('Tenjin installation ID'),
			customer_user_id: headerText()
				.optional()
				.describe('Your own ID of the user. Give this or profile_id'),
			profile_id: z
				.uuid()
				.optional()
				.describe('Adapty ID of the profile. Give this or customer_user_id'),
		})
		.refine(
			(value) =>
				(value.customer_user_id === undefined) !==
				(value.profile_id === undefined),
			'Give customer_user_id or profile_id, one of the two',
		)
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, v]) =>
						!['customer_user_id', 'profile_id', 'platform'].includes(name) &&
						v !== undefined,
				),
			'Give at least one value to save',
		),
	'paywalls.list': z.strictObject({
		page: z.number().int().min(1).optional().describe('Page, from 1'),
		page_size: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('How many on a page, 20 if you leave it out'),
	}),
	'paywalls.get': z.strictObject({
		paywall_id: z.uuid().describe('Paywall ID, from paywalls.list'),
	}),
	'paywalls.updateRemoteConfigs': z.strictObject({
		paywall_id: z.uuid().describe('Paywall ID, from paywalls.list'),
		remote_configs: z
			.array(z.strictObject({ locale: z.string().min(1), data: jsonText() }))
			.min(1)
			.refine(
				(all) => new Set(all.map((one) => one.locale)).size === all.length,
				'Give each language once',
			)
			.describe(
				'Every remote config the paywall must have. data is the config as JSON text',
			),
	}),
	'currency.listBalances': z
		.strictObject({
			customer_user_id: headerText()
				.optional()
				.describe('Your own ID of the user. Give this or profile_id'),
			profile_id: z
				.uuid()
				.optional()
				.describe('Adapty ID of the profile. Give this or customer_user_id'),
		})
		.refine(
			(value) =>
				(value.customer_user_id === undefined) !==
				(value.profile_id === undefined),
			'Give customer_user_id or profile_id, one of the two',
		),
	'currency.listTransactions': z
		.strictObject({
			currency_code: z
				.string()
				.min(1)
				.optional()
				.describe('Only this currency'),
			cursor: z
				.string()
				.min(1)
				.optional()
				.describe('From pagination.next_cursor of the last reply'),
			limit: z
				.number()
				.int()
				.min(1)
				.max(100)
				.optional()
				.describe('How many to return'),
			customer_user_id: headerText()
				.optional()
				.describe('Your own ID of the user. Give this or profile_id'),
			profile_id: z
				.uuid()
				.optional()
				.describe('Adapty ID of the profile. Give this or customer_user_id'),
		})
		.refine(
			(value) =>
				(value.customer_user_id === undefined) !==
				(value.profile_id === undefined),
			'Give customer_user_id or profile_id, one of the two',
		),
	'currency.createTransaction': z
		.strictObject({
			items: z
				.array(
					z.strictObject({
						currency_code: z.string().min(1),
						amount: z
							.int32()
							.refine((amount) => amount !== 0, 'The amount cannot be 0'),
					}),
				)
				.min(1)
				.max(20)
				.refine(
					(all) =>
						new Set(all.map((one) => one.currency_code)).size === all.length,
					'Give each currency once',
				)
				.describe(
					'Up to 20 changes, one per currency. A positive amount adds, a negative one takes away',
				),
			operation: z
				.enum([
					'reward',
					'top_up',
					'refund',
					'spend',
					'spend_reversal',
					'reward_reversal',
					'exchange',
					'expiry',
					'migration',
					'adjustment',
				])
				.optional()
				.describe(
					'What it means. Adapty needs this for its currency analytics',
				),
			feature: z
				.string()
				.regex(/^\w{1,32}(\.\w{1,32})?$/)
				.optional()
				.describe(
					'What it was spent on or given for: one word, or two with a dot between',
				),
			customer_placement_id: z
				.string()
				.regex(/^[\w.-]{1,128}$/)
				.optional()
				.describe('Screen of your app where it happened, your own ID'),
			reference_id: z
				.string()
				.min(1)
				.max(128)
				.optional()
				.describe(
					'ID in your own system, such as a support ticket. No personal data',
				),
			metadata: z
				.record(z.string().regex(/^[a-z0-9_]{1,30}$/), z.string().max(200))
				.refine((all) => Object.keys(all).length <= 5, 'At most 5 entries')
				.optional()
				.describe('Up to 5 notes of your own'),
			is_sandbox: z.boolean().optional().describe('true for a test'),
			store: z
				.string()
				.min(1)
				.max(30)
				.optional()
				.describe(
					'Store of the purchase this belongs to. If that purchase is refunded, Adapty takes the currency back, except in a custom store. Give it with store_transaction_id',
				),
			store_transaction_id: z
				.string()
				.min(1)
				.max(50)
				.optional()
				.describe('Transaction ID of that purchase'),
			customer_user_id: headerText()
				.optional()
				.describe('Your own ID of the user. Give this or profile_id'),
			profile_id: z
				.uuid()
				.optional()
				.describe('Adapty ID of the profile. Give this or customer_user_id'),
			idempotency_key: z
				.uuidv4()
				.describe(
					'A new random UUID v4 for this change. Use the same one only to repeat it',
				),
		})
		.refine(
			(value) =>
				(value.customer_user_id === undefined) !==
				(value.profile_id === undefined),
			'Give customer_user_id or profile_id, one of the two',
		)
		.refine(
			(value) =>
				(value.store === undefined) ===
				(value.store_transaction_id === undefined),
			'Give store and store_transaction_id together, or neither',
		),
	'analytics.getChart': z.strictObject({
		chart_id: z
			.enum([
				'revenue',
				'mrr',
				'arr',
				'arppu',
				'subscriptions_active',
				'subscriptions_new',
				'subscriptions_renewal_cancelled',
				'subscriptions_expired',
				'trials_active',
				'trials_new',
				'trials_renewal_cancelled',
				'trials_expired',
				'grace_period',
				'billing_issue',
				'refund_events',
				'refund_money',
				'non_subscriptions',
				'arpu',
				'installs',
			])
			.describe('Chart'),
		filters: z
			.strictObject({
				date: z.array(z.iso.date()).min(1).max(2).refine(ordered, ORDER),
				compare_date: z
					.array(z.iso.date())
					.min(1)
					.max(2)
					.refine(ordered, ORDER)
					.optional(),
				country: z
					.array(z.string().regex(/^[A-Za-z]{2}$/))
					.min(1)
					.optional(),
				store: z.array(z.string().min(1)).min(1).optional(),
				store_product_id: z.array(z.string().min(1)).min(1).optional(),
				duration: z.array(z.string().min(1)).min(1).optional(),
				virtual_currency: z.array(z.string().min(1)).min(1).optional(),
				attribution_source: z.array(z.string().min(1)).min(1).optional(),
				attribution_status: z.array(z.string().min(1)).min(1).optional(),
				attribution_channel: z.array(z.string().min(1)).min(1).optional(),
				attribution_campaign: z.array(z.string().min(1)).min(1).optional(),
				attribution_adgroup: z.array(z.string().min(1)).min(1).optional(),
				attribution_adset: z.array(z.string().min(1)).min(1).optional(),
				attribution_creative: z.array(z.string().min(1)).min(1).optional(),
				offer_category: z.array(z.string().min(1)).min(1).optional(),
				offer_type: z.array(z.string().min(1)).min(1).optional(),
				offer_id: z.array(z.string().min(1)).min(1).optional(),
				flow_screen_id: z.array(z.string().min(1)).min(1).optional(),
				placement_id: z.array(z.uuid()).min(1).optional(),
				audience_id: z.array(z.uuid()).min(1).optional(),
				paywall_id: z.array(z.uuid()).min(1).optional(),
				flow_id: z.array(z.uuid()).min(1).optional(),
				segment_id: z.array(z.uuid()).min(1).optional(),
			})
			.describe(
				'date is one day, or the first and last day. store_product_id needs the store in front, such as app_store:premium_monthly. placement_id, audience_id, paywall_id, flow_id and segment_id are the UUIDs in dashboard addresses',
			),
		period_unit: z
			.enum(['month', 'day', 'week', 'quarter', 'year'])
			.optional()
			.describe('Size of one step'),
		date_type: z
			.enum(['purchase_date', 'profile_install_date'])
			.optional()
			.describe(
				'Count by the day of the purchase or by the day of the install',
			),
		segmentation: z
			.enum([
				'period',
				'renewal_status',
				'cancellation_reason',
				'store_product_id',
				'country',
				'store',
				'paywall_id',
				'audience_id',
				'placement_id',
				'flow_id',
				'flow_screen_id',
				'segment_id',
				'duration',
				'offer_category',
				'offer_type',
				'offer_id',
				'attribution_source',
				'attribution_status',
				'attribution_channel',
				'attribution_campaign',
				'attribution_adgroup',
				'attribution_adset',
				'attribution_creative',
				'day',
				'week',
				'month',
				'year',
			])
			.optional()
			.describe('Split into one series per value of this'),
		timezone: z
			.string()
			.regex(/^[A-Za-z_]+(\/[A-Za-z0-9_+-]+)*$/)
			.optional()
			.describe('Time zone that days are counted in, such as Europe/Berlin'),
	}),
	'analytics.getCohorts': z.strictObject({
		filters: z
			.strictObject({
				date: z.array(z.iso.date()).min(1).max(2).refine(ordered, ORDER),
				compare_date: z
					.array(z.iso.date())
					.min(1)
					.max(2)
					.refine(ordered, ORDER)
					.optional(),
				country: z
					.array(z.string().regex(/^[A-Za-z]{2}$/))
					.min(1)
					.optional(),
				store: z.array(z.string().min(1)).min(1).optional(),
				store_product_id: z.array(z.string().min(1)).min(1).optional(),
				duration: z.array(z.string().min(1)).min(1).optional(),
				virtual_currency: z.array(z.string().min(1)).min(1).optional(),
				attribution_source: z.array(z.string().min(1)).min(1).optional(),
				attribution_status: z.array(z.string().min(1)).min(1).optional(),
				attribution_channel: z.array(z.string().min(1)).min(1).optional(),
				attribution_campaign: z.array(z.string().min(1)).min(1).optional(),
				attribution_adgroup: z.array(z.string().min(1)).min(1).optional(),
				attribution_adset: z.array(z.string().min(1)).min(1).optional(),
				attribution_creative: z.array(z.string().min(1)).min(1).optional(),
				offer_category: z.array(z.string().min(1)).min(1).optional(),
				offer_type: z.array(z.string().min(1)).min(1).optional(),
				offer_id: z.array(z.string().min(1)).min(1).optional(),
				flow_screen_id: z.array(z.string().min(1)).min(1).optional(),
				placement_id: z.array(z.uuid()).min(1).optional(),
				audience_id: z.array(z.uuid()).min(1).optional(),
				paywall_id: z.array(z.uuid()).min(1).optional(),
				flow_id: z.array(z.uuid()).min(1).optional(),
				segment_id: z.array(z.uuid()).min(1).optional(),
			})
			.describe(
				'date is one day, or the first and last day. store_product_id needs the store in front, such as app_store:premium_monthly. placement_id, audience_id, paywall_id, flow_id and segment_id are the UUIDs in dashboard addresses',
			),
		period_unit: z
			.enum(['month', 'day', 'week', 'quarter', 'year'])
			.optional()
			.describe('Size of one step'),
		period_type: z
			.enum(['renewals', 'days'])
			.optional()
			.describe('Count by renewals or by days'),
		value_type: z
			.enum(['absolute', 'relative'])
			.optional()
			.describe('How values are shown'),
		value_field: z
			.enum([
				'revenue',
				'arppu',
				'arpu',
				'arpas',
				'subscribers',
				'subscriptions',
			])
			.optional()
			.describe('Value'),
		accounting_type: z
			.enum(['revenue', 'proceeds', 'net_revenue'])
			.optional()
			.describe(
				'proceeds is after store fees, net_revenue after fees and taxes',
			),
		renewal_days: z
			.array(z.number().int().min(0))
			.min(1)
			.optional()
			.describe('Days since the install, for period_type days'),
		prediction_months: z
			.union([
				z.literal(3),
				z.literal(6),
				z.literal(9),
				z.literal(12),
				z.literal(18),
				z.literal(24),
			])
			.optional()
			.describe('Months to predict'),
		timezone: z
			.string()
			.regex(/^[A-Za-z_]+(\/[A-Za-z0-9_+-]+)*$/)
			.optional()
			.describe('Time zone that days are counted in, such as Europe/Berlin'),
	}),
	'analytics.getConversion': z.strictObject({
		filters: z
			.strictObject({
				date: z.array(z.iso.date()).min(1).max(2).refine(ordered, ORDER),
				compare_date: z
					.array(z.iso.date())
					.min(1)
					.max(2)
					.refine(ordered, ORDER)
					.optional(),
				country: z
					.array(z.string().regex(/^[A-Za-z]{2}$/))
					.min(1)
					.optional(),
				store: z.array(z.string().min(1)).min(1).optional(),
				store_product_id: z.array(z.string().min(1)).min(1).optional(),
				duration: z.array(z.string().min(1)).min(1).optional(),
				virtual_currency: z.array(z.string().min(1)).min(1).optional(),
				attribution_source: z.array(z.string().min(1)).min(1).optional(),
				attribution_status: z.array(z.string().min(1)).min(1).optional(),
				attribution_channel: z.array(z.string().min(1)).min(1).optional(),
				attribution_campaign: z.array(z.string().min(1)).min(1).optional(),
				attribution_adgroup: z.array(z.string().min(1)).min(1).optional(),
				attribution_adset: z.array(z.string().min(1)).min(1).optional(),
				attribution_creative: z.array(z.string().min(1)).min(1).optional(),
				offer_category: z.array(z.string().min(1)).min(1).optional(),
				offer_type: z.array(z.string().min(1)).min(1).optional(),
				offer_id: z.array(z.string().min(1)).min(1).optional(),
				flow_screen_id: z.array(z.string().min(1)).min(1).optional(),
				placement_id: z.array(z.uuid()).min(1).optional(),
				audience_id: z.array(z.uuid()).min(1).optional(),
				paywall_id: z.array(z.uuid()).min(1).optional(),
				flow_id: z.array(z.uuid()).min(1).optional(),
				segment_id: z.array(z.uuid()).min(1).optional(),
			})
			.describe(
				'date is one day, or the first and last day. store_product_id needs the store in front, such as app_store:premium_monthly. placement_id, audience_id, paywall_id, flow_id and segment_id are the UUIDs in dashboard addresses',
			),
		from_period: z
			.union([z.string().min(1), z.number()])
			.nullable()
			.describe(
				'State to start from, as the Conversion page of Adapty numbers it. 1 is the first payment. Adapty lists no other values',
			),
		to_period: z
			.string()
			.min(1)
			.describe('State to reach, such as 6+ for more than 6 periods'),
		period_unit: z
			.enum(['day', 'week', 'month', 'quarter', 'year'])
			.optional()
			.describe('Size of one step'),
		date_type: z
			.enum(['purchase_date', 'profile_install_date'])
			.optional()
			.describe(
				'Count by the day of the purchase or by the day of the install',
			),
		segmentation: z
			.enum([
				'period',
				'renewal_status',
				'cancellation_reason',
				'store_product_id',
				'country',
				'store',
				'paywall_id',
				'audience_id',
				'placement_id',
				'flow_id',
				'flow_screen_id',
				'segment_id',
				'duration',
				'offer_category',
				'offer_type',
				'offer_id',
				'attribution_source',
				'attribution_status',
				'attribution_channel',
				'attribution_campaign',
				'attribution_adgroup',
				'attribution_adset',
				'attribution_creative',
				'day',
				'week',
				'month',
				'year',
			])
			.optional()
			.describe('Split into one series per value of this'),
		timezone: z
			.string()
			.regex(/^[A-Za-z_]+(\/[A-Za-z0-9_+-]+)*$/)
			.optional()
			.describe('Time zone that days are counted in, such as Europe/Berlin'),
	}),
	'analytics.getFunnel': z.strictObject({
		filters: z
			.strictObject({
				date: z.array(z.iso.date()).min(1).max(2).refine(ordered, ORDER),
				compare_date: z
					.array(z.iso.date())
					.min(1)
					.max(2)
					.refine(ordered, ORDER)
					.optional(),
				country: z
					.array(z.string().regex(/^[A-Za-z]{2}$/))
					.min(1)
					.optional(),
				store: z.array(z.string().min(1)).min(1).optional(),
				store_product_id: z.array(z.string().min(1)).min(1).optional(),
				duration: z.array(z.string().min(1)).min(1).optional(),
				virtual_currency: z.array(z.string().min(1)).min(1).optional(),
				attribution_source: z.array(z.string().min(1)).min(1).optional(),
				attribution_status: z.array(z.string().min(1)).min(1).optional(),
				attribution_channel: z.array(z.string().min(1)).min(1).optional(),
				attribution_campaign: z.array(z.string().min(1)).min(1).optional(),
				attribution_adgroup: z.array(z.string().min(1)).min(1).optional(),
				attribution_adset: z.array(z.string().min(1)).min(1).optional(),
				attribution_creative: z.array(z.string().min(1)).min(1).optional(),
				offer_category: z.array(z.string().min(1)).min(1).optional(),
				offer_type: z.array(z.string().min(1)).min(1).optional(),
				offer_id: z.array(z.string().min(1)).min(1).optional(),
				flow_screen_id: z.array(z.string().min(1)).min(1).optional(),
				placement_id: z.array(z.uuid()).min(1).optional(),
				audience_id: z.array(z.uuid()).min(1).optional(),
				paywall_id: z.array(z.uuid()).min(1).optional(),
				flow_id: z.array(z.uuid()).min(1).optional(),
				segment_id: z.array(z.uuid()).min(1).optional(),
			})
			.describe(
				'date is one day, or the first and last day. store_product_id needs the store in front, such as app_store:premium_monthly. placement_id, audience_id, paywall_id, flow_id and segment_id are the UUIDs in dashboard addresses',
			),
		show_value_as: z
			.enum(['both', 'absolute', 'relative'])
			.optional()
			.describe('How values are shown'),
		segmentation: z
			.enum([
				'period',
				'renewal_status',
				'cancellation_reason',
				'store_product_id',
				'country',
				'store',
				'paywall_id',
				'audience_id',
				'placement_id',
				'flow_id',
				'flow_screen_id',
				'segment_id',
				'duration',
				'offer_category',
				'offer_type',
				'offer_id',
				'attribution_source',
				'attribution_status',
				'attribution_channel',
				'attribution_campaign',
				'attribution_adgroup',
				'attribution_adset',
				'attribution_creative',
				'day',
				'week',
				'month',
				'year',
			])
			.optional()
			.describe('Split into one series per value of this'),
		timezone: z
			.string()
			.regex(/^[A-Za-z_]+(\/[A-Za-z0-9_+-]+)*$/)
			.optional()
			.describe('Time zone that days are counted in, such as Europe/Berlin'),
	}),
	'analytics.getLtv': z.strictObject({
		filters: z
			.strictObject({
				date: z.array(z.iso.date()).min(1).max(2).refine(ordered, ORDER),
				compare_date: z
					.array(z.iso.date())
					.min(1)
					.max(2)
					.refine(ordered, ORDER)
					.optional(),
				country: z
					.array(z.string().regex(/^[A-Za-z]{2}$/))
					.min(1)
					.optional(),
				store: z.array(z.string().min(1)).min(1).optional(),
				store_product_id: z.array(z.string().min(1)).min(1).optional(),
				duration: z.array(z.string().min(1)).min(1).optional(),
				virtual_currency: z.array(z.string().min(1)).min(1).optional(),
				attribution_source: z.array(z.string().min(1)).min(1).optional(),
				attribution_status: z.array(z.string().min(1)).min(1).optional(),
				attribution_channel: z.array(z.string().min(1)).min(1).optional(),
				attribution_campaign: z.array(z.string().min(1)).min(1).optional(),
				attribution_adgroup: z.array(z.string().min(1)).min(1).optional(),
				attribution_adset: z.array(z.string().min(1)).min(1).optional(),
				attribution_creative: z.array(z.string().min(1)).min(1).optional(),
				offer_category: z.array(z.string().min(1)).min(1).optional(),
				offer_type: z.array(z.string().min(1)).min(1).optional(),
				offer_id: z.array(z.string().min(1)).min(1).optional(),
				flow_screen_id: z.array(z.string().min(1)).min(1).optional(),
				placement_id: z.array(z.uuid()).min(1).optional(),
				audience_id: z.array(z.uuid()).min(1).optional(),
				paywall_id: z.array(z.uuid()).min(1).optional(),
				flow_id: z.array(z.uuid()).min(1).optional(),
				segment_id: z.array(z.uuid()).min(1).optional(),
			})
			.describe(
				'date is one day, or the first and last day. store_product_id needs the store in front, such as app_store:premium_monthly. placement_id, audience_id, paywall_id, flow_id and segment_id are the UUIDs in dashboard addresses',
			),
		period_unit: z
			.enum(['month', 'day', 'week', 'quarter', 'year'])
			.optional()
			.describe('Size of one step'),
		period_type: z
			.enum(['renewals', 'days'])
			.optional()
			.describe('Count by renewals or by days'),
		segmentation: z
			.enum([
				'period',
				'renewal_status',
				'cancellation_reason',
				'store_product_id',
				'country',
				'store',
				'paywall_id',
				'audience_id',
				'placement_id',
				'flow_id',
				'flow_screen_id',
				'segment_id',
				'duration',
				'offer_category',
				'offer_type',
				'offer_id',
				'attribution_source',
				'attribution_status',
				'attribution_channel',
				'attribution_campaign',
				'attribution_adgroup',
				'attribution_adset',
				'attribution_creative',
				'day',
				'week',
				'month',
				'year',
			])
			.optional()
			.describe('Split into one series per value of this'),
		timezone: z
			.string()
			.regex(/^[A-Za-z_]+(\/[A-Za-z0-9_+-]+)*$/)
			.optional()
			.describe('Time zone that days are counted in, such as Europe/Berlin'),
	}),
	'analytics.getRetention': z.strictObject({
		filters: z
			.strictObject({
				date: z.array(z.iso.date()).min(1).max(2).refine(ordered, ORDER),
				compare_date: z
					.array(z.iso.date())
					.min(1)
					.max(2)
					.refine(ordered, ORDER)
					.optional(),
				country: z
					.array(z.string().regex(/^[A-Za-z]{2}$/))
					.min(1)
					.optional(),
				store: z.array(z.string().min(1)).min(1).optional(),
				store_product_id: z.array(z.string().min(1)).min(1).optional(),
				duration: z.array(z.string().min(1)).min(1).optional(),
				virtual_currency: z.array(z.string().min(1)).min(1).optional(),
				attribution_source: z.array(z.string().min(1)).min(1).optional(),
				attribution_status: z.array(z.string().min(1)).min(1).optional(),
				attribution_channel: z.array(z.string().min(1)).min(1).optional(),
				attribution_campaign: z.array(z.string().min(1)).min(1).optional(),
				attribution_adgroup: z.array(z.string().min(1)).min(1).optional(),
				attribution_adset: z.array(z.string().min(1)).min(1).optional(),
				attribution_creative: z.array(z.string().min(1)).min(1).optional(),
				offer_category: z.array(z.string().min(1)).min(1).optional(),
				offer_type: z.array(z.string().min(1)).min(1).optional(),
				offer_id: z.array(z.string().min(1)).min(1).optional(),
				flow_screen_id: z.array(z.string().min(1)).min(1).optional(),
				placement_id: z.array(z.uuid()).min(1).optional(),
				audience_id: z.array(z.uuid()).min(1).optional(),
				paywall_id: z.array(z.uuid()).min(1).optional(),
				flow_id: z.array(z.uuid()).min(1).optional(),
				segment_id: z.array(z.uuid()).min(1).optional(),
			})
			.describe(
				'date is one day, or the first and last day. store_product_id needs the store in front, such as app_store:premium_monthly. placement_id, audience_id, paywall_id, flow_id and segment_id are the UUIDs in dashboard addresses',
			),
		segmentation: z
			.enum([
				'period',
				'renewal_status',
				'cancellation_reason',
				'store_product_id',
				'country',
				'store',
				'paywall_id',
				'audience_id',
				'placement_id',
				'flow_id',
				'flow_screen_id',
				'segment_id',
				'duration',
				'offer_category',
				'offer_type',
				'offer_id',
				'attribution_source',
				'attribution_status',
				'attribution_channel',
				'attribution_campaign',
				'attribution_adgroup',
				'attribution_adset',
				'attribution_creative',
				'day',
				'week',
				'month',
				'year',
			])
			.optional()
			.describe('Split into one series per value of this'),
		use_trial: z.boolean().optional().describe('Start from the trial'),
		timezone: z
			.string()
			.regex(/^[A-Za-z_]+(\/[A-Za-z0-9_+-]+)*$/)
			.optional()
			.describe('Time zone that days are counted in, such as Europe/Berlin'),
	}),
	'analytics.listPlacements': z.strictObject({
		placement_type: z
			.enum(['paywall', 'onboarding', 'flow'])
			.describe('Type of placement'),
	}),
	'mail.saveProfile': z
		.strictObject({
			external_profile_id: id.describe(
				'Stable ID of the user in your app. Never a per-install ID',
			),
			external_created_at: z.iso
				.datetime({ offset: true })
				.describe('When the user was created'),
			email: z.email().describe('Email address. Later saves do not change it'),
			customer_user_id: id
				.optional()
				.describe('ID of the user in your own system, if Adapty knows it too'),
			first_name: z.string().min(1).optional().describe('First name'),
			last_name: z.string().min(1).optional().describe('Last name'),
			gender: z.string().min(1).optional().describe('Gender'),
			birthday: z.iso
				.date()
				.optional()
				.describe('Birthday, for birthday emails'),
			country: z
				.string()
				.regex(/^[A-Z]{2}$/, 'Two capital letters')
				.optional()
				.describe('Country, two letters'),
			store_country: z
				.string()
				.regex(/^[A-Z]{2}$/, 'Two capital letters')
				.optional()
				.describe('Country of the app store account'),
			email_consent: z
				.enum(['no', 'yes', 'keep'])
				.describe(
					'What the person answered about marketing email. Never guess it. keep leaves the saved answer as it is, for a person who is in Adapty Mail already: a new person without an answer gets marketing email',
				),
			already_saved: z
				.literal(true)
				.optional()
				.describe(
					'Needed with keep: say it only when you know that this person was saved before. Adapty Mail has no way to look a person up, so the plugin cannot check it. It is not sent',
				),
			custom_attributes: z
				.record(z.string().min(1), z.union([z.string(), z.number()]))
				.optional()
				.describe('Attributes for segments'),
			device_info: z
				.strictObject({
					platform: z.string().min(1),
					device: z.string().optional(),
					os: z.string().optional(),
					locale: z.string().optional(),
					timezone: z.string().optional(),
					app_version: z.string().optional(),
				})
				.optional()
				.describe(
					'Device. locale picks the language of emails, timezone the hour',
				),
		})
		.refine(
			(value) => value.email_consent !== 'keep' || value.already_saved,
			'keep needs already_saved: true, because a new person without an answer gets marketing email, and Adapty Mail has no way to look one up',
		),
	'mail.deleteProfile': z
		.strictObject({
			external_profile_id: id
				.optional()
				.describe('Stable ID of the user in your app. Never a per-install ID'),
			customer_user_id: id
				.optional()
				.describe('ID of the user in your own system, if Adapty knows it too'),
			email: z.email().optional().describe('Email address'),
		})
		.refine(
			(value) =>
				[value.external_profile_id, value.customer_user_id, value.email].filter(
					(one) => one !== undefined,
				).length === 1,
			'Give one of external_profile_id, customer_user_id and email',
		),
	'mail.sendTransactionEvent': z
		.strictObject({
			event_type: z
				.enum([
					'subscription_started',
					'subscription_renewed',
					'subscription_renewal_cancelled',
					'subscription_renewal_reactivated',
					'billing_issue_detected',
					'entered_grace_period',
					'subscription_refunded',
					'subscription_expired',
					'non_subscription_purchase',
					'non_subscription_purchase_refunded',
				])
				.describe('What happened'),
			event_id: id.describe(
				'Your own ID of this event. Use a new one for each event, and the same one when you repeat a call',
			),
			event_datetime: z.iso
				.datetime({ offset: true })
				.describe('When it was recorded'),
			external_profile_id: id.describe(
				'Stable ID of the user in your app. Never a per-install ID',
			),
			customer_user_id: id
				.optional()
				.describe('ID of the user in your own system, if Adapty knows it too'),
			email: z
				.email()
				.optional()
				.describe('Email address, only to find the person'),
			store: z
				.string()
				.min(1)
				.describe('Store, such as app_store, play_store or stripe'),
			store_product_id: id.describe('Product ID in the store'),
			store_transaction_id: id.describe('Transaction ID in the store'),
			store_original_transaction_id: id.describe(
				'ID of the first transaction of the chain',
			),
			purchased_at: z.iso
				.datetime({ offset: true })
				.describe('When this transaction was made'),
			originally_purchased_at: z.iso
				.datetime({ offset: true })
				.describe('When the subscription first started'),
			price_usd: z
				.string()
				.regex(/^\d+(\.\d+)?$/)
				.optional()
				.describe('Amount in USD as text'),
			expires_at: z.iso
				.datetime({ offset: true })
				.optional()
				.describe(
					'When the paid period ends. Required for subscription events',
				),
			offer: z
				.strictObject({
					category: z.enum([
						'introductory',
						'promotional',
						'offer_code',
						'win_back',
					]),
					offer_type: z.enum(['free_trial', 'pay_as_you_go', 'pay_up_front']),
					offer_id: z.string().optional(),
				})
				.optional()
				.describe('Offer of the purchase'),
			payment_context: z
				.strictObject({
					amount: z.number().min(0),
					currency: z.string().regex(/^[A-Za-z]{3}$/),
					tax_amount: z.number().min(0).optional(),
					method: z
						.strictObject({
							type: z.enum([
								'card',
								'apple_pay',
								'google_pay',
								'paypal',
								'pix',
								'other',
							]),
							brand: z
								.enum([
									'visa',
									'mastercard',
									'amex',
									'discover',
									'jcb',
									'unionpay',
									'other',
								])
								.optional(),
							last4: z
								.string()
								.regex(/^[0-9]{4}$/)
								.optional(),
						})
						.refine(
							(method) =>
								method.type !== 'card' || (method.brand && method.last4),
							'A card needs brand and last4',
						),
					product_name: z.string().min(1),
				})
				.refine(
					(paid) => (paid.tax_amount ?? 0) <= paid.amount,
					'tax_amount cannot be more than amount',
				)
				.optional()
				.describe('What was paid and how, for emails that show it'),
		})
		.refine(
			(value) =>
				value.event_type.startsWith('non_subscription') || value.expires_at,
			'A subscription event needs expires_at',
		)
		.refine(
			(value) =>
				!value.expires_at ||
				Date.parse(value.expires_at) >= Date.parse(value.purchased_at),
			'expires_at is before purchased_at',
		),
	'mail.sendCustomEvent': z
		.strictObject({
			event_type: z
				.string()
				.regex(
					/^[a-z][a-z0-9_]{0,63}$/,
					'Up to 64 small letters, digits and underscores, a letter first',
				)
				.describe('Name of the event, as in the rule of the purpose'),
			event_id: z
				.string()
				.min(1)
				.max(128)
				.describe(
					'Your own ID of this event. Adapty Mail ignores one it already has',
				),
			event_datetime: z.iso
				.datetime({ offset: true })
				.describe('When it happened'),
			external_profile_id: id.describe(
				'Stable ID of the user in your app. Never a per-install ID',
			),
			customer_user_id: id
				.optional()
				.describe('ID of the user in your own system, if Adapty knows it too'),
			email: z.email().optional().describe('Email address'),
			source: z
				.string()
				.min(1)
				.optional()
				.describe('Where the event comes from'),
			payload: z
				.record(
					z.string().regex(/^[a-z][a-z0-9_]{0,63}$/),
					z.string().max(1000),
				)
				.refine((all) => Object.keys(all).length <= 50, 'At most 50 fields')
				.optional()
				.describe('Data to show in emails, all as text'),
		})
		.refine(
			(value) => !OWN_EVENTS.includes(value.event_type),
			'Adapty Mail uses this name for an event of its own',
		),
	'web.getPaywall': z
		.strictObject({
			store: z
				.string()
				.min(1)
				.describe('app_store, play_store, stripe, or the ID of a custom store'),
			locale: z
				.string()
				.regex(/^[A-Za-z]{2,3}(-[A-Za-z0-9]+)*$/)
				.optional()
				.describe('Language, such as en or pt-br'),
			placement_id: id.describe('Placement ID as in the dashboard'),
			customer_user_id: id
				.optional()
				.describe('Your own ID of the user. Give this or profile_id'),
			profile_id: z
				.uuid()
				.optional()
				.describe('Adapty ID of the profile. Give this or customer_user_id'),
		})
		.refine(
			(value) =>
				(value.customer_user_id === undefined) !==
				(value.profile_id === undefined),
			'Give customer_user_id or profile_id, one of the two',
		),
	'web.recordPaywallView': z
		.strictObject({
			store: z
				.string()
				.min(1)
				.describe('app_store, play_store, stripe, or the ID of a custom store'),
			variation_id: z.uuid().describe('variation_id, from web.getPaywall'),
			visited_at: z.iso
				.datetime({ offset: true })
				.optional()
				.describe('When the user saw it'),
			customer_user_id: id
				.optional()
				.describe('Your own ID of the user. Give this or profile_id'),
			profile_id: z
				.uuid()
				.optional()
				.describe('Adapty ID of the profile. Give this or customer_user_id'),
		})
		.refine(
			(value) =>
				(value.customer_user_id === undefined) !==
				(value.profile_id === undefined),
			'Give customer_user_id or profile_id, one of the two',
		),
	'web.addAttribution': z
		.strictObject({
			status: z
				.enum(['organic', 'non_organic', 'unknown'])
				.describe('Whether marketing brought the user'),
			attribution_user_id: id
				.optional()
				.describe('ID the attribution source gave the user'),
			channel: z.string().min(1).optional().describe('Channel'),
			campaign: z.string().min(1).optional().describe('Campaign'),
			ad_group: z.string().min(1).optional().describe('Ad group'),
			ad_set: z.string().min(1).optional().describe('Ad set'),
			creative: z.string().min(1).optional().describe('Creative'),
			customer_user_id: id
				.optional()
				.describe('Your own ID of the user. Give this or profile_id'),
			profile_id: z
				.uuid()
				.optional()
				.describe('Adapty ID of the profile. Give this or customer_user_id'),
		})
		.refine(
			(value) =>
				(value.customer_user_id === undefined) !==
				(value.profile_id === undefined),
			'Give customer_user_id or profile_id, one of the two',
		),
};

export const adaptyEndpointOutputSchemas = {
	'profiles.get': z.looseObject({ data: srvProfileReply }),
	'profiles.create': z.looseObject({ data: srvProfileReply }),
	'profiles.update': z.looseObject({ data: srvProfileReply }),
	'profiles.setAnalyticsDisabled': z.looseObject({ data: srvProfileReply }),
	'profiles.delete': z.null(),
	'accessLevels.grant': z.looseObject({ data: srvProfileReply }),
	'accessLevels.revoke': z.looseObject({ data: srvProfileReply }),
	'purchases.recordOneTime': z.looseObject({ data: srvProfileReply }),
	'purchases.recordSubscription': z.looseObject({ data: srvProfileReply }),
	'purchases.importStripe': told({ data: open.nullish() }).nullable(),
	'purchases.importPaddle': z.looseObject({ data: srvProfileReply }),
	'refundSaver.get': z.looseObject({
		profile_id: id.nullish(),
		settings: z.looseObject({
			consent: flag.nullish(),
			custom_preference: text.nullish(),
		}),
	}),
	'refundSaver.update': srvRefundSaverSettingsResponseReply,
	'integrationIds.get': srvIntegrationIdentifiersResponseReply,
	'integrationIds.set': z.null(),
	'paywalls.list': z.looseObject({
		data: z.array(srvPaywallListItemReply),
		meta: z
			.looseObject({
				pagination: z
					.looseObject({
						count: count.nullish(),
						page: count.nullish(),
						pages: count.nullish(),
					})
					.nullish(),
			})
			.nullish(),
	}),
	'paywalls.get': z.looseObject({
		title: text.nullish(),
		paywall_id: id,
		use_paywall_builder: flag.nullish(),
		use_paywall_builder_legacy: flag.nullish(),
		updated_at: text.nullish(),
		created_at: text.nullish(),
		state: text.nullish(),
		is_deleted: flag.nullish(),
		web_purchase_url: text.nullish(),
		products: z
			.array(
				z.looseObject({
					product_id: id.nullish(),
					title: text.nullish(),
					product_set: text.nullish(),
					offer: z
						.looseObject({
							product_offer_id: id.nullish(),
							title: text.nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
		remote_configs: z
			.array(z.looseObject({ locale: text.nullish(), data: text.nullish() }))
			.nullish(),
		main_screenshot: z
			.looseObject({ image_id: id.nullish(), url: text.nullish() })
			.nullish(),
	}),
	'paywalls.updateRemoteConfigs': z.looseObject({
		title: text.nullish(),
		paywall_id: id.nullish(),
		use_paywall_builder: flag.nullish(),
		use_paywall_builder_legacy: flag.nullish(),
		updated_at: text.nullish(),
		created_at: text.nullish(),
		state: text.nullish(),
		is_deleted: flag.nullish(),
		web_purchase_url: text.nullish(),
		products: z.array(
			z.looseObject({
				product_id: id.nullish(),
				title: text.nullish(),
				product_set: text.nullish(),
				offer: z
					.looseObject({
						product_offer_id: id.nullish(),
						title: text.nullish(),
					})
					.nullish(),
			}),
		),
		remote_configs: z
			.array(z.looseObject({ locale: text.nullish(), data: text.nullish() }))
			.nullish(),
		main_screenshot: z
			.looseObject({ image_id: id.nullish(), url: text.nullish() })
			.nullish(),
	}),
	'currency.listBalances': z.looseObject({
		response_created_at: count.nullish(),
		data: z.array(srvVirtualCurrencyProfileBalanceItemReply),
	}),
	'currency.listTransactions': z.looseObject({
		data: z.array(srvVirtualCurrencyTransactionsHistoryItemReply),
		pagination: srvVirtualCurrencyHistoryPaginationReply.nullish(),
	}),
	'currency.createTransaction': z.looseObject({
		transaction_id: id,
		transaction_type: text.nullish(),
		items: z.array(srvVirtualCurrencyBalanceChangeReply).nullish(),
		metadata: z.record(z.string(), text).nullish(),
		operation: text.nullish(),
		feature: text.nullish(),
		customer_placement_id: id.nullish(),
		reference_id: id.nullish(),
		is_sandbox: flag.nullish(),
		store: text.nullish(),
		store_transaction_id: id.nullish(),
		created_at: text.nullish(),
		response_created_at: count.nullish(),
		balances: z.array(srvVirtualCurrencyBalanceSnapshotReply).nullish(),
	}),
	'analytics.getChart': z.looseObject({
		data: z.record(z.string(), anaMetricDataReply),
	}),
	'analytics.getCohorts': z.looseObject({
		data: z.array(anaCohortSegmentReply),
	}),
	'analytics.getConversion': z.looseObject({
		data: z.array(map).nullish(),
		value: count,
		value_from: count.nullish(),
		value_to: count.nullish(),
		compare_value_from: count.nullish(),
		compare_value_to: count.nullish(),
		title: text.nullish(),
		type: text.nullish(),
		default_aggregation: text.nullish(),
		description: text.nullish(),
		metric_name: text.nullish(),
		is_json: flag.nullish(),
		unit: text.nullish(),
		recommended_period: z
			.looseObject({
				date_from: text.nullish(),
				date_to: text.nullish(),
				period_unit: text.nullish(),
			})
			.nullish(),
	}),
	'analytics.getFunnel': z.looseObject({
		data: z.array(anaFunnelSegmentReply),
	}),
	'analytics.getLtv': anaLtvdataResponseReply,
	'analytics.getRetention': z.looseObject({
		data: z.array(map),
		title: text.nullish(),
		metric_name: text.nullish(),
		description: text.nullish(),
		value_type: text.nullish(),
	}),
	'analytics.listPlacements': anaPlacementInfoResponseReply,
	'mail.saveProfile': z.null(),
	'mail.deleteProfile': z.null(),
	'mail.sendTransactionEvent': z.null(),
	'mail.sendCustomEvent': z.null(),
	'web.getPaywall': z.looseObject({
		placement_id: id.nullish(),
		variation_id: id.nullish(),
		paywall_id: id,
		ab_test_name: text.nullish(),
		paywall_name: text.nullish(),
		products: z.array(webProductReply).nullish(),
		remote_config: webRemoteConfigReply.nullish(),
	}),
	'web.recordPaywallView': z.null(),
	'web.addAttribution': z.null(),
};
