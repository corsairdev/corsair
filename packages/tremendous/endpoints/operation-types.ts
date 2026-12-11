// Generated from Tremendous's OpenAPI spec (https://developers.tremendous.com/llms.txt,
// fetched 2026-12-11); tremendous-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileOutput } from 'corsair/http';

export type TremendousJsonValue =
	| null
	| boolean
	| number
	| string
	| TremendousJsonValue[]
	| { [key: string]: TremendousJsonValue | undefined };

export const TREMENDOUS_OPERATION_IDS = [
	'balanceTransactions.list',
	'campaigns.create',
	'campaigns.get',
	'campaigns.list',
	'campaigns.update',
	'connectedOrganizationMembers.create',
	'connectedOrganizationMembers.createSession',
	'connectedOrganizationMembers.delete',
	'connectedOrganizationMembers.get',
	'connectedOrganizationMembers.list',
	'connectedOrganizations.create',
	'connectedOrganizations.delete',
	'connectedOrganizations.get',
	'connectedOrganizations.list',
	'exchangeRates.list',
	'fields.create',
	'fields.list',
	'fraudReviews.block',
	'fraudReviews.get',
	'fraudReviews.list',
	'fraudReviews.release',
	'fraudRules.configure',
	'fraudRules.delete',
	'fraudRules.list',
	'fraudRules.updateList',
	'fundingSources.get',
	'fundingSources.list',
	'invoices.create',
	'invoices.delete',
	'invoices.downloadCsv',
	'invoices.downloadPdf',
	'invoices.get',
	'invoices.list',
	'members.create',
	'members.delete',
	'members.get',
	'members.list',
	'members.update',
	'orders.approve',
	'orders.create',
	'orders.get',
	'orders.list',
	'orders.reject',
	'organizations.create',
	'organizations.list',
	'products.get',
	'products.list',
	'reports.create',
	'reports.get',
	'rewards.cancel',
	'rewards.generateLink',
	'rewards.get',
	'rewards.list',
	'rewards.resend',
	'roles.list',
	'topups.create',
	'topups.get',
	'topups.list',
	'webhooks.create',
	'webhooks.delete',
	'webhooks.get',
	'webhooks.list',
	'webhooks.listEvents',
	'webhooks.simulate',
] as const;

export type TremendousOperationId = (typeof TREMENDOUS_OPERATION_IDS)[number];

export type TremendousOperationInputs = {
	'balanceTransactions.list': {
		/** Offsets the returned list by the given number of transactions. The returned transactions are ordered (and offsetted) by their creation date (DESC). */
		offset?: number;
		/** Limits the number of transactions listed. The default value is 10. */
		limit?: number;
		/** Only return results where the created_at field is greater than or equal to the supplied value. The string needs to be an ISO 8601 datetime. */
		'created_at[gte]'?: string;
		/** Only return results where the created_at field is less than or equal to the supplied value. The string needs to be an ISO 8601 datetime. */
		'created_at[lte]'?: string;
	};
	'campaigns.create': {
		/** Name of the campaign */
		name: string;
		/** Description of the campaign */
		description: string | null;
		/** List of IDs of products (different gift cards, charity, etc.) that are available in this campaign. On write, the special value `ALL_FEE_FREE` stands for every product in your catalog that carries no fee at the time of the call. */
		products: Array<string | 'ALL_FEE_FREE'>;
		/** Determines whether fees for premium products are added to the order total (`SENDER`) or deducted from the recipient's reward amount (`RECIPIENT`). Campaigns with `RECIPIENT` must include at least one fee-free product. */
		fee_charged_to?: 'SENDER' | 'RECIPIENT' | null;
		/** When enabled, newly activated gift card products that match the optional country and currency filters are added to this campaign automatically. Applies to gift cards only — premium options, prepaid cards, and merchant cards with vendor fees are excluded. Affects future rewards only and does not… */
		auto_add_product_rule?: {
			/** Whether the auto-add rule is active. */
			enabled: boolean;
			/** ISO 3166-1 alpha-2 country codes (uppercase). When omitted, the rule matches all countries; when present, must contain at least one entry. Each code must be covered by at least one active Tremendous product — requests filtering on a country we don't currently sell into are rejected with a 422. */
			countries?: Array<string>;
			/** ISO 4217 currency codes (uppercase). When omitted, the rule matches all currencies; when present, must contain at least one entry. Each code must be covered by at least one active Tremendous product — requests filtering on a currency we don't currently sell are rejected with a 422. */
			currencies?: Array<string>;
		} | null;
		/** Definition of the webpage style */
		webpage_style?: {
			/** Headline for the reward page */
			headline?: string | null;
			/** Message for the reward page */
			message?: string | null;
			/** URL of a publicly-accessible image (png, jpeg, jpg, gif, or svg). This image will be copied to our storage location. */
			logo_image_url?: string | null;
			/** Image height in pixels */
			logo_image_height_px?: number | null;
			/** Logo background color code (hex, rgb, or rgba) */
			logo_background_color?: string | null;
			/** Background color code (hex, rgb, or rgba) */
			background_color?: string | null;
		};
		/** Definition of the email style */
		email_style?: {
			/** If sending via email, this is how the email will appear to be sent from */
			sender_name?: string | null;
			/** Email subject line */
			subject_line?: string | null;
			/** URL of a publicly-accessible image (png, jpeg, jpg, gif, or svg). This image will be copied to our storage location. */
			logo_image_url?: string | null;
			/** Image height in pixels */
			logo_image_height_px?: number | null;
			/** Logo background color code (hex, rgb, or rgba) */
			logo_background_color?: string | null;
			/** Button color code (hex, rgb, or rgba) */
			button_color?: string | null;
		};
	};
	'campaigns.get': {
		/** ID of the campaign that should be retrieved */
		id: string;
	};
	'campaigns.list': {
		/** Limits the number of campaigns listed. The maximum value is 500. Without a limit, every campaign is returned. */
		limit?: number;
		/** Offsets the returned list by the given number of campaigns. Campaigns come back in the same order on every page. */
		offset?: number;
	};
	'campaigns.update': {
		/** ID of the campaign that should be updated */
		id: string;
		/** Name of the campaign */
		name?: string;
		/** Description of the campaign */
		description?: string | null;
		/** List of IDs of products (different gift cards, charity, etc.) that are available in this campaign. On write, the special value `ALL_FEE_FREE` stands for every product in your catalog that carries no fee at the time of the call. */
		products?: Array<string | 'ALL_FEE_FREE'>;
		/** Determines whether fees for premium products are added to the order total (`SENDER`) or deducted from the recipient's reward amount (`RECIPIENT`). Campaigns with `RECIPIENT` must include at least one fee-free product. */
		fee_charged_to?: 'SENDER' | 'RECIPIENT' | null;
		/** When enabled, newly activated gift card products that match the optional country and currency filters are added to this campaign automatically. Applies to gift cards only — premium options, prepaid cards, and merchant cards with vendor fees are excluded. Affects future rewards only and does not… */
		auto_add_product_rule?: {
			/** Whether the auto-add rule is active. */
			enabled: boolean;
			/** ISO 3166-1 alpha-2 country codes (uppercase). When omitted, the rule matches all countries; when present, must contain at least one entry. Each code must be covered by at least one active Tremendous product — requests filtering on a country we don't currently sell into are rejected with a 422. */
			countries?: Array<string>;
			/** ISO 4217 currency codes (uppercase). When omitted, the rule matches all currencies; when present, must contain at least one entry. Each code must be covered by at least one active Tremendous product — requests filtering on a currency we don't currently sell are rejected with a 422. */
			currencies?: Array<string>;
		} | null;
		/** Definition of the webpage style */
		webpage_style?: {
			/** Headline for the reward page */
			headline?: string | null;
			/** Message for the reward page */
			message?: string | null;
			/** URL of a publicly-accessible image (png, jpeg, jpg, gif, or svg). This image will be copied to our storage location. */
			logo_image_url?: string | null;
			/** Image height in pixels */
			logo_image_height_px?: number | null;
			/** Logo background color code (hex, rgb, or rgba) */
			logo_background_color?: string | null;
			/** Background color code (hex, rgb, or rgba) */
			background_color?: string | null;
		};
		/** Definition of the email style */
		email_style?: {
			/** If sending via email, this is how the email will appear to be sent from */
			sender_name?: string | null;
			/** Email subject line */
			subject_line?: string | null;
			/** URL of a publicly-accessible image (png, jpeg, jpg, gif, or svg). This image will be copied to our storage location. */
			logo_image_url?: string | null;
			/** Image height in pixels */
			logo_image_height_px?: number | null;
			/** Logo background color code (hex, rgb, or rgba) */
			logo_background_color?: string | null;
			/** Button color code (hex, rgb, or rgba) */
			button_color?: string | null;
		};
	};
	'connectedOrganizationMembers.create': {
		/** The ID of the connected organization. */
		connected_organization_id: string;
		/** The name associated with the user in your systems. */
		external_name?: string;
		/** The email associated with the user in your systems. */
		external_email?: string;
		/** The role ID to assign to the member within the organization. Only applicable when the connected organization is already linked to an existing Tremendous organization. */
		role?: string;
	};
	'connectedOrganizationMembers.createSession': {
		/** ID of the connected organization member. */
		id: string;
		/** The URL used for links that redirect the user back to your site when they've completed their actions on Tremendous. */
		return_url: string;
		/** Opaque value forwarded unchanged as the OAuth2 `state` parameter on the initial OAuth grant redirect, letting you round-trip per-user context to your registered OAuth `redirect_uri`. Treat it as untrusted since it travels through the end user's browser: sign it or use it as a lookup key rather… */
		state?: string;
	};
	'connectedOrganizationMembers.delete': {
		/** ID of the connected organization member to remove. */
		id: string;
	};
	'connectedOrganizationMembers.get': {
		/** ID of the connected organization member that should be retrieved. */
		id: string;
	};
	'connectedOrganizationMembers.list': {
		/** ID of the connected organization. */
		connected_organization_id: string;
		/** Offsets the returned list by the given number of connected organizations. */
		offset?: number;
		/** Limits the number of connected organizations listed. The maximum value is 100 and the default is 10. */
		limit?: number;
	};
	'connectedOrganizations.create': {
		/** The client ID of the OAuth application. */
		client_id: string;
		/** The currency used for the connected organization's balance. Supported values are `USD`, `EUR`, `GBP`, and `CAD`. Defaults to `USD` if omitted, `null`, or blank. */
		currency_code?: string | null;
		/** Optional KYB details to forward for the end client. When provided, these values prefill the end client's onboarding form. Every field is optional. */
		kyb_prefill?: {
			/** The registered legal name of the company. */
			company_name?: string;
			/** The trade name (DBA) the company operates under, if different from its legal name. */
			doing_business_as?: string;
			/** The company's legal entity type. Free-form text; any value is accepted. Common values include `Sole proprietorship`, `Corporation (Inc)`, `Limited liability company (LLC)`, `Limited liability partnership (LLP)`, `Public limited company (PLC)`, and `Private limited company (LTD)`. */
			company_structure?: string;
			/** The company's tax ID or registration number. */
			company_registration_number?: string;
			/** The ISO 3166-1 alpha-2 country code of the company. Must be a supported country. */
			country_code?: string;
			/** The company's website URL. Must be a well-formed URL. */
			website_url?: string;
			/** The company's street address. */
			address_1?: string;
			/** The second line of the company's street address (suite, unit, floor, etc.). */
			address_2?: string;
			/** The company's city. */
			city?: string;
			/** The company's state or province. */
			state?: string;
			/** The company's ZIP or postal code. */
			postal_code?: string;
		};
	};
	'connectedOrganizations.delete': {
		/** ID of the connected organization to delete. */
		id: string;
	};
	'connectedOrganizations.get': {
		/** ID of the connected organization that should be retrieved. */
		id: string;
	};
	'connectedOrganizations.list': {
		/** Offsets the returned list by the given number of connected organizations. */
		offset?: number;
		/** Limits the number of connected organizations listed. The maximum value is 100 and the default is 10. */
		limit?: number;
	};
	'exchangeRates.list': {
		/** Base currency code, default is USD. */
		base?: string;
	};
	'fields.create': {
		/** A human-readable name for the field. Can contain letters, numbers, spaces, and underscores. The field's `label` (a reference name used in API requests) will be automatically derived from this value. */
		display_name: string;
		/** Type of the values of the field <table> <thead> <tr> <th>Type</th> <th>Description</th> </tr> </thead> <tbody> <tr> <td><code>Checkbox</code></td> <td>A boolean value (true/false)</td> </tr> <tr> <td><code>Currency</code></td> <td>A monetary value</td> </tr> <tr> <td><code>Date</code></td> <td>A… */
		data_type:
			| 'Checkbox'
			| 'Currency'
			| 'Date'
			| 'Dropdown'
			| 'Email'
			| 'List'
			| 'Number'
			| 'Phone'
			| 'Text'
			| 'TextArea';
		/** Additional configuration for the field. Required for `Dropdown` and `List` data types. */
		data?: {
			/** List of valid options for `Dropdown` and `List` field types. */
			options?: Array<string>;
		};
		/** Is this field required (true) or optional (false). Defaults to false. */
		required?: boolean;
		/** A description of the field's purpose */
		description?: string;
	};
	'fields.list': Record<string, never>;
	'fraudReviews.block': {
		/** The ID of the reward that should be blocked. */
		id: string;
	};
	'fraudReviews.get': {
		/** The ID of the reward that should be retrieved. */
		id: string;
	};
	'fraudReviews.list': {
		/** Offsets the returned list by the given number of records. The returned fraud reviews are ordered (and offsetted) by their redemption date (DESC). */
		offset?: number;
		/** Limits the number of fraud reviews listed. The default value is 10. */
		limit?: number;
		/** Filters fraud reviews by status. Can be `flagged`, `blocked` or `released`. */
		status?: 'flagged' | 'blocked' | 'released';
		/** Return results where the created_at field is >= to the supplied value. Expects an ISO 8601 datetime. */
		'created_at[gte]'?: string;
		/** Return results where the created_at field is <= to the supplied value. Expects an ISO 8601 datetime. */
		'created_at[lte]'?: string;
		/** Return results where the redeemed_at field is >= the supplied value. Expects an ISO 8601 datetime. */
		'redeemed_at[gte]'?: string;
		/** Return results where the redeemed_at field is <= the supplied value. Expects an ISO 8601 datetime. */
		'redeemed_at[lte]'?: string;
	};
	'fraudReviews.release': {
		/** The ID of the reward that should be released. */
		id: string;
	};
	'fraudRules.configure': {
		/** The rule type to create or update. */
		rule_type:
			| 'review_country'
			| 'review_ip'
			| 'review_email'
			| 'review_redeemed_rewards_count'
			| 'review_redeemed_rewards_amount'
			| 'review_multiple_emails'
			| 'review_vpn'
			| 'review_tremendous_flag_list'
			| 'review_previously_blocked_recipients'
			| 'allow_ip'
			| 'allow_email';
		/** The configuration associated with the rule. The properties allowed depend on the type of rule. */
		config?:
			| {
					/** When type is `whitelist`, it flags any countries that *are not* present in the list. When type is `blacklist`, it flags any countries that *are* present in the list. */
					type: 'whitelist' | 'blacklist';
					/** An array of country codes (ISO-3166 alpha-2 character code) */
					countries: Array<string>;
			  }
			| {
					/** The list of IP addresses to flag or allow. Accepts both IPv4 and IPv6 addresses using CIDR notation. */
					ips: Array<string>;
			  }
			| {
					/** The list of emails. */
					emails?: Array<string>;
					/** The list of domains. Any subdomains will also be matched against each entry in the list. */
					domains?: Array<string>;
			  }
			| {
					/** The number of redeemed rewards to use as a threshold. */
					amount: number;
					/** The period, in days, to consider for the count. Use `all_time` to consider any redeemed rewards. */
					period: '7' | '30' | '90' | '120' | '365' | 'all_time';
			  }
			| {
					/** The total amount of redeemed rewards to use as a threshold. The amount is denominated in the organization's currency. */
					amount: number;
					/** The period, in days, to consider for the count. Use `all_time` to consider any redeemed rewards. */
					period: '7' | '30' | '90' | '120' | '365' | 'all_time';
			  }
			| {
					/** Whether Apple Private Relay traffic should be excluded from VPN fraud review. When omitted or false, Apple Private Relay traffic is flagged with other VPN and proxy traffic. */
					skip_apple_private_relay?: boolean;
			  }
			| {
					/** The list of emails. */
					emails: Array<string>;
			  };
	};
	'fraudRules.delete': {
		/** The rule type to create or update. */
		rule_type:
			| 'review_country'
			| 'review_ip'
			| 'review_email'
			| 'review_redeemed_rewards_count'
			| 'review_redeemed_rewards_amount'
			| 'review_multiple_emails'
			| 'review_vpn'
			| 'review_tremendous_flag_list'
			| 'review_previously_blocked_recipients'
			| 'allow_ip'
			| 'allow_email';
	};
	'fraudRules.list': Record<string, never>;
	'fraudRules.updateList': {
		/** The rule type to create or update. */
		rule_type:
			| 'review_country'
			| 'review_ip'
			| 'review_email'
			| 'allow_ip'
			| 'allow_email';
		/** * `add` - append the list to the same key of the current configuration * `remove` - remove the entries in the list from the same key of the current configuration */
		operation: 'add' | 'remove';
		/** The configuration associated with the rule. The properties allowed depend on the type of rule. */
		config:
			| {
					/** An array of country codes (ISO-3166 alpha-2 character code) */
					countries: Array<string>;
			  }
			| {
					/** The list of IP addresses to flag or allow. Accepts both IPv4 and IPv6 addresses using CIDR notation. */
					ips: Array<string>;
			  }
			| {
					/** The list of emails. */
					emails?: Array<string>;
					/** The list of domains. Any subdomains will also be matched against each entry in the list. */
					domains?: Array<string>;
			  }
			| {
					/** The list of emails. */
					emails: Array<string>;
			  };
	};
	'fundingSources.get': {
		/** ID of the funding source that should be retrieved. Can also use `BALANCE` or `INVOICE` (case-insensitive) to retrieve the corresponding funding source. */
		id: string;
	};
	'fundingSources.list': Record<string, never>;
	'invoices.create': {
		/** Reference to the purchase order number within your organization */
		po_number?: string | null;
		/** Amount of the invoice */
		amount: number;
		/** Currency of the invoice. Defaults to the organization's currency if not provided. */
		currency_code?:
			| 'USD'
			| 'EUR'
			| 'GBP'
			| 'CAD'
			| 'ILS'
			| 'AUD'
			| 'SGD'
			| 'HKD'
			| 'NZD'
			| 'MXN';
		/** A note to be included in the invoice. This is for your internal use and will not be visible to the recipient. */
		memo?: string | null;
	};
	'invoices.delete': {
		/** ID of the invoice that should be removed */
		id: string;
	};
	'invoices.downloadCsv': {
		/** ID of the Invoice for that the CSV should be generated */
		id: string;
	};
	'invoices.downloadPdf': {
		/** ID of the Invoice for that the PDF should be generated */
		id: string;
	};
	'invoices.get': {
		/** ID of the invoice that should be retrieved */
		id: string;
	};
	'invoices.list': {
		/** Offsets the returned list by the given number of invoices. The returned invoices are ordered (and offsetted) by their creation date (DESC). */
		offset?: number;
		/** Limits the number of invoices listed. The maximum and default value is 10. */
		limit?: number;
	};
	'members.create': {
		/** Email address of the member */
		email: string;
		/** The role ID of the member within the organization. */
		role: string;
	};
	'members.delete': {
		/** ID of the member to delete */
		id: string;
	};
	'members.get': {
		/** ID of the member to retrieve */
		id: string;
	};
	'members.list': Record<string, never>;
	'members.update': {
		/** ID of the member to update */
		id: string;
		/** The role ID to assign to the member within the organization. */
		role: string;
	};
	'orders.approve': {
		/** ID of the order that should be approved. In case the order has an `external_id` reference supplied by the customer on creation, it's possible to use it instead. */
		id: string;
	};
	'orders.create': {
		/** Reference for this order, supplied by the customer. When set, `external_id` makes order idempotent. All requests that use the same `external_id` after the initial order creation, will result in a response that returns the data of the initially created order. The response will have a `201`… */
		external_id?: string | null;
		payment?: {
			/** Tremendous ID of the funding source that will be used to pay for the order. You can also pass one of the following magic values (case-insensitive): - `BALANCE` — pay from your Tremendous balance. - `INVOICE` — pay from your commercial invoice account. - `INVOICE_THEN_BALANCE` — pay from your… */
			funding_source_id: string;
		};
		/** A single reward, sent to a recipient. A reward is always part of an order. Either `products` or `campaign_id` must be specified. */
		reward: {
			/** ID of the campaign in your account, that defines the available products (different gift cards, charity, etc.) that the recipient can choose from. */
			campaign_id?: string | null;
			/** List of IDs of product (different gift cards, charity, etc.) that will be available to the recipient to choose from. Providing a `products` array will override the products made available by the campaign specified using the `campaign_id` property unless the `products` array is empty. It will… */
			products?: Array<string>;
			value?: {
				/** Amount of the reward */
				denomination: number;
				/** Currency of the reward. Defaults to the organization's currency if not provided. */
				currency_code?:
					| 'USD'
					| 'CAD'
					| 'EUR'
					| 'AED'
					| 'AFN'
					| 'ALL'
					| 'AMD'
					| 'ARS'
					| 'AUD'
					| 'AZN'
					| 'BAM'
					| 'BDT'
					| 'BHD'
					| 'BIF'
					| 'BND'
					| 'BOB'
					| 'BRL'
					| 'BWP'
					| 'BYN'
					| 'BZD'
					| 'CDF'
					| 'CHF'
					| 'CLP'
					| 'CNY'
					| 'COP'
					| 'CRC'
					| 'CVE'
					| 'CZK'
					| 'DJF'
					| 'DKK'
					| 'DOP'
					| 'DZD'
					| 'EGP'
					| 'ERN'
					| 'ETB'
					| 'GBP'
					| 'GEL'
					| 'GHS'
					| 'GNF'
					| 'GTQ'
					| 'HKD'
					| 'HNL'
					| 'HUF'
					| 'IDR'
					| 'ILS'
					| 'INR'
					| 'IQD'
					| 'IRR'
					| 'ISK'
					| 'JMD'
					| 'JOD'
					| 'JPY'
					| 'KES'
					| 'KHR'
					| 'KRW'
					| 'KWD'
					| 'KZT'
					| 'LBP'
					| 'LKR'
					| 'MAD'
					| 'MDL'
					| 'MGA'
					| 'MKD'
					| 'MMK'
					| 'MOP'
					| 'MUR'
					| 'MXN'
					| 'MYR'
					| 'MZN'
					| 'NAD'
					| 'NGN'
					| 'NIO'
					| 'NOK'
					| 'NPR'
					| 'NZD'
					| 'OMR'
					| 'PAB'
					| 'PEN'
					| 'PHP'
					| 'PKR'
					| 'PLN'
					| 'PYG'
					| 'QAR'
					| 'RON'
					| 'RSD'
					| 'RUB'
					| 'RWF'
					| 'SAR'
					| 'SDG'
					| 'SEK'
					| 'SGD'
					| 'SOS'
					| 'SYP'
					| 'THB'
					| 'TND'
					| 'TOP'
					| 'TRY'
					| 'TTD'
					| 'TWD'
					| 'TZS'
					| 'UAH'
					| 'UGX'
					| 'UYU'
					| 'UZS'
					| 'VEF'
					| 'VND'
					| 'XAF'
					| 'XOF'
					| 'YER'
					| 'ZAR';
			};
			/** Details of the recipient of the reward */
			recipient?: {
				/** Name of the recipient */
				name?: string | null;
				/** Email address of the recipient */
				email?: string;
				/** Phone number of the recipient. For non-US phone numbers, specify the country code (prefixed with +). */
				phone?: string;
			};
			/** Date of reward delivery, within the next year. The reward is delivered at 12pm in your organization's time zone on that date, or at 12pm Eastern Time when the organization has no time zone set. Note that if date-time is provided, the time values will be ignored. */
			deliver_at?: string;
			custom_fields?: Array<{
				/** Tremendous ID of the custom field */
				id?: string;
				/** Value of the custom field */
				value?: string | null;
			}>;
			/** Set this to translate the redemption experience for this reward. Pass a 2-letter [ISO-639-1 code](https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes) for the desired language. Defaults to `en`. */
			language?: string;
			/** Details on how the reward is delivered to the recipient. */
			delivery?: {
				/** How to deliver the reward to the recipient. <table> <thead> <tr> <th>Delivery Method</th> <th>Description</th> </tr> </thead> <tbody> <tr> <td><code>EMAIL</code></td> <td>Deliver the reward to the recipient by email</td> </tr> <tr> <td><code>LINK</code></td> <td> <p>Deliver the reward to the… */
				method?: 'EMAIL' | 'LINK' | 'PHONE';
				/** Customizable reward delivery metadata, taking precedence over the related campaign settings. */
				meta?: {
					/** The "sender name" used in the delivery. If it's an email reward, "via Tremendous" will be appended to the value. Please note that you cannot customize the sender email. */
					sender_name?: string;
					/** The subject line used in the delivery. */
					subject_line?: string;
					/** The content of the message of the reward, shown in the email / SMS and on the landing page. */
					message?: string;
				};
			};
		};
	};
	'orders.get': {
		/** ID of the order that should be retrieved. In case the order has an `external_id` reference supplied by the customer on creation, it's possible to use it instead. When several attempts share an external ID, the submitted order takes precedence; otherwise, the most recent attempt is returned. Use… */
		id: string;
	};
	'orders.list': {
		/** Offsets the returned list by the given number of orders. The returned orders are ordered (and offsetted) by their creation date (DESC). */
		offset?: number;
		/** Only return results with a matching campaign_id. */
		campaign_id?: string;
		/** Only return results with a matching external_id. */
		external_id?: string;
		/** Only return results where the created_at field is greater than or equal to the supplied value. The string needs to be an ISO 8601 datetime. */
		'created_at[gte]'?: string;
		/** Only return results where the created_at field is less than or equal to the supplied value. The string needs to be an ISO 8601 datetime. */
		'created_at[lte]'?: string;
		/** Limits the number of orders listed. The maximum value is 500 and the default is 10. */
		limit?: number;
	};
	'orders.reject': {
		/** ID of the order that should be rejected. In case the order has an `external_id` reference supplied by the customer on creation, it's possible to use it instead. */
		id: string;
	};
	'organizations.create': {
		/** Name of the organization */
		name: string;
		/** URL of the website of that organization */
		website: string;
		/** Default value is `false`. Set to true to also generate an API key associated to the new organization. */
		with_api_key: boolean;
		/** A list of the settings that you wish to copy over to the new organization. */
		copy_settings?: {
			/** Copy over the campaigns from the current organization to the new organization. Defaults to `false`. */
			campaigns?: boolean;
			/** Copy over the custom fields from the current organization to the new organization. Defaults to `false`. */
			custom_fields?: boolean;
			/** Copy over the order approvals settings from the current organization to the new organization. Defaults to `false`. */
			order_approvals?: boolean;
			/** Copy over the payment methods from the current organization to the new organization. Defaults to `false`. */
			payment_methods?: boolean;
			/** Copy over the security settings from the current organization to the new organization. Defaults to `true`. */
			security_settings?: boolean;
			/** Copy over the users and custom roles from the current organization to the new organization. Defaults to `false`. */
			users?: boolean;
			/** Copy over the custom roles from the current organization to the new organization. Custom roles are always copied if `users` is `true`. Defaults to `false`. */
			custom_roles?: boolean;
			/** Copy over the fraud prevention settings and rules from the current organization to the new organization. Defaults to `false`. */
			fraud_prevention?: boolean;
			/** Copy over the tax management settings, including the association with the parent tax entity, from the current organization to the new organization. Defaults to `false`. */
			tax_management?: boolean;
		};
		/** Phone number of the organization. For non-US phone numbers, specify the country code (prefixed with +). */
		phone?: string;
		/** Currency code for the new organization. Defaults to the current organization's currency if not provided. */
		currency_code?: string;
		/** IANA time zone identifier for the new organization, such as America/New_York or Europe/London. Aliases such as US/Eastern are accepted and converted to their canonical identifier (America/New_York). Defaults to the time zone of the organization associated with the API key used for the request if… */
		timezone?: string;
	};
	'organizations.list': Record<string, never>;
	'products.get': {
		/** ID of the product that should be retrieved */
		id: string;
	};
	'products.list': {
		/** Comma-separated list of product IDs, used to only retrieve the provided products. Also accepts the special value `ALL_FEE_FREE`, which stands for every product in your catalog that carries no fee. */
		id?: string;
		/** Comma-separated list of [Alpha-2 country codes](https://www.iban.com/country-codes), used to only retrieve products available in the provided countries */
		country?: string;
		/** Comma-separated list of [currency codes](https://www.iban.com/currency-codes), used to only retrieve products available in the provided currencies */
		currency?: string;
		/** Comma-separated list of [subcategories](https://developers.tremendous.com/reference/obj-schema-products-1), used to only retrieve products with the provided subcategories */
		subcategory?: string;
	};
	'reports.create': {
		/** Type of report for retrieval. <table> <thead> <tr> <th>Report type</th> <th>Description</th> </tr> </thead> <tbody> <tr> <td><code>digital_rewards</code></td> <td>Report for Tremendous digital reward history</td> </tr> </tbody> </table> */
		report_type: 'digital_rewards';
		/** Format the report will be generated in. <table> <thead> <tr> <th>Format</th> <th>Description</th> </tr> </thead> <tbody> <tr> <td><code>csv</code></td> <td>CSV format for report</td> </tr> </tbody> </table> */
		format: 'csv';
		/** Time zone used to interpret date filters and display timestamps in the generated report. Accepts IANA time zone identifiers such as America/New_York or Europe/London, and UTC. Aliases such as US/Eastern are accepted and normalized to their canonical identifier (America/New_York). Defaults to UTC… */
		timezone?: string | null;
		/** Filters to apply to the report. Corresponds to the filters provided in the dashboard */
		filters?: {
			/** Filters object for a `report_type: digital_rewards` report */
			digital_rewards?: {
				/** Amount of the rewards returned in the report */
				amount?: {
					/** Minimum amount of the rewards that should be returned in the report */
					gte?: number;
					/** Maximum amount of the rewards that should be returned in the report */
					lte?: number;
				} | null;
				/** ID of the Tremendous campaign that this report should be limited to */
				campaign_id?: string | null;
				/** Creation dates of rewards returned in the report */
				created_at?: {
					/** Minimum date the reward was created */
					gte?: string;
					/** Maximum date the reward was created */
					lte?: string;
				} | null;
				/** Delivery date for gifts that should be returned in the report */
				delivered_at?: string | null;
				/** Delivery method for rewards returned in the report */
				delivery_method?: 'phone' | 'email' | 'link' | 'mail' | 'direct' | null;
				/** ID of the Tremendous order that this report should be limited to */
				order_id?: string | null;
				/** Order status for rewards returned in the report */
				order_status?:
					| 'executed'
					| 'canceled'
					| 'failed'
					| 'pending_approval'
					| null;
				/** Status for rewards returned in the report */
				status?: Array<
					'delivered' | 'canceled' | 'delivery_failed' | 'pending_review'
				> | null;
			} | null;
		} | null;
	};
	'reports.get': {
		/** ID of the report that should be retrieved. ID is returned from `POST` to /api/v2/reports */
		id: string;
	};
	'rewards.cancel': {
		/** ID of the reward that should be canceled */
		id: string;
	};
	'rewards.generateLink': {
		/** ID of the reward */
		id: string;
	};
	'rewards.get': {
		/** ID of the reward that should be retrieved */
		id: string;
	};
	'rewards.list': {
		/** Offsets the returned list by the given number of rewards. The returned rewards are ordered (and offsetted) by their creation date (DESC). */
		offset?: number;
		/** Limits the number of rewards listed. The maximum value is 500 and the default is 100. */
		limit?: number;
	};
	'rewards.resend': {
		/** ID of the reward that should be resent */
		id: string;
		/** The new email address of the recipient (only for rewards delivered via email) */
		updated_email?: string;
		/** The new phone number of the recipient (only for rewards delivered via SMS) */
		updated_phone?: string;
	};
	'roles.list': Record<string, never>;
	'topups.create': {
		/** The ID of the funding source to top up. */
		funding_source_id: string;
		/** Unique key that ensures this request is only processed once. */
		idempotency_key: string;
		/** Amount to add to your organization's balance, denominated in `currency_code`. */
		amount: number;
	};
	'topups.get': {
		/** ID of the topup request that should be retrieved */
		id: string;
	};
	'topups.list': {
		/** Offsets the returned list by the given number of topups. The returned topups are ordered and offset by their creation date (DESC). */
		offset?: number;
	};
	'webhooks.create': {
		/** URL the webhook will make requests to */
		url: string;
	};
	'webhooks.delete': {
		/** ID of the webhook to delete */
		id: string;
	};
	'webhooks.get': {
		/** ID of the webhook to retrieve */
		id: string;
	};
	'webhooks.list': Record<string, never>;
	'webhooks.listEvents': {
		/** ID of the webhook to list the events for */
		id: string;
	};
	'webhooks.simulate': {
		/** ID of the webhook to test */
		id: string;
		/** The event to test. See the [List events endpoint reference](/reference/get_webhooks-id-events) for all available events. */
		event: string;
	};
};

type TremendousDocumentedOutputs = {
	'balanceTransactions.list': {
		transactions?: Array<{
			/** Date that the transaction was created */
			created_at?: string | null;
			/** Amount of the transaction, denominated in `currency_code`. */
			amount?: number | null;
			/** Currency of the transaction amount and running balance. Always matches the organization's currency. */
			currency_code?: string | null;
			/** The updated total after the transaction, denominated in `currency_code`. Note that this running balance may be delayed and contain `null`. */
			balance?: number | null;
			/** The action that was performed */
			action?: string | null;
			/** A brief description of the transaction */
			description?: string | null;
			/** ID of the payment behind the transaction, shown as "Payment ID" in the dashboard's balance transactions export and as "Prefund confirmation" on deposit receipts. Use it to match deposits, including auto-reloads, against your bank or card statements. Only present on transactions tied to a payment… */
			payment_id?: string | null;
			/** Order details */
			order?: {
				id?: string | null;
				/** Reference for this order, supplied by the customer. When set, `external_id` makes order idempotent. All requests that use the same `external_id` after the initial order creation, will result in a response that returns the data of the initially created order. The response will have a `201`… */
				external_id?: string | null;
				payment?: {
					/** Total price of the order before fees, denominated in `currency_code`. */
					subtotal?: number | null;
					/** Total price of the order including fees, denominated in `currency_code`. */
					total?: number | null;
					/** Fees for the order, denominated in `currency_code`. */
					fees?: number | null;
					/** Discount for the order, denominated in `currency_code`. */
					discount?: number | null;
					/** Currency in which the payment amounts (subtotal, total, fees, discount, refund) are denominated. This always matches the organization's currency. */
					currency_code?: string | null;
					/** Breakdown of the order refunds (total denominated in `currency_code`, independent of the ordered rewards' currency). Note that this property will only appear for canceled orders or orders with canceled rewards. */
					refund?: {
						/** Total amount of the order refunds, denominated in `currency_code`. */
						total?: number | null;
						/** Currency of the refund. Always matches the organization's currency. */
						currency_code?: string | null;
					} | null;
				} | null;
			} | null;
		}> | null;
	};
	'campaigns.create': {
		/** With a campaign you can define the look & feel of how rewards are sent out. It also lets you set the available products (different gift cards, charity, etc.) recipients can choose from. */
		campaign?: {
			id?: string | null;
			/** Name of the campaign */
			name?: string | null;
			/** Description of the campaign */
			description?: string | null;
			/** List of IDs of products (different gift cards, charity, etc.) that are available in this campaign. On write, the special value `ALL_FEE_FREE` stands for every product in your catalog that carries no fee at the time of the call. */
			products?: Array<string> | null;
			/** Determines whether fees for premium products are added to the order total (`SENDER`) or deducted from the recipient's reward amount (`RECIPIENT`). Campaigns with `RECIPIENT` must include at least one fee-free product. */
			fee_charged_to?: string | null;
			/** When enabled, newly activated gift card products that match the optional country and currency filters are added to this campaign automatically. Applies to gift cards only — premium options, prepaid cards, and merchant cards with vendor fees are excluded. Affects future rewards only and does not… */
			auto_add_product_rule?: {
				/** Whether the auto-add rule is active. */
				enabled?: boolean | null;
				/** ISO 3166-1 alpha-2 country codes (uppercase). When omitted, the rule matches all countries; when present, must contain at least one entry. Each code must be covered by at least one active Tremendous product — requests filtering on a country we don't currently sell into are rejected with a 422. */
				countries?: Array<string> | null;
				/** ISO 4217 currency codes (uppercase). When omitted, the rule matches all currencies; when present, must contain at least one entry. Each code must be covered by at least one active Tremendous product — requests filtering on a currency we don't currently sell are rejected with a 422. */
				currencies?: Array<string> | null;
			} | null;
			/** Definition of the webpage style */
			webpage_style?: {
				/** Headline for the reward page */
				headline?: string | null;
				/** Message for the reward page */
				message?: string | null;
				/** URL of a publicly-accessible image (png, jpeg, jpg, gif, or svg). This image will be copied to our storage location. */
				logo_image_url?: string | null;
				/** Image height in pixels */
				logo_image_height_px?: number | null;
				/** Logo background color code (hex, rgb, or rgba) */
				logo_background_color?: string | null;
				/** Background color code (hex, rgb, or rgba) */
				background_color?: string | null;
			} | null;
			/** Definition of the email style */
			email_style?: {
				/** If sending via email, this is how the email will appear to be sent from */
				sender_name?: string | null;
				/** Email subject line */
				subject_line?: string | null;
				/** URL of a publicly-accessible image (png, jpeg, jpg, gif, or svg). This image will be copied to our storage location. */
				logo_image_url?: string | null;
				/** Image height in pixels */
				logo_image_height_px?: number | null;
				/** Logo background color code (hex, rgb, or rgba) */
				logo_background_color?: string | null;
				/** Button color code (hex, rgb, or rgba) */
				button_color?: string | null;
			} | null;
		} | null;
	};
	'campaigns.get': {
		/** With a campaign you can define the look & feel of how rewards are sent out. It also lets you set the available products (different gift cards, charity, etc.) recipients can choose from. */
		campaign?: {
			id?: string | null;
			/** Name of the campaign */
			name?: string | null;
			/** Description of the campaign */
			description?: string | null;
			/** List of IDs of products (different gift cards, charity, etc.) that are available in this campaign. On write, the special value `ALL_FEE_FREE` stands for every product in your catalog that carries no fee at the time of the call. */
			products?: Array<string> | null;
			/** Determines whether fees for premium products are added to the order total (`SENDER`) or deducted from the recipient's reward amount (`RECIPIENT`). Campaigns with `RECIPIENT` must include at least one fee-free product. */
			fee_charged_to?: string | null;
			/** When enabled, newly activated gift card products that match the optional country and currency filters are added to this campaign automatically. Applies to gift cards only — premium options, prepaid cards, and merchant cards with vendor fees are excluded. Affects future rewards only and does not… */
			auto_add_product_rule?: {
				/** Whether the auto-add rule is active. */
				enabled?: boolean | null;
				/** ISO 3166-1 alpha-2 country codes (uppercase). When omitted, the rule matches all countries; when present, must contain at least one entry. Each code must be covered by at least one active Tremendous product — requests filtering on a country we don't currently sell into are rejected with a 422. */
				countries?: Array<string> | null;
				/** ISO 4217 currency codes (uppercase). When omitted, the rule matches all currencies; when present, must contain at least one entry. Each code must be covered by at least one active Tremendous product — requests filtering on a currency we don't currently sell are rejected with a 422. */
				currencies?: Array<string> | null;
			} | null;
			/** Definition of the webpage style */
			webpage_style?: {
				/** Headline for the reward page */
				headline?: string | null;
				/** Message for the reward page */
				message?: string | null;
				/** URL of a publicly-accessible image (png, jpeg, jpg, gif, or svg). This image will be copied to our storage location. */
				logo_image_url?: string | null;
				/** Image height in pixels */
				logo_image_height_px?: number | null;
				/** Logo background color code (hex, rgb, or rgba) */
				logo_background_color?: string | null;
				/** Background color code (hex, rgb, or rgba) */
				background_color?: string | null;
			} | null;
			/** Definition of the email style */
			email_style?: {
				/** If sending via email, this is how the email will appear to be sent from */
				sender_name?: string | null;
				/** Email subject line */
				subject_line?: string | null;
				/** URL of a publicly-accessible image (png, jpeg, jpg, gif, or svg). This image will be copied to our storage location. */
				logo_image_url?: string | null;
				/** Image height in pixels */
				logo_image_height_px?: number | null;
				/** Logo background color code (hex, rgb, or rgba) */
				logo_background_color?: string | null;
				/** Button color code (hex, rgb, or rgba) */
				button_color?: string | null;
			} | null;
		} | null;
	};
	'campaigns.list': {
		campaigns?: Array<{
			id?: string | null;
			/** Name of the campaign */
			name?: string | null;
			/** Description of the campaign */
			description?: string | null;
			/** List of IDs of products (different gift cards, charity, etc.) that are available in this campaign. On write, the special value `ALL_FEE_FREE` stands for every product in your catalog that carries no fee at the time of the call. */
			products?: Array<string> | null;
			/** Determines whether fees for premium products are added to the order total (`SENDER`) or deducted from the recipient's reward amount (`RECIPIENT`). Campaigns with `RECIPIENT` must include at least one fee-free product. */
			fee_charged_to?: string | null;
			/** When enabled, newly activated gift card products that match the optional country and currency filters are added to this campaign automatically. Applies to gift cards only — premium options, prepaid cards, and merchant cards with vendor fees are excluded. Affects future rewards only and does not… */
			auto_add_product_rule?: {
				/** Whether the auto-add rule is active. */
				enabled?: boolean | null;
				/** ISO 3166-1 alpha-2 country codes (uppercase). When omitted, the rule matches all countries; when present, must contain at least one entry. Each code must be covered by at least one active Tremendous product — requests filtering on a country we don't currently sell into are rejected with a 422. */
				countries?: Array<string> | null;
				/** ISO 4217 currency codes (uppercase). When omitted, the rule matches all currencies; when present, must contain at least one entry. Each code must be covered by at least one active Tremendous product — requests filtering on a currency we don't currently sell are rejected with a 422. */
				currencies?: Array<string> | null;
			} | null;
			/** Definition of the webpage style */
			webpage_style?: {
				/** Headline for the reward page */
				headline?: string | null;
				/** Message for the reward page */
				message?: string | null;
				/** URL of a publicly-accessible image (png, jpeg, jpg, gif, or svg). This image will be copied to our storage location. */
				logo_image_url?: string | null;
				/** Image height in pixels */
				logo_image_height_px?: number | null;
				/** Logo background color code (hex, rgb, or rgba) */
				logo_background_color?: string | null;
				/** Background color code (hex, rgb, or rgba) */
				background_color?: string | null;
			} | null;
			/** Definition of the email style */
			email_style?: {
				/** If sending via email, this is how the email will appear to be sent from */
				sender_name?: string | null;
				/** Email subject line */
				subject_line?: string | null;
				/** URL of a publicly-accessible image (png, jpeg, jpg, gif, or svg). This image will be copied to our storage location. */
				logo_image_url?: string | null;
				/** Image height in pixels */
				logo_image_height_px?: number | null;
				/** Logo background color code (hex, rgb, or rgba) */
				logo_background_color?: string | null;
				/** Button color code (hex, rgb, or rgba) */
				button_color?: string | null;
			} | null;
		}> | null;
		/** The total number of campaigns across all pages */
		total_count?: number | null;
	};
	'campaigns.update': {
		/** With a campaign you can define the look & feel of how rewards are sent out. It also lets you set the available products (different gift cards, charity, etc.) recipients can choose from. */
		campaign?: {
			id?: string | null;
			/** Name of the campaign */
			name?: string | null;
			/** Description of the campaign */
			description?: string | null;
			/** List of IDs of products (different gift cards, charity, etc.) that are available in this campaign. On write, the special value `ALL_FEE_FREE` stands for every product in your catalog that carries no fee at the time of the call. */
			products?: Array<string> | null;
			/** Determines whether fees for premium products are added to the order total (`SENDER`) or deducted from the recipient's reward amount (`RECIPIENT`). Campaigns with `RECIPIENT` must include at least one fee-free product. */
			fee_charged_to?: string | null;
			/** When enabled, newly activated gift card products that match the optional country and currency filters are added to this campaign automatically. Applies to gift cards only — premium options, prepaid cards, and merchant cards with vendor fees are excluded. Affects future rewards only and does not… */
			auto_add_product_rule?: {
				/** Whether the auto-add rule is active. */
				enabled?: boolean | null;
				/** ISO 3166-1 alpha-2 country codes (uppercase). When omitted, the rule matches all countries; when present, must contain at least one entry. Each code must be covered by at least one active Tremendous product — requests filtering on a country we don't currently sell into are rejected with a 422. */
				countries?: Array<string> | null;
				/** ISO 4217 currency codes (uppercase). When omitted, the rule matches all currencies; when present, must contain at least one entry. Each code must be covered by at least one active Tremendous product — requests filtering on a currency we don't currently sell are rejected with a 422. */
				currencies?: Array<string> | null;
			} | null;
			/** Definition of the webpage style */
			webpage_style?: {
				/** Headline for the reward page */
				headline?: string | null;
				/** Message for the reward page */
				message?: string | null;
				/** URL of a publicly-accessible image (png, jpeg, jpg, gif, or svg). This image will be copied to our storage location. */
				logo_image_url?: string | null;
				/** Image height in pixels */
				logo_image_height_px?: number | null;
				/** Logo background color code (hex, rgb, or rgba) */
				logo_background_color?: string | null;
				/** Background color code (hex, rgb, or rgba) */
				background_color?: string | null;
			} | null;
			/** Definition of the email style */
			email_style?: {
				/** If sending via email, this is how the email will appear to be sent from */
				sender_name?: string | null;
				/** Email subject line */
				subject_line?: string | null;
				/** URL of a publicly-accessible image (png, jpeg, jpg, gif, or svg). This image will be copied to our storage location. */
				logo_image_url?: string | null;
				/** Image height in pixels */
				logo_image_height_px?: number | null;
				/** Logo background color code (hex, rgb, or rgba) */
				logo_background_color?: string | null;
				/** Button color code (hex, rgb, or rgba) */
				button_color?: string | null;
			} | null;
		} | null;
	};
	'connectedOrganizationMembers.create': {
		connected_organization_member?: {
			/** Tremendous' identifier for the connected organization member. */
			id?: string | null;
			/** The name associated with the user in your systems. */
			external_name?: string | null;
			/** The email associated with the user in your systems. */
			external_email?: string | null;
			/** Timestamp of when the connected organization member was created. */
			created_at?: string | null;
			/** Tremendous' identifier for the connected organization. */
			connected_organization_id?: string | null;
			/** Associated `member`. `null` until the registration flow for the connected organization has been completed. */
			member?: {
				id?: string | null;
				/** Email address of the member */
				email?: string | null;
				/** Full name of the member */
				name?: string | null;
				/** Is this member currently active in the organization. If `false`, the member will not be able to access the organization. */
				active?: boolean | null;
				/** The role ID associated with the member within the organization. */
				role?: string | null;
				/** Current status of the member's account. When creating a member it starts out in the status `INVITED`. As soon as that member open the invitation link and registers an account, the status switches to `REGISTERED`. */
				status?: string | null;
				/** Timestamp when this member was created. The `created_at` timestamp is **NOT** returned when retrieving a member (but is part of the response when listing or creating members). */
				created_at?: string | null;
				/** Timestamp when this member most recently logged into the dashboard of the organization associated with this API key. */
				last_login_at?: string | null;
			} | null;
		} | null;
	};
	'connectedOrganizationMembers.createSession': {
		connected_organization_member_session?: {
			/** Tremendous' identifier for the connected organization member. */
			connected_organization_member_id?: string | null;
			/** The URL to start the "Tremendous for Platforms" flow. */
			url?: string | null;
			/** The URL used for links that redirect the user back to your site when they've completed their actions on Tremendous. */
			return_url?: string | null;
			/** The opaque `state` value provided when the session was created, forwarded on the initial OAuth grant redirect. `null` when no value was set. */
			state?: string | null;
			/** Timestamp of when the session will expire. */
			expires_at?: string | null;
			/** Timestamp of when the session was created. */
			created_at?: string | null;
		} | null;
	};
	'connectedOrganizationMembers.delete': {
		connected_organization_member?: {
			/** Tremendous' identifier for the connected organization member. */
			id?: string | null;
			/** The name associated with the user in your systems. */
			external_name?: string | null;
			/** The email associated with the user in your systems. */
			external_email?: string | null;
			/** Timestamp of when the connected organization member was created. */
			created_at?: string | null;
			/** Tremendous' identifier for the connected organization. */
			connected_organization_id?: string | null;
			/** Associated `member`. `null` until the registration flow for the connected organization has been completed. */
			member?: {
				id?: string | null;
				/** Email address of the member */
				email?: string | null;
				/** Full name of the member */
				name?: string | null;
				/** Is this member currently active in the organization. If `false`, the member will not be able to access the organization. */
				active?: boolean | null;
				/** The role ID associated with the member within the organization. */
				role?: string | null;
				/** Current status of the member's account. When creating a member it starts out in the status `INVITED`. As soon as that member open the invitation link and registers an account, the status switches to `REGISTERED`. */
				status?: string | null;
				/** Timestamp when this member was created. The `created_at` timestamp is **NOT** returned when retrieving a member (but is part of the response when listing or creating members). */
				created_at?: string | null;
				/** Timestamp when this member most recently logged into the dashboard of the organization associated with this API key. */
				last_login_at?: string | null;
			} | null;
		} | null;
	};
	'connectedOrganizationMembers.get': {
		connected_organization_member?: {
			/** Tremendous' identifier for the connected organization member. */
			id?: string | null;
			/** The name associated with the user in your systems. */
			external_name?: string | null;
			/** The email associated with the user in your systems. */
			external_email?: string | null;
			/** Timestamp of when the connected organization member was created. */
			created_at?: string | null;
			/** Tremendous' identifier for the connected organization. */
			connected_organization_id?: string | null;
			/** Associated `member`. `null` until the registration flow for the connected organization has been completed. */
			member?: {
				id?: string | null;
				/** Email address of the member */
				email?: string | null;
				/** Full name of the member */
				name?: string | null;
				/** Is this member currently active in the organization. If `false`, the member will not be able to access the organization. */
				active?: boolean | null;
				/** The role ID associated with the member within the organization. */
				role?: string | null;
				/** Current status of the member's account. When creating a member it starts out in the status `INVITED`. As soon as that member open the invitation link and registers an account, the status switches to `REGISTERED`. */
				status?: string | null;
				/** Timestamp when this member was created. The `created_at` timestamp is **NOT** returned when retrieving a member (but is part of the response when listing or creating members). */
				created_at?: string | null;
				/** Timestamp when this member most recently logged into the dashboard of the organization associated with this API key. */
				last_login_at?: string | null;
			} | null;
		} | null;
	};
	'connectedOrganizationMembers.list': {
		connected_organization_members?: Array<{
			/** Tremendous' identifier for the connected organization member. */
			id?: string | null;
			/** The name associated with the user in your systems. */
			external_name?: string | null;
			/** The email associated with the user in your systems. */
			external_email?: string | null;
			/** Timestamp of when the connected organization member was created. */
			created_at?: string | null;
			/** Tremendous' identifier for the connected organization. */
			connected_organization_id?: string | null;
			/** Associated `member`. `null` until the registration flow for the connected organization has been completed. */
			member?: {
				id?: string | null;
				/** Email address of the member */
				email?: string | null;
				/** Full name of the member */
				name?: string | null;
				/** Is this member currently active in the organization. If `false`, the member will not be able to access the organization. */
				active?: boolean | null;
				/** The role ID associated with the member within the organization. */
				role?: string | null;
				/** Current status of the member's account. When creating a member it starts out in the status `INVITED`. As soon as that member open the invitation link and registers an account, the status switches to `REGISTERED`. */
				status?: string | null;
				/** Timestamp when this member was created. The `created_at` timestamp is **NOT** returned when retrieving a member (but is part of the response when listing or creating members). */
				created_at?: string | null;
				/** Timestamp when this member most recently logged into the dashboard of the organization associated with this API key. */
				last_login_at?: string | null;
			} | null;
		}> | null;
		/** The total number of connected organizations across all pages */
		total_count?: number | null;
	};
	'connectedOrganizations.create': {
		connected_organization?: {
			/** Tremendous' identifier for the connected organization. */
			id?: string | null;
			/** Client ID of the OAuth app that is to be used by the platform once the integration is complete. */
			client_id?: string | null;
			/** Timestamp of when the connected organization was created. */
			created_at?: string | null;
			/** Associated `organization` resource. `null` until the registration flow for the connected organization has been completed. */
			organization?: {
				id?: string | null;
				/** Name of the organization */
				name?: string | null;
				/** URL of the website of that organization */
				website?: string | null;
				/** Currency used for this organization's balances, orders, and transactions. */
				currency_code?: string | null;
				/** The organization's time zone as a canonical IANA identifier. Returns `null` if not configured. */
				timezone?: string | null;
				/** Status of the organization. Organizations need to be approved to be able to use them to send out rewards. */
				status?: string | null;
				/** Timestamp of when the organization has been created. *This field is only returned when creating an organization.* It is not returned anymore when retrieving or listing organizations. */
				created_at?: string | null;
			} | null;
		} | null;
	};
	'connectedOrganizations.delete': {
		connected_organization?: {
			/** Tremendous' identifier for the connected organization. */
			id?: string | null;
			/** Client ID of the OAuth app that is to be used by the platform once the integration is complete. */
			client_id?: string | null;
			/** Timestamp of when the connected organization was created. */
			created_at?: string | null;
			/** Associated `organization` resource. `null` until the registration flow for the connected organization has been completed. */
			organization?: {
				id?: string | null;
				/** Name of the organization */
				name?: string | null;
				/** URL of the website of that organization */
				website?: string | null;
				/** Currency used for this organization's balances, orders, and transactions. */
				currency_code?: string | null;
				/** The organization's time zone as a canonical IANA identifier. Returns `null` if not configured. */
				timezone?: string | null;
				/** Status of the organization. Organizations need to be approved to be able to use them to send out rewards. */
				status?: string | null;
				/** Timestamp of when the organization has been created. *This field is only returned when creating an organization.* It is not returned anymore when retrieving or listing organizations. */
				created_at?: string | null;
			} | null;
		} | null;
	};
	'connectedOrganizations.get': {
		connected_organization?: {
			/** Tremendous' identifier for the connected organization. */
			id?: string | null;
			/** Client ID of the OAuth app that is to be used by the platform once the integration is complete. */
			client_id?: string | null;
			/** Timestamp of when the connected organization was created. */
			created_at?: string | null;
			/** Associated `organization` resource. `null` until the registration flow for the connected organization has been completed. */
			organization?: {
				id?: string | null;
				/** Name of the organization */
				name?: string | null;
				/** URL of the website of that organization */
				website?: string | null;
				/** Currency used for this organization's balances, orders, and transactions. */
				currency_code?: string | null;
				/** The organization's time zone as a canonical IANA identifier. Returns `null` if not configured. */
				timezone?: string | null;
				/** Status of the organization. Organizations need to be approved to be able to use them to send out rewards. */
				status?: string | null;
				/** Timestamp of when the organization has been created. *This field is only returned when creating an organization.* It is not returned anymore when retrieving or listing organizations. */
				created_at?: string | null;
			} | null;
		} | null;
	};
	'connectedOrganizations.list': {
		connected_organizations?: Array<{
			/** Tremendous' identifier for the connected organization. */
			id?: string | null;
			/** Client ID of the OAuth app that is to be used by the platform once the integration is complete. */
			client_id?: string | null;
			/** Timestamp of when the connected organization was created. */
			created_at?: string | null;
			/** Associated `organization` resource. `null` until the registration flow for the connected organization has been completed. */
			organization?: {
				id?: string | null;
				/** Name of the organization */
				name?: string | null;
				/** URL of the website of that organization */
				website?: string | null;
				/** Currency used for this organization's balances, orders, and transactions. */
				currency_code?: string | null;
				/** The organization's time zone as a canonical IANA identifier. Returns `null` if not configured. */
				timezone?: string | null;
				/** Status of the organization. Organizations need to be approved to be able to use them to send out rewards. */
				status?: string | null;
				/** Timestamp of when the organization has been created. *This field is only returned when creating an organization.* It is not returned anymore when retrieving or listing organizations. */
				created_at?: string | null;
			} | null;
		}> | null;
		/** The total number of connected organizations across all pages */
		total_count?: number | null;
	};
	'exchangeRates.list': {
		forex?: Record<string, number> | null;
	};
	'fields.create': {
		field?: {
			id?: string | null;
			/** Label of the field */
			label?: string | null;
			/** Type of the values of the field <table> <thead> <tr> <th>Type</th> <th>Description</th> </tr> </thead> <tbody> <tr> <td><code>Checkbox</code></td> <td>A boolean value (true/false)</td> </tr> <tr> <td><code>Currency</code></td> <td>A monetary value</td> </tr> <tr> <td><code>Date</code></td> <td>A… */
			data_type?: string | null;
			/** Additional configuration for the field. Only used for `Dropdown` and `List` data types. */
			data?: {
				/** List of valid options for `Dropdown` and `List` field types. For `Dropdown`, the user selects one option. For `List`, the user can select multiple options. */
				options?: Array<string> | null;
				/** Optional human-readable labels for each option. Keys are the option values, values are the display labels. If not provided, the option values are used as labels. */
				labels?: Record<string, string> | null;
			} | null;
			/** Is this field required (true) or optional (false) */
			required?: boolean | null;
			/** Type of objects this field gets associated with */
			scope?: string | null;
		} | null;
	};
	'fields.list': {
		fields?: Array<{
			id?: string | null;
			/** Label of the field */
			label?: string | null;
			/** Type of the values of the field <table> <thead> <tr> <th>Type</th> <th>Description</th> </tr> </thead> <tbody> <tr> <td><code>Checkbox</code></td> <td>A boolean value (true/false)</td> </tr> <tr> <td><code>Currency</code></td> <td>A monetary value</td> </tr> <tr> <td><code>Date</code></td> <td>A… */
			data_type?: string | null;
			/** Additional configuration for the field. Only used for `Dropdown` and `List` data types. */
			data?: {
				/** List of valid options for `Dropdown` and `List` field types. For `Dropdown`, the user selects one option. For `List`, the user can select multiple options. */
				options?: Array<string> | null;
				/** Optional human-readable labels for each option. Keys are the option values, values are the display labels. If not provided, the option values are used as labels. */
				labels?: Record<string, string> | null;
			} | null;
			/** Is this field required (true) or optional (false) */
			required?: boolean | null;
			/** Type of objects this field gets associated with */
			scope?: string | null;
		}> | null;
	};
	'fraudReviews.block': {
		/** The fraud review associated with a reward. */
		fraud_review?: {
			/** The current status of the fraud review: * `flagged` - The reward has been flagged for and waiting manual review. * `blocked` - The reward was reviewed and blocked. * `released` - The reward was reviewed and released. */
			status?: string | null;
			/** The array may contain multiple reasons, depending on which rule(s) flagged the reward for review. Reasons can be any of the following: * `Disallowed IP` * `Disallowed email` * `Disallowed country` * `Over reward amount limit` * `Over reward count limit` * `VPN detected` * `Apple Private Relay` *… */
			reasons?: Array<string> | null;
			/** The device fingerprint, if known. */
			device_id?: string | null;
			/** The product selected to claim the reward */
			redemption_method?: string | null;
			/** Date the reward was redeemed */
			redeemed_at?: string | null;
			/** The Geo location, based on the recipient's IP. */
			geo?: {
				/** The recipient's IP. */
				ip?: string | null;
				/** The country code (ISO-3166 alpha-2 character code) linked to the recipient's IP. */
				country?: string | null;
				/** The city associated with the recipient's IP. */
				city?: string | null;
			} | null;
			/** A single reward, sent to a recipient. A reward is always part of an order. Either `products` or `campaign_id` must be specified. */
			reward?: {
				/** Tremendous ID of the reward */
				id?: string | null;
				/** Tremendous ID of the order this reward is part of. */
				order_id?: string | null;
				/** Date the reward was created */
				created_at?: string | null;
				/** Expiration date of the reward. If null, the reward does not expire. */
				expires_at?: string | null;
				value?: {
					/** Amount of the reward */
					denomination?: number | null;
					/** Currency of the reward. Defaults to the organization's currency if not provided. */
					currency_code?: string | null;
				} | null;
				/** Details of the recipient of the reward */
				recipient?: {
					/** Name of the recipient */
					name?: string | null;
					/** Email address of the recipient */
					email?: string | null;
					/** Phone number of the recipient. For non-US phone numbers, specify the country code (prefixed with +). */
					phone?: string | null;
				} | null;
				/** Date of reward delivery, within the next year. The reward is delivered at 12pm in your organization's time zone on that date, or at 12pm Eastern Time when the organization has no time zone set. Note that if date-time is provided, the time values will be ignored. */
				deliver_at?: string | null;
				custom_fields?: Array<{
					/** Tremendous ID of the custom field */
					id?: string | null;
					/** Value of the custom field */
					value?: string | null;
					/** Label of the custom field */
					label?: string | null;
				}> | null;
				/** Details on how the reward is delivered to the recipient. */
				delivery?: {
					/** How to deliver the reward to the recipient. <table> <thead> <tr> <th>Delivery Method</th> <th>Description</th> </tr> </thead> <tbody> <tr> <td><code>EMAIL</code></td> <td>Deliver the reward to the recipient by email</td> </tr> <tr> <td><code>LINK</code></td> <td> <p>Deliver the reward to the… */
					method?: string | null;
					/** Current status of the delivery of the reward: * `SCHEDULED` - Reward is scheduled for delivery and will be delivered soon. * `FAILED` - Delivery of reward failed (e.g. email bounced). * `SUCCEEDED` - Reward was successfully delivered (email or text message delivered or reward link active). *… */
					status?: string | null;
				} | null;
			} | null;
			/** The name of the person who reviewed the reward, or `Automatic Review` if the reward was blocked automatically. Rewards can be automatically blocked if they remain in the flagged fraud queue for more than 30 days. This field is only present if the status is not `flagged`. */
			reviewed_by?: string | null;
			/** When the reward was blocked or released following fraud review. This field is only present if the status is not `flagged`. */
			reviewed_at?: string | null;
			/** A hash of the destination account for redemption methods that require providing 3rd party account details (e.g., PayPal, Venmo, ACH/CashApp, international bank transfers, etc.). The hash is globally unique by redemption method + account combination. This field is omitted for redemption methods… */
			redemption_method_account_hash?: string | null;
			/** The fraud risk associated with the reward. */
			risk?: string | null;
			/** The related rewards associated with the fraud review. */
			related_rewards?: {
				/** The IDs of rewards that have similar attributes to the fraud reward. A maximum of 100 IDs is returned. */
				ids?: Array<string> | null;
				/** How many related rewards were found in total. */
				count?: number | null;
				/** How many related rewards have been blocked. */
				blocked_count?: number | null;
				/** Total amount claimed by the related rewards, denominated in `currency_code`. */
				aggregated_value?: number | null;
				/** Currency of the aggregated value. Always matches the organization's currency. */
				currency_code?: string | null;
			} | null;
		} | null;
	};
	'fraudReviews.get': {
		/** The fraud review associated with a reward. */
		fraud_review?: {
			/** The current status of the fraud review: * `flagged` - The reward has been flagged for and waiting manual review. * `blocked` - The reward was reviewed and blocked. * `released` - The reward was reviewed and released. */
			status?: string | null;
			/** The array may contain multiple reasons, depending on which rule(s) flagged the reward for review. Reasons can be any of the following: * `Disallowed IP` * `Disallowed email` * `Disallowed country` * `Over reward amount limit` * `Over reward count limit` * `VPN detected` * `Apple Private Relay` *… */
			reasons?: Array<string> | null;
			/** The device fingerprint, if known. */
			device_id?: string | null;
			/** The product selected to claim the reward */
			redemption_method?: string | null;
			/** Date the reward was redeemed */
			redeemed_at?: string | null;
			/** The Geo location, based on the recipient's IP. */
			geo?: {
				/** The recipient's IP. */
				ip?: string | null;
				/** The country code (ISO-3166 alpha-2 character code) linked to the recipient's IP. */
				country?: string | null;
				/** The city associated with the recipient's IP. */
				city?: string | null;
			} | null;
			/** A single reward, sent to a recipient. A reward is always part of an order. Either `products` or `campaign_id` must be specified. */
			reward?: {
				/** Tremendous ID of the reward */
				id?: string | null;
				/** Tremendous ID of the order this reward is part of. */
				order_id?: string | null;
				/** Date the reward was created */
				created_at?: string | null;
				/** Expiration date of the reward. If null, the reward does not expire. */
				expires_at?: string | null;
				value?: {
					/** Amount of the reward */
					denomination?: number | null;
					/** Currency of the reward. Defaults to the organization's currency if not provided. */
					currency_code?: string | null;
				} | null;
				/** Details of the recipient of the reward */
				recipient?: {
					/** Name of the recipient */
					name?: string | null;
					/** Email address of the recipient */
					email?: string | null;
					/** Phone number of the recipient. For non-US phone numbers, specify the country code (prefixed with +). */
					phone?: string | null;
				} | null;
				/** Date of reward delivery, within the next year. The reward is delivered at 12pm in your organization's time zone on that date, or at 12pm Eastern Time when the organization has no time zone set. Note that if date-time is provided, the time values will be ignored. */
				deliver_at?: string | null;
				custom_fields?: Array<{
					/** Tremendous ID of the custom field */
					id?: string | null;
					/** Value of the custom field */
					value?: string | null;
					/** Label of the custom field */
					label?: string | null;
				}> | null;
				/** Details on how the reward is delivered to the recipient. */
				delivery?: {
					/** How to deliver the reward to the recipient. <table> <thead> <tr> <th>Delivery Method</th> <th>Description</th> </tr> </thead> <tbody> <tr> <td><code>EMAIL</code></td> <td>Deliver the reward to the recipient by email</td> </tr> <tr> <td><code>LINK</code></td> <td> <p>Deliver the reward to the… */
					method?: string | null;
					/** Current status of the delivery of the reward: * `SCHEDULED` - Reward is scheduled for delivery and will be delivered soon. * `FAILED` - Delivery of reward failed (e.g. email bounced). * `SUCCEEDED` - Reward was successfully delivered (email or text message delivered or reward link active). *… */
					status?: string | null;
				} | null;
			} | null;
			/** The name of the person who reviewed the reward, or `Automatic Review` if the reward was blocked automatically. Rewards can be automatically blocked if they remain in the flagged fraud queue for more than 30 days. This field is only present if the status is not `flagged`. */
			reviewed_by?: string | null;
			/** When the reward was blocked or released following fraud review. This field is only present if the status is not `flagged`. */
			reviewed_at?: string | null;
			/** A hash of the destination account for redemption methods that require providing 3rd party account details (e.g., PayPal, Venmo, ACH/CashApp, international bank transfers, etc.). The hash is globally unique by redemption method + account combination. This field is omitted for redemption methods… */
			redemption_method_account_hash?: string | null;
			/** The fraud risk associated with the reward. */
			risk?: string | null;
			/** The related rewards associated with the fraud review. */
			related_rewards?: {
				/** The IDs of rewards that have similar attributes to the fraud reward. A maximum of 100 IDs is returned. */
				ids?: Array<string> | null;
				/** How many related rewards were found in total. */
				count?: number | null;
				/** How many related rewards have been blocked. */
				blocked_count?: number | null;
				/** Total amount claimed by the related rewards, denominated in `currency_code`. */
				aggregated_value?: number | null;
				/** Currency of the aggregated value. Always matches the organization's currency. */
				currency_code?: string | null;
			} | null;
		} | null;
	};
	'fraudReviews.list': {
		fraud_reviews?: Array<{
			/** The current status of the fraud review: * `flagged` - The reward has been flagged for and waiting manual review. * `blocked` - The reward was reviewed and blocked. * `released` - The reward was reviewed and released. */
			status?: string | null;
			/** The array may contain multiple reasons, depending on which rule(s) flagged the reward for review. Reasons can be any of the following: * `Disallowed IP` * `Disallowed email` * `Disallowed country` * `Over reward amount limit` * `Over reward count limit` * `VPN detected` * `Apple Private Relay` *… */
			reasons?: Array<string> | null;
			/** The device fingerprint, if known. */
			device_id?: string | null;
			/** The product selected to claim the reward */
			redemption_method?: string | null;
			/** Date the reward was redeemed */
			redeemed_at?: string | null;
			/** The Geo location, based on the recipient's IP. */
			geo?: {
				/** The recipient's IP. */
				ip?: string | null;
				/** The country code (ISO-3166 alpha-2 character code) linked to the recipient's IP. */
				country?: string | null;
				/** The city associated with the recipient's IP. */
				city?: string | null;
			} | null;
			/** A single reward, sent to a recipient. A reward is always part of an order. Either `products` or `campaign_id` must be specified. */
			reward?: {
				/** Tremendous ID of the reward */
				id?: string | null;
				/** Tremendous ID of the order this reward is part of. */
				order_id?: string | null;
				/** Date the reward was created */
				created_at?: string | null;
				/** Expiration date of the reward. If null, the reward does not expire. */
				expires_at?: string | null;
				value?: {
					/** Amount of the reward */
					denomination?: number | null;
					/** Currency of the reward. Defaults to the organization's currency if not provided. */
					currency_code?: string | null;
				} | null;
				/** Details of the recipient of the reward */
				recipient?: {
					/** Name of the recipient */
					name?: string | null;
					/** Email address of the recipient */
					email?: string | null;
					/** Phone number of the recipient. For non-US phone numbers, specify the country code (prefixed with +). */
					phone?: string | null;
				} | null;
				/** Date of reward delivery, within the next year. The reward is delivered at 12pm in your organization's time zone on that date, or at 12pm Eastern Time when the organization has no time zone set. Note that if date-time is provided, the time values will be ignored. */
				deliver_at?: string | null;
				custom_fields?: Array<{
					/** Tremendous ID of the custom field */
					id?: string | null;
					/** Value of the custom field */
					value?: string | null;
					/** Label of the custom field */
					label?: string | null;
				}> | null;
				/** Details on how the reward is delivered to the recipient. */
				delivery?: {
					/** How to deliver the reward to the recipient. <table> <thead> <tr> <th>Delivery Method</th> <th>Description</th> </tr> </thead> <tbody> <tr> <td><code>EMAIL</code></td> <td>Deliver the reward to the recipient by email</td> </tr> <tr> <td><code>LINK</code></td> <td> <p>Deliver the reward to the… */
					method?: string | null;
					/** Current status of the delivery of the reward: * `SCHEDULED` - Reward is scheduled for delivery and will be delivered soon. * `FAILED` - Delivery of reward failed (e.g. email bounced). * `SUCCEEDED` - Reward was successfully delivered (email or text message delivered or reward link active). *… */
					status?: string | null;
				} | null;
			} | null;
			/** The name of the person who reviewed the reward, or `Automatic Review` if the reward was blocked automatically. Rewards can be automatically blocked if they remain in the flagged fraud queue for more than 30 days. This field is only present if the status is not `flagged`. */
			reviewed_by?: string | null;
			/** When the reward was blocked or released following fraud review. This field is only present if the status is not `flagged`. */
			reviewed_at?: string | null;
			/** A hash of the destination account for redemption methods that require providing 3rd party account details (e.g., PayPal, Venmo, ACH/CashApp, international bank transfers, etc.). The hash is globally unique by redemption method + account combination. This field is omitted for redemption methods… */
			redemption_method_account_hash?: string | null;
		}> | null;
		/** The total number of fraud reviews */
		total_count?: number | null;
	};
	'fraudReviews.release': {
		/** The fraud review associated with a reward. */
		fraud_review?: {
			/** The current status of the fraud review: * `flagged` - The reward has been flagged for and waiting manual review. * `blocked` - The reward was reviewed and blocked. * `released` - The reward was reviewed and released. */
			status?: string | null;
			/** The array may contain multiple reasons, depending on which rule(s) flagged the reward for review. Reasons can be any of the following: * `Disallowed IP` * `Disallowed email` * `Disallowed country` * `Over reward amount limit` * `Over reward count limit` * `VPN detected` * `Apple Private Relay` *… */
			reasons?: Array<string> | null;
			/** The device fingerprint, if known. */
			device_id?: string | null;
			/** The product selected to claim the reward */
			redemption_method?: string | null;
			/** Date the reward was redeemed */
			redeemed_at?: string | null;
			/** The Geo location, based on the recipient's IP. */
			geo?: {
				/** The recipient's IP. */
				ip?: string | null;
				/** The country code (ISO-3166 alpha-2 character code) linked to the recipient's IP. */
				country?: string | null;
				/** The city associated with the recipient's IP. */
				city?: string | null;
			} | null;
			/** A single reward, sent to a recipient. A reward is always part of an order. Either `products` or `campaign_id` must be specified. */
			reward?: {
				/** Tremendous ID of the reward */
				id?: string | null;
				/** Tremendous ID of the order this reward is part of. */
				order_id?: string | null;
				/** Date the reward was created */
				created_at?: string | null;
				/** Expiration date of the reward. If null, the reward does not expire. */
				expires_at?: string | null;
				value?: {
					/** Amount of the reward */
					denomination?: number | null;
					/** Currency of the reward. Defaults to the organization's currency if not provided. */
					currency_code?: string | null;
				} | null;
				/** Details of the recipient of the reward */
				recipient?: {
					/** Name of the recipient */
					name?: string | null;
					/** Email address of the recipient */
					email?: string | null;
					/** Phone number of the recipient. For non-US phone numbers, specify the country code (prefixed with +). */
					phone?: string | null;
				} | null;
				/** Date of reward delivery, within the next year. The reward is delivered at 12pm in your organization's time zone on that date, or at 12pm Eastern Time when the organization has no time zone set. Note that if date-time is provided, the time values will be ignored. */
				deliver_at?: string | null;
				custom_fields?: Array<{
					/** Tremendous ID of the custom field */
					id?: string | null;
					/** Value of the custom field */
					value?: string | null;
					/** Label of the custom field */
					label?: string | null;
				}> | null;
				/** Details on how the reward is delivered to the recipient. */
				delivery?: {
					/** How to deliver the reward to the recipient. <table> <thead> <tr> <th>Delivery Method</th> <th>Description</th> </tr> </thead> <tbody> <tr> <td><code>EMAIL</code></td> <td>Deliver the reward to the recipient by email</td> </tr> <tr> <td><code>LINK</code></td> <td> <p>Deliver the reward to the… */
					method?: string | null;
					/** Current status of the delivery of the reward: * `SCHEDULED` - Reward is scheduled for delivery and will be delivered soon. * `FAILED` - Delivery of reward failed (e.g. email bounced). * `SUCCEEDED` - Reward was successfully delivered (email or text message delivered or reward link active). *… */
					status?: string | null;
				} | null;
			} | null;
			/** The name of the person who reviewed the reward, or `Automatic Review` if the reward was blocked automatically. Rewards can be automatically blocked if they remain in the flagged fraud queue for more than 30 days. This field is only present if the status is not `flagged`. */
			reviewed_by?: string | null;
			/** When the reward was blocked or released following fraud review. This field is only present if the status is not `flagged`. */
			reviewed_at?: string | null;
			/** A hash of the destination account for redemption methods that require providing 3rd party account details (e.g., PayPal, Venmo, ACH/CashApp, international bank transfers, etc.). The hash is globally unique by redemption method + account combination. This field is omitted for redemption methods… */
			redemption_method_account_hash?: string | null;
			/** The fraud risk associated with the reward. */
			risk?: string | null;
			/** The related rewards associated with the fraud review. */
			related_rewards?: {
				/** The IDs of rewards that have similar attributes to the fraud reward. A maximum of 100 IDs is returned. */
				ids?: Array<string> | null;
				/** How many related rewards were found in total. */
				count?: number | null;
				/** How many related rewards have been blocked. */
				blocked_count?: number | null;
				/** Total amount claimed by the related rewards, denominated in `currency_code`. */
				aggregated_value?: number | null;
				/** Currency of the aggregated value. Always matches the organization's currency. */
				currency_code?: string | null;
			} | null;
		} | null;
	};
	'fraudRules.configure': {
		/** A description of the result */
		message?: string | null;
	};
	'fraudRules.delete': {
		/** A description of the result */
		message?: string | null;
	};
	'fraudRules.list': {
		fraud_rules?: Array<{
			/** * `review_country` - Flags when the recipient's IP country matches the criteria in the rule * `review_ip` - Flags when recipient's IP matches one in the list * `review_email` - Flags when the recipient's email matches one in the list * `review_redeemed_rewards_count` - Flags when the recipient… */
			rule_type?: string | null;
			/** The configuration associated with the rule. The properties allowed depend on the type of rule. This property is only present for rules that require configuration. */
			config?: Record<string, TremendousJsonValue> | null;
		}> | null;
	};
	'fraudRules.updateList': {
		/** A description of the result */
		message?: string | null;
	};
	'fundingSources.get': {
		funding_source?: {
			id?: string | null;
			/** You can pay for rewards using different payment methods on Tremendous: <table> <thead> <tr> <th>Payment Method</th> <th>Description</th> </tr> </thead> <tbody> <tr> <td><code>balance</code></td> <td>Pre-funded balance in your Tremendous account to draw funds from to send rewards to… */
			method?: string | null;
			/** Indicates which actions this funding source can perform. <table> <thead> <tr> <th>Permission</th> <th>Description</th> </tr> </thead> <tbody> <tr> <td><code>api_orders</code></td> <td>Usable for orders via API.</td> </tr> <tr> <td><code>dashboard_orders</code></td> <td>Usable for orders via… */
			usage_permissions?: Array<string> | null;
			/** Status of the funding_source <table> <thead> <tr> <th>Status</th> <th>Description</th> </tr> </thead> <tbody> <tr> <td><code>active</code></td> <td>Ready for use.</td> </tr> <tr> <td><code>deleted</code></td> <td>Manually removed, and not usable.</td> </tr> <tr> <td><code>failed</code></td>… */
			status?: string | null;
			/** **Only available when `method` is set to `invoice`.** */
			type?: string | null;
			meta?: {
				/** **Only exists for balance and commercial invoicing.** For balance: available amount denominated in `currency_code`. For commercial invoicing: available credit amount denominated in `currency_code`, calculated as (credit limit - outstanding balance). *Caution: In the "list funding sources"… */
				available_amount?: number | null;
				/** Same as `available_amount`, but in cents. */
				available_cents?: number | null;
				/** **Only exists for balance and commercial invoicing.** The currency of the balance or credit amounts (e.g. `available_amount`, `pending_amount`, `credit_limit_amount`). Always matches the organization's currency. */
				currency_code?: string | null;
				/** **Only available when `method` is set to `balance`.** Funds registered on your Tremendous account but not yet deposited in your account (e.g. payments that need to be manually reviewed by our ops team). Denominated in `currency_code`. */
				pending_amount?: number | null;
				/** Same as `pending_amount`, but in cents. */
				pending_cents?: number | null;
				/** **Only exists for commercial invoicing.** Available credit limit denominated in `currency_code`. */
				credit_limit_amount?: number | null;
				/** Same as `credit_limit_amount`, but in cents. */
				credit_limit_cents?: number | null;
				/** **Only available when `method` is set to `bank_account` or `credit_card`.** Name of the holder of the bank account or credit_card */
				accountholder_name?: string | null;
				/** **Only available when `method` is set to `bank_account`.** Is this a checking or savings account */
				account_type?: string | null;
				/** **Only available when `method` is set to `bank_account`.** Name of the bank */
				bank_name?: string | null;
				/** **Only available when `method` is set to `bank_account`.** Last 4 digits of the account number */
				account_number_mask?: string | null;
				/** **Only available when `method` is set to `bank_account`.** Last 4 digits of the routing number */
				account_routing_mask?: string | null;
				/** **Only available when `method` is set to `bank_account`.** Can refunds be deposited to this bank account */
				refundable?: boolean | null;
				/** **Only available when `method` is set to `credit_card`.** Network of the credit card */
				network?: string | null;
				/** **Only available when `method` is set to `credit_card`.** Last 4 digits of the credit card number */
				last4?: string | null;
				/** **Only available when `method` is set to `credit_card`.** Is this credit card expired */
				expired?: boolean | null;
				/** **Only available when `method` is set to `credit_card`.** Year part of card's expiration date */
				year?: string | null;
				/** **Only available when `method` is set to `credit_card`.** Month part of card's expiration date */
				month?: string | null;
				/** **Only available when `method` is set to `bank_account` or `credit_card`.** Point in time when the last order failed using this bank account or credit card as a funding source. */
				last_payment_failed_at?: string | null;
				/** **Only available when `method` is set to `invoice`.** Type of invoice account (e.g., commercial, pro_forma, prefunding_only) */
				invoice_type?: string | null;
				/** **Only available when `method` is set to `invoice` and `invoice_type` is `commercial`.** Billing interval for commercial invoice generation (daily, weekly, monthly, twice_monthly, or quarterly). Returns `null` for pro forma invoices. */
				interval?: string | null;
				/** **Deprecated: Use `days_of_week` instead.** **Only available when `method` is set to `invoice` and `invoice_type` is `commercial`.** Day of the week when commercial invoices are generated ("0"=Sunday, "1"=Monday, etc.). Accounts with weekly commercial invoicing can have invoices generated on one… */
				day_of_week?: string | null;
				/** **Only available when `method` is set to `invoice` and `invoice_type` is `commercial`.** Days of the week when commercial invoices are generated ("0"=Sunday, "1"=Monday, etc.). Accounts with weekly commercial invoicing can have invoices generated on one or two days of the week. Returns an empty… */
				days_of_week?: Array<string> | null;
				/** **Only available when `method` is set to `invoice`.** Net payment terms in days (e.g., "30" for Net 30) */
				net?: string | null;
				/** **Only available when `method` is set to `invoice`.** Company name for invoice billing */
				company_name?: string | null;
				/** **Only available when `method` is set to `invoice`.** Primary billing address line */
				address_1?: string | null;
				/** **Only available when `method` is set to `invoice`.** Secondary billing address line */
				address_2?: string | null;
				/** **Only available when `method` is set to `invoice`.** Billing address city */
				city?: string | null;
				/** **Only available when `method` is set to `invoice`.** Billing address state or province */
				state?: string | null;
				/** **Only available when `method` is set to `invoice`.** Billing address postal code */
				zip?: string | null;
				/** **Only available when `method` is set to `invoice`.** Contact phone number for billing */
				phone?: string | null;
				/** **Only available when `method` is set to `invoice`.** Email addresses for invoice delivery (comma-separated) */
				emails?: string | null;
				failure_details?: {
					/** Payment error code */
					return_code?: string | null;
					/** Explanation of the payment error */
					description?: string | null;
				} | null;
			} | null;
		} | null;
	};
	'fundingSources.list': {
		funding_sources?: Array<{
			id?: string | null;
			/** You can pay for rewards using different payment methods on Tremendous: <table> <thead> <tr> <th>Payment Method</th> <th>Description</th> </tr> </thead> <tbody> <tr> <td><code>balance</code></td> <td>Pre-funded balance in your Tremendous account to draw funds from to send rewards to… */
			method?: string | null;
			/** Indicates which actions this funding source can perform. <table> <thead> <tr> <th>Permission</th> <th>Description</th> </tr> </thead> <tbody> <tr> <td><code>api_orders</code></td> <td>Usable for orders via API.</td> </tr> <tr> <td><code>dashboard_orders</code></td> <td>Usable for orders via… */
			usage_permissions?: Array<string> | null;
			/** Status of the funding_source <table> <thead> <tr> <th>Status</th> <th>Description</th> </tr> </thead> <tbody> <tr> <td><code>active</code></td> <td>Ready for use.</td> </tr> <tr> <td><code>deleted</code></td> <td>Manually removed, and not usable.</td> </tr> <tr> <td><code>failed</code></td>… */
			status?: string | null;
			/** **Only available when `method` is set to `invoice`.** */
			type?: string | null;
			meta?: {
				/** **Only exists for balance and commercial invoicing.** For balance: available amount denominated in `currency_code`. For commercial invoicing: available credit amount denominated in `currency_code`, calculated as (credit limit - outstanding balance). *Caution: In the "list funding sources"… */
				available_amount?: number | null;
				/** Same as `available_amount`, but in cents. */
				available_cents?: number | null;
				/** **Only exists for balance and commercial invoicing.** The currency of the balance or credit amounts (e.g. `available_amount`, `pending_amount`, `credit_limit_amount`). Always matches the organization's currency. */
				currency_code?: string | null;
				/** **Only available when `method` is set to `balance`.** Funds registered on your Tremendous account but not yet deposited in your account (e.g. payments that need to be manually reviewed by our ops team). Denominated in `currency_code`. */
				pending_amount?: number | null;
				/** Same as `pending_amount`, but in cents. */
				pending_cents?: number | null;
				/** **Only exists for commercial invoicing.** Available credit limit denominated in `currency_code`. */
				credit_limit_amount?: number | null;
				/** Same as `credit_limit_amount`, but in cents. */
				credit_limit_cents?: number | null;
				/** **Only available when `method` is set to `bank_account` or `credit_card`.** Name of the holder of the bank account or credit_card */
				accountholder_name?: string | null;
				/** **Only available when `method` is set to `bank_account`.** Is this a checking or savings account */
				account_type?: string | null;
				/** **Only available when `method` is set to `bank_account`.** Name of the bank */
				bank_name?: string | null;
				/** **Only available when `method` is set to `bank_account`.** Last 4 digits of the account number */
				account_number_mask?: string | null;
				/** **Only available when `method` is set to `bank_account`.** Last 4 digits of the routing number */
				account_routing_mask?: string | null;
				/** **Only available when `method` is set to `bank_account`.** Can refunds be deposited to this bank account */
				refundable?: boolean | null;
				/** **Only available when `method` is set to `credit_card`.** Network of the credit card */
				network?: string | null;
				/** **Only available when `method` is set to `credit_card`.** Last 4 digits of the credit card number */
				last4?: string | null;
				/** **Only available when `method` is set to `credit_card`.** Is this credit card expired */
				expired?: boolean | null;
				/** **Only available when `method` is set to `credit_card`.** Year part of card's expiration date */
				year?: string | null;
				/** **Only available when `method` is set to `credit_card`.** Month part of card's expiration date */
				month?: string | null;
				/** **Only available when `method` is set to `bank_account` or `credit_card`.** Point in time when the last order failed using this bank account or credit card as a funding source. */
				last_payment_failed_at?: string | null;
				/** **Only available when `method` is set to `invoice`.** Type of invoice account (e.g., commercial, pro_forma, prefunding_only) */
				invoice_type?: string | null;
				/** **Only available when `method` is set to `invoice` and `invoice_type` is `commercial`.** Billing interval for commercial invoice generation (daily, weekly, monthly, twice_monthly, or quarterly). Returns `null` for pro forma invoices. */
				interval?: string | null;
				/** **Deprecated: Use `days_of_week` instead.** **Only available when `method` is set to `invoice` and `invoice_type` is `commercial`.** Day of the week when commercial invoices are generated ("0"=Sunday, "1"=Monday, etc.). Accounts with weekly commercial invoicing can have invoices generated on one… */
				day_of_week?: string | null;
				/** **Only available when `method` is set to `invoice` and `invoice_type` is `commercial`.** Days of the week when commercial invoices are generated ("0"=Sunday, "1"=Monday, etc.). Accounts with weekly commercial invoicing can have invoices generated on one or two days of the week. Returns an empty… */
				days_of_week?: Array<string> | null;
				/** **Only available when `method` is set to `invoice`.** Net payment terms in days (e.g., "30" for Net 30) */
				net?: string | null;
				/** **Only available when `method` is set to `invoice`.** Company name for invoice billing */
				company_name?: string | null;
				/** **Only available when `method` is set to `invoice`.** Primary billing address line */
				address_1?: string | null;
				/** **Only available when `method` is set to `invoice`.** Secondary billing address line */
				address_2?: string | null;
				/** **Only available when `method` is set to `invoice`.** Billing address city */
				city?: string | null;
				/** **Only available when `method` is set to `invoice`.** Billing address state or province */
				state?: string | null;
				/** **Only available when `method` is set to `invoice`.** Billing address postal code */
				zip?: string | null;
				/** **Only available when `method` is set to `invoice`.** Contact phone number for billing */
				phone?: string | null;
				/** **Only available when `method` is set to `invoice`.** Email addresses for invoice delivery (comma-separated) */
				emails?: string | null;
				failure_details?: {
					/** Payment error code */
					return_code?: string | null;
					/** Explanation of the payment error */
					description?: string | null;
				} | null;
			} | null;
		}> | null;
	};
	'invoices.create': {
		/** Invoices are instruments to fund your Tremendous account's balance. Invoices can be created by your organization programatically. Once we receive your payment, the invoice is marked as `PAID` and we add the respective funds to your account's balance. */
		invoice?: {
			/** The invoice number */
			id?: string | null;
			/** Reference to the purchase order number within your organization */
			po_number?: string | null;
			/** Amount of the invoice */
			amount?: number | null;
			/** Currency of the invoice */
			currency_code?: string | null;
			international?: boolean | null;
			/** Status of this invoice <table> <thead> <tr> <th>Status</th> <th>Description</th> </tr> </thead> <tbody> <tr> <td><code>DELETED</code></td> <td>Invoice has been deleted by your organization</td> </tr> <tr> <td><code>PAID</code></td> <td>Invoice has been paid by your organization</td> </tr> <tr>… */
			status?: string | null;
			/** List of orders related to the invoice (it doesn't apply to prefunding) */
			orders?: Array<string> | null;
			/** List of rewards related to the invoice (it doesn't apply to prefunding) */
			rewards?: Array<string> | null;
			/** Timestamp of when the invoice has been created. */
			created_at?: string | null;
			/** Timestamp of when the invoice has been paid. */
			paid_at?: string | null;
		} | null;
	};
	'invoices.delete': {
		/** Invoices are instruments to fund your Tremendous account's balance. Invoices can be created by your organization programatically. Once we receive your payment, the invoice is marked as `PAID` and we add the respective funds to your account's balance. */
		invoice?: {
			/** The invoice number */
			id?: string | null;
			/** Reference to the purchase order number within your organization */
			po_number?: string | null;
			/** Amount of the invoice */
			amount?: number | null;
			/** Currency of the invoice */
			currency_code?: string | null;
			international?: boolean | null;
			/** Status of this invoice <table> <thead> <tr> <th>Status</th> <th>Description</th> </tr> </thead> <tbody> <tr> <td><code>DELETED</code></td> <td>Invoice has been deleted by your organization</td> </tr> <tr> <td><code>PAID</code></td> <td>Invoice has been paid by your organization</td> </tr> <tr>… */
			status?: string | null;
			/** List of orders related to the invoice (it doesn't apply to prefunding) */
			orders?: Array<string> | null;
			/** List of rewards related to the invoice (it doesn't apply to prefunding) */
			rewards?: Array<string> | null;
			/** Timestamp of when the invoice has been created. */
			created_at?: string | null;
			/** Timestamp of when the invoice has been paid. */
			paid_at?: string | null;
		} | null;
	};
	'invoices.downloadCsv': FileOutput;
	'invoices.downloadPdf': FileOutput;
	'invoices.get': {
		/** Invoices are instruments to fund your Tremendous account's balance. Invoices can be created by your organization programatically. Once we receive your payment, the invoice is marked as `PAID` and we add the respective funds to your account's balance. */
		invoice?: {
			/** The invoice number */
			id?: string | null;
			/** Reference to the purchase order number within your organization */
			po_number?: string | null;
			/** Amount of the invoice */
			amount?: number | null;
			/** Currency of the invoice */
			currency_code?: string | null;
			international?: boolean | null;
			/** Status of this invoice <table> <thead> <tr> <th>Status</th> <th>Description</th> </tr> </thead> <tbody> <tr> <td><code>DELETED</code></td> <td>Invoice has been deleted by your organization</td> </tr> <tr> <td><code>PAID</code></td> <td>Invoice has been paid by your organization</td> </tr> <tr>… */
			status?: string | null;
			/** List of orders related to the invoice (it doesn't apply to prefunding) */
			orders?: Array<string> | null;
			/** List of rewards related to the invoice (it doesn't apply to prefunding) */
			rewards?: Array<string> | null;
			/** Timestamp of when the invoice has been created. */
			created_at?: string | null;
			/** Timestamp of when the invoice has been paid. */
			paid_at?: string | null;
		} | null;
	};
	'invoices.list': {
		invoices?: Array<{
			/** The invoice number */
			id?: string | null;
			/** Reference to the purchase order number within your organization */
			po_number?: string | null;
			/** Amount of the invoice */
			amount?: number | null;
			/** Currency of the invoice */
			currency_code?: string | null;
			international?: boolean | null;
			/** Status of this invoice <table> <thead> <tr> <th>Status</th> <th>Description</th> </tr> </thead> <tbody> <tr> <td><code>DELETED</code></td> <td>Invoice has been deleted by your organization</td> </tr> <tr> <td><code>PAID</code></td> <td>Invoice has been paid by your organization</td> </tr> <tr>… */
			status?: string | null;
			/** List of orders related to the invoice (it doesn't apply to prefunding) */
			orders?: Array<string> | null;
			/** List of rewards related to the invoice (it doesn't apply to prefunding) */
			rewards?: Array<string> | null;
			/** Timestamp of when the invoice has been created. */
			created_at?: string | null;
			/** Timestamp of when the invoice has been paid. */
			paid_at?: string | null;
		}> | null;
		/** The total number of invoices across all pages */
		total_count?: number | null;
	};
	'members.create': {
		/** Each organization has one or more users that can access and manage that organization. These users are called members. Members can take actions via the Tremendous web dashboard directly. These actions include adding funding sources to the organization, creating Campaigns, and more. */
		member?: {
			id?: string | null;
			/** Email address of the member */
			email?: string | null;
			/** Full name of the member */
			name?: string | null;
			/** Is this member currently active in the organization. If `false`, the member will not be able to access the organization. */
			active?: boolean | null;
			/** The role ID associated with the member within the organization. */
			role?: string | null;
			/** Current status of the member's account. When creating a member it starts out in the status `INVITED`. As soon as that member open the invitation link and registers an account, the status switches to `REGISTERED`. */
			status?: string | null;
			/** Timestamp when this member was created. The `created_at` timestamp is **NOT** returned when retrieving a member (but is part of the response when listing or creating members). */
			created_at?: string | null;
			/** Timestamp when this member most recently logged into the dashboard of the organization associated with this API key. */
			last_login_at?: string | null;
		} | null;
	};
	'members.delete': {
		/** Tremendous accepted the call; it answered with no body. */
		success: true;
	};
	'members.get': {
		/** Each organization has one or more users that can access and manage that organization. These users are called members. Members can take actions via the Tremendous web dashboard directly. These actions include adding funding sources to the organization, creating Campaigns, and more. */
		member?: {
			id?: string | null;
			/** Email address of the member */
			email?: string | null;
			/** Full name of the member */
			name?: string | null;
			/** Is this member currently active in the organization. If `false`, the member will not be able to access the organization. */
			active?: boolean | null;
			/** The role ID associated with the member within the organization. */
			role?: string | null;
			/** Current status of the member's account. When creating a member it starts out in the status `INVITED`. As soon as that member open the invitation link and registers an account, the status switches to `REGISTERED`. */
			status?: string | null;
			/** List of events related to the member. */
			events?: Array<{
				/** Event type */
				type?: string | null;
				/** Timestamp when the event happened */
				date_utc?: string | null;
			}> | null;
		} | null;
	};
	'members.list': {
		members?: Array<{
			id?: string | null;
			/** Email address of the member */
			email?: string | null;
			/** Full name of the member */
			name?: string | null;
			/** Is this member currently active in the organization. If `false`, the member will not be able to access the organization. */
			active?: boolean | null;
			/** The role ID associated with the member within the organization. */
			role?: string | null;
			/** Current status of the member's account. When creating a member it starts out in the status `INVITED`. As soon as that member open the invitation link and registers an account, the status switches to `REGISTERED`. */
			status?: string | null;
			/** Timestamp when this member was created. The `created_at` timestamp is **NOT** returned when retrieving a member (but is part of the response when listing or creating members). */
			created_at?: string | null;
			/** Timestamp when this member most recently logged into the dashboard of the organization associated with this API key. */
			last_login_at?: string | null;
		}> | null;
	};
	'members.update': {
		/** Each organization has one or more users that can access and manage that organization. These users are called members. Members can take actions via the Tremendous web dashboard directly. These actions include adding funding sources to the organization, creating Campaigns, and more. */
		member?: {
			id?: string | null;
			/** Email address of the member */
			email?: string | null;
			/** Full name of the member */
			name?: string | null;
			/** Is this member currently active in the organization. If `false`, the member will not be able to access the organization. */
			active?: boolean | null;
			/** The role ID associated with the member within the organization. */
			role?: string | null;
			/** Current status of the member's account. When creating a member it starts out in the status `INVITED`. As soon as that member open the invitation link and registers an account, the status switches to `REGISTERED`. */
			status?: string | null;
			/** Timestamp when this member was created. The `created_at` timestamp is **NOT** returned when retrieving a member (but is part of the response when listing or creating members). */
			created_at?: string | null;
			/** Timestamp when this member most recently logged into the dashboard of the organization associated with this API key. */
			last_login_at?: string | null;
		} | null;
	};
	'orders.approve': {
		/** An order wraps around the fulfilment of one or more rewards. */
		order?: {
			/** Tremendous ID of the order */
			id?: string | null;
			/** Reference for this order, supplied by the customer. When set, `external_id` makes order idempotent. All requests that use the same `external_id` after the initial order creation, will result in a response that returns the data of the initially created order. The response will have a `201`… */
			external_id?: string | null;
			/** ID of the campaign in your account, that defines the available products (different gift cards, charity, etc.) that the recipient can choose from. */
			campaign_id?: string | null;
			/** Date the order was created */
			created_at?: string | null;
			/** Execution status of a given order <table> <thead> <tr> <th>Status</th> <th>Description</th> </tr> </thead> <tbody> <tr> <td><code>CANCELED</code></td> <td>The order and all of its rewards were canceled.</td> </tr> <tr> <td><code>OPEN</code></td> <td>The order has been created, but hasn't yet… */
			status?: string | null;
			/** Name of the channel in which the order was created */
			channel?: string | null;
			/** Cost breakdown of the order (cost of rewards + fees). Cost and fees are denominated in the organization's currency (see payment `currency_code`), independent of the ordered rewards' currency. Note that this property will only appear for processed orders (`status` is `EXECUTED`). */
			payment?: {
				/** Total price of the order before fees, denominated in `currency_code`. */
				subtotal?: number | null;
				/** Total price of the order including fees, denominated in `currency_code`. */
				total?: number | null;
				/** Fees for the order, denominated in `currency_code`. */
				fees?: number | null;
				/** Discount for the order, denominated in `currency_code`. */
				discount?: number | null;
				/** Currency in which the payment amounts (subtotal, total, fees, discount, refund) are denominated. This always matches the organization's currency. */
				currency_code?: string | null;
				/** Breakdown of the order refunds (total denominated in `currency_code`, independent of the ordered rewards' currency). Note that this property will only appear for canceled orders or orders with canceled rewards. */
				refund?: {
					/** Total amount of the order refunds, denominated in `currency_code`. */
					total?: number | null;
					/** Currency of the refund. Always matches the organization's currency. */
					currency_code?: string | null;
				} | null;
			} | null;
			/** The ID for the invoice associated with this order */
			invoice_id?: string | null;
			rewards?: Array<{
				/** Tremendous ID of the reward */
				id?: string | null;
				/** Tremendous ID of the order this reward is part of. */
				order_id?: string | null;
				/** Date the reward was created */
				created_at?: string | null;
				/** Expiration date of the reward. If null, the reward does not expire. */
				expires_at?: string | null;
				value?: {
					/** Amount of the reward */
					denomination?: number | null;
					/** Currency of the reward. Defaults to the organization's currency if not provided. */
					currency_code?: string | null;
				} | null;
				/** Details of the recipient of the reward */
				recipient?: {
					/** Name of the recipient */
					name?: string | null;
					/** Email address of the recipient */
					email?: string | null;
					/** Phone number of the recipient. For non-US phone numbers, specify the country code (prefixed with +). */
					phone?: string | null;
				} | null;
				/** Date of reward delivery, within the next year. The reward is delivered at 12pm in your organization's time zone on that date, or at 12pm Eastern Time when the organization has no time zone set. Note that if date-time is provided, the time values will be ignored. */
				deliver_at?: string | null;
				custom_fields?: Array<{
					/** Tremendous ID of the custom field */
					id?: string | null;
					/** Value of the custom field */
					value?: string | null;
					/** Label of the custom field */
					label?: string | null;
				}> | null;
				/** Details on how the reward is delivered to the recipient. */
				delivery?: {
					/** How to deliver the reward to the recipient. <table> <thead> <tr> <th>Delivery Method</th> <th>Description</th> </tr> </thead> <tbody> <tr> <td><code>EMAIL</code></td> <td>Deliver the reward to the recipient by email</td> </tr> <tr> <td><code>LINK</code></td> <td> <p>Deliver the reward to the… */
					method?: string | null;
					/** Current status of the delivery of the reward: * `SCHEDULED` - Reward is scheduled for delivery and will be delivered soon. * `FAILED` - Delivery of reward failed (e.g. email bounced). * `SUCCEEDED` - Reward was successfully delivered (email or text message delivered or reward link active). *… */
					status?: string | null;
				} | null;
			}> | null;
		} | null;
	};
	'orders.create': {
		/** An order wraps around the fulfilment of one or more rewards. */
		order?: {
			/** Tremendous ID of the order */
			id?: string | null;
			/** Reference for this order, supplied by the customer. When set, `external_id` makes order idempotent. All requests that use the same `external_id` after the initial order creation, will result in a response that returns the data of the initially created order. The response will have a `201`… */
			external_id?: string | null;
			/** ID of the campaign in your account, that defines the available products (different gift cards, charity, etc.) that the recipient can choose from. */
			campaign_id?: string | null;
			/** Date the order was created */
			created_at?: string | null;
			/** Execution status of a given order <table> <thead> <tr> <th>Status</th> <th>Description</th> </tr> </thead> <tbody> <tr> <td><code>CANCELED</code></td> <td>The order and all of its rewards were canceled.</td> </tr> <tr> <td><code>OPEN</code></td> <td>The order has been created, but hasn't yet… */
			status?: string | null;
			/** Name of the channel in which the order was created */
			channel?: string | null;
			/** Cost breakdown of the order (cost of rewards + fees). Cost and fees are denominated in the organization's currency (see payment `currency_code`), independent of the ordered rewards' currency. Note that this property will only appear for processed orders (`status` is `EXECUTED`). */
			payment?: {
				/** Total price of the order before fees, denominated in `currency_code`. */
				subtotal?: number | null;
				/** Total price of the order including fees, denominated in `currency_code`. */
				total?: number | null;
				/** Fees for the order, denominated in `currency_code`. */
				fees?: number | null;
				/** Discount for the order, denominated in `currency_code`. */
				discount?: number | null;
				/** Currency in which the payment amounts (subtotal, total, fees, discount, refund) are denominated. This always matches the organization's currency. */
				currency_code?: string | null;
				/** Breakdown of the order refunds (total denominated in `currency_code`, independent of the ordered rewards' currency). Note that this property will only appear for canceled orders or orders with canceled rewards. */
				refund?: {
					/** Total amount of the order refunds, denominated in `currency_code`. */
					total?: number | null;
					/** Currency of the refund. Always matches the organization's currency. */
					currency_code?: string | null;
				} | null;
			} | null;
			/** The ID for the invoice associated with this order */
			invoice_id?: string | null;
			rewards?: Array<{
				/** Tremendous ID of the reward */
				id?: string | null;
				/** Tremendous ID of the order this reward is part of. */
				order_id?: string | null;
				/** Date the reward was created */
				created_at?: string | null;
				/** Expiration date of the reward. If null, the reward does not expire. */
				expires_at?: string | null;
				value?: {
					/** Amount of the reward */
					denomination?: number | null;
					/** Currency of the reward. Defaults to the organization's currency if not provided. */
					currency_code?: string | null;
				} | null;
				/** Details of the recipient of the reward */
				recipient?: {
					/** Name of the recipient */
					name?: string | null;
					/** Email address of the recipient */
					email?: string | null;
					/** Phone number of the recipient. For non-US phone numbers, specify the country code (prefixed with +). */
					phone?: string | null;
				} | null;
				/** Date of reward delivery, within the next year. The reward is delivered at 12pm in your organization's time zone on that date, or at 12pm Eastern Time when the organization has no time zone set. Note that if date-time is provided, the time values will be ignored. */
				deliver_at?: string | null;
				custom_fields?: Array<{
					/** Tremendous ID of the custom field */
					id?: string | null;
					/** Value of the custom field */
					value?: string | null;
					/** Label of the custom field */
					label?: string | null;
				}> | null;
				/** Details on how the reward is delivered to the recipient. */
				delivery?: {
					/** How to deliver the reward to the recipient. <table> <thead> <tr> <th>Delivery Method</th> <th>Description</th> </tr> </thead> <tbody> <tr> <td><code>EMAIL</code></td> <td>Deliver the reward to the recipient by email</td> </tr> <tr> <td><code>LINK</code></td> <td> <p>Deliver the reward to the… */
					method?: string | null;
					/** Current status of the delivery of the reward: * `SCHEDULED` - Reward is scheduled for delivery and will be delivered soon. * `FAILED` - Delivery of reward failed (e.g. email bounced). * `SUCCEEDED` - Reward was successfully delivered (email or text message delivered or reward link active). *… */
					status?: string | null;
					/** Link to redeem the reward at. You need to deliver this link to the recipient. */
					link?: string | null;
				} | null;
			}> | null;
		} | null;
	};
	'orders.get': {
		/** An order wraps around the fulfilment of one or more rewards. */
		order?: {
			/** Tremendous ID of the order */
			id?: string | null;
			/** Reference for this order, supplied by the customer. When set, `external_id` makes order idempotent. All requests that use the same `external_id` after the initial order creation, will result in a response that returns the data of the initially created order. The response will have a `201`… */
			external_id?: string | null;
			/** ID of the campaign in your account, that defines the available products (different gift cards, charity, etc.) that the recipient can choose from. */
			campaign_id?: string | null;
			/** Date the order was created */
			created_at?: string | null;
			/** Execution status of a given order <table> <thead> <tr> <th>Status</th> <th>Description</th> </tr> </thead> <tbody> <tr> <td><code>CANCELED</code></td> <td>The order and all of its rewards were canceled.</td> </tr> <tr> <td><code>OPEN</code></td> <td>The order has been created, but hasn't yet… */
			status?: string | null;
			/** Name of the channel in which the order was created */
			channel?: string | null;
			/** Cost breakdown of the order (cost of rewards + fees). Cost and fees are denominated in the organization's currency (see payment `currency_code`), independent of the ordered rewards' currency. Note that this property will only appear for processed orders (`status` is `EXECUTED`). */
			payment?: {
				/** Total price of the order before fees, denominated in `currency_code`. */
				subtotal?: number | null;
				/** Total price of the order including fees, denominated in `currency_code`. */
				total?: number | null;
				/** Fees for the order, denominated in `currency_code`. */
				fees?: number | null;
				/** Discount for the order, denominated in `currency_code`. */
				discount?: number | null;
				/** Currency in which the payment amounts (subtotal, total, fees, discount, refund) are denominated. This always matches the organization's currency. */
				currency_code?: string | null;
				/** Breakdown of the order refunds (total denominated in `currency_code`, independent of the ordered rewards' currency). Note that this property will only appear for canceled orders or orders with canceled rewards. */
				refund?: {
					/** Total amount of the order refunds, denominated in `currency_code`. */
					total?: number | null;
					/** Currency of the refund. Always matches the organization's currency. */
					currency_code?: string | null;
				} | null;
			} | null;
			/** The ID for the invoice associated with this order */
			invoice_id?: string | null;
			rewards?: Array<{
				/** Tremendous ID of the reward */
				id?: string | null;
				/** Tremendous ID of the order this reward is part of. */
				order_id?: string | null;
				/** Date the reward was created */
				created_at?: string | null;
				/** Expiration date of the reward. If null, the reward does not expire. */
				expires_at?: string | null;
				value?: {
					/** Amount of the reward */
					denomination?: number | null;
					/** Currency of the reward. Defaults to the organization's currency if not provided. */
					currency_code?: string | null;
				} | null;
				/** Details of the recipient of the reward */
				recipient?: {
					/** Name of the recipient */
					name?: string | null;
					/** Email address of the recipient */
					email?: string | null;
					/** Phone number of the recipient. For non-US phone numbers, specify the country code (prefixed with +). */
					phone?: string | null;
				} | null;
				/** Date of reward delivery, within the next year. The reward is delivered at 12pm in your organization's time zone on that date, or at 12pm Eastern Time when the organization has no time zone set. Note that if date-time is provided, the time values will be ignored. */
				deliver_at?: string | null;
				custom_fields?: Array<{
					/** Tremendous ID of the custom field */
					id?: string | null;
					/** Value of the custom field */
					value?: string | null;
					/** Label of the custom field */
					label?: string | null;
				}> | null;
				/** Details on how the reward is delivered to the recipient. */
				delivery?: {
					/** How to deliver the reward to the recipient. <table> <thead> <tr> <th>Delivery Method</th> <th>Description</th> </tr> </thead> <tbody> <tr> <td><code>EMAIL</code></td> <td>Deliver the reward to the recipient by email</td> </tr> <tr> <td><code>LINK</code></td> <td> <p>Deliver the reward to the… */
					method?: string | null;
					/** Current status of the delivery of the reward: * `SCHEDULED` - Reward is scheduled for delivery and will be delivered soon. * `FAILED` - Delivery of reward failed (e.g. email bounced). * `SUCCEEDED` - Reward was successfully delivered (email or text message delivered or reward link active). *… */
					status?: string | null;
				} | null;
			}> | null;
		} | null;
	};
	'orders.list': {
		orders?: Array<{
			/** Tremendous ID of the order */
			id?: string | null;
			/** Reference for this order, supplied by the customer. When set, `external_id` makes order idempotent. All requests that use the same `external_id` after the initial order creation, will result in a response that returns the data of the initially created order. The response will have a `201`… */
			external_id?: string | null;
			/** ID of the campaign in your account, that defines the available products (different gift cards, charity, etc.) that the recipient can choose from. */
			campaign_id?: string | null;
			/** Date the order was created */
			created_at?: string | null;
			/** Execution status of a given order <table> <thead> <tr> <th>Status</th> <th>Description</th> </tr> </thead> <tbody> <tr> <td><code>CANCELED</code></td> <td>The order and all of its rewards were canceled.</td> </tr> <tr> <td><code>OPEN</code></td> <td>The order has been created, but hasn't yet… */
			status?: string | null;
			/** Name of the channel in which the order was created */
			channel?: string | null;
			/** Cost breakdown of the order (cost of rewards + fees). Cost and fees are denominated in the organization's currency (see payment `currency_code`), independent of the ordered rewards' currency. Note that this property will only appear for processed orders (`status` is `EXECUTED`). */
			payment?: {
				/** Total price of the order before fees, denominated in `currency_code`. */
				subtotal?: number | null;
				/** Total price of the order including fees, denominated in `currency_code`. */
				total?: number | null;
				/** Fees for the order, denominated in `currency_code`. */
				fees?: number | null;
				/** Discount for the order, denominated in `currency_code`. */
				discount?: number | null;
				/** Currency in which the payment amounts (subtotal, total, fees, discount, refund) are denominated. This always matches the organization's currency. */
				currency_code?: string | null;
				/** Breakdown of the order refunds (total denominated in `currency_code`, independent of the ordered rewards' currency). Note that this property will only appear for canceled orders or orders with canceled rewards. */
				refund?: {
					/** Total amount of the order refunds, denominated in `currency_code`. */
					total?: number | null;
					/** Currency of the refund. Always matches the organization's currency. */
					currency_code?: string | null;
				} | null;
			} | null;
			/** The ID for the invoice associated with this order */
			invoice_id?: string | null;
			rewards?: Array<{
				/** Tremendous ID of the reward */
				id?: string | null;
				/** Tremendous ID of the order this reward is part of. */
				order_id?: string | null;
				/** Date the reward was created */
				created_at?: string | null;
				/** Expiration date of the reward. If null, the reward does not expire. */
				expires_at?: string | null;
				value?: {
					/** Amount of the reward */
					denomination?: number | null;
					/** Currency of the reward. Defaults to the organization's currency if not provided. */
					currency_code?: string | null;
				} | null;
				/** Details of the recipient of the reward */
				recipient?: {
					/** Name of the recipient */
					name?: string | null;
					/** Email address of the recipient */
					email?: string | null;
					/** Phone number of the recipient. For non-US phone numbers, specify the country code (prefixed with +). */
					phone?: string | null;
				} | null;
				/** Date of reward delivery, within the next year. The reward is delivered at 12pm in your organization's time zone on that date, or at 12pm Eastern Time when the organization has no time zone set. Note that if date-time is provided, the time values will be ignored. */
				deliver_at?: string | null;
				custom_fields?: Array<{
					/** Tremendous ID of the custom field */
					id?: string | null;
					/** Value of the custom field */
					value?: string | null;
					/** Label of the custom field */
					label?: string | null;
				}> | null;
				/** Details on how the reward is delivered to the recipient. */
				delivery?: {
					/** How to deliver the reward to the recipient. <table> <thead> <tr> <th>Delivery Method</th> <th>Description</th> </tr> </thead> <tbody> <tr> <td><code>EMAIL</code></td> <td>Deliver the reward to the recipient by email</td> </tr> <tr> <td><code>LINK</code></td> <td> <p>Deliver the reward to the… */
					method?: string | null;
					/** Current status of the delivery of the reward: * `SCHEDULED` - Reward is scheduled for delivery and will be delivered soon. * `FAILED` - Delivery of reward failed (e.g. email bounced). * `SUCCEEDED` - Reward was successfully delivered (email or text message delivered or reward link active). *… */
					status?: string | null;
				} | null;
			}> | null;
		}> | null;
		/** The total number of orders across all pages */
		total_count?: number | null;
	};
	'orders.reject': {
		/** An order wraps around the fulfilment of one or more rewards. */
		order?: {
			/** Tremendous ID of the order */
			id?: string | null;
			/** Reference for this order, supplied by the customer. When set, `external_id` makes order idempotent. All requests that use the same `external_id` after the initial order creation, will result in a response that returns the data of the initially created order. The response will have a `201`… */
			external_id?: string | null;
			/** ID of the campaign in your account, that defines the available products (different gift cards, charity, etc.) that the recipient can choose from. */
			campaign_id?: string | null;
			/** Date the order was created */
			created_at?: string | null;
			/** Execution status of a given order <table> <thead> <tr> <th>Status</th> <th>Description</th> </tr> </thead> <tbody> <tr> <td><code>CANCELED</code></td> <td>The order and all of its rewards were canceled.</td> </tr> <tr> <td><code>OPEN</code></td> <td>The order has been created, but hasn't yet… */
			status?: string | null;
			/** Name of the channel in which the order was created */
			channel?: string | null;
			/** Cost breakdown of the order (cost of rewards + fees). Cost and fees are denominated in the organization's currency (see payment `currency_code`), independent of the ordered rewards' currency. Note that this property will only appear for processed orders (`status` is `EXECUTED`). */
			payment?: {
				/** Total price of the order before fees, denominated in `currency_code`. */
				subtotal?: number | null;
				/** Total price of the order including fees, denominated in `currency_code`. */
				total?: number | null;
				/** Fees for the order, denominated in `currency_code`. */
				fees?: number | null;
				/** Discount for the order, denominated in `currency_code`. */
				discount?: number | null;
				/** Currency in which the payment amounts (subtotal, total, fees, discount, refund) are denominated. This always matches the organization's currency. */
				currency_code?: string | null;
				/** Breakdown of the order refunds (total denominated in `currency_code`, independent of the ordered rewards' currency). Note that this property will only appear for canceled orders or orders with canceled rewards. */
				refund?: {
					/** Total amount of the order refunds, denominated in `currency_code`. */
					total?: number | null;
					/** Currency of the refund. Always matches the organization's currency. */
					currency_code?: string | null;
				} | null;
			} | null;
			/** The ID for the invoice associated with this order */
			invoice_id?: string | null;
			rewards?: Array<{
				/** Tremendous ID of the reward */
				id?: string | null;
				/** Tremendous ID of the order this reward is part of. */
				order_id?: string | null;
				/** Date the reward was created */
				created_at?: string | null;
				/** Expiration date of the reward. If null, the reward does not expire. */
				expires_at?: string | null;
				value?: {
					/** Amount of the reward */
					denomination?: number | null;
					/** Currency of the reward. Defaults to the organization's currency if not provided. */
					currency_code?: string | null;
				} | null;
				/** Details of the recipient of the reward */
				recipient?: {
					/** Name of the recipient */
					name?: string | null;
					/** Email address of the recipient */
					email?: string | null;
					/** Phone number of the recipient. For non-US phone numbers, specify the country code (prefixed with +). */
					phone?: string | null;
				} | null;
				/** Date of reward delivery, within the next year. The reward is delivered at 12pm in your organization's time zone on that date, or at 12pm Eastern Time when the organization has no time zone set. Note that if date-time is provided, the time values will be ignored. */
				deliver_at?: string | null;
				custom_fields?: Array<{
					/** Tremendous ID of the custom field */
					id?: string | null;
					/** Value of the custom field */
					value?: string | null;
					/** Label of the custom field */
					label?: string | null;
				}> | null;
				/** Details on how the reward is delivered to the recipient. */
				delivery?: {
					/** How to deliver the reward to the recipient. <table> <thead> <tr> <th>Delivery Method</th> <th>Description</th> </tr> </thead> <tbody> <tr> <td><code>EMAIL</code></td> <td>Deliver the reward to the recipient by email</td> </tr> <tr> <td><code>LINK</code></td> <td> <p>Deliver the reward to the… */
					method?: string | null;
					/** Current status of the delivery of the reward: * `SCHEDULED` - Reward is scheduled for delivery and will be delivered soon. * `FAILED` - Delivery of reward failed (e.g. email bounced). * `SUCCEEDED` - Reward was successfully delivered (email or text message delivered or reward link active). *… */
					status?: string | null;
				} | null;
			}> | null;
		} | null;
	};
	'organizations.create': {
		organization?: {
			id?: string | null;
			/** Name of the organization */
			name?: string | null;
			/** URL of the website of that organization */
			website?: string | null;
			/** A list of the settings that you wish to copy over to the new organization. */
			copy_settings?: {
				/** Copy over the campaigns from the current organization to the new organization. Defaults to `false`. */
				campaigns?: boolean | null;
				/** Copy over the custom fields from the current organization to the new organization. Defaults to `false`. */
				custom_fields?: boolean | null;
				/** Copy over the order approvals settings from the current organization to the new organization. Defaults to `false`. */
				order_approvals?: boolean | null;
				/** Copy over the payment methods from the current organization to the new organization. Defaults to `false`. */
				payment_methods?: boolean | null;
				/** Copy over the security settings from the current organization to the new organization. Defaults to `true`. */
				security_settings?: boolean | null;
				/** Copy over the users and custom roles from the current organization to the new organization. Defaults to `false`. */
				users?: boolean | null;
				/** Copy over the custom roles from the current organization to the new organization. Custom roles are always copied if `users` is `true`. Defaults to `false`. */
				custom_roles?: boolean | null;
				/** Copy over the fraud prevention settings and rules from the current organization to the new organization. Defaults to `false`. */
				fraud_prevention?: boolean | null;
				/** Copy over the tax management settings, including the association with the parent tax entity, from the current organization to the new organization. Defaults to `false`. */
				tax_management?: boolean | null;
			} | null;
			/** Phone number of the organization. For non-US phone numbers, specify the country code (prefixed with +). */
			phone?: string | null;
			/** Currency code for the new organization. Defaults to the current organization's currency if not provided. */
			currency_code?: string | null;
			/** The organization's time zone as a canonical IANA identifier. Returns `null` if not configured. */
			timezone?: string | null;
			/** Timestamp of when the organization has been created. */
			created_at?: string | null;
			/** The API key for the created organization. This property is only returned when `api_key` is set to `true`. */
			api_key?: string | null;
		} | null;
	};
	'organizations.list': {
		organizations?: Array<{
			id?: string | null;
			/** Name of the organization */
			name?: string | null;
			/** URL of the website of that organization */
			website?: string | null;
			/** Currency used for this organization's balances, orders, and transactions. */
			currency_code?: string | null;
			/** The organization's time zone as a canonical IANA identifier. Returns `null` if not configured. */
			timezone?: string | null;
			/** Status of the organization. Organizations need to be approved to be able to use them to send out rewards. */
			status?: string | null;
			/** Timestamp of when the organization has been created. *This field is only returned when creating an organization.* It is not returned anymore when retrieving or listing organizations. */
			created_at?: string | null;
		}> | null;
	};
	'products.get': {
		/** A product represents one way to payout a reward to its recipient. Think: * Amazon.com gift card (ID: `OKMHM2X2OHYV`) * Donations to Save the Children (ID: `ESRNAD533W5A`) * Virtual Visa debit card (ID: `Q24BD9EZ332JT`) each of which is one specific product on Tremendous. > 📘 All available… */
		product?: {
			id?: string | null;
			/** Name of the product */
			name?: string | null;
			/** Detailed description of the product. */
			description?: string | null;
			/** The category of the product <table> <thead> <tr> <th>Category</th> <th>Description</th> </tr> </thead> <tbody> <tr> <td><code>ach</code></td> <td>Bank transfer to the recipient</td> </tr> <tr> <td><code>charity</code></td> <td>Donations to a charity</td> </tr> <tr>… */
			category?: string | null;
			/** Additional classification for the product. Only applicable to products with a `category` of `merchant_card`. Possible subcategories: * `beauty_and_health` * `digital_financial_services` * `electronics` * `entertainment` * `fashion` * `food_and_drink` * `general_merchandise` *… */
			subcategory?: string | null;
			/** Legal disclosures for this product, as an HTML fragment that uses basic formatting tags such as paragraphs, lists, links, and emphasis. Some products return plain text. Sanitize the value before rendering it. */
			disclosure?: string | null;
			/** Products are restricted in their usage based on the amount of the reward. The `skus` array defines bands of denominations in which this product may be used for payouts. The skus apply to orders in any of the product's `currency_codes`. */
			skus?: Array<{
				/** Minimum amount this product supports, in `currency_code`. */
				min?: number | null;
				/** Maximum amount this product supports, in `currency_code`. */
				max?: number | null;
				/** Currency of `min` and `max`. */
				currency_code?: string | null;
			}> | null;
			/** Available currencies for this product */
			currency_codes?: Array<string> | null;
			/** List of countries in which this product is available to recipients. */
			countries?: Array<{
				/** ISO 3166 country code */
				abbr?: string | null;
			}> | null;
			/** List of product images associated with this product (e.g. logos or images of the gift cards) */
			images?: Array<{
				/** URL to this image */
				src?: string | null;
				/** Type of image */
				type?: string | null;
				/** The MIME content type of this image */
				content_type?: string | null;
			}> | null;
			/** Instructions for how to use the product, if applicable. Mostly used for products with a `category` of `merchant_card`. */
			usage_instructions?: string | null;
			/** URLs and files related to product documentation. */
			documents?: {
				/** URL to the cardholder agreement PDF file. */
				cardholder_agreement_pdf?: string | null;
				/** URL to the cardholder agreement web page. */
				cardholder_agreement_url?: string | null;
				/** URL to the privacy policy web page. */
				privacy_policy_url?: string | null;
			} | null;
		} | null;
	};
	'products.list': {
		products?: Array<{
			id?: string | null;
			/** Name of the product */
			name?: string | null;
			/** Detailed description of the product. */
			description?: string | null;
			/** The category of the product <table> <thead> <tr> <th>Category</th> <th>Description</th> </tr> </thead> <tbody> <tr> <td><code>ach</code></td> <td>Bank transfer to the recipient</td> </tr> <tr> <td><code>charity</code></td> <td>Donations to a charity</td> </tr> <tr>… */
			category?: string | null;
			/** Additional classification for the product. Only applicable to products with a `category` of `merchant_card`. Possible subcategories: * `beauty_and_health` * `digital_financial_services` * `electronics` * `entertainment` * `fashion` * `food_and_drink` * `general_merchandise` *… */
			subcategory?: string | null;
			/** Legal disclosures for this product, as an HTML fragment that uses basic formatting tags such as paragraphs, lists, links, and emphasis. Some products return plain text. Sanitize the value before rendering it. */
			disclosure?: string | null;
			/** Products are restricted in their usage based on the amount of the reward. The `skus` array defines bands of denominations in which this product may be used for payouts. The skus apply to orders in any of the product's `currency_codes`. */
			skus?: Array<{
				/** Minimum amount this product supports, in `currency_code`. */
				min?: number | null;
				/** Maximum amount this product supports, in `currency_code`. */
				max?: number | null;
				/** Currency of `min` and `max`. */
				currency_code?: string | null;
			}> | null;
			/** Available currencies for this product */
			currency_codes?: Array<string> | null;
			/** List of countries in which this product is available to recipients. */
			countries?: Array<{
				/** ISO 3166 country code */
				abbr?: string | null;
			}> | null;
			/** List of product images associated with this product (e.g. logos or images of the gift cards) */
			images?: Array<{
				/** URL to this image */
				src?: string | null;
				/** Type of image */
				type?: string | null;
				/** The MIME content type of this image */
				content_type?: string | null;
			}> | null;
			/** Instructions for how to use the product, if applicable. Mostly used for products with a `category` of `merchant_card`. */
			usage_instructions?: string | null;
			/** URLs and files related to product documentation. */
			documents?: {
				/** URL to the cardholder agreement PDF file. */
				cardholder_agreement_pdf?: string | null;
				/** URL to the cardholder agreement web page. */
				cardholder_agreement_url?: string | null;
				/** URL to the privacy policy web page. */
				privacy_policy_url?: string | null;
			} | null;
		}> | null;
	};
	'reports.create': {
		/** Reports represent a collection of your Tremendous data that can be filtered and downloaded. The report object that is returned has a unique ID, a status, and an predicted time of report generation completion. When the report generation is complete, it will also contain an expiring url where you… */
		report?: {
			/** Tremendous ID of the report, used to retrieve your report */
			id?: string | null;
			/** Status of this report <table> <thead> <tr> <th>Status</th> <th>Description</th> </tr> </thead> <tbody> <tr> <td><code>CREATED</code></td> <td>Report has been created</td> </tr> <tr> <td><code>PROCESSING</code></td> <td>Report is currently being generated</td> </tr> <tr>… */
			status?: string | null;
			/** Timestamp of when the report was created */
			created_at?: string | null;
			/** Timestamp of when the report is expected to finish generating. If the report is complete, this will return the time the report completed generating at. */
			expected_completion_at?: string | null;
			/** URL to download the report. Only returned when the report generation is complete and report is ready for download. URL is valid for 7 days from generation completion */
			url?: string | null;
		} | null;
		/** Report status message */
		message?: string | null;
	};
	'reports.get': {
		/** Reports represent a collection of your Tremendous data that can be filtered and downloaded. The report object that is returned has a unique ID, a status, and an predicted time of report generation completion. When the report generation is complete, it will also contain an expiring url where you… */
		report?: {
			/** Tremendous ID of the report, used to retrieve your report */
			id?: string | null;
			/** Status of this report <table> <thead> <tr> <th>Status</th> <th>Description</th> </tr> </thead> <tbody> <tr> <td><code>CREATED</code></td> <td>Report has been created</td> </tr> <tr> <td><code>PROCESSING</code></td> <td>Report is currently being generated</td> </tr> <tr>… */
			status?: string | null;
			/** Timestamp of when the report was created */
			created_at?: string | null;
			/** Timestamp of when the report is expected to finish generating. If the report is complete, this will return the time the report completed generating at. */
			expected_completion_at?: string | null;
			/** URL to download the report. Only returned when the report generation is complete and report is ready for download. URL is valid for 7 days from generation completion */
			url?: string | null;
		} | null;
		/** Report status message */
		message?: string | null;
	};
	'rewards.cancel': Record<string, TremendousJsonValue>;
	'rewards.generateLink': {
		/** The redemption link for a reward. */
		reward?: {
			/** Tremendous ID of the reward */
			id?: string | null;
			/** Link to redeem the reward at. You need to deliver this link to the recipient. */
			link?: string | null;
		} | null;
	};
	'rewards.get': {
		/** A single reward, sent to a recipient. A reward is always part of an order. Either `products` or `campaign_id` must be specified. */
		reward?: {
			/** Tremendous ID of the reward */
			id?: string | null;
			/** Tremendous ID of the order this reward is part of. */
			order_id?: string | null;
			/** Date the reward was created */
			created_at?: string | null;
			/** Expiration date of the reward. If null, the reward does not expire. */
			expires_at?: string | null;
			value?: {
				/** Amount of the reward */
				denomination?: number | null;
				/** Currency of the reward. Defaults to the organization's currency if not provided. */
				currency_code?: string | null;
			} | null;
			/** Details of the recipient of the reward */
			recipient?: {
				/** Name of the recipient */
				name?: string | null;
				/** Email address of the recipient */
				email?: string | null;
				/** Phone number of the recipient. For non-US phone numbers, specify the country code (prefixed with +). */
				phone?: string | null;
			} | null;
			/** Date of reward delivery, within the next year. The reward is delivered at 12pm in your organization's time zone on that date, or at 12pm Eastern Time when the organization has no time zone set. Note that if date-time is provided, the time values will be ignored. */
			deliver_at?: string | null;
			custom_fields?: Array<{
				/** Tremendous ID of the custom field */
				id?: string | null;
				/** Value of the custom field */
				value?: string | null;
				/** Label of the custom field */
				label?: string | null;
			}> | null;
			/** Details on how the reward is delivered to the recipient. */
			delivery?: {
				/** How to deliver the reward to the recipient. <table> <thead> <tr> <th>Delivery Method</th> <th>Description</th> </tr> </thead> <tbody> <tr> <td><code>EMAIL</code></td> <td>Deliver the reward to the recipient by email</td> </tr> <tr> <td><code>LINK</code></td> <td> <p>Deliver the reward to the… */
				method?: string | null;
				/** Current status of the delivery of the reward: * `SCHEDULED` - Reward is scheduled for delivery and will be delivered soon. * `FAILED` - Delivery of reward failed (e.g. email bounced). * `SUCCEEDED` - Reward was successfully delivered (email or text message delivered or reward link active). *… */
				status?: string | null;
			} | null;
		} | null;
	};
	'rewards.list': {
		rewards?: Array<{
			/** Tremendous ID of the reward */
			id?: string | null;
			/** Tremendous ID of the order this reward is part of. */
			order_id?: string | null;
			/** Date the reward was created */
			created_at?: string | null;
			/** Expiration date of the reward. If null, the reward does not expire. */
			expires_at?: string | null;
			value?: {
				/** Amount of the reward */
				denomination?: number | null;
				/** Currency of the reward. Defaults to the organization's currency if not provided. */
				currency_code?: string | null;
			} | null;
			/** Details of the recipient of the reward */
			recipient?: {
				/** Name of the recipient */
				name?: string | null;
				/** Email address of the recipient */
				email?: string | null;
				/** Phone number of the recipient. For non-US phone numbers, specify the country code (prefixed with +). */
				phone?: string | null;
			} | null;
			/** Date of reward delivery, within the next year. The reward is delivered at 12pm in your organization's time zone on that date, or at 12pm Eastern Time when the organization has no time zone set. Note that if date-time is provided, the time values will be ignored. */
			deliver_at?: string | null;
			custom_fields?: Array<{
				/** Tremendous ID of the custom field */
				id?: string | null;
				/** Value of the custom field */
				value?: string | null;
				/** Label of the custom field */
				label?: string | null;
			}> | null;
			/** Details on how the reward is delivered to the recipient. */
			delivery?: {
				/** How to deliver the reward to the recipient. <table> <thead> <tr> <th>Delivery Method</th> <th>Description</th> </tr> </thead> <tbody> <tr> <td><code>EMAIL</code></td> <td>Deliver the reward to the recipient by email</td> </tr> <tr> <td><code>LINK</code></td> <td> <p>Deliver the reward to the… */
				method?: string | null;
				/** Current status of the delivery of the reward: * `SCHEDULED` - Reward is scheduled for delivery and will be delivered soon. * `FAILED` - Delivery of reward failed (e.g. email bounced). * `SUCCEEDED` - Reward was successfully delivered (email or text message delivered or reward link active). *… */
				status?: string | null;
			} | null;
		}> | null;
		/** The total number of rewards across all pages */
		total_count?: number | null;
	};
	'rewards.resend': Record<string, TremendousJsonValue>;
	'roles.list': {
		roles?: Array<{
			id?: string | null;
			title?: string | null;
			description?: string | null;
		}> | null;
	};
	'topups.create': {
		topup?: {
			/** Unique identifier for the topup request. */
			id?: string | null;
			/** Amount to add to your organization's balance, denominated in `currency_code`. */
			amount?: number | null;
			/** Currency of the topup amount. Always matches the organization's currency. */
			currency_code?: string | null;
			/** Amount of the processing fee for the topup (typically reserved for credit card topups). */
			processing_fee?: number | null;
			/** ID of the funding_source object used for this topup. */
			funding_source_id?: string | null;
			/** Status of the topup <table> <thead> <tr> <th>Status</th> <th>Description</th> </tr> </thead> <tbody> <tr> <td><code>created</code></td> <td>The topup is processing (and may be under review).</td> </tr> <tr> <td><code>partially_credited</code></td> <td>Some funds have been credited to the… */
			status?: string | null;
			/** Timestamp indicating when the topup object was created (when the request was made). */
			created_at?: string | null;
			/** Timestamp indicating when the topup amount was fully credited to the balance. */
			fully_credited_at?: string | null;
			/** Timestamp indicating when the topup was rejected. */
			rejected_at?: string | null;
			/** Timestamp indicating when the topup was reversed. */
			reversed_at?: string | null;
			/** A sentence explaining why the topup was reversed. */
			reversed_reason?: string | null;
			/** Idempotency key to prevent duplicate requests. */
			idempotency_key?: string | null;
			/** Amount credited to the balance immediately. Equals `amount` for non-ACH topups or ACH debits fully within instant funding limits. Can be 0 if nothing was credited instantly. */
			instant_credit_amount?: number | null;
			/** Amount that will be available once the settlement period elapses. 0 if nothing is settling. */
			settled_amount?: number | null;
			/** Timestamp indicating when the pending amount will be credited to the balance. Null if the topup was fully credited immediately. */
			expected_settlement_at?: string | null;
		} | null;
	};
	'topups.get': {
		topup?: {
			/** Unique identifier for the topup request. */
			id?: string | null;
			/** Amount to add to your organization's balance, denominated in `currency_code`. */
			amount?: number | null;
			/** Currency of the topup amount. Always matches the organization's currency. */
			currency_code?: string | null;
			/** Amount of the processing fee for the topup (typically reserved for credit card topups). */
			processing_fee?: number | null;
			/** ID of the funding_source object used for this topup. */
			funding_source_id?: string | null;
			/** Status of the topup <table> <thead> <tr> <th>Status</th> <th>Description</th> </tr> </thead> <tbody> <tr> <td><code>created</code></td> <td>The topup is processing (and may be under review).</td> </tr> <tr> <td><code>partially_credited</code></td> <td>Some funds have been credited to the… */
			status?: string | null;
			/** Timestamp indicating when the topup object was created (when the request was made). */
			created_at?: string | null;
			/** Timestamp indicating when the topup amount was fully credited to the balance. */
			fully_credited_at?: string | null;
			/** Timestamp indicating when the topup was rejected. */
			rejected_at?: string | null;
			/** Timestamp indicating when the topup was reversed. */
			reversed_at?: string | null;
			/** A sentence explaining why the topup was reversed. */
			reversed_reason?: string | null;
			/** Idempotency key to prevent duplicate requests. */
			idempotency_key?: string | null;
			/** Amount credited to the balance immediately. Equals `amount` for non-ACH topups or ACH debits fully within instant funding limits. Can be 0 if nothing was credited instantly. */
			instant_credit_amount?: number | null;
			/** Amount that will be available once the settlement period elapses. 0 if nothing is settling. */
			settled_amount?: number | null;
			/** Timestamp indicating when the pending amount will be credited to the balance. Null if the topup was fully credited immediately. */
			expected_settlement_at?: string | null;
		} | null;
	};
	'topups.list': {
		topups?: Array<{
			/** Unique identifier for the topup request. */
			id?: string | null;
			/** Amount to add to your organization's balance, denominated in `currency_code`. */
			amount?: number | null;
			/** Currency of the topup amount. Always matches the organization's currency. */
			currency_code?: string | null;
			/** Amount of the processing fee for the topup (typically reserved for credit card topups). */
			processing_fee?: number | null;
			/** ID of the funding_source object used for this topup. */
			funding_source_id?: string | null;
			/** Status of the topup <table> <thead> <tr> <th>Status</th> <th>Description</th> </tr> </thead> <tbody> <tr> <td><code>created</code></td> <td>The topup is processing (and may be under review).</td> </tr> <tr> <td><code>partially_credited</code></td> <td>Some funds have been credited to the… */
			status?: string | null;
			/** Timestamp indicating when the topup object was created (when the request was made). */
			created_at?: string | null;
			/** Timestamp indicating when the topup amount was fully credited to the balance. */
			fully_credited_at?: string | null;
			/** Timestamp indicating when the topup was rejected. */
			rejected_at?: string | null;
			/** Timestamp indicating when the topup was reversed. */
			reversed_at?: string | null;
			/** A sentence explaining why the topup was reversed. */
			reversed_reason?: string | null;
			/** Idempotency key to prevent duplicate requests. */
			idempotency_key?: string | null;
			/** Amount credited to the balance immediately. Equals `amount` for non-ACH topups or ACH debits fully within instant funding limits. Can be 0 if nothing was credited instantly. */
			instant_credit_amount?: number | null;
			/** Amount that will be available once the settlement period elapses. 0 if nothing is settling. */
			settled_amount?: number | null;
			/** Timestamp indicating when the pending amount will be credited to the balance. Null if the topup was fully credited immediately. */
			expected_settlement_at?: string | null;
		}> | null;
		/** The total number of topups across all pages */
		total_count?: number | null;
	};
	'webhooks.create': {
		webhook?: {
			id?: string | null;
			/** URL the webhook will make requests to */
			url?: string | null;
			/** Private key for the webhook */
			private_key?: string | null;
		} | null;
	};
	'webhooks.delete': {
		/** Tremendous accepted the call; it answered with no body. */
		success: true;
	};
	'webhooks.get': {
		webhook?: {
			id?: string | null;
			/** URL the webhook will make requests to */
			url?: string | null;
			/** Private key for the webhook */
			private_key?: string | null;
		} | null;
	};
	'webhooks.list': {
		webhooks?: Array<{
			id?: string | null;
			/** URL the webhook will make requests to */
			url?: string | null;
			/** Private key for the webhook */
			private_key?: string | null;
		}> | null;
	};
	'webhooks.listEvents': {
		events?: Array<string> | null;
	};
	'webhooks.simulate': {
		/** The response body as text. */
		text: string;
		/** The content type Tremendous answered with. */
		contentType: string | null;
	};
};

export type TremendousCompletedResponse = {
	success: true;
	status: number;
	body?: unknown;
};
type DownloadOutputs = {
	'invoices.downloadPdf': FileOutput;
	'invoices.downloadCsv': FileOutput;
	'reports.get': TremendousDocumentedOutputs['reports.get'] & {
		file?: FileOutput;
	};
};
export type TremendousOperationOutputs = {
	[Id in TremendousOperationId]:
		| (Id extends keyof DownloadOutputs
				? DownloadOutputs[Id]
				: TremendousDocumentedOutputs[Id])
		| TremendousCompletedResponse;
};
