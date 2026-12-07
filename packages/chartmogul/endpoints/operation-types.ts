// Generated from ChartMogul's OpenAPI spec (https://dev.chartmogul.com/reference/,
// fetched 2026-12-08); chartmogul-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

import type { FileInput } from 'corsair/http';

export type ChartMogulJsonValue =
	| null
	| boolean
	| number
	| string
	| ChartMogulJsonValue[]
	| { [key: string]: ChartMogulJsonValue | undefined };

export const CHARTMOGUL_OPERATION_IDS = [
	'account.ping',
	'contacts.create',
	'contacts.delete',
	'contacts.get',
	'contacts.list',
	'contacts.merge',
	'contacts.update',
	'customers.addContact',
	'customers.attributes',
	'customers.create',
	'customers.delete',
	'customers.findByEmail',
	'customers.get',
	'customers.list',
	'customers.listActivities',
	'customers.listInvoices',
	'customers.merge',
	'customers.tags',
	'customers.unmerge',
	'customers.update',
	'invoices.create',
	'invoices.createById',
	'invoices.delete',
	'invoices.deleteAll',
	'invoices.disable',
	'invoices.get',
	'invoices.list',
	'invoices.update',
	'invoices.updateStatus',
	'metrics.getActiveAccounts',
	'metrics.getActiveUsers',
	'metrics.getAllSubscriberChurn',
	'metrics.getArr',
	'metrics.getCmrr',
	'metrics.getFreeSubscribers',
	'metrics.getGrossMrrChurn',
	'metrics.getGrossMrrRetention',
	'metrics.getMrr',
	'metrics.getMrrMovements',
	'metrics.getNetMrrChurn',
	'metrics.getNetMrrMovements',
	'metrics.getNetMrrRetention',
	'metrics.getPaidSubscriberChurn',
	'opportunities.create',
	'opportunities.delete',
	'opportunities.get',
	'opportunities.list',
	'opportunities.update',
	'planGroups.create',
	'planGroups.delete',
	'planGroups.get',
	'planGroups.list',
	'planGroups.listPlans',
	'planGroups.update',
	'plans.create',
	'plans.delete',
	'plans.get',
	'plans.list',
	'plans.update',
	'sources.create',
	'sources.delete',
	'sources.get',
	'sources.importCsv',
	'sources.list',
	'subscriptions.attributes',
	'subscriptions.connect',
	'subscriptions.disconnect',
	'subscriptions.list',
	'tasks.create',
	'tasks.delete',
	'tasks.get',
	'tasks.list',
	'tasks.update',
	'transactions.create',
	'transactions.createById',
	'transactions.delete',
	'transactions.disable',
	'transactions.get',
	'transactions.update',
] as const;

export type ChartMogulOperationId = (typeof CHARTMOGUL_OPERATION_IDS)[number];

export type ChartMogulOperationInputs = {
	'account.ping': Record<string, never>;
	'contacts.create': {
		/** The ChartMogul UUID of the customer for the contact you’re creating */
		customer_uuid: string;
		/** The custom source UUID where you want to store this contact record. If an associated customer record does not exist in the defined custom source, ChartMogul creates one automatically and merges it into the customer you're adding the contact to. This allows you to add contacts to any custom… */
		data_source_uuid: string;
		/** A unique identifier specified by you for the contact. Typically an identifier from your internal system. Accepts alphanumeric characters. */
		external_id?: string;
		/** Sets the position of the contact in the UI. The first contact has a position of 1. If the number is higher than the number of contacts associated with this customer then the position itself is used as-is. */
		position?: number;
		/** The first name of the contact */
		first_name?: string;
		/** The last name of the contact */
		last_name?: string;
		/** The job title of the contact, e.g. “CEO” */
		title?: string;
		/** The contact’s email address. Needs to be unique for the customer. */
		email?: string;
		/** The contact’s phone number */
		phone?: string;
		/** The URL of the contact’s LinkedIn profile */
		linked_in?: string;
		/** The URL of the contact’s Twitter profile */
		twitter?: string;
		/** Additional notes or comments about the contact. Newline can be appended with \n in the string. */
		notes?: string;
		/** A timestamp of when the contact was last active, in the ISO 8601 format. Currently unavailable for our client libraries . */
		last_seen?: string;
		custom?: Array<{
			key?: string;
			value?: string;
		}>;
		overrides?: {
			title?: boolean;
		};
	};
	'contacts.delete': {
		contact_uuid: string;
	};
	'contacts.get': {
		contact_uuid: string;
		/** When true , the response includes an overrides object flagging the contact’s currently overridden fields. */
		with_overrides?: boolean;
		/** A comma-separated list of contact field names: first_name , last_name , email , title , phone , linked_in , twitter , or notes . The response then includes a historical_values object with the edit history of each listed field. Contact custom attributes are not supported. Unknown names fail the… */
		attributes_with_history?: string;
	};
	'contacts.list': {
		/** The email address of the contact you want to retrieve. */
		email?: string;
		/** The unique external identifier of the customer whose contacts you want to retrieve. */
		customer_external_id?: string;
		/** The UUID of the customer to whom the contacts belong. Use this to only include contacts for a specific customer. */
		customer_uuid?: string;
		/** The UUID of the source which the contacts belong to. Use this only include contacts that belong to a specific source. */
		data_source_uuid?: string;
		/** A value that fetches the next page of contacts. To fetch the next page of contacts, set cursor to the value received in the previous page response. */
		cursor?: string;
		/** A limit on the number of contacts to return per page. The default and maximum value is 200 . */
		per_page?: string;
	};
	'contacts.merge': {
		contact_uuid_into: string;
		contact_uuid_from: string;
	};
	'contacts.update': {
		contact_uuid: string;
		/** A unique identifier specified by you for the contact. Typically an identifier from your internal system. Accepts alphanumeric characters. */
		external_id?: string;
		/** The first name of the contact */
		first_name?: string;
		/** The last name of the contact */
		last_name?: string;
		/** Sets the position of the contact in the UI. The first contact has a position of 1. If the number is higher than the number of contacts associated with this customer then the position itself is used as-is. */
		position?: number;
		/** The job title of the contact, e.g. "CEO" */
		title?: string;
		/** The contact's email address. Needs to be unique for the customer. */
		email?: string;
		/** The contact's phone number */
		phone?: string;
		/** The URL of the contact's LinkedIn profile */
		linked_in?: string;
		/** The URL of the contact's Twitter profile */
		twitter?: string;
		/** Additional notes or comments about the contact. Newline can be appended with \n in the string. */
		notes?: string;
		/** A timestamp of when the contact was last active, in the ISO 8601 format. Currently unavailable for our client libraries . */
		last_seen?: string;
		custom?: Array<{
			key?: string;
			value?: string;
		}>;
		overrides?: {
			title?: boolean;
		};
	};
	'customers.addContact': {
		customer_uuid: string;
		/** The custom source UUID of the customer for the contact you’re creating. An error is returned if the customer isn’t associated with this source. */
		data_source_uuid: string;
		/** A unique identifier specified by you for the contact. Typically an identifier from your internal system. Accepts alphanumeric characters. */
		external_id?: string;
		/** Sets the position of the contact in the UI. The first contact has a position of 1. If the number is higher than the number of contacts associated with this customer then the position itself is used as-is. */
		position?: number;
		/** The first name of the contact */
		first_name?: string;
		/** The last name of the contact */
		last_name?: string;
		/** The job title of the contact, e.g. "CEO" */
		title?: string;
		/** The contact's email address. Needs to be unique for the customer. */
		email?: string;
		/** The contact's phone number */
		phone?: string;
		/** The URL of the contact's LinkedIn profile */
		linked_in?: string;
		/** The URL of the contact's Twitter profile */
		twitter?: string;
		/** Additional notes or comments about the contact. Newline can be appended with \n in the string. */
		notes?: string;
		custom?: Array<{
			key?: string;
			value?: string;
		}>;
		overrides?: {
			title?: boolean;
		};
	};
	'customers.attributes': {
		customer_uuid: string;
		custom: Array<{
			type?: string;
			key?: string;
			value?: string;
			source?: string;
		}>;
		overrides?: {
			custom?: {
				channel?: boolean;
			};
		};
	};
	'customers.create': {
		/** The ChartMogul UUID of the source that this customer is from. */
		data_source_uuid: string;
		/** A unique identifier specified by you, typically one from your internal system. Accepts alphanumeric characters only. */
		external_id: string;
		/** The customer’s company or organisation. */
		company?: string;
		/** Country code of customer’s location as per ISO-3166 alpha-2 standard, e.g. US or DE . */
		country?: string;
		/** The US state where the customer is located—the US state code as per the ISO-3166-2 standard. For example, US-CA or US-NY . */
		state?: string;
		/** City of the customer’s location. */
		city?: string;
		/** Zip code of the customer’s location. */
		zip?: string;
		/** Time at which this customer was established as a lead. Must be an ISO 8601 -formatted time, in the past. The timezone defaults to UTC unless otherwise specified. */
		lead_created_at?: string;
		/** Time at which this customer started a free trial of your product or service. Must be an ISO 8601 -formatted time, in the past. The timezone defaults to UTC unless otherwise specified. This is expected to be the same as or after the lead_created_at value. */
		free_trial_started_at?: string;
		attributes?: {
			tags?: Array<string>;
			custom?: Array<{
				type?: string;
				key?: string;
				value?: string;
				source?: string;
			}>;
		};
		/** The email address of the team member who owns this customer. A team member with this email must already exist. */
		owner?: string;
		primary_contact?: {
			first_name?: string;
			last_name?: string;
			email?: string;
			title?: string;
			phone?: string;
			linked_in?: string;
			twitter?: string;
			notes?: string;
		};
		/** The customer’s lead status . One of New Lead , Working Lead , Qualified Lead , or Unqualified Lead . If you send both status and lead_status , ChartMogul uses lead_status . */
		lead_status?: string;
		/** The URL of the customer’s website. The protocol is optional and defaults to https:// . */
		website_url?: string;
		overrides?: {
			company?: boolean;
			address?: boolean;
			attributes?: {
				custom?: {
					channel?: boolean;
				};
			};
		};
		name?: string;
		email?: string;
	};
	'customers.delete': {
		customer_uuid: string;
		/** If true , also adds the customer to your account's exclude list, so the customer isn't imported again from any of their data sources. You can see excluded customers with List Excluded Customers and bring them back with Re-include an Excluded Customer . */
		exclude?: boolean;
	};
	'customers.findByEmail': {
		/** The email address of the customer you are searching for. Specified as a query parameter in the request URL. */
		email?: string;
		/** When set to true , include not only customers that have the specified email on the customer record itself, but also customers that have any associated contact with the specified email address. If omitted or set to false , only customers whose email matches the query email are returned. */
		with_associated_emails?: boolean;
		/** A value that fetches the next page of Customers. To fetch the next page of Customers, set cursor to the value received in the previous page response. */
		cursor?: string;
		/** A limit on number of customers to return per page. The default and maximum value is 200 . */
		per_page?: number;
	};
	'customers.get': {
		customer_uuid: string;
		/** When true , the response includes an overrides object flagging the customer’s currently overridden fields. */
		with_overrides?: boolean;
		/** A comma-separated list of attribute names. The response then includes a historical_values object with the edit history of each listed attribute. Standard fields are named as in this reference — company , owner , website_url , lead_created_at , free_trial_started_at , status , and address , which… */
		attributes_with_history?: string;
	};
	'customers.list': {
		/** The ChartMogul UUID of the source with which you want to filter this customer list. */
		data_source_uuid?: string;
		/** A unique external identifier of the customer that you want to retrieve. */
		external_id?: string;
		/** The email address of the customer you are searching for. Specified as a query parameter in the request URL. */
		email?: string;
		/** When set to true , include not only customers that have the specified email on the customer record itself, but also customers that have any associated contact with the specified email address. If omitted or set to false , only customers whose email matches the query email are returned. */
		with_associated_emails?: boolean;
		/** A combined field reflecting either the customer’s lead status or subscription status. For leads, use one of New_Lead , Working_Lead , Qualified_Lead , or Unqualified_Lead . For customers, use Active , Past_Due , or Cancelled . */
		status?: string;
		/** The billing system that the customers belong to. For example, Stripe , Recurly , or Custom . Returns all customers that have billing data from the specified system. This parameter is case-sensitive. */
		system?: string;
		/** A value that fetches the next page of Customers. To fetch the next page of Customers, set cursor to the value received in the previous page response. */
		cursor?: string;
		/** A limit on number of customers to return per page. The default and maximum value is 200 . */
		per_page?: number;
	};
	'customers.listActivities': {
		customer_uuid: string;
		/** A value that fetches the next page of Customer Activities. To fetch the next page of Customer Activities, set cursor to the value received in the previous page response. */
		cursor?: string;
		/** A limit on number of customers to return per page. The default and maximum value is 200 . */
		per_page?: number;
	};
	'customers.listInvoices': {
		customer_uuid: string;
		/** A value that fetches the next page of Customer's Invoices. To fetch the next page of Customer's Invoices, set cursor to the value received in the previous page response. */
		cursor?: string;
		/** A limit on number of subscriptions to return per page. The default and maximum value is 200 . */
		per_page?: number;
		/** The validation type of the invoices to be retrieved. Accepts the following values: valid , invalid , and all . Based on this value, returns valid, invalid, or both valid and invalid invoices. The default value is valid . This parameter applies to read (GET) requests only. For update and delete… */
		validation_type?: string;
	};
	'customers.merge': {
		from: {
			customer_uuid?: string;
		};
		into: {
			customer_uuid?: string;
		};
	};
	'customers.tags': {
		customer_uuid: string;
		tags: Array<string>;
	};
	'customers.unmerge': {
		/** The ChartMogul UUID of the customer you want to unmerge a data source customer from. */
		customer_uuid: string;
		/** The source UUID of the customer you want to unmerge into their own record. */
		data_source_uuid: string;
		/** The external ID of the customer you want to unmerge into their own record. */
		external_id: string;
		move_to_new_customer?: Array<string>;
	};
	'customers.update': {
		customer_uuid: string;
		/** The customer’s company or organization. */
		company?: string;
		/** Time at which this customer was established as a lead. Must be an ISO 8601 -formatted time in the past. The timezone defaults to UTC unless otherwise specified. */
		lead_created_at?: string;
		/** Time at which this customer started a free trial of your product or service. Must be an ISO 8601 -formatted time in the past. The timezone defaults to UTC unless otherwise specified. This is expected to be the same as or after the lead_created_at value. */
		free_trial_started_at?: string;
		/** Zip code of the customer’s location. */
		zip?: string;
		/** City of the customer’s location. */
		city?: string;
		/** The US state where the customer is located—the US state code as per the ISO-3166-2 standard. For example, US-CA or US-NY . */
		state?: string;
		/** Country code of customer’s location as per ISO-3166 alpha-2 standard. */
		country?: string;
		attributes?: {
			tags?: Array<string>;
			custom?: {
				CAC?: number;
				channel?: {
					value?: string;
					source?: string;
				};
			};
		};
		/** Email address of the team member. */
		owner?: string;
		primary_contact?: {
			first_name?: string;
			last_name?: string;
			email?: string;
			title?: string;
			phone?: string;
			linked_in?: string;
			twitter?: string;
			notes?: string;
		};
		/** The customer’s lead status . One of New Lead , Working Lead , Qualified Lead , or Unqualified Lead . If you send both status and lead_status , ChartMogul uses lead_status . */
		lead_status?: string;
		/** The URL of the customer’s website, starting with either “https://” or “http://”. If you provide the domain name only, such as “example.com”, ChartMogul will add “https://” at the beginning. */
		website_url?: string;
		overrides?: {
			owner?: boolean;
			address?: boolean;
			attributes?: {
				custom?: {
					channel?: boolean;
				};
			};
		};
	};
	'invoices.create': {
		customer_uuid: string;
		/** Valid only for automatic sources (Stripe, Chargebee, Recurly, Braintree, Google Play, App Store Connect, and SaaSync integrations ); ignored for others. */
		handle_as_user_edit?: boolean;
		/** A unique identifier specified by you for the transaction. Typically an identifier from your internal system. Accepts alphanumeric characters. */
		external_id?: string;
		/** The timestamp of when the transaction was attempted. Must be an ISO 8601 -formatted time. The timezone defaults to UTC unless otherwise specified. The time defaults to 00:00:00 unless specified otherwise. */
		date: string;
		/** The three-letter currency code of the currency in which this invoice is being billed, e.g. USD, EUR, GBP. Refer to the full list of supported currencies . */
		currency: string;
		/** A list of line item objects. See a list of line item attributes below. */
		line_items: Array<Record<string, ChartMogulJsonValue>>;
		/** A unique identifier specified by you for the customer. Typically an identifier from your internal system. Accepts alphanumeric characters. This parameter is only required when importing invoices for merged customers in ChartMogul. */
		customer_external_id: string;
		/** The ChartMogul UUID of the Data Source to which these invoices should be attributed. This parameter is only required when importing invoices for merged customers in ChartMogul. */
		data_source_uuid?: string;
		/** A list of transaction objects. See a list of transaction attributes below. */
		transactions?: Array<Record<string, ChartMogulJsonValue>>;
		/** The date by which this invoice must be paid. Must be an ISO 8601 -formatted time. The timezone defaults to UTC unless otherwise specified. The time defaults to 00:00:00 unless specified otherwise. */
		due_date?: string;
		/** Specifies how the payment for the invoice is collected. automatic —Payments are processed within the billing system without manual intervention (e.g., credit cards, PayPal, direct debits). manual —Payments are handled outside the billing system and require customer or business action (e.g.,… */
		collection_method?: string;
		/** Either payment or refund . */
		type: string;
		/** The partial amount paid/refunded for this invoice. Expected in cents (or pence for GBP, etc.). If this field is not mentioned it will default to full amount. The sum of the partial payments/refunds should not exceed the invoiced amount. */
		amount_in_cents?: number;
		/** The quantity/seats of the subscription being billed by this line item. Can be any non-zero integer. Defaults to 1 . Quantity value does not impact calculation of MRR. It is used for additional segmentation by subscription quantity and generating Subscription Quantity charts. */
		quantity?: number;
		/** If any discount has been applied to this line item, then the discount amount in cents. Defaults to 0 . Discount amount does not impact calculation of MRR. */
		discount_amount_in_cents?: number;
		/** If a discount has been applied to this line item, then an optional reference code to identify the discount. */
		discount_code?: string;
		/** The tax that has been applied to this line item, in cents. Defaults to 0 . If specified, we exclude tax amount from MRR. */
		tax_amount_in_cents?: number;
		/** The final total transaction fees paid to billing provider and/or payment processor for this line item. Expected in cents (or pence for GBP, etc.). */
		transaction_fees_in_cents?: number;
		/** The unique account code of this line item used for the purposes of accounting and revenue recognition. Also called “account number” in some systems. Accepts a maximum of 30 alphanumeric characters. */
		account_code?: string;
		/** The three-letter currency code for transaction_fees_in_cents , e.g. USD, EUR, GBP. Refer to the full list of supported currencies . */
		transaction_fees_currency?: string;
		/** A short description of discount_amount_in_cents . */
		discount_description?: string;
		/** A numeric value that determines the sequence in which events are processed when multiple events occur at the same timestamp. */
		event_order?: number;
		/** The usage quantity for a usage-based recurring line item. When provided, ChartMogul records this as the line item's usage, separately from the billed quantity. */
		usage_quantity?: number;
		/** A reference identifier for the trial subscription in your system. Accepts alphanumeric characters. */
		subscription_external_id: string;
		/** A reference identifier for a set of subscriptions in order to group several subscriptions into one set. */
		subscription_set_external_id?: string;
		/** The ChartMogul UUID of the plan associated with the trial. Required unless plan_external_id is provided. */
		plan_uuid: string;
		/** The external identifier of the plan. Can be used instead of plan_uuid . If both are provided, plan_external_id takes precedence. */
		plan_external_id?: string;
		/** The start of the service period of the trial subscription. Must be an ISO 8601 -formatted time. The timezone defaults to UTC unless otherwise specified. The time defaults to 00:00:00 unless specified otherwise. */
		service_period_start: string;
		/** The end of the service period of the trial subscription. Must be an ISO 8601 -formatted time. The timezone defaults to UTC unless otherwise specified. The time defaults to 00:00:00 unless specified otherwise. */
		service_period_end: string;
		/** If this trial has been cancelled, the time of cancellation. Must be an ISO 8601 -formatted time. The timezone defaults to UTC unless otherwise specified. The time defaults to 00:00:00 unless otherwise specified. */
		cancelled_at?: string;
		/** If this is a prorated charge, then set this attribute to true . */
		prorated?: boolean;
		/** If not provided, or set to differential , prorated line items are classified as an upgrade or downgrade and added to previously calculated MRR and subscription quantity. When there’s a plan change, differential behaves like full and does not take previously calculated MRR and subscription… */
		proration_type?: string;
		/** A short description of the non-recurring item being charged to the customer. */
		description?: string;
		/** Either successful or failed . */
		result: string;
		invoices?: Array<{
			external_id?: string;
			date?: string;
			currency?: string;
			due_date?: string;
			customer_external_id?: string;
			data_source_uuid?: string;
			line_items?: Array<{
				type?: string;
				subscription_external_id?: string;
				subscription_set_external_id?: string;
				plan_uuid?: string;
				service_period_start?: string;
				service_period_end?: string;
				amount_in_cents?: number;
				prorated?: boolean;
				proration_type?: string;
				quantity?: number;
				discount_code?: string;
				discount_amount_in_cents?: number;
				tax_amount_in_cents?: number;
				transaction_fees_in_cents?: number;
				transaction_fees_currency?: string;
				discount_description?: string;
				event_order?: number;
			}>;
			transactions?: Array<{
				date?: string;
				type?: string;
				result?: string;
			}>;
		}>;
	};
	'invoices.createById': {
		/** Valid only for automatic sources (Stripe, Chargebee, Recurly, Braintree, Google Play, App Store Connect, and SaaSync integrations ); ignored for others. */
		handle_as_user_edit?: boolean;
		/** A unique identifier specified by you for the customer. Typically an identifier from your internal system. Accepts alphanumeric characters. Used together with data_source_uuid to identify the customer. */
		customer_external_id: string;
		/** The ChartMogul UUID of the data source the customer belongs to. Used together with customer_external_id to identify the customer. */
		data_source_uuid: string;
		/** A unique identifier specified by you for the transaction. Typically an identifier from your internal system. Accepts alphanumeric characters. */
		external_id?: string;
		/** The timestamp of when the transaction was attempted. Must be an ISO 8601 -formatted time. The timezone defaults to UTC unless otherwise specified. The time defaults to 00:00:00 unless specified otherwise. */
		date: string;
		/** The three-letter currency code of the currency in which this invoice is being billed, e.g. USD, EUR, GBP. Refer to the full list of supported currencies . */
		currency: string;
		/** A list of line item objects. See a list of line item attributes below. */
		line_items: Array<Record<string, ChartMogulJsonValue>>;
		/** A list of transaction objects. See a list of transaction attributes below. */
		transactions?: Array<Record<string, ChartMogulJsonValue>>;
		/** The date by which this invoice must be paid. Must be an ISO 8601 -formatted time. The timezone defaults to UTC unless otherwise specified. The time defaults to 00:00:00 unless specified otherwise. */
		due_date?: string;
		/** Specifies how the payment for the invoice is collected. automatic —Payments are processed within the billing system without manual intervention (e.g., credit cards, PayPal, direct debits). manual —Payments are handled outside the billing system and require customer or business action (e.g.,… */
		collection_method?: string;
		/** The start of the billing cycle that this invoice's usage charges belong to. Must be an ISO 8601 -formatted date or datetime. Must be sent together with billing_cycle_end . ChartMogul groups the invoice's usage_based_recurring line items into this cycle. When a cycle ends without an invoice,… */
		billing_cycle_start?: string;
		/** The end of the billing cycle. Must be an ISO 8601 -formatted date or datetime, later than billing_cycle_start . If you send only one of the two fields, or the dates are invalid, the request fails with a 422 error. */
		billing_cycle_end?: string;
		/** Either payment or refund . */
		type: string;
		/** The partial amount paid/refunded for this invoice. Expected in cents (or pence for GBP, etc.). If this field is not mentioned it will default to full amount. The sum of the partial payments/refunds should not exceed the invoiced amount. */
		amount_in_cents?: number;
		/** The quantity/seats of the subscription being billed by this line item. Can be any non-zero integer. Defaults to 1 . Quantity value does not impact calculation of MRR. It is used for additional segmentation by subscription quantity and generating Subscription Quantity charts. */
		quantity?: number;
		/** If any discount has been applied to this line item, then the discount amount in cents. Defaults to 0 . Discount amount does not impact calculation of MRR. */
		discount_amount_in_cents?: number;
		/** If a discount has been applied to this line item, then an optional reference code to identify the discount. */
		discount_code?: string;
		/** The tax that has been applied to this line item, in cents. Defaults to 0 . If specified, we exclude tax amount from MRR. */
		tax_amount_in_cents?: number;
		/** The final total transaction fees paid to billing provider and/or payment processor for this line item. Expected in cents (or pence for GBP, etc.). */
		transaction_fees_in_cents?: number;
		/** The unique account code of this line item used for the purposes of accounting and revenue recognition. Also called “account number” in some systems. Accepts a maximum of 30 alphanumeric characters. */
		account_code?: string;
		/** The three-letter currency code for transaction_fees_in_cents , e.g. USD, EUR, GBP. Refer to the full list of supported currencies . */
		transaction_fees_currency?: string;
		/** A short description of discount_amount_in_cents . */
		discount_description?: string;
		/** A numeric value that determines the sequence in which events are processed when multiple events occur at the same timestamp. */
		event_order?: number;
		/** The usage quantity for a usage-based recurring line item. When provided, ChartMogul records this as the line item's usage, separately from the billed quantity. */
		usage_quantity?: number;
		/** A reference identifier for the trial subscription in your system. Accepts alphanumeric characters. */
		subscription_external_id: string;
		/** A reference identifier for a set of subscriptions in order to group several subscriptions into one set. */
		subscription_set_external_id?: string;
		/** The ChartMogul UUID of the plan associated with the trial. Required unless plan_external_id is provided. */
		plan_uuid: string;
		/** The external identifier of the plan. Can be used instead of plan_uuid . If both are provided, plan_external_id takes precedence. */
		plan_external_id?: string;
		/** The start of the service period of the trial subscription. Must be an ISO 8601 -formatted time. The timezone defaults to UTC unless otherwise specified. The time defaults to 00:00:00 unless specified otherwise. */
		service_period_start: string;
		/** The end of the service period of the trial subscription. Must be an ISO 8601 -formatted time. The timezone defaults to UTC unless otherwise specified. The time defaults to 00:00:00 unless specified otherwise. */
		service_period_end: string;
		/** If this trial has been cancelled, the time of cancellation. Must be an ISO 8601 -formatted time. The timezone defaults to UTC unless otherwise specified. The time defaults to 00:00:00 unless otherwise specified. */
		cancelled_at?: string;
		/** If this is a prorated charge, then set this attribute to true . */
		prorated?: boolean;
		/** If not provided, or set to differential , prorated line items are classified as an upgrade or downgrade and added to previously calculated MRR and subscription quantity. When there’s a plan change, differential behaves like full and does not take previously calculated MRR and subscription… */
		proration_type?: string;
		/** A short description of the non-recurring item being charged to the customer. */
		description?: string;
		/** Either successful or failed . */
		result: string;
		invoices?: Array<{
			customer_external_id?: string;
			data_source_uuid?: string;
			external_id?: string;
			date?: string;
			currency?: string;
			due_date?: string;
			line_items?: Array<{
				type?: string;
				subscription_external_id?: string;
				subscription_set_external_id?: string;
				plan_uuid?: string;
				service_period_start?: string;
				service_period_end?: string;
				amount_in_cents?: number;
				prorated?: boolean;
				proration_type?: string;
				quantity?: number;
				discount_code?: string;
				discount_amount_in_cents?: number;
				tax_amount_in_cents?: number;
				transaction_fees_in_cents?: number;
				transaction_fees_currency?: string;
				discount_description?: string;
				event_order?: number;
			}>;
			transactions?: Array<{
				date?: string;
				type?: string;
				result?: string;
			}>;
		}>;
	};
	'invoices.delete': {
		invoice_uuid: string;
		/** A unique external identifier of the invoice that you want to update. Required together with data_source_uuid if invoice_uuid is not provided. */
		external_id?: string;
		/** The ChartMogul UUID of the source the invoice belongs to. Required together with external_id if invoice_uuid is not provided. */
		data_source_uuid?: string;
		/** Valid only for automatic sources (Stripe, Chargebee, Recurly, Braintree, Google Play, App Store Connect, and SaaSync integrations ); ignored for others. */
		handle_as_user_edit?: boolean;
	};
	'invoices.deleteAll': {
		data_source_uuid: string;
		customer_uuid: string;
	};
	'invoices.disable': {
		invoice_uuid: string;
		/** A unique external identifier of the invoice that you want to update. Required together with data_source_uuid if invoice_uuid is not provided. */
		external_id?: string;
		/** The ChartMogul UUID of the source the invoice belongs to. Required together with external_id if invoice_uuid is not provided. */
		data_source_uuid?: string;
		/** Valid only for automatic sources (Stripe, Chargebee, Recurly, Braintree, Google Play, App Store Connect, and SaaSync integrations ); ignored for others. */
		handle_as_user_edit?: boolean;
		/** Specifies whether an invoice should be disabled or enabled. Set this to true to disable an invoice. Set this to false to enable a previously disabled invoice. */
		disabled: boolean;
	};
	'invoices.get': {
		invoice_uuid: string;
		/** The validation type of the invoices to be retrieved. Accepts the following values: valid , invalid , and all . Based on this value, returns valid, invalid or both valid and invalid invoices. The default value is valid . This parameter applies to read (GET) requests only. For update and delete… */
		validation_type?: string;
		/** Specifies whether the response should contain the edit_history_summary object with a summary of user edits for automatic sources (Stripe, Chargebee, Recurly, Braintree, Google Play, App Store Connect, and SaaSync integrations ) */
		include_edit_histories?: boolean;
		/** Specifies whether the response should contain disabled invoice. */
		with_disabled?: boolean;
	};
	'invoices.list': {
		/** The ChartMogul UUID of the source with which you want to filter this invoice list. */
		data_source_uuid?: string;
		/** The ChartMogul UUID of the customer whose invoices you want to retrieve. */
		customer_uuid?: string;
		/** A unique external identifier of the invoice that you want to retrieve. */
		external_id?: string;
		/** A limit on number of invoices to return per page. The default and maximum value is 200 . */
		per_page?: number;
		/** The validation type of the invoices to be retrieved. Accepts the following values: valid , invalid , and all . Based on this value, returns valid, invalid or both valid and invalid invoices. The default value is valid . This parameter applies to read (GET) requests only. For update and delete… */
		validation_type?: string;
		/** Specifies whether the response should contain the edit_history_summary object with a summary of user edits for automatic sources (Stripe, Chargebee, Recurly, Braintree, Google Play, App Store Connect, and SaaSync integrations ). */
		include_edit_histories?: boolean;
		/** Specifies whether the response should contain disabled invoice. */
		with_disabled?: boolean;
		/** A value that fetches the next page of Invoices. To fetch the next page of Customer's Invoices, set cursor to the value received in the previous page response. */
		cursor?: string;
	};
	'invoices.update': {
		invoice_uuid: string;
		/** A unique external identifier of the invoice that you want to update. Required together with data_source_uuid if invoice_uuid is not provided. */
		external_id?: string;
		/** The ChartMogul UUID of the source the invoice belongs to. Required together with external_id if invoice_uuid is not provided. */
		data_source_uuid?: string;
		/** Valid only for automatic sources (Stripe, Chargebee, Recurly, Braintree, Google Play, App Store Connect, and SaaSync integrations ); ignored for others. */
		handle_as_user_edit?: boolean;
		/** The date and time when this invoice was raised. Must be an ISO 8601 -formatted date and time. */
		date?: string;
		/** The date by which this invoice must be paid. Must be an ISO 8601 -formatted time. */
		due_date?: string;
		/** The three-letter currency code of the currency in which this invoice is being billed, e.g. USD, EUR, GBP. Refer to the full list of supported currencies . */
		currency?: string;
		/** Specifies how the payment for the invoice is collected. automatic —Payments are processed within the billing system without manual intervention (e.g., credit cards, PayPal, direct debits). manual —Payments are handled outside the billing system and require customer or business action (e.g.,… */
		collection_method?: string;
	};
	'invoices.updateStatus': {
		data_source_uuid: string;
		invoice_external_id: string;
		/** Valid only for automatic sources (Stripe, Chargebee, Recurly, Braintree, Google Play, App Store Connect, and SaaSync integrations ); ignored for others. */
		handle_as_user_edit?: boolean;
		/** Updated invoice status. Possible invoice statuses are written_off or voided */
		status: string;
	};
	'metrics.getActiveAccounts': {
		/** The start date of the required period of data. An ISO-8601 formatted date, e.g. 2026-08-01 . Must not be later than end . */
		start: string;
		/** The end date of the required period of data. An ISO-8601 formatted date, e.g. 2026-10-31 . */
		end: string;
		/** One of day , week , month , quarter , or year . */
		interval: string;
		/** A set of filters to limit the results, formatted as CFL . Copy URL-encoded CFL from the app (e.g., filters=currency~ANY~%27USD%27 ) or write the expression manually and enclose the key-value pair in double quotes (e.g., "filters=currency~ANY~'USD'" ). To limit the results to certain countries or… */
		filters?: string;
		/** Set to true to add the summary key to the response. */
		include_summary?: boolean;
	};
	'metrics.getActiveUsers': {
		/** The start date of the required period of data. An ISO-8601 formatted date, e.g. 2026-08-01 . Must not be later than end . */
		start: string;
		/** The end date of the required period of data. An ISO-8601 formatted date, e.g. 2026-10-31 . */
		end: string;
		/** One of day , week , month , quarter , or year . */
		interval: string;
		/** A set of filters to limit the results, formatted as CFL . Copy URL-encoded CFL from the app (e.g., filters=currency~ANY~%27USD%27 ) or write the expression manually and enclose the key-value pair in double quotes (e.g., "filters=currency~ANY~'USD'" ). To limit the results to certain countries or… */
		filters?: string;
		/** Set to true to add the summary key to the response. */
		include_summary?: boolean;
	};
	'metrics.getAllSubscriberChurn': {
		/** The start date of the required period of data. An ISO-8601 formatted date, e.g. 2026-08-01 . Must not be later than end . */
		start: string;
		/** The end date of the required period of data. An ISO-8601 formatted date, e.g. 2026-10-31 . */
		end: string;
		/** One of day , week , month , quarter , or year . */
		interval: string;
		/** A set of filters to limit the results, formatted as CFL . Copy URL-encoded CFL from the app (e.g., filters=currency~ANY~%27USD%27 ) or write the expression manually and enclose the key-value pair in double quotes (e.g., "filters=currency~ANY~'USD'" ). To limit the results to certain countries or… */
		filters?: string;
		/** Set to true to add the summary key to the response. */
		include_summary?: boolean;
	};
	'metrics.getArr': {
		/** The start date of the required period of data. An ISO-8601 formatted date, e.g. 2026-08-01 . Must not be later than end . */
		start: string;
		/** The end date of the required period of data. An ISO-8601 formatted date, e.g. 2026-10-31 . */
		end: string;
		/** One of day , week , month , quarter , or year . */
		interval: string;
		/** A set of filters to limit the results, formatted as CFL . Copy URL-encoded CFL from the app (e.g., filters=currency~ANY~%27USD%27 ) or write the expression manually and enclose the key-value pair in double quotes (e.g., "filters=currency~ANY~'USD'" ). To limit the results to certain countries or… */
		filters?: string;
		/** Set to true to add the summary key to the response. */
		include_summary?: boolean;
		/** Set to true to add the data_table key to the response. */
		include_data_table?: boolean;
	};
	'metrics.getCmrr': {
		/** The start date of the required period of data. An ISO-8601 formatted date, e.g. 2026-08-01 . Must not be later than end . */
		start: string;
		/** The end date of the required period of data. An ISO-8601 formatted date, e.g. 2026-10-31 . */
		end: string;
		/** One of month or unlimited . */
		interval: string;
		/** A set of filters to limit the results, formatted as CFL . Copy URL-encoded CFL from the app (e.g., filters=currency~ANY~%27USD%27 ) or write the expression manually and enclose the key-value pair in double quotes (e.g., "filters=currency~ANY~'USD'" ). To limit the results to certain countries or… */
		filters?: string;
	};
	'metrics.getFreeSubscribers': {
		/** The start date of the required period of data. An ISO-8601 formatted date, e.g. 2026-08-01 . Must not be later than end . */
		start: string;
		/** The end date of the required period of data. An ISO-8601 formatted date, e.g. 2026-10-31 . */
		end: string;
		/** One of day , week , month , quarter , or year . */
		interval: string;
		/** A set of filters to limit the results, formatted as CFL . Copy URL-encoded CFL from the app (e.g., filters=currency~ANY~%27USD%27 ) or write the expression manually and enclose the key-value pair in double quotes (e.g., "filters=currency~ANY~'USD'" ). To limit the results to certain countries or… */
		filters?: string;
		/** Set to true to add the summary key to the response. */
		include_summary?: boolean;
		/** Set to true to add the data_table key to the response. */
		include_data_table?: boolean;
	};
	'metrics.getGrossMrrChurn': {
		/** The start date of the required period of data. An ISO-8601 formatted date, e.g. 2026-08-01 . Must not be later than end . */
		start: string;
		/** The end date of the required period of data. An ISO-8601 formatted date, e.g. 2026-10-31 . */
		end: string;
		/** One of day , week , month , quarter , or year . */
		interval: string;
		/** A set of filters to limit the results, formatted as CFL . Copy URL-encoded CFL from the app (e.g., filters=currency~ANY~%27USD%27 ) or write the expression manually and enclose the key-value pair in double quotes (e.g., "filters=currency~ANY~'USD'" ). To limit the results to certain countries or… */
		filters?: string;
		/** Set to true to add the summary key to the response. */
		include_summary?: boolean;
		/** Set to true to leave Reactivation MRR out of the calculation. Affects only the net rates in the response; the gross rates never include Reactivation MRR. */
		exclude_reactivations?: boolean;
		/** Set to true to leave Contraction MRR out of the calculation. */
		exclude_contractions?: boolean;
		/** How to count MRR that moves out of the filtered segment, for example when a customer switches to a plan that the filter excludes. One of: proportional (default) — counts only the part of that MRR that the customer lost as a contraction. total_churn — counts all of that MRR as churned.… */
		leaving_segment?: string;
	};
	'metrics.getGrossMrrRetention': {
		/** The start date of the required period of data. An ISO-8601 formatted date, e.g. 2026-08-01 . Must not be later than end . */
		start: string;
		/** The end date of the required period of data. An ISO-8601 formatted date, e.g. 2026-10-31 . */
		end: string;
		/** One of day , week , month , quarter , or year . */
		interval: string;
		/** A set of filters to limit the results, formatted as CFL . Copy URL-encoded CFL from the app (e.g., filters=currency~ANY~%27USD%27 ) or write the expression manually and enclose the key-value pair in double quotes (e.g., "filters=currency~ANY~'USD'" ). To limit the results to certain countries or… */
		filters?: string;
		/** Set to true to add the summary key to the response. */
		include_summary?: boolean;
		/** Set to true to leave Reactivation MRR out of the calculation. Affects only the net rates in the response; the gross rates never include Reactivation MRR. */
		exclude_reactivations?: boolean;
		/** Set to true to leave Contraction MRR out of the calculation. */
		exclude_contractions?: boolean;
		/** How to count MRR that moves out of the filtered segment, for example when a customer switches to a plan that the filter excludes. One of: proportional (default) — counts only the part of that MRR that the customer lost as a contraction. total_churn — counts all of that MRR as churned.… */
		leaving_segment?: string;
	};
	'metrics.getMrr': {
		/** The start date of the required period of data. An ISO-8601 formatted date, e.g. 2026-08-01 . Must not be later than end . */
		start: string;
		/** The end date of the required period of data. An ISO-8601 formatted date, e.g. 2026-10-31 . */
		end: string;
		/** One of day , week , month , quarter , or year . */
		interval: string;
		/** A set of filters to limit the results, formatted as CFL . Copy URL-encoded CFL from the app (e.g., filters=currency~ANY~%27USD%27 ) or write the expression manually and enclose the key-value pair in double quotes (e.g., "filters=currency~ANY~'USD'" ). To limit the results to certain countries or… */
		filters?: string;
		/** Set to true to add the summary key to the response. */
		include_summary?: boolean;
		/** Set to true to add the data_table key to the response. */
		include_data_table?: boolean;
	};
	'metrics.getMrrMovements': {
		/** The start date of the required period of data. An ISO-8601 formatted date, e.g. 2026-08-01 . Must not be later than end . */
		start: string;
		/** The end date of the required period of data. An ISO-8601 formatted date, e.g. 2026-10-31 . */
		end: string;
		/** One of day , week , month , quarter , or year . */
		interval: string;
		/** A set of filters to limit the results, formatted as CFL . Copy URL-encoded CFL from the app (e.g., filters=currency~ANY~%27USD%27 ) or write the expression manually and enclose the key-value pair in double quotes (e.g., "filters=currency~ANY~'USD'" ). To limit the results to certain countries or… */
		filters?: string;
	};
	'metrics.getNetMrrChurn': {
		/** The start date of the required period of data. An ISO-8601 formatted date, e.g. 2026-08-01 . Must not be later than end . */
		start: string;
		/** The end date of the required period of data. An ISO-8601 formatted date, e.g. 2026-10-31 . */
		end: string;
		/** One of day , week , month , quarter , or year . */
		interval: string;
		/** A set of filters to limit the results, formatted as CFL . Copy URL-encoded CFL from the app (e.g., filters=currency~ANY~%27USD%27 ) or write the expression manually and enclose the key-value pair in double quotes (e.g., "filters=currency~ANY~'USD'" ). To limit the results to certain countries or… */
		filters?: string;
		/** Set to true to add the summary key to the response. */
		include_summary?: boolean;
		/** Set to true to leave Reactivation MRR out of the calculation. Affects only the net rates in the response; the gross rates never include Reactivation MRR. */
		exclude_reactivations?: boolean;
		/** Set to true to leave Contraction MRR out of the calculation. */
		exclude_contractions?: boolean;
		/** How to count MRR that moves out of the filtered segment, for example when a customer switches to a plan that the filter excludes. One of: proportional (default) — counts only the part of that MRR that the customer lost as a contraction. total_churn — counts all of that MRR as churned.… */
		leaving_segment?: string;
	};
	'metrics.getNetMrrMovements': {
		/** The start date of the required period of data. An ISO-8601 formatted date, e.g. 2026-08-01 . Must not be later than end . */
		start: string;
		/** The end date of the required period of data. An ISO-8601 formatted date, e.g. 2026-10-31 . */
		end: string;
		/** One of day , week , month , quarter , or year . */
		interval: string;
		/** A set of filters to limit the results, formatted as CFL . Copy URL-encoded CFL from the app (e.g., filters=currency~ANY~%27USD%27 ) or write the expression manually and enclose the key-value pair in double quotes (e.g., "filters=currency~ANY~'USD'" ). To limit the results to certain countries or… */
		filters?: string;
	};
	'metrics.getNetMrrRetention': {
		/** The start date of the required period of data. An ISO-8601 formatted date, e.g. 2026-08-01 . Must not be later than end . */
		start: string;
		/** The end date of the required period of data. An ISO-8601 formatted date, e.g. 2026-10-31 . */
		end: string;
		/** One of day , week , month , quarter , or year . */
		interval: string;
		/** A set of filters to limit the results, formatted as CFL . Copy URL-encoded CFL from the app (e.g., filters=currency~ANY~%27USD%27 ) or write the expression manually and enclose the key-value pair in double quotes (e.g., "filters=currency~ANY~'USD'" ). To limit the results to certain countries or… */
		filters?: string;
		/** Set to true to add the summary key to the response. */
		include_summary?: boolean;
		/** Set to true to leave Reactivation MRR out of the calculation. Affects only the net rates in the response; the gross rates never include Reactivation MRR. */
		exclude_reactivations?: boolean;
		/** Set to true to leave Contraction MRR out of the calculation. */
		exclude_contractions?: boolean;
		/** How to count MRR that moves out of the filtered segment, for example when a customer switches to a plan that the filter excludes. One of: proportional (default) — counts only the part of that MRR that the customer lost as a contraction. total_churn — counts all of that MRR as churned.… */
		leaving_segment?: string;
	};
	'metrics.getPaidSubscriberChurn': {
		/** The start date of the required period of data. An ISO-8601 formatted date, e.g. 2026-08-01 . Must not be later than end . */
		start: string;
		/** The end date of the required period of data. An ISO-8601 formatted date, e.g. 2026-10-31 . */
		end: string;
		/** One of day , week , month , quarter , or year . */
		interval: string;
		/** A set of filters to limit the results, formatted as CFL . Copy URL-encoded CFL from the app (e.g., filters=currency~ANY~%27USD%27 ) or write the expression manually and enclose the key-value pair in double quotes (e.g., "filters=currency~ANY~'USD'" ). To limit the results to certain countries or… */
		filters?: string;
		/** Set to true to add the summary key to the response. */
		include_summary?: boolean;
	};
	'opportunities.create': {
		/** The ChartMogul UUID of the customer associated with the opportunity. */
		customer_uuid: string;
		/** The email address of the team member who is the primary salesperson responsible for this opportunity. */
		owner: string;
		/** The sales pipeline name. The pipeline must already exist in ChartMogul. Use one of the default sales pipelines : New Business or Renewals , or set up a new one . */
		pipeline: string;
		/** The name of the current deal stage within the sales pipeline. Use one of the default pipeline stages : */
		pipeline_stage: string;
		/** The date when the opportunity is expected to close. Must be an ISO 8601 -formatted date. */
		estimated_close_date: string;
		/** Amount in cents (or pence for GBP, etc.) of expected close value of this opportunity. */
		amount_in_cents: number;
		/** The three-letter currency code of the currency of the expected close value, e.g. USD , EUR , or GBP . Read the full list of supported currencies . */
		currency: string;
		/** The opportunity type. Both recurring and arr represent recurring revenue opportunities—use recurring when the value is expressed as MRR, and arr when it is expressed as ARR. Use one-time for opportunities expected to convert into one-time deals. */
		type?: string;
		/** The opportunity’s grouping based on its likelihood of closing. One of five pre-defined forecast categories: pipeline , best_case , committed , lost , or won . If not provided, it is set to the default forecast category for a given pipeline stage. */
		forecast_category?: string;
		/** An integer between 0 and 100 representing the likelihood (as a percentage) that this opportunity will successfully close. If not provided, it is set to the default win likelihood for a given pipeline stage. */
		win_likelihood?: number;
		custom?: Array<{
			key?: string;
			value?: number;
		}>;
	};
	'opportunities.delete': {
		opportunity_uuid: string;
	};
	'opportunities.get': {
		opportunity_uuid: string;
	};
	'opportunities.list': {
		/** The ChartMogul UUID of the customer associated with the opportunities. */
		customer_uuid?: string;
		/** The email address of the team member who is the primary salesperson responsible for this opportunity. */
		owner?: string;
		/** The sales pipeline name. */
		pipeline?: string;
		/** The name of the current deal stage within the sales pipeline. */
		pipeline_stage?: string;
		/** The lower limit of the estimated close date range. Use this parameter to limit your results to opportunities expected to close on or after a certain date. Must be an ISO 8601 -formatted date. */
		estimated_close_date_on_or_after?: string;
		/** The upper limit of the estimated close date range. Use this parameter to limit your results to opportunities expected to close on or before a certain date. Must be an ISO 8601 -formatted date. */
		estimated_close_date_on_or_before?: string;
		/** A value that fetches the next page of opportunities. To fetch the next page of opportunities, set the cursor to the value received in the previous page response. */
		cursor?: string;
		/** A limit on the number of opportunities to return per page. The default and maximum value is 200 . */
		per_page?: number;
	};
	'opportunities.update': {
		opportunity_uuid: string;
		/** The email address of the team member who is the primary salesperson responsible for this opportunity. */
		owner?: string;
		/** The sales pipeline name. The pipeline must already exist in ChartMogul. Use one of the default sales pipelines : New Business or Renewals , or set up a new one . */
		pipeline?: string;
		/** The name of the current deal stage within the sales pipeline. Use one of the default pipeline stages : */
		pipeline_stage?: string;
		/** The date when the opportunity is expected to close. Must be an ISO 8601 -formatted date. */
		estimated_close_date?: string;
		/** The amount in cents (or pence for GBP, etc.) of the expected close value of this opportunity. */
		amount_in_cents?: number;
		/** The three-letter currency code for the expected close value, e.g. USD , EUR , or GBP . Read the full list of supported currencies . */
		currency?: string;
		/** The opportunity type. Both recurring and arr represent recurring revenue opportunities—use recurring when the value is expressed as MRR, and arr when it is expressed as ARR. Use one-time for opportunities expected to convert into one-time deals. */
		type?: string;
		/** The opportunity’s grouping based on its likelihood of closing. One of five pre-defined categories: pipeline , best_case , committed , lost , or won . If not provided, it is set to the default forecast category for a given pipeline stage. */
		forecast_category?: string;
		/** An integer between 0 and 100 representing the likelihood (as a percentage) that the opportunity will successfully close. If not provided, it is set to the default win likelihood for a given pipeline stage. */
		win_likelihood?: number;
		custom?: Array<{
			key?: string;
			value?: number;
		}>;
	};
	'planGroups.create': {
		/** Display name of the plan. Accepts alphanumeric characters. */
		name: string;
		plans: Array<string>;
	};
	'planGroups.delete': {
		plan_group_uuid: string;
	};
	'planGroups.get': {
		plan_group_uuid: string;
	};
	'planGroups.list': {
		/** A value that fetches the next page of Plans Groups. To fetch the next page of Plans Groups, set cursor to the value received in the previous page response. */
		cursor?: string;
		/** A limit on number of plan groups to return per page. The default and maximum value is 200 . */
		per_page?: number;
	};
	'planGroups.listPlans': {
		plan_group_uuid: string;
		/** A value that fetches the next page of Plans in a Plan Group. To fetch the next page of Plans in a Plan Group, set cursor to the value received in the previous page response. */
		cursor?: string;
		/** A limit on number of plans to return per page. The default and maximum value is 200 . */
		per_page?: number;
	};
	'planGroups.update': {
		plan_group_uuid: string;
		/** Display name of the plan group. Accepts alphanumeric characters. */
		name?: string;
		plans?: Array<string>;
	};
	'plans.create': {
		/** The ChartMogul UUID of the source for this subscription plan. */
		data_source_uuid: string;
		/** Display name of the plan. Accepts alphanumeric characters. */
		name: string;
		/** The frequency of billing interval. Accepts integers greater than 0 , e.g., 6 for a half-yearly plan. */
		interval_count: number;
		/** The unit of billing interval. One of day , month , or year , e.g., month for the above half-yearly plan. */
		interval_unit: string;
		/** A unique identifier specified by you for the plan. Typically an identifier from your internal system. Accepts alphanumeric characters. If not provided, ChartMogul will automatically generate one. */
		external_id?: string;
	};
	'plans.delete': {
		plan_uuid: string;
	};
	'plans.get': {
		plan_uuid: string;
	};
	'plans.list': {
		/** An optional filter parameter, for the ChartMogul UUID of the source to which the desired plans belong. */
		data_source_uuid?: string;
		/** An optional filter parameter, for the unique external identifier of the desired plan. */
		external_id?: string;
		/** An optional filter parameter, for the billing system that the plan belongs to. For example, Stripe , Recurly , or Custom . */
		system?: string;
		/** A value that fetches the next page of Plans. To fetch next page of Plans, set cursor to the value received in the previous page response. */
		cursor?: string;
		/** A limit on number of plans to return per page. The default and maximum value is 200 . */
		per_page?: number;
	};
	'plans.update': {
		plan_uuid: string;
		/** Display name of the plan. Accepts alphanumeric characters. */
		name?: string;
		/** The frequency of billing interval. Accepts integers greater than 0 , e.g., 6 for a half-yearly plan. Modifiable only if not already referenced by a subscription and/or invoice. */
		interval_count?: number;
		/** The unit of billing interval. One of day , month , or year , e.g., month for the above half-yearly plan. Modifiable only if not already referenced by a subscription and/or invoice. */
		interval_unit?: string;
	};
	'sources.create': {
		/** A unique name for this source of customer billing data. For example, In-house billing or Leads . */
		name: string;
	};
	'sources.delete': {
		data_source_uuid: string;
	};
	'sources.get': {
		data_source_uuid: string;
		/** If true , includes an additional object auto_churn_subscription_setting in the response, specifying the Handling Past-due Subscriptions configuration for the source. */
		with_auto_churn_subscription_setting?: boolean;
		/** If true , includes an additional object invoice_handling_setting in the response, specifying the Invoice Handling configuration for the source. */
		with_invoice_handling_setting?: boolean;
	};
	'sources.importCsv': {
		data_source_uuid: string;
		file: FileInput;
		type: string;
		batch_name?: string;
	};
	'sources.list': {
		/** The name of the source. eg. My source */
		name?: string;
		/** The type of system of the sources. For example, Stripe , Recurly , or Custom . */
		system?: string;
		/** If true , includes an additional object auto_churn_subscription_setting in the response, specifying the Handling Past-due Subscriptions configuration for the source. */
		with_auto_churn_subscription_setting?: boolean;
		/** If true , includes an additional object invoice_handling_setting in the response, specifying the Invoice Handling configuration for the source. */
		with_invoice_handling_setting?: boolean;
	};
	'subscriptions.attributes': {
		subscription_uuid: string;
		custom: Array<{
			type?: string;
			key?: string;
			value?: string;
		}>;
	};
	'subscriptions.connect': {
		customer_uuid: string;
		subscriptions: Array<{
			data_source_uuid?: string;
			external_id?: string;
		}>;
	};
	'subscriptions.disconnect': {
		customer_uuid: string;
		subscriptions: Array<{
			data_source_uuid?: string;
			external_id?: string;
		}>;
	};
	'subscriptions.list': {
		customer_uuid: string;
		/** A value that fetches the next page of Customer Subscriptions. To fetch the next page of Customer Subscriptions, set cursor to the value received in the previous page response. */
		cursor?: string;
		/** A limit on number of customers to return per page. The default and maximum value is 200 . */
		per_page?: number;
	};
	'tasks.create': {
		/** The ChartMogul UUID of the customer associated with the task. */
		customer_uuid: string;
		/** A description of the task up to 255 characters. */
		task_details: string;
		/** The email address of the team member assigned to the task. */
		assignee: string;
		/** The date when the task is due. Must be an ISO 8601 -formatted date. */
		due_date: string;
		/** The date when the task was completed. Must be an ISO 8601 -formatted date in the past. */
		completed_at?: string;
	};
	'tasks.delete': {
		task_uuid: string;
	};
	'tasks.get': {
		task_uuid: string;
	};
	'tasks.list': {
		/** The ChartMogul UUID of the customer for whom you want to list tasks. */
		customer_uuid?: string;
		/** The email address of the team member whose tasks you want to list. */
		assignee?: string;
		/** The lower limit of the due date range. Use this parameter to limit your results to tasks due on or after a certain date. Must be an ISO 8601 -formatted date. */
		due_date_on_or_after?: string;
		/** The upper limit of the due date range. Use this parameter to limit your results to tasks due on or before a certain date. Must be an ISO 8601 -formatted date. */
		due_date_on_or_before?: string;
		/** Allows you to fetch either completed ( true ) or ongoing ( false ) tasks. */
		completed?: boolean;
		/** A value that fetches the next page of tasks. To fetch the next page of tasks, set the cursor to the value received in the previous page response. */
		cursor?: string;
		/** A limit on the number of tasks to return per page. The default and maximum value is 200 . */
		per_page?: number;
	};
	'tasks.update': {
		task_uuid: string;
		/** A description of the task up to 255 characters. */
		task_details?: string;
		/** The email address of the team member assigned to the task. */
		assignee?: string;
		/** The date when the task is due. Must be an ISO 8601 -formatted date. */
		due_date?: string;
		/** The date when the task was completed. Must be an ISO 8601 -formatted date in the past. */
		completed_at?: string;
	};
	'transactions.create': {
		invoice_uuid: string;
		/** Valid only for automatic sources (Stripe, Chargebee, Recurly, Braintree, Google Play, App Store Connect, and SaaSync integrations ); ignored for others. */
		handle_as_user_edit?: boolean;
		/** A unique identifier specified by you for the transaction. Typically an identifier from your internal system. Accepts alphanumeric characters. */
		external_id?: string;
		/** Either payment or refund . */
		type: string;
		/** The timestamp of when the transaction was attempted. Must be an ISO 8601 -formatted time. The timezone defaults to UTC unless otherwise specified. The time defaults to 00:00:00 unless specified otherwise. */
		date: string;
		/** Either successful or failed depending on the result of this attempted transaction. */
		result: string;
		/** The partial amount in cents (or pence for GBP, etc.) paid/refunded for this invoice. Defaults to the full amount. The sum of the partial payments/refunds should not exceed the invoiced amount. */
		amount_in_cents?: number;
		/** The amount of transaction fees in cents (or pence for GBP, etc.). Defaults to zero. */
		transaction_fees_in_cents?: number;
		/** The three-letter currency code for transaction_fees_in_cents , e.g. USD, EUR, GBP. Refer to the full list of supported currencies . */
		transaction_fees_currency?: string;
	};
	'transactions.createById': {
		/** The ChartMogul UUID of the data source the invoice belongs to. Used together with invoice_external_id to identify the invoice. */
		data_source_uuid: string;
		/** The external ID of the invoice to which you’re adding the transaction. Used together with data_source_uuid to identify the invoice. */
		invoice_external_id: string;
		/** Valid only for automatic sources (Stripe, Chargebee, Recurly, Braintree, Google Play, App Store Connect, and SaaSync integrations ); ignored for others. */
		handle_as_user_edit?: boolean;
		/** A unique identifier specified by you for the transaction. Typically an identifier from your internal system. Accepts alphanumeric characters. */
		external_id?: string;
		/** Either payment or refund . */
		type: string;
		/** The timestamp of when the transaction was attempted. Must be an ISO 8601 -formatted time. The timezone defaults to UTC unless otherwise specified. The time defaults to 00:00:00 unless specified otherwise. */
		date: string;
		/** Either successful or failed depending on the result of this attempted transaction. */
		result: string;
		/** The partial amount in cents (or pence for GBP, etc.) paid/refunded for this invoice. Defaults to the full amount. The sum of the partial payments/refunds should not exceed the invoiced amount. */
		amount_in_cents?: number;
		/** The amount of transaction fees in cents (or pence for GBP, etc.). Defaults to zero. */
		transaction_fees_in_cents?: number;
		/** The three-letter currency code for transaction_fees_in_cents , e.g. USD, EUR, GBP. Refer to the full list of supported currencies . */
		transaction_fees_currency?: string;
	};
	'transactions.delete': {
		transaction_uuid: string;
		/** A unique external identifier of the transaction that you want to delete. Required together with data_source_uuid if transaction_uuid is not provided. */
		external_id?: string;
		/** The ChartMogul UUID of the source the transaction belongs to. Required together with external_id if transaction_uuid is not provided. */
		data_source_uuid?: string;
		/** Valid only for automatic sources (Stripe, Chargebee, Recurly, Braintree, Google Play, App Store Connect, and SaaSync integrations ); ignored for others. */
		handle_as_user_edit?: boolean;
	};
	'transactions.disable': {
		transaction_uuid: string;
		/** A unique external identifier of the transaction that you want to disable. Required together with data_source_uuid if transaction_uuid is not provided. */
		external_id?: string;
		/** The ChartMogul UUID of the source the transaction belongs to. Required together with external_id if transaction_uuid is not provided. */
		data_source_uuid?: string;
		/** Valid only for automatic sources (Stripe, Chargebee, Recurly, Braintree, Google Play, App Store Connect, and SaaSync integrations ); ignored for others. */
		handle_as_user_edit?: boolean;
		/** Specifies whether a transaction should be disabled or enabled. Set this to true to disable a transaction. Set this to false to enable a previously disabled transaction. */
		disabled: boolean;
	};
	'transactions.get': {
		transaction_uuid: string;
		/** A unique external identifier of the transaction that you want to retrieve. Required together with data_source_uuid if transaction_uuid is not provided. */
		external_id?: string;
		/** The ChartMogul UUID of the source the transaction belongs to. Required together with external_id if transaction_uuid is not provided. */
		data_source_uuid?: string;
		/** The validation type of the transactions to be retrieved. Accepts the following values: valid , invalid , and all . Based on this value, returns valid, invalid or both valid and invalid transactions. The default value is valid . This parameter applies to read (GET) requests only. For update and… */
		validation_type?: string;
		/** Specifies whether the response should contain the edit_history_summary object with a summary of user edits for automatic sources (Stripe, Chargebee, Recurly, Braintree, Google Play, App Store Connect, and SaaSync integrations ). */
		include_edit_histories?: boolean;
		/** Specifies whether the response should contain disabled transaction. */
		with_disabled?: boolean;
	};
	'transactions.update': {
		transaction_uuid: string;
		/** A unique external identifier of the transaction that you want to update. Required together with data_source_uuid if transaction_uuid is not provided. */
		external_id?: string;
		/** The ChartMogul UUID of the source the transaction belongs to. Required together with external_id if transaction_uuid is not provided. */
		data_source_uuid?: string;
		/** Valid only for automatic sources (Stripe, Chargebee, Recurly, Braintree, Google Play, App Store Connect, and SaaSync integrations ); ignored for others. */
		handle_as_user_edit?: boolean;
		/** Either payment or refund . */
		type?: string;
		/** The timestamp of when the transaction was attempted. Must be an ISO 8601 -formatted time. The timezone defaults to UTC unless otherwise specified. The time defaults to 00:00:00 unless specified otherwise. */
		date?: string;
		/** Either successful or failed depending on the result of this attempted transaction. */
		result?: string;
		/** The partial amount in cents (or pence for GBP, etc.) paid/refunded for this invoice. Defaults to the full amount. The sum of the partial payments/refunds should not exceed the invoiced amount. */
		amount_in_cents?: number;
		/** The amount of transaction fees in cents (or pence for GBP, etc.). Defaults to zero. */
		transaction_fees_in_cents?: number;
		/** The three-letter currency code for transaction_fees_in_cents , e.g. USD, EUR, GBP. Refer to the full list of supported currencies . */
		transaction_fees_currency?: string;
	};
};

export type ChartMogulOperationOutputs = {
	'account.ping': {
		data?: string | null;
	};
	'contacts.create': {
		uuid?: string | null;
		customer_uuid?: string | null;
		customer_external_id?: string | null;
		data_source_uuid?: string | null;
		external_id?: string | null;
		position?: number | null;
		first_name?: string | null;
		last_name?: string | null;
		title?: string | null;
		email?: string | null;
		phone?: string | null;
		linked_in?: string | null;
		twitter?: string | null;
		notes?: string | null;
		last_seen?: string | null;
		custom?: {
			Facebook?: string | null;
			date_of_birth?: string | null;
		} | null;
		overrides?: {
			title?: boolean | null;
		} | null;
	};
	'contacts.delete': {
		/** ChartMogul accepted the call; it answered with no body. */
		success: true;
	};
	'contacts.get': {
		uuid?: string | null;
		customer_uuid?: string | null;
		customer_external_id?: string | null;
		data_source_uuid?: string | null;
		external_id?: string | null;
		position?: number | null;
		first_name?: string | null;
		last_name?: string | null;
		title?: string | null;
		email?: string | null;
		phone?: string | null;
		linked_in?: string | null;
		twitter?: string | null;
		notes?: string | null;
		last_seen?: string | null;
		custom?: {
			Facebook?: string | null;
			date_of_birth?: string | null;
		} | null;
		overrides?: {
			title?: boolean | null;
		} | null;
		historical_values?: {
			title?: Array<{
				value?: string | null;
				update_performed_at?: string | null;
				update_performed_by?: string | null;
				initial?: boolean | null;
			}> | null;
		} | null;
	};
	'contacts.list': Record<string, ChartMogulJsonValue>;
	'contacts.merge': {
		uuid?: string | null;
		customer_uuid?: string | null;
		customer_external_id?: string | null;
		data_source_uuid?: string | null;
		external_id?: string | null;
		position?: number | null;
		first_name?: string | null;
		last_name?: string | null;
		title?: string | null;
		email?: string | null;
		phone?: string | null;
		linked_in?: string | null;
		twitter?: string | null;
		notes?: string | null;
		last_seen?: string | null;
		custom?: {
			Facebook?: string | null;
			date_of_birth?: string | null;
		} | null;
	};
	'contacts.update': {
		uuid?: string | null;
		customer_uuid?: string | null;
		customer_external_id?: string | null;
		data_source_uuid?: string | null;
		external_id?: string | null;
		first_name?: string | null;
		last_name?: string | null;
		position?: number | null;
		title?: string | null;
		email?: string | null;
		phone?: string | null;
		linked_in?: string | null;
		twitter?: string | null;
		notes?: string | null;
		last_seen?: string | null;
		custom?: Array<{
			key?: string | null;
			value?: string | null;
		}> | null;
		overrides?: {
			title?: boolean | null;
		} | null;
	};
	'customers.addContact': {
		uuid?: string | null;
		customer_uuid?: string | null;
		customer_external_id?: string | null;
		data_source_uuid?: string | null;
		external_id?: string | null;
		position?: number | null;
		first_name?: string | null;
		last_name?: string | null;
		title?: string | null;
		email?: string | null;
		phone?: string | null;
		linked_in?: string | null;
		twitter?: string | null;
		notes?: string | null;
		custom?: {
			Facebook?: string | null;
			date_of_birth?: string | null;
		} | null;
		overrides?: {
			title?: boolean | null;
		} | null;
	};
	'customers.attributes': {
		custom?: {
			CAC?: number | null;
			utmCampaign?: string | null;
			convertedAt?: string | null;
			pro?: boolean | null;
			salesRep?: string | null;
			channel?: string | null;
			age?: number | null;
		} | null;
		overrides?: {
			custom?: {
				channel?: boolean | null;
			} | null;
		} | null;
	};
	'customers.create': {
		id?: number | null;
		uuid?: string | null;
		external_id?: string | null;
		external_ids?: Array<string> | null;
		data_source_uuid?: string | null;
		data_source_uuids?: Array<string> | null;
		name?: string | null;
		email?: string | null;
		company?: string | null;
		status?: string | null;
		lead_status?: string | null;
		free_subscriber_status?: string | null;
		trial_subscriber_status?: string | null;
		paid_subscriber_status?: string | null;
		lead_created_at?: string | null;
		free_trial_started_at?: string | null;
		'customer-since'?: ChartMogulJsonValue | null;
		zip?: ChartMogulJsonValue | null;
		city?: string | null;
		state?: string | null;
		country?: string | null;
		address?: {
			address_zip?: ChartMogulJsonValue | null;
			city?: string | null;
			state?: string | null;
			country?: string | null;
		} | null;
		attributes?: {
			tags?: Array<string> | null;
			custom?: {
				channel?: string | null;
				age?: number | null;
			} | null;
			stripe?: Record<string, ChartMogulJsonValue> | null;
		} | null;
		mrr?: number | null;
		arr?: number | null;
		'billing-system-type'?: string | null;
		'billing-system-url'?: ChartMogulJsonValue | null;
		'chartmogul-url'?: string | null;
		currency?: string | null;
		'currency-sign'?: string | null;
		owner?: string | null;
		website_url?: string | null;
		last_seen?: string | null;
		overrides?: {
			company?: boolean | null;
			address?: boolean | null;
			attributes?: {
				custom?: {
					channel?: boolean | null;
				} | null;
			} | null;
		} | null;
	};
	'customers.delete': {
		/** ChartMogul accepted the call; it answered with no body. */
		success: true;
	};
	'customers.findByEmail': Record<string, ChartMogulJsonValue>;
	'customers.get': {
		id?: number | null;
		uuid?: string | null;
		external_id?: string | null;
		external_ids?: Array<string> | null;
		data_source_uuid?: string | null;
		data_source_uuids?: Array<string> | null;
		name?: string | null;
		email?: string | null;
		company?: string | null;
		status?: string | null;
		lead_created_at?: ChartMogulJsonValue | null;
		free_trial_started_at?: ChartMogulJsonValue | null;
		lead_status?: string | null;
		free_subscriber_status?: string | null;
		trial_subscriber_status?: string | null;
		paid_subscriber_status?: string | null;
		'customer-since'?: string | null;
		zip?: string | null;
		city?: string | null;
		state?: string | null;
		country?: string | null;
		address?: {
			address_zip?: string | null;
			city?: string | null;
			state?: string | null;
			country?: string | null;
		} | null;
		attributes?: {
			tags?: Array<string> | null;
			custom?: {
				CAC?: number | null;
				utmCampaign?: string | null;
				convertedAt?: string | null;
				pro?: boolean | null;
				salesRep?: string | null;
			} | null;
			stripe?: {
				uid?: number | null;
				coupon?: boolean | null;
			} | null;
		} | null;
		mrr?: number | null;
		arr?: number | null;
		'billing-system-type'?: string | null;
		'billing-system-url'?: string | null;
		'chartmogul-url'?: string | null;
		currency?: string | null;
		'currency-sign'?: string | null;
		owner?: ChartMogulJsonValue | null;
		website_url?: string | null;
		last_seen?: string | null;
		overrides?: {
			website_url?: boolean | null;
			attributes?: {
				custom?: {
					salesRep?: boolean | null;
				} | null;
			} | null;
		} | null;
		historical_values?: {
			website_url?: Array<{
				value?: string | null;
				update_performed_at?: string | null;
				update_performed_by?: string | null;
				initial?: boolean | null;
			}> | null;
			attributes?: {
				custom?: {
					salesRep?: Array<{
						value?: string | null;
						update_performed_at?: string | null;
						update_performed_by?: string | null;
						initial?: boolean | null;
					}> | null;
				} | null;
			} | null;
		} | null;
	};
	'customers.list': Record<string, ChartMogulJsonValue>;
	'customers.listActivities': Record<string, ChartMogulJsonValue>;
	'customers.listInvoices': Record<string, ChartMogulJsonValue>;
	'customers.merge': Record<string, ChartMogulJsonValue>;
	'customers.tags': {
		tags?: Array<string> | null;
	};
	'customers.unmerge': Record<string, ChartMogulJsonValue>;
	'customers.update': {
		id?: number | null;
		uuid?: string | null;
		data_source_uuid?: string | null;
		data_source_uuids?: Array<string> | null;
		external_id?: string | null;
		external_ids?: Array<string> | null;
		name?: string | null;
		email?: string | null;
		company?: string | null;
		city?: string | null;
		country?: string | null;
		state?: string | null;
		zip?: string | null;
		lead_created_at?: string | null;
		free_trial_started_at?: string | null;
		'customer-since'?: string | null;
		status?: string | null;
		lead_status?: string | null;
		free_subscriber_status?: string | null;
		trial_subscriber_status?: string | null;
		paid_subscriber_status?: string | null;
		address?: {
			address_zip?: string | null;
			city?: string | null;
			country?: string | null;
			state?: string | null;
		} | null;
		attributes?: {
			custom?: {
				CAC?: number | null;
				SalesRep?: string | null;
			} | null;
			stripe?: Record<string, ChartMogulJsonValue> | null;
			tags?: Array<string> | null;
		} | null;
		mrr?: number | null;
		arr?: number | null;
		'billing-system-url'?: string | null;
		'chartmogul-url'?: string | null;
		'billing-system-type'?: string | null;
		currency?: string | null;
		'currency-sign'?: string | null;
		owner?: string | null;
		website_url?: string | null;
		last_seen?: string | null;
		overrides?: {
			owner?: boolean | null;
			address?: boolean | null;
			attributes?: {
				custom?: {
					channel?: boolean | null;
				} | null;
			} | null;
		} | null;
	};
	'invoices.create': {
		invoices?: Array<{
			uuid?: string | null;
			external_id?: string | null;
			date?: string | null;
			due_date?: string | null;
			currency?: string | null;
			customer_external_id?: string | null;
			collection_method?: ChartMogulJsonValue | null;
			status?: string | null;
			errors?: Record<string, ChartMogulJsonValue> | null;
			disabled?: boolean | null;
			disabled_at?: ChartMogulJsonValue | null;
			disabled_by?: ChartMogulJsonValue | null;
			user_created?: boolean | null;
			line_items?: Array<{
				uuid?: string | null;
				external_id?: ChartMogulJsonValue | null;
				type?: string | null;
				amount_in_cents?: number | null;
				quantity?: number | null;
				discount_code?: string | null;
				discount_amount_in_cents?: number | null;
				tax_amount_in_cents?: number | null;
				transaction_fees_in_cents?: number | null;
				account_code?: ChartMogulJsonValue | null;
				plan_uuid?: string | null;
				plan_external_id?: string | null;
				transaction_fees_currency?: string | null;
				discount_description?: string | null;
				event_order?: number | null;
				balance_transfer?: ChartMogulJsonValue | null;
				subscription_uuid?: string | null;
				subscription_external_id?: string | null;
				subscription_set_external_id?: string | null;
				prorated?: boolean | null;
				proration_type?: string | null;
				service_period_start?: string | null;
				service_period_end?: string | null;
				disabled?: boolean | null;
				disabled_at?: ChartMogulJsonValue | null;
				disabled_by?: ChartMogulJsonValue | null;
				user_created?: boolean | null;
			}> | null;
			transactions?: Array<{
				uuid?: string | null;
				external_id?: ChartMogulJsonValue | null;
				type?: string | null;
				date?: string | null;
				result?: string | null;
				amount_in_cents?: ChartMogulJsonValue | null;
				transaction_fees_in_cents?: ChartMogulJsonValue | null;
				transaction_fees_currency?: ChartMogulJsonValue | null;
				disabled?: boolean | null;
				disabled_at?: ChartMogulJsonValue | null;
				disabled_by?: ChartMogulJsonValue | null;
				user_created?: boolean | null;
			}> | null;
		}> | null;
	};
	'invoices.createById': {
		invoices?: Array<{
			uuid?: string | null;
			external_id?: string | null;
			date?: string | null;
			due_date?: string | null;
			currency?: string | null;
			customer_external_id?: string | null;
			collection_method?: ChartMogulJsonValue | null;
			status?: string | null;
			errors?: Record<string, ChartMogulJsonValue> | null;
			disabled?: boolean | null;
			disabled_at?: ChartMogulJsonValue | null;
			disabled_by?: ChartMogulJsonValue | null;
			user_created?: boolean | null;
			line_items?: Array<{
				uuid?: string | null;
				external_id?: ChartMogulJsonValue | null;
				type?: string | null;
				amount_in_cents?: number | null;
				quantity?: number | null;
				discount_code?: string | null;
				discount_amount_in_cents?: number | null;
				tax_amount_in_cents?: number | null;
				transaction_fees_in_cents?: number | null;
				account_code?: ChartMogulJsonValue | null;
				plan_uuid?: string | null;
				plan_external_id?: string | null;
				transaction_fees_currency?: string | null;
				discount_description?: string | null;
				event_order?: number | null;
				balance_transfer?: ChartMogulJsonValue | null;
				subscription_uuid?: string | null;
				subscription_external_id?: string | null;
				subscription_set_external_id?: string | null;
				prorated?: boolean | null;
				proration_type?: string | null;
				service_period_start?: string | null;
				service_period_end?: string | null;
				disabled?: boolean | null;
				disabled_at?: ChartMogulJsonValue | null;
				disabled_by?: ChartMogulJsonValue | null;
				user_created?: boolean | null;
			}> | null;
			transactions?: Array<{
				uuid?: string | null;
				external_id?: ChartMogulJsonValue | null;
				type?: string | null;
				date?: string | null;
				result?: string | null;
				amount_in_cents?: ChartMogulJsonValue | null;
				transaction_fees_in_cents?: ChartMogulJsonValue | null;
				transaction_fees_currency?: ChartMogulJsonValue | null;
				disabled?: boolean | null;
				disabled_at?: ChartMogulJsonValue | null;
				disabled_by?: ChartMogulJsonValue | null;
				user_created?: boolean | null;
			}> | null;
		}> | null;
	};
	'invoices.delete': {
		/** ChartMogul accepted the call; it answered with no body. */
		success: true;
	};
	'invoices.deleteAll': {
		/** ChartMogul accepted the call; it answered with no body. */
		success: true;
	};
	'invoices.disable': {
		uuid?: string | null;
		external_id?: string | null;
		date?: string | null;
		due_date?: string | null;
		currency?: string | null;
		customer_external_id?: string | null;
		collection_method?: ChartMogulJsonValue | null;
		status?: string | null;
		errors?: Record<string, ChartMogulJsonValue> | null;
		disabled?: boolean | null;
		disabled_at?: string | null;
		disabled_by?: string | null;
		user_created?: boolean | null;
		line_items?: Array<ChartMogulJsonValue> | null;
		transactions?: Array<ChartMogulJsonValue> | null;
	};
	'invoices.get': {
		uuid?: string | null;
		customer_uuid?: string | null;
		external_id?: string | null;
		date?: string | null;
		due_date?: string | null;
		currency?: string | null;
		customer_external_id?: string | null;
		collection_method?: string | null;
		status?: string | null;
		errors?: Record<string, ChartMogulJsonValue> | null;
		disabled?: boolean | null;
		disabled_at?: ChartMogulJsonValue | null;
		disabled_by?: ChartMogulJsonValue | null;
		user_created?: boolean | null;
		edit_history_summary?: Record<string, ChartMogulJsonValue> | null;
		line_items?: Array<{
			uuid?: string | null;
			external_id?: ChartMogulJsonValue | null;
			type?: string | null;
			amount_in_cents?: number | null;
			quantity?: number | null;
			discount_code?: string | null;
			discount_amount_in_cents?: number | null;
			tax_amount_in_cents?: number | null;
			transaction_fees_in_cents?: number | null;
			account_code?: ChartMogulJsonValue | null;
			plan_uuid?: string | null;
			plan_external_id?: string | null;
			transaction_fees_currency?: string | null;
			discount_description?: string | null;
			event_order?: number | null;
			balance_transfer?: boolean | null;
			subscription_uuid?: string | null;
			subscription_external_id?: string | null;
			prorated?: boolean | null;
			proration_type?: string | null;
			service_period_start?: string | null;
			service_period_end?: string | null;
			subscription_set_external_id?: string | null;
			disabled?: boolean | null;
			disabled_at?: ChartMogulJsonValue | null;
			disabled_by?: ChartMogulJsonValue | null;
			user_created?: boolean | null;
			edit_history_summary?: Record<string, ChartMogulJsonValue> | null;
		}> | null;
		transactions?: Array<{
			uuid?: string | null;
			external_id?: ChartMogulJsonValue | null;
			type?: string | null;
			date?: string | null;
			result?: string | null;
			amount_in_cents?: ChartMogulJsonValue | null;
			transaction_fees_in_cents?: number | null;
			transaction_fees_currency?: string | null;
			disabled?: boolean | null;
			disabled_at?: ChartMogulJsonValue | null;
			disabled_by?: ChartMogulJsonValue | null;
			user_created?: boolean | null;
			edit_history_summary?: Record<string, ChartMogulJsonValue> | null;
		}> | null;
	};
	'invoices.list': Record<string, ChartMogulJsonValue>;
	'invoices.update': {
		uuid?: string | null;
		external_id?: string | null;
		date?: string | null;
		due_date?: string | null;
		currency?: string | null;
		customer_external_id?: string | null;
		collection_method?: ChartMogulJsonValue | null;
		status?: string | null;
		errors?: Record<string, ChartMogulJsonValue> | null;
		disabled?: boolean | null;
		disabled_at?: ChartMogulJsonValue | null;
		disabled_by?: ChartMogulJsonValue | null;
		user_created?: boolean | null;
		line_items?: Array<{
			uuid?: string | null;
			external_id?: ChartMogulJsonValue | null;
			type?: string | null;
			amount_in_cents?: number | null;
			quantity?: number | null;
			discount_code?: string | null;
			discount_amount_in_cents?: number | null;
			tax_amount_in_cents?: number | null;
			transaction_fees_in_cents?: number | null;
			account_code?: ChartMogulJsonValue | null;
			plan_uuid?: string | null;
			plan_external_id?: string | null;
			transaction_fees_currency?: string | null;
			discount_description?: string | null;
			event_order?: number | null;
			balance_transfer?: boolean | null;
			subscription_uuid?: string | null;
			subscription_external_id?: string | null;
			prorated?: boolean | null;
			proration_type?: string | null;
			service_period_start?: string | null;
			service_period_end?: string | null;
			subscription_set_external_id?: string | null;
			disabled?: boolean | null;
			disabled_at?: ChartMogulJsonValue | null;
			disabled_by?: ChartMogulJsonValue | null;
			user_created?: boolean | null;
		}> | null;
		transactions?: Array<{
			uuid?: string | null;
			external_id?: ChartMogulJsonValue | null;
			type?: string | null;
			date?: string | null;
			result?: string | null;
			amount_in_cents?: ChartMogulJsonValue | null;
			transaction_fees_in_cents?: number | null;
			transaction_fees_currency?: string | null;
			disabled?: boolean | null;
			disabled_at?: ChartMogulJsonValue | null;
			disabled_by?: ChartMogulJsonValue | null;
			user_created?: boolean | null;
		}> | null;
	};
	'invoices.updateStatus': {
		message?: string | null;
	};
	'metrics.getActiveAccounts': {
		entries?: Array<{
			date?: string | null;
			value?: number | null;
		}> | null;
		summary?: {
			current?: number | null;
			previous?: number | null;
			'percentage-change'?: number | null;
		} | null;
	};
	'metrics.getActiveUsers': {
		entries?: Array<{
			date?: string | null;
			value?: number | null;
		}> | null;
		summary?: {
			current?: number | null;
			previous?: number | null;
			'percentage-change'?: number | null;
		} | null;
	};
	'metrics.getAllSubscriberChurn': {
		entries?: Array<{
			date?: string | null;
			value?: number | null;
			change?: ChartMogulJsonValue | null;
			starting_customers?: number | null;
			net_churn_customer_count?: number | null;
			net_new_to_churn_customer_count?: number | null;
			net_churn_to_reactivation_customer_count?: number | null;
			YoY_value?: number | null;
			YoY_percentage_change?: number | null;
			YoY_interval_start?: string | null;
			YoY_interval_end?: string | null;
			'percentage-change'?: ChartMogulJsonValue | null;
		}> | null;
		summary?: {
			current?: number | null;
			previous?: number | null;
			'percentage-change'?: ChartMogulJsonValue | null;
		} | null;
	};
	'metrics.getArr': {
		entries?: Array<{
			date?: string | null;
			value?: number | null;
			value_in_usd?: number | null;
			'percentage-change'?: number | null;
		}> | null;
		summary?: {
			current?: number | null;
			previous?: number | null;
			'percentage-change'?: number | null;
		} | null;
	};
	'metrics.getCmrr': {
		entries?: Array<{
			date?: string | null;
			new_biz_cmrr?: number | null;
			new_biz_activity_count?: number | null;
			new_biz_customer_count?: number | null;
			expansion_cmrr?: number | null;
			expansion_activity_count?: number | null;
			expansion_customer_count?: number | null;
			contraction_cmrr?: number | null;
			contraction_activity_count?: number | null;
			contraction_customer_count?: number | null;
			churn_cmrr?: number | null;
			churn_activity_count?: number | null;
			churn_customer_count?: number | null;
			reactivation_cmrr?: number | null;
			reactivation_activity_count?: number | null;
			reactivation_customer_count?: number | null;
			net_movement_cmrr?: number | null;
			net_movement_carr?: number | null;
		}> | null;
	};
	'metrics.getFreeSubscribers': {
		entries?: Array<{
			date?: string | null;
			value?: number | null;
			'percentage-change'?: ChartMogulJsonValue | null;
		}> | null;
		summary?: {
			current?: number | null;
			previous?: number | null;
			'percentage-change'?: ChartMogulJsonValue | null;
		} | null;
	};
	'metrics.getGrossMrrChurn': {
		entries?: Array<{
			date?: string | null;
			starting_mrr?: number | null;
			expansion_mrr?: number | null;
			expansion_customer_count?: number | null;
			contraction_mrr?: number | null;
			contraction_customer_count?: number | null;
			churn_mrr?: number | null;
			churn_customer_count?: number | null;
			reactivation_mrr?: number | null;
			reactivation_customer_count?: number | null;
			net_mrr_retention?: number | null;
			gross_mrr_retention?: number | null;
			net_mrr_churn?: number | null;
			gross_mrr_churn?: number | null;
			entered_mrr?: number | null;
			entered_customer_count?: number | null;
			left_mrr?: number | null;
			left_customer_count?: number | null;
			expansion_left_mrr?: number | null;
			expansion_left_movements_mrr?: number | null;
			expansion_left_customer_count?: number | null;
			contraction_left_mrr?: number | null;
			contraction_left_movements_mrr?: number | null;
			contraction_left_customer_count?: number | null;
			currency_fluctuations_mrr?: ChartMogulJsonValue | null;
			currency_fluctuations_customer_count?: ChartMogulJsonValue | null;
			YoY_net_mrr_retention?: number | null;
			YoY_gross_mrr_retention?: number | null;
			YoY_net_mrr_churn?: number | null;
			YoY_gross_mrr_churn?: number | null;
			YoY_interval_start?: string | null;
			YoY_interval_end?: string | null;
		}> | null;
		summary?: {
			current?: number | null;
			previous?: number | null;
			'percentage-change'?: number | null;
		} | null;
	};
	'metrics.getGrossMrrRetention': {
		entries?: Array<{
			date?: string | null;
			starting_mrr?: number | null;
			expansion_mrr?: number | null;
			expansion_customer_count?: number | null;
			contraction_mrr?: number | null;
			contraction_customer_count?: number | null;
			churn_mrr?: number | null;
			churn_customer_count?: number | null;
			reactivation_mrr?: number | null;
			reactivation_customer_count?: number | null;
			net_mrr_retention?: number | null;
			gross_mrr_retention?: number | null;
			net_mrr_churn?: number | null;
			gross_mrr_churn?: number | null;
			entered_mrr?: number | null;
			entered_customer_count?: number | null;
			left_mrr?: number | null;
			left_customer_count?: number | null;
			expansion_left_mrr?: number | null;
			expansion_left_movements_mrr?: number | null;
			expansion_left_customer_count?: number | null;
			contraction_left_mrr?: number | null;
			contraction_left_movements_mrr?: number | null;
			contraction_left_customer_count?: number | null;
			currency_fluctuations_mrr?: ChartMogulJsonValue | null;
			currency_fluctuations_customer_count?: ChartMogulJsonValue | null;
			YoY_net_mrr_retention?: number | null;
			YoY_gross_mrr_retention?: number | null;
			YoY_net_mrr_churn?: number | null;
			YoY_gross_mrr_churn?: number | null;
			YoY_interval_start?: string | null;
			YoY_interval_end?: string | null;
		}> | null;
		summary?: {
			current?: number | null;
			previous?: number | null;
			'percentage-change'?: number | null;
		} | null;
	};
	'metrics.getMrr': {
		entries?: Array<{
			date?: string | null;
			value?: number | null;
			reported_value?: ChartMogulJsonValue | null;
			taken_at?: ChartMogulJsonValue | null;
			'percentage-change'?: number | null;
		}> | null;
		summary?: {
			current?: number | null;
			previous?: number | null;
			'percentage-change'?: number | null;
		} | null;
	};
	'metrics.getMrrMovements': {
		entries?: Array<{
			date?: string | null;
			new_biz_mrr?: number | null;
			new_biz_activity_count?: number | null;
			new_biz_customer_count?: number | null;
			expansion_mrr?: number | null;
			expansion_activity_count?: number | null;
			expansion_customer_count?: number | null;
			contraction_mrr?: number | null;
			contraction_activity_count?: number | null;
			contraction_customer_count?: number | null;
			churn_mrr?: number | null;
			churn_activity_count?: number | null;
			churn_customer_count?: number | null;
			reactivation_mrr?: number | null;
			reactivation_activity_count?: number | null;
			reactivation_customer_count?: number | null;
			entered_mrr?: number | null;
			entered_activity_count?: number | null;
			entered_customer_count?: number | null;
			left_mrr?: number | null;
			left_activity_count?: number | null;
			left_customer_count?: number | null;
			net_movement_mrr?: number | null;
			net_movement_arr?: number | null;
			original_new_biz_mrr?: number | null;
			original_new_biz_activity_count?: number | null;
			original_new_biz_customer_count?: number | null;
			original_churn_mrr?: number | null;
			original_churn_activity_count?: number | null;
			original_churn_customer_count?: number | null;
			original_reactivation_mrr?: number | null;
			original_reactivation_activity_count?: number | null;
			original_reactivation_customer_count?: number | null;
			reclassified_new_biz_mrr?: number | null;
			reclassified_new_biz_activity_count?: number | null;
			reclassified_new_biz_customer_count?: number | null;
			reclassified_churn_mrr?: number | null;
			reclassified_churn_activity_count?: number | null;
			reclassified_churn_customer_count?: number | null;
			reclassified_reactivation_mrr?: number | null;
			reclassified_reactivation_activity_count?: number | null;
			reclassified_reactivation_customer_count?: number | null;
			neutral_mrr?: number | null;
			neutral_activity_count?: number | null;
			neutral_customer_count?: number | null;
			mrr?: number | null;
		}> | null;
	};
	'metrics.getNetMrrChurn': {
		entries?: Array<{
			date?: string | null;
			starting_mrr?: number | null;
			expansion_mrr?: number | null;
			expansion_customer_count?: number | null;
			contraction_mrr?: number | null;
			contraction_customer_count?: number | null;
			churn_mrr?: number | null;
			churn_customer_count?: number | null;
			reactivation_mrr?: number | null;
			reactivation_customer_count?: number | null;
			net_mrr_retention?: number | null;
			gross_mrr_retention?: number | null;
			net_mrr_churn?: number | null;
			gross_mrr_churn?: number | null;
			entered_mrr?: number | null;
			entered_customer_count?: number | null;
			left_mrr?: number | null;
			left_customer_count?: number | null;
			expansion_left_mrr?: number | null;
			expansion_left_movements_mrr?: number | null;
			expansion_left_customer_count?: number | null;
			contraction_left_mrr?: number | null;
			contraction_left_movements_mrr?: number | null;
			contraction_left_customer_count?: number | null;
			currency_fluctuations_mrr?: ChartMogulJsonValue | null;
			currency_fluctuations_customer_count?: ChartMogulJsonValue | null;
			YoY_net_mrr_retention?: number | null;
			YoY_gross_mrr_retention?: number | null;
			YoY_net_mrr_churn?: number | null;
			YoY_gross_mrr_churn?: number | null;
			YoY_interval_start?: string | null;
			YoY_interval_end?: string | null;
		}> | null;
		summary?: {
			current?: number | null;
			previous?: number | null;
			'percentage-change'?: number | null;
		} | null;
	};
	'metrics.getNetMrrMovements': {
		entries?: Array<{
			date?: string | null;
			net_new_biz_mrr?: number | null;
			net_new_biz_customer_count?: number | null;
			net_expansion_mrr?: number | null;
			net_expansion_customer_count?: number | null;
			net_contraction_mrr?: number | null;
			net_contraction_customer_count?: number | null;
			net_churn_mrr?: number | null;
			net_churn_customer_count?: number | null;
			net_reactivation_mrr?: number | null;
			net_reactivation_customer_count?: number | null;
			net_new_to_churn_mrr?: number | null;
			net_new_to_churn_customer_count?: number | null;
			entered_mrr?: number | null;
			entered_customer_count?: number | null;
			left_mrr?: number | null;
			left_customer_count?: number | null;
			currency_fluctuations_mrr?: number | null;
			currency_fluctuations_activity_count?: number | null;
			currency_fluctuations_customer_count?: number | null;
			net_mrr_movement?: number | null;
			net_arr_movement?: number | null;
			percentage_change?: ChartMogulJsonValue | null;
			total_mrr?: number | null;
		}> | null;
	};
	'metrics.getNetMrrRetention': {
		entries?: Array<{
			date?: string | null;
			starting_mrr?: number | null;
			expansion_mrr?: number | null;
			expansion_customer_count?: number | null;
			contraction_mrr?: number | null;
			contraction_customer_count?: number | null;
			churn_mrr?: number | null;
			churn_customer_count?: number | null;
			reactivation_mrr?: number | null;
			reactivation_customer_count?: number | null;
			net_mrr_retention?: number | null;
			gross_mrr_retention?: number | null;
			net_mrr_churn?: number | null;
			gross_mrr_churn?: number | null;
			entered_mrr?: number | null;
			entered_customer_count?: number | null;
			left_mrr?: number | null;
			left_customer_count?: number | null;
			expansion_left_mrr?: number | null;
			expansion_left_movements_mrr?: number | null;
			expansion_left_customer_count?: number | null;
			contraction_left_mrr?: number | null;
			contraction_left_movements_mrr?: number | null;
			contraction_left_customer_count?: number | null;
			currency_fluctuations_mrr?: ChartMogulJsonValue | null;
			currency_fluctuations_customer_count?: ChartMogulJsonValue | null;
			YoY_net_mrr_retention?: number | null;
			YoY_gross_mrr_retention?: number | null;
			YoY_net_mrr_churn?: number | null;
			YoY_gross_mrr_churn?: number | null;
			YoY_interval_start?: string | null;
			YoY_interval_end?: string | null;
		}> | null;
		summary?: {
			current?: number | null;
			previous?: number | null;
			'percentage-change'?: number | null;
		} | null;
	};
	'metrics.getPaidSubscriberChurn': {
		entries?: Array<{
			date?: string | null;
			value?: number | null;
			change?: ChartMogulJsonValue | null;
			starting_customers?: number | null;
			net_churn_customer_count?: number | null;
			net_new_to_churn_customer_count?: number | null;
			net_churn_to_reactivation_customer_count?: number | null;
			YoY_value?: number | null;
			YoY_percentage_change?: number | null;
			YoY_interval_start?: string | null;
			YoY_interval_end?: string | null;
			'percentage-change'?: ChartMogulJsonValue | null;
		}> | null;
		summary?: {
			current?: number | null;
			previous?: number | null;
			'percentage-change'?: ChartMogulJsonValue | null;
		} | null;
	};
	'opportunities.create': {
		uuid?: string | null;
		customer_uuid?: string | null;
		owner?: string | null;
		pipeline?: string | null;
		pipeline_stage?: string | null;
		estimated_close_date?: string | null;
		currency?: string | null;
		amount_in_cents?: number | null;
		type?: string | null;
		forecast_category?: string | null;
		win_likelihood?: number | null;
		custom?: {
			seats?: number | null;
			marketing_campaign?: string | null;
		} | null;
		created_at?: string | null;
		updated_at?: string | null;
	};
	'opportunities.delete': {
		/** ChartMogul accepted the call; it answered with no body. */
		success: true;
	};
	'opportunities.get': {
		uuid?: string | null;
		customer_uuid?: string | null;
		owner?: string | null;
		pipeline?: string | null;
		pipeline_stage?: string | null;
		estimated_close_date?: string | null;
		currency?: string | null;
		amount_in_cents?: number | null;
		type?: string | null;
		forecast_category?: string | null;
		win_likelihood?: number | null;
		custom?: {
			seats?: number | null;
			marketing_campaign?: string | null;
		} | null;
		created_at?: string | null;
		updated_at?: string | null;
	};
	'opportunities.list': Record<string, ChartMogulJsonValue>;
	'opportunities.update': {
		uuid?: string | null;
		customer_uuid?: string | null;
		owner?: string | null;
		pipeline?: string | null;
		pipeline_stage?: string | null;
		estimated_close_date?: string | null;
		currency?: string | null;
		amount_in_cents?: number | null;
		type?: string | null;
		forecast_category?: string | null;
		win_likelihood?: number | null;
		custom?: {
			seats?: number | null;
		} | null;
		created_at?: string | null;
		updated_at?: string | null;
	};
	'planGroups.create': {
		name?: string | null;
		uuid?: string | null;
		plans_count?: number | null;
	};
	'planGroups.delete': {
		/** ChartMogul accepted the call; it answered with no body. */
		success: true;
	};
	'planGroups.get': {
		name?: string | null;
		uuid?: string | null;
		plans_count?: number | null;
	};
	'planGroups.list': Record<string, ChartMogulJsonValue>;
	'planGroups.listPlans': Record<string, ChartMogulJsonValue>;
	'planGroups.update': {
		uuid?: string | null;
		name?: string | null;
		plans_count?: number | null;
	};
	'plans.create': {
		uuid?: string | null;
		data_source_uuid?: string | null;
		name?: string | null;
		interval_count?: number | null;
		interval_unit?: string | null;
		external_id?: string | null;
	};
	'plans.delete': {
		/** ChartMogul accepted the call; it answered with no body. */
		success: true;
	};
	'plans.get': {
		uuid?: string | null;
		data_source_uuid?: string | null;
		name?: string | null;
		interval_count?: number | null;
		interval_unit?: string | null;
		external_id?: string | null;
	};
	'plans.list': Record<string, ChartMogulJsonValue>;
	'plans.update': {
		uuid?: string | null;
		data_source_uuid?: string | null;
		name?: string | null;
		interval_count?: number | null;
		interval_unit?: string | null;
		external_id?: string | null;
	};
	'sources.create': {
		uuid?: string | null;
		name?: string | null;
		system?: string | null;
		created_at?: string | null;
		status?: string | null;
	};
	'sources.delete': {
		/** ChartMogul accepted the call; it answered with no body. */
		success: true;
	};
	'sources.get': {
		uuid?: string | null;
		name?: string | null;
		system?: string | null;
		created_at?: string | null;
		status?: string | null;
	};
	'sources.importCsv': {
		id?: number | null;
		status?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
		error_count?: number | null;
		processed_count?: number | null;
	};
	'sources.list': {
		data_sources?: Array<{
			uuid?: string | null;
			name?: string | null;
			system?: string | null;
			created_at?: string | null;
			status?: string | null;
		}> | null;
	};
	'subscriptions.attributes': {
		custom?: {
			pre_sold?: boolean | null;
			renewal_owner?: string | null;
		} | null;
	};
	'subscriptions.connect': Record<string, ChartMogulJsonValue>;
	'subscriptions.disconnect': Record<string, ChartMogulJsonValue>;
	'subscriptions.list': Record<string, ChartMogulJsonValue>;
	'tasks.create': {
		task_uuid?: string | null;
		customer_uuid?: string | null;
		task_details?: string | null;
		assignee?: string | null;
		due_date?: string | null;
		completed_at?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
	};
	'tasks.delete': {
		/** ChartMogul accepted the call; it answered with no body. */
		success: true;
	};
	'tasks.get': {
		task_uuid?: string | null;
		customer_uuid?: string | null;
		task_details?: string | null;
		assignee?: string | null;
		due_date?: string | null;
		completed_at?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
	};
	'tasks.list': Record<string, ChartMogulJsonValue>;
	'tasks.update': {
		task_uuid?: string | null;
		customer_uuid?: string | null;
		task_details?: string | null;
		assignee?: string | null;
		due_date?: string | null;
		completed_at?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
	};
	'transactions.create': {
		uuid?: string | null;
		external_id?: string | null;
		type?: string | null;
		date?: string | null;
		result?: string | null;
		amount_in_cents?: ChartMogulJsonValue | null;
		transaction_fees_in_cents?: ChartMogulJsonValue | null;
		transaction_fees_currency?: ChartMogulJsonValue | null;
		disabled?: boolean | null;
		disabled_at?: ChartMogulJsonValue | null;
		disabled_by?: ChartMogulJsonValue | null;
		user_created?: boolean | null;
	};
	'transactions.createById': {
		uuid?: string | null;
		external_id?: string | null;
		type?: string | null;
		date?: string | null;
		result?: string | null;
		amount_in_cents?: ChartMogulJsonValue | null;
		transaction_fees_in_cents?: ChartMogulJsonValue | null;
		transaction_fees_currency?: ChartMogulJsonValue | null;
		disabled?: boolean | null;
		disabled_at?: ChartMogulJsonValue | null;
		disabled_by?: ChartMogulJsonValue | null;
		user_created?: boolean | null;
	};
	'transactions.delete': {
		/** ChartMogul accepted the call; it answered with no body. */
		success: true;
	};
	'transactions.disable': {
		uuid?: string | null;
		external_id?: string | null;
		type?: string | null;
		date?: string | null;
		result?: string | null;
		amount_in_cents?: number | null;
		transaction_fees_in_cents?: number | null;
		transaction_fees_currency?: string | null;
		disabled?: boolean | null;
		disabled_at?: string | null;
		disabled_by?: string | null;
		user_created?: boolean | null;
	};
	'transactions.get': {
		uuid?: string | null;
		external_id?: string | null;
		type?: string | null;
		date?: string | null;
		result?: string | null;
		transaction_fees_in_cents?: ChartMogulJsonValue | null;
		transaction_fees_currency?: ChartMogulJsonValue | null;
		disabled?: boolean | null;
		disabled_at?: ChartMogulJsonValue | null;
		disabled_by?: ChartMogulJsonValue | null;
		user_created?: boolean | null;
		edit_history_summary?: Record<string, ChartMogulJsonValue> | null;
	};
	'transactions.update': {
		uuid?: string | null;
		external_id?: ChartMogulJsonValue | null;
		type?: string | null;
		date?: string | null;
		result?: string | null;
		amount_in_cents?: number | null;
		transaction_fees_in_cents?: number | null;
		transaction_fees_currency?: ChartMogulJsonValue | null;
		disabled?: boolean | null;
		disabled_at?: ChartMogulJsonValue | null;
		disabled_by?: ChartMogulJsonValue | null;
		user_created?: boolean | null;
	};
};
