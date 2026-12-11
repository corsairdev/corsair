// Generated from the Zendesk Sell Core API reference (https://developer.zendesk.com/api-reference/sales-crm/resources/introduction/,
// fetched 2026-12-11); zendesksell-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileOutput } from 'corsair/http';

export type ZendeskSellJsonValue =
	| null
	| boolean
	| number
	| string
	| ZendeskSellJsonValue[]
	| { [key: string]: ZendeskSellJsonValue | undefined };

export const ZENDESKSELL_OPERATION_IDS = [
	'account.get',
	'associatedContacts.create',
	'associatedContacts.delete',
	'associatedContacts.list',
	'callOutcomes.list',
	'calls.create',
	'calls.delete',
	'calls.downloadRecording',
	'calls.get',
	'calls.list',
	'calls.update',
	'collaborations.create',
	'collaborations.delete',
	'collaborations.get',
	'collaborations.list',
	'contacts.create',
	'contacts.delete',
	'contacts.get',
	'contacts.list',
	'contacts.update',
	'contacts.upsert',
	'customFields.list',
	'dealSources.create',
	'dealSources.delete',
	'dealSources.get',
	'dealSources.list',
	'dealSources.update',
	'dealUnqualifiedReasons.create',
	'dealUnqualifiedReasons.delete',
	'dealUnqualifiedReasons.get',
	'dealUnqualifiedReasons.list',
	'dealUnqualifiedReasons.update',
	'deals.create',
	'deals.delete',
	'deals.get',
	'deals.list',
	'deals.update',
	'deals.upsert',
	'documents.download',
	'documents.get',
	'documents.list',
	'leadConversions.create',
	'leadConversions.list',
	'leadSources.create',
	'leadSources.delete',
	'leadSources.get',
	'leadSources.list',
	'leadSources.update',
	'leadUnqualifiedReasons.list',
	'leads.create',
	'leads.delete',
	'leads.get',
	'leads.list',
	'leads.update',
	'leads.upsert',
	'lineItems.create',
	'lineItems.delete',
	'lineItems.get',
	'lineItems.list',
	'lineItems.update',
	'lossReasons.create',
	'lossReasons.delete',
	'lossReasons.get',
	'lossReasons.list',
	'lossReasons.update',
	'notes.create',
	'notes.delete',
	'notes.get',
	'notes.list',
	'notes.update',
	'orders.create',
	'orders.delete',
	'orders.get',
	'orders.list',
	'orders.update',
	'pipelines.list',
	'products.create',
	'products.delete',
	'products.get',
	'products.list',
	'products.update',
	'sequenceEnrollments.create',
	'sequenceEnrollments.finishForResource',
	'sequenceEnrollments.get',
	'sequenceEnrollments.list',
	'sequenceEnrollments.update',
	'sequences.list',
	'stages.list',
	'tags.create',
	'tags.delete',
	'tags.get',
	'tags.list',
	'tags.update',
	'tasks.create',
	'tasks.delete',
	'tasks.get',
	'tasks.list',
	'tasks.update',
	'textMessages.get',
	'textMessages.list',
	'users.get',
	'users.getCurrent',
	'users.list',
	'visitOutcomes.list',
	'visits.list',
] as const;

export type ZendeskSellOperationId = (typeof ZENDESKSELL_OPERATION_IDS)[number];

export type ZendeskSellOperationInputs = {
	'account.get': Record<string, never>;
	'associatedContacts.create': {
		deal_id: number;
		data: {
			/** Unique identifier of the contact to be associated with the deal. e.g. `"contact_id": "2"` */
			contact_id: number;
			/** Role name. Default value: `involved`. e.g. `"role": "involved"` */
			role?: string;
		};
	};
	'associatedContacts.delete': {
		/** Unique identifier of the deal. e.g. `?deal_id=1` */
		deal_id: number;
		/** Unique identifier of the contact. e.g. `?contact_id=2` */
		contact_id: number;
	};
	'associatedContacts.list': {
		/** Page number to start from. Page numbering starts at 1, and omitting the `page` parameter will return the first page. e.g. `?page=2` */
		page?: number;
		/** Number of records to return per page. Default limit is `25` and the maximum number that can be returned is `100`. e.g. `?per_page=20` */
		per_page?: number;
		deal_id: number;
	};
	'callOutcomes.list': {
		/** Page number to start from. Page numbering starts at 1, and omitting the `page` parameter will return the first page. e.g. `?page=2` */
		page?: number;
		/** Number of records to return per page. Default limit is `25` and the maximum number that can be returned is `100`. e.g. `?per_page=20` */
		per_page?: number;
	};
	'calls.create': {
		data: {
			/** Unique identifier of the user who performed the call. */
			user_id?: number;
			/** Content of the note about this call. */
			summary?: string;
			/** URL pointing to call recording. */
			recording_url?: string;
			/** Unique identifier of Call Outcome assigned to the call. See more at Call Outcomes. */
			outcome_id?: number;
			/** Duration of the call in seconds. */
			duration?: number;
			/** Phone number of the person with which the call was made. */
			phone_number: string;
			/** Indicator of whether the call was incoming or not. */
			incoming?: boolean;
			/** Indicator of whether the call was missed (not answered) by the user or not. */
			missed?: boolean;
			/** Name of the resource type the call is attached to. If provided, then `resource_id` also has to be provided. Possible values: `lead`, `contact` */
			resource_type?: 'lead' | 'contact';
			/** Unique identifier of the resource the call is attached to. If provided, then `resource_type` also has to be provided. */
			resource_id?: number;
			/** An array of ids of deals associated to the call. */
			associated_deal_ids?: Array<number>;
			/** Date and time of when the call was made (started) in UTC (ISO8601 format). */
			made_at?: string;
			/** Date and time of the last update in UTC (ISO8601 format). */
			updated_at?: string;
			/** Unique identifier of a call from an external system. Defaults to `null` */
			external_id?: string | null;
		};
	};
	'calls.delete': {
		/** Unique identifier of the call. */
		id: number;
	};
	'calls.downloadRecording': {
		id: number;
	};
	'calls.get': {
		/** Unique identifier of the call. */
		id: number;
	};
	'calls.list': {
		/** Page number to start from. Page numbering starts at 1, and omitting the `page` parameter will return the first page. e.g. `?page=2` */
		page?: number;
		/** Number of records to return per page. Default limit is `25` and the maximum number that can be returned is `100`. e.g. `?per_page=20` */
		per_page?: number;
		/** Comma-separated list of call IDs to be returned in request. e.g. `?ids=1,2,3` */
		ids?: string;
		/** Name of the type of resource calls are attached to. Possible valies: `lead`, `contact`. e.g. `?resource_type=lead` */
		resource_type?: 'lead' | 'contact';
		/** Unique identifier of the resource calls are attached to. e.g. `?associated_deal_id=12` */
		resource_id?: number;
	};
	'calls.update': {
		id: number;
		data: {
			/** Name of the resource type attached to the call. If provided, `resource_id` is required. Possible values are "lead" and "contact" */
			resource_type?: 'lead' | 'contact' | 'deal';
			/** Unique identifier of the resource attached to the call. If provided, `resource_type` is required */
			resource_id?: number;
			/** URL for the call recording */
			recording_url?: string;
			/** Notes associated with the call */
			summary?: string;
			/** Unique identifier for the call's outcome. See Call Outcomes */
			outcome_id?: number;
			/** Duration of the call in seconds */
			duration?: number;
			/** Phone number for the call */
			phone_number?: string;
			/** Indicates whether the call was incoming or not */
			incoming?: boolean;
			/** Indicates whether the call was answered by the contact or lead */
			missed?: boolean;
			/** Timestamp when the call started */
			made_at?: string;
			/** Unique identifier of the call in an external system */
			external_id?: string;
		};
	};
	'collaborations.create': {
		data: {
			/** e.g. `"resource_type": "lead"` */
			collaborator_id: number;
			/** e.g. `"resource_id": "1"` */
			resource_id: number;
			/** e.g. `"collaborator_id": "2"` */
			resource_type: 'lead' | 'contact' | 'deal' | 'sales_account';
		};
	};
	'collaborations.delete': {
		/** Unique identifier of the collaboration. */
		id: number;
	};
	'collaborations.get': {
		/** Unique identifier of the collaboration. */
		id: number;
	};
	'collaborations.list': {
		/** Page number to start from. Page numbering starts at 1, and omitting the `page` parameter will return the first page. e.g. `?page=2` */
		page?: number;
		/** Number of records to return per page. Default limit is `25` and the maximum number that can be returned is `100`. e.g. `?per_page=20` */
		per_page?: number;
		/** Comma-separated list of call IDs to be returned in request. e.g. `?ids=1,2,3` */
		ids?: string;
		/** A field to sort by. **Default** ordering is **ascending**. If you want to change the sort ordering to descending, append `:desc` to the field e.g. `sort_by=resource_type:desc`. */
		sort_by?: string;
		/** Unique identifier of the user. Returns all collaborations created by the user. e.g. `?creator_id=1` */
		creator_id?: number;
		/** Unique identifier of the resource calls are attached to. e.g. `?resource_id=7` */
		resource_id?: number;
		/** Name of the type of resource calls are attached to. Possible valies: `lead`, `contact`, `deal`, `sales_account`. e.g. `?resource_type=lead` */
		resource_type?:
			| 'lead'
			| 'contact'
			| 'deal'
			| 'sales_account'
			| 'leads'
			| 'contacts'
			| 'deals';
	};
	'contacts.create': {
		data: {
			/** Required only if the contact is an organization. `is_organization` is set to `true`. */
			name?: string;
			/** The field will be set only if the contact is an individual. `is_organization` is set to `false`. */
			first_name?: string;
			/** Required only if the contact is an individual. `is_organization` is set to `false`. */
			last_name?: string;
			/** Defaults to the unique identifier of the user who created the contact. */
			owner_id?: number;
			/** This value can be set **only** during creation and **cannot** be changed later. */
			is_organization?: boolean;
			/** The field will be set only if the contact is an individual. `is_organization` is set to `false`. */
			contact_id?: number;
			/** The unique identifier of a contact that should be set as parent for this organization. Referenced contact also has to be an organization. It can be set **only** for organization contacts (`is_organization` set to `true`. */
			parent_organization_id?: number;
			/** e.g. `none` */
			customer_status?: string;
			/** e.g. `current` */
			prospect_status?: string;
			/** e.g. `CEO` */
			title?: string;
			/** e.g. `I know him via Tom` */
			description?: string;
			/** e.g. `Design Services` */
			industry?: string;
			/** e.g. `www.designservices.com` */
			website?: string;
			/** e.g. `mark@designservices.com` */
			email?: string;
			/** e.g. `508-778-6516` */
			phone?: string;
			/** e.g. `508-778-6516` */
			mobile?: string;
			/** e.g. `+44-208-1234567` */
			fax?: string;
			/** e.g. `mjohnson` */
			twitter?: string;
			/** e.g. `mjohnson` */
			facebook?: string;
			/** e.g. `mjohnson` */
			linkedin?: string;
			/** e.g. `mjohnson` */
			skype?: string;
			address?: {
				line1?: string;
				line2?: string;
				city?: string;
				postal_code?: string;
				state?: string;
				country?: string;
			};
			/** `null` if contact is neither a customer nor a prospect (see `customer_status` and `prospect_status` fields for details). */
			billing_address?: {
				line1?: string;
				line2?: string;
				city?: string;
				postal_code?: string;
				state?: string;
				country?: string;
			} | null;
			/** `null` if contact is neither a customer nor a prospect (see `customer_status` and `prospect_status` fields for details). */
			shipping_address?: {
				line1?: string;
				line2?: string;
				city?: string;
				postal_code?: string;
				state?: string;
				country?: string;
			} | null;
			/** In order to modify this, you need to supply the entire set. */
			tags?: Array<string>;
			/** e.g. `{"known_via": "tom"}` */
			custom_fields?: Record<
				string,
				| (
						| string
						| number
						| boolean
						| Array<string>
						| {
								line1?: string;
								line2?: string;
								city?: string;
								postal_code?: string;
								state?: string;
								country?: string;
						  }
				  )
				| null
			>;
		};
	};
	'contacts.delete': {
		/** The unique identifier of the contact. */
		id: number;
	};
	'contacts.get': {
		/** The unique identifier of the contact. */
		id: number;
	};
	'contacts.list': {
		/** The page number to start from. Page numbering is 1-based and omitting the `page` parameter will return the first page. */
		page?: number;
		/** The number of records to return per page. Default limit is _25_ and maximum number that can be returned is _100_. */
		per_page?: number;
		/** A field to sort by. You can sort by filterable custom fields as well. Example: To sort by a custom field named "external_id", use `?sort_by=custom_fields:external_id`. Supported custom field types: Number, Single Line Text, Dropdown, Multi Select. The default ordering is ascending. To change the… */
		sort_by?: string;
		/** Comma-separated list of the IDs for the contacts you want to be returned in your request. */
		ids?: string;
		/** User ID. Returns all contacts created by that user. */
		creator_id?: number;
		/** User ID. Returns all contacts owned by that user. */
		owner_id?: number;
		/** Indicates whether or not this contact refers to an organization or an individual. */
		is_organization?: boolean;
		/** The unique identifier of the organization that the contact belongs to. */
		contact_id?: number;
		/** Name of the contact. */
		name?: string;
		/** First name of the contact. */
		first_name?: string;
		/** Last name of the contact. */
		last_name?: string;
		/** Email address of the contact. */
		email?: string;
		/** Phone number of the contact. */
		phone?: string;
		/** Mobile phone number of the contact. */
		mobile?: string;
		/** Customer status of the contact. Possible values: `none`, `current`, `past` */
		customer_status?: 'none' | 'current' | 'past';
		/** Prospect status of the contact. Possible values: `none`, `current`, `lost` */
		prospect_status?: 'none' | 'current' | 'lost';
		/** City name. */
		'address[city]'?: string;
		/** Zip code or equivalent */
		'address[postal_code]'?: string;
		/** Country name. */
		'address[country]'?: string;
		/** State/region name. */
		'address[state]'?: string;
		/** `null` if contact is neither a customer nor a prospect (see `customer_status` and `prospect_status` fields for details). */
		billing_address?: {
			line1?: string;
			line2?: string;
			city?: string;
			postal_code?: string;
			state?: string;
			country?: string;
		};
		/** `null` if contact is neither a customer nor a prospect (see `customer_status` and `prospect_status` fields for details). */
		shipping_address?: {
			line1?: string;
			line2?: string;
			city?: string;
			postal_code?: string;
			state?: string;
			country?: string;
		};
		/** Filterable custom field. Example: To find contacts with a custom field named "external_id" with a value of "SKU01", use the following: `?custom_fields[external_id]=SKU01`. Custom fields must be defined and have a **Filterable** property assigned to them. Supported custom field types: Number,… */
		custom_fields?: Record<string, string>;
		/** Indicates how filters should be combine. `true` value, the default, uses AND logic. `false` value uses OR logic to combine filters. */
		inclusive?: boolean;
	};
	'contacts.update': {
		/** The unique identifier of the contact. */
		id: number;
		data: {
			/** This field will be set only if the contact is an organization. `is_organization` is set to `true`. */
			name?: string;
			/** The field will be set only if the contact is an individual. `is_organization` is set to `false`. */
			first_name?: string;
			/** The field will be set only if the contact is an individual. `is_organization` is set to `false`. */
			last_name?: string;
			/** The field will be set only if the contact is an individual. `is_organization` is set to `false`. */
			contact_id?: number;
			/** The unique identifier of a contact that should be set as parent for this organization. Setting this to `null` will clear existing parent relation. Referenced contact also has to be an organization. It can be set **only** for organization contacts (`is_organization` set to `true`. */
			parent_organization_id?: number | null;
			/** e.g. `1` */
			owner_id?: number;
			/** e.g. `none` */
			customer_status?: string;
			/** e.g. `current` */
			prospect_status?: string;
			/** e.g. `CEO` */
			title?: string;
			/** e.g. `I know him via Tom` */
			description?: string;
			/** e.g. `Design Services` */
			industry?: string;
			/** e.g. `www.designservices.com` */
			website?: string;
			/** e.g. `mark@designservices.com` */
			email?: string;
			/** e.g. `508-778-6516` */
			phone?: string;
			/** e.g. `508-778-6516` */
			mobile?: string;
			/** e.g. `+44-208-1234567` */
			fax?: string;
			/** e.g. `mjohnson` */
			twitter?: string;
			/** e.g. `mjohnson` */
			facebook?: string;
			/** e.g. `mjohnson` */
			linkedin?: string;
			/** e.g. `mjohnson` */
			skype?: string;
			address?: {
				line1?: string;
				line2?: string;
				city?: string;
				postal_code?: string;
				state?: string;
				country?: string;
			};
			/** Can be updated if contact is either a customer or a prospect (see `customer_status` and `prospect_status` fields for details). */
			billing_address?: {
				line1?: string;
				line2?: string;
				city?: string;
				postal_code?: string;
				state?: string;
				country?: string;
			};
			/** Can be updated if contact is either a customer or a prospect (see `customer_status` and `prospect_status` fields for details). */
			shipping_address?: {
				line1?: string;
				line2?: string;
				city?: string;
				postal_code?: string;
				state?: string;
				country?: string;
			};
			/** In order to modify this, you need to supply the entire set. */
			tags?: Array<string>;
			/** e.g. \`{"known_via": "tom"} */
			custom_fields?: Record<
				string,
				| (
						| string
						| number
						| boolean
						| Array<string>
						| {
								line1?: string;
								line2?: string;
								city?: string;
								postal_code?: string;
								state?: string;
								country?: string;
						  }
				  )
				| null
			>;
		};
	};
	'contacts.upsert': {
		/** User ID. Returns all contacts created by that user. */
		creator_id?: number;
		/** User ID. Returns all contacts owned by that user. */
		owner_id?: number;
		/** Indicates whether or not this contact refers to an organization or an individual. */
		is_organization?: boolean;
		/** The unique identifier of the organization that the contact belongs to. */
		contact_id?: number;
		/** The unique identifier of a contact that should be set as parent for this organization. Setting this to `null` will clear existing parent relation. Referenced contact also has to be an organization. It can be set **only** for organization contacts (`is_organization` set to `true`. */
		parent_organization_id?: number;
		/** Name of the contact. */
		name?: string;
		/** First name of the contact. */
		first_name?: string;
		/** Last name of the contact. */
		last_name?: string;
		/** Email address of the contact. */
		email?: string;
		/** Phone number of the contact. */
		phone?: string;
		/** Mobile phone number of the contact. */
		mobile?: string;
		/** Customer status of the contact. Possible values: `none`, `current`, `past` */
		customer_status?: 'none' | 'current' | 'past';
		/** Prospect status of the contact. Possible values: `none`, `current`, `lost` */
		prospect_status?: 'none' | 'current' | 'lost';
		/** City name. */
		'address[city]'?: string;
		/** Zip code or equivalent */
		'address[postal_code]'?: string;
		/** Country name. */
		'address[country]'?: string;
		/** Can be updated if contact is either a customer or a prospect (see `customer_status` and `prospect_status` fields for details). */
		billing_address?: {
			line1?: string;
			line2?: string;
			city?: string;
			postal_code?: string;
			state?: string;
			country?: string;
		};
		/** Can be updated if contact is either a customer or a prospect (see `customer_status` and `prospect_status` fields for details). */
		shipping_address?: {
			line1?: string;
			line2?: string;
			city?: string;
			postal_code?: string;
			state?: string;
			country?: string;
		};
		/** Filter by the values of fields marked filterable in Sell. */
		custom_fields?: Record<string, string | number>;
		/** Indicates how filters should be combine. `true` value, the default, uses AND logic. `false` value uses OR logic to combine filters. */
		inclusive?: boolean;
		data: {
			/** This field will be set only if the contact is an organization. `is_organization` is set to `true`. */
			name?: string;
			/** The field will be set only if the contact is an individual. `is_organization` is set to `false`. */
			first_name?: string;
			/** The field will be set only if the contact is an individual. `is_organization` is set to `false`. */
			last_name?: string;
			/** The field will be set only if the contact is an individual. `is_organization` is set to `false`. */
			contact_id?: number;
			/** The unique identifier of a contact that should be set as parent for this organization. Setting this to `null` will clear existing parent relation. Referenced contact also has to be an organization. It can be set **only** for organization contacts (`is_organization` set to `true`. */
			parent_organization_id?: number | null;
			/** e.g. `1` */
			owner_id?: number;
			/** e.g. `none` */
			customer_status?: string;
			/** e.g. `current` */
			prospect_status?: string;
			/** e.g. `CEO` */
			title?: string;
			/** e.g. `I know him via Tom` */
			description?: string;
			/** e.g. `Design Services` */
			industry?: string;
			/** e.g. `www.designservices.com` */
			website?: string;
			/** e.g. `mark@designservices.com` */
			email?: string;
			/** e.g. `508-778-6516` */
			phone?: string;
			/** e.g. `508-778-6516` */
			mobile?: string;
			/** e.g. `+44-208-1234567` */
			fax?: string;
			/** e.g. `mjohnson` */
			twitter?: string;
			/** e.g. `mjohnson` */
			facebook?: string;
			/** e.g. `mjohnson` */
			linkedin?: string;
			/** e.g. `mjohnson` */
			skype?: string;
			address?: {
				line1?: string;
				line2?: string;
				city?: string;
				postal_code?: string;
				state?: string;
				country?: string;
			};
			/** Can be updated if contact is either a customer or a prospect (see `customer_status` and `prospect_status` fields for details). */
			billing_address?: {
				line1?: string;
				line2?: string;
				city?: string;
				postal_code?: string;
				state?: string;
				country?: string;
			};
			/** Can be updated if contact is either a customer or a prospect (see `customer_status` and `prospect_status` fields for details). */
			shipping_address?: {
				line1?: string;
				line2?: string;
				city?: string;
				postal_code?: string;
				state?: string;
				country?: string;
			};
			/** In order to modify this, you need to supply the entire set. */
			tags?: Array<string>;
			/** e.g. \`{"known_via": "tom"} */
			custom_fields?: Record<
				string,
				| (
						| string
						| number
						| boolean
						| Array<string>
						| {
								line1?: string;
								line2?: string;
								city?: string;
								postal_code?: string;
								state?: string;
								country?: string;
						  }
				  )
				| null
			>;
		};
	};
	'customFields.list': {
		/** Possible values: `lead`, `contact`, `deal` */
		resource_type: 'lead' | 'contact' | 'deal';
	};
	'dealSources.create': {
		data: {
			/** **Must** be unique. */
			name: string;
			/** e.g. `deal` */
			resource_type?: 'lead' | 'contact' | 'deal';
		};
	};
	'dealSources.delete': {
		id: number;
	};
	'dealSources.get': {
		/** Unique identifier of the source. */
		id: number;
	};
	'dealSources.list': {
		/** Page number to start from. Page numbering starts at 1, and omitting the `page` parameter will return the first page. */
		page?: number;
		/** Number of records to return per page. The default limit is _25_ and the maximum number that can be returned is _100_. */
		per_page?: number;
		/** A field to sort by. The **default** ordering is **ascending**. If you want to change the sort order to descending, append `:desc` to the field e.g. `sort_by=name:desc`. Possible values: `id`, `name`, `updated_at`, `created_at` */
		sort_by?: string;
		/** Comma-separated list of deal source IDs to be returned in a request. */
		ids?: string;
		/** Name of the source to search for. This parameter is used in a strict sense. */
		name?: string;
	};
	'dealSources.update': {
		/** Source ID. */
		id: number;
		data: {
			/** **Must** be unique. e.g. `Tom referral` */
			name?: string;
			/** e.g. `deal` */
			resource_type?: 'lead' | 'contact' | 'deal';
		};
	};
	'dealUnqualifiedReasons.create': {
		data: {
			/** **Must** be unique. */
			name: string;
		};
	};
	'dealUnqualifiedReasons.delete': {
		/** Unique identifier of the unqualified reason. */
		id: number;
	};
	'dealUnqualifiedReasons.get': {
		/** Unique identifier of the unqualified reason. */
		id: number;
	};
	'dealUnqualifiedReasons.list': {
		/** Page number to start from. Page numbering is 1-based and omitting `page` parameter will return the first page. */
		page?: number;
		/** Number of records to return per page. Default limit is _25_ and maximum number that can be returned is _100_. */
		per_page?: number;
		/** A field to sort by. **Default** ordering is **ascending**. If you want to change the sort ordering to descending, append `:desc` to the field e.g. `sort_by=name:desc`. Possible values: `id`, `name`, `updated_at`, `created_at` */
		sort_by?: string;
		/** Comma separated list of deal unqualified reasons unique identifiers to be returned in a request. */
		ids?: string;
		/** Name of the unqualified reason to search for. This parameter is used in a strict sense. */
		name?: string;
	};
	'dealUnqualifiedReasons.update': {
		/** Unique identifier of the unqualified reason. */
		id: number;
		data: {
			/** **Must** be unique. */
			name?: string;
		};
	};
	'deals.create': {
		data: {
			name: string;
			contact_id: number;
			/** Value of the deal. We encourage you to use a string with two decimal places. */
			value?: number | string;
			/** If omitted, currency will be set to the default currency of the account. */
			currency?: string;
			/** Defaults to the unique identifier of the user that the deal is created by. */
			owner_id?: number;
			hot?: boolean;
			/** If omitted, the deal will be placed in the first stage of the default pipeline. */
			stage_id?: number;
			/** Date and time when the deal was moved into the current stage in UTC (ISO8601 format). */
			last_stage_change_at?: string;
			/** Date and time that the deal was started in UTC (ISO8601 format). */
			added_at?: string;
			/** Id of the deal Source. */
			source_id?: number;
			/** Id of the Loss Reason. */
			loss_reason_id?: number;
			/** Id of the Unqualify Reason. */
			unqualified_reason_id?: number;
			estimated_close_date?: string;
			/** User-provided win likelihood with value range 0-100. */
			customized_win_likelihood?: number;
			tags?: Array<string>;
			/** See Custom Fields. */
			custom_fields?: Record<
				string,
				| (
						| string
						| number
						| boolean
						| Array<string>
						| {
								line1?: string;
								line2?: string;
								city?: string;
								postal_code?: string;
								state?: string;
								country?: string;
						  }
				  )
				| null
			>;
		};
	};
	'deals.delete': {
		/** Unique identifier of the deal. */
		id: number;
	};
	'deals.get': {
		/** Unique identifier of the deal. */
		id: number;
		/** Comma-separated list of one or more resources related to the deal. Possible values: `associated_contacts` */
		includes?: string;
	};
	'deals.list': {
		/** Page number to start from. Page numbering starts at 1, and omitting the `page` parameter will return the first page. */
		page?: number;
		/** Number of records to return per page. Default limit is _25_ and the maximum number that can be returned is _100_. */
		per_page?: number;
		/** A field to sort by. You can sort by filterable custom fields as well. Example: To sort by a custom field named "external_id", use `?sort_by=custom_fields:external_id`. Supported custom field types: Number, Single Line Text, Dropdown, Multi Select. The default ordering is ascending. To change the… */
		sort_by?: string;
		/** Comma-separated list of deal IDs to be returned in a request. */
		ids?: string;
		/** Comma-separated list of one or more resources related to a deal. */
		includes?: string;
		/** Unique identifier of the user the deal was created by. Returns all deals created by the user. */
		creator_id?: number;
		/** Unique identifier of the user the deal is owned by. Returns all deals owned by the user. */
		owner_id?: number;
		/** Unique identifier of a primary contact. */
		contact_id?: number;
		/** Unique identifier of an organization. */
		organization_id?: number;
		/** Indicator of whether or not the deal is hot. */
		hot?: boolean;
		/** Id of the Source. */
		source_id?: number;
		/** Id of the Stage. */
		stage_id?: number;
		/** Name of the deal. */
		name?: string;
		/** Value of the deal. We encourage you to use a string with two decimal places. */
		value?: number | string;
		/** Estimated close date of the deal. */
		estimated_close_date?: string;
		/** Filterable custom field. Example: To find deals with a custom field named "external_id" with a value of "SKU01", use the following: `?custom_fields[external_id]=SKU01`. Custom fields must be defined and have a **Filterable** property assigned to them. Supported custom field types: Number, Single… */
		custom_fields?: Record<string, string>;
		/** Indicates how filters should be combine. `true` value, the default, uses AND logic. `false` value uses OR logic to combine filters. */
		inclusive?: boolean;
	};
	'deals.update': {
		id: number;
		data: {
			name?: string;
			/** We encourage you to use string with two decimal places. */
			value?: number | string;
			currency?: string;
			owner_id?: number;
			hot?: boolean;
			stage_id?: number;
			/** Date and time when the deal was moved into the current stage in UTC (ISO8601 format). */
			last_stage_change_at?: string;
			/** Date and time that the deal was started in UTC (ISO8601 format). */
			added_at?: string;
			/** Unique identifier of the deal Source. */
			source_id?: number;
			/** Unique identifier of the Loss Reason. */
			loss_reason_id?: number;
			/** Unique identifier of the Unqualify Reason. */
			unqualified_reason_id?: number;
			/** Unique identifier of a primary contact. */
			contact_id?: number;
			estimated_close_date?: string;
			/** User-provided win likelihood with value range 0-100. */
			customized_win_likelihood?: number;
			/** In order to modify, you need to supply the entire set. */
			tags?: Array<string>;
			/** See Custom Fields. */
			custom_fields?: Record<
				string,
				| (
						| string
						| number
						| boolean
						| Array<string>
						| {
								line1?: string;
								line2?: string;
								city?: string;
								postal_code?: string;
								state?: string;
								country?: string;
						  }
				  )
				| null
			>;
		};
	};
	'deals.upsert': {
		/** Unique identifier of the user the deal was created by. Returns all deals created by the user. */
		creator_id?: number;
		/** Unique identifier of the user the deal is owned by. Returns all deals owned by the user. */
		owner_id?: number;
		/** Unique identifier of a primary contact. */
		contact_id?: number;
		/** Unique identifier of an organization. */
		organization_id?: number;
		/** Indicator of whether or not the deal is hot. */
		hot?: boolean;
		/** Id of the Source. */
		source_id?: number;
		/** Id of the Stage. */
		stage_id?: number;
		/** Date and time when the deal was moved into the current stage in UTC (ISO8601 format)) */
		last_stage_change_at?: string;
		/** Date and time that the deal was started in UTC (ISO8601 format). */
		added_at?: string;
		/** Name of the deal. */
		name?: string;
		/** Value of the deal. We encourage you to use a string with two decimal places. */
		value?: number | string;
		/** Estimated close date of the deal. */
		estimated_close_date?: string;
		/** User-provided win likelihood with value range 0--100. */
		customized_win_likelihood?: number;
		/** Filter by the values of fields marked filterable in Sell. */
		custom_fields?: Record<string, string | number>;
		/** Indicates how filters should be combine. `true` value, the default, uses AND logic. `false` value uses OR logic to combine filters. */
		inclusive?: boolean;
		data: {
			name?: string;
			/** We encourage you to use string with two decimal places. */
			value?: number | string;
			currency?: string;
			owner_id?: number;
			hot?: boolean;
			stage_id?: number;
			/** Date and time when the deal was moved into the current stage in UTC (ISO8601 format). */
			last_stage_change_at?: string;
			/** Date and time that the deal was started in UTC (ISO8601 format). */
			added_at?: string;
			/** Unique identifier of the deal Source. */
			source_id?: number;
			/** Unique identifier of the Loss Reason. */
			loss_reason_id?: number;
			/** Unique identifier of the Unqualify Reason. */
			unqualified_reason_id?: number;
			/** Unique identifier of a primary contact. */
			contact_id?: number;
			estimated_close_date?: string;
			/** User-provided win likelihood with value range 0-100. */
			customized_win_likelihood?: number;
			/** In order to modify, you need to supply the entire set. */
			tags?: Array<string>;
			/** See Custom Fields. */
			custom_fields?: Record<
				string,
				| (
						| string
						| number
						| boolean
						| Array<string>
						| {
								line1?: string;
								line2?: string;
								city?: string;
								postal_code?: string;
								state?: string;
								country?: string;
						  }
				  )
				| null
			>;
		};
	};
	'documents.download': {
		document_id: number;
	};
	'documents.get': {
		/** Unique identifier of the document. */
		id: number;
	};
	'documents.list': {
		/** Comma-separated list of names of the type of resource to search for. Possible values:"lead", "contact", "sales_account", "deal" */
		resource_type: string;
		/** Comma-separated list of unique identifiers of the resource to search for. */
		resource_id: string;
		/** Page number to start from. Page numbering starts at 1, and omitting the `page` parameter will return the first page. */
		page?: number;
		/** Number of records to return per page. The default limit is _25_ and the maximum number that can be returned at one time is _100_. */
		per_page?: number;
		/** A field to sort by. **Default** ordering is **ascending**. If you want to change the sort ordering to descending, append `:desc` to the field e.g. `sort_by=created_at:desc`. Possible values: "id", "created_at", "updated_at" */
		sort_by?: string;
		/** Comma-separated list of document IDs to be returned in a request. */
		ids?: string;
		/** Filename of the document. */
		name?: string;
	};
	'leadConversions.create': {
		data: {
			/** Unique identifier of the lead that is going to be converted. */
			lead_id: number;
			/** Unique identifier of the user that will be set as an owner of all objects created during conversion. If not provided, all these objects will be owned by the current lead's owner. */
			owner_id?: number;
			/** Indicates whether a deal should be created as a result of the conversion. Default is `true`. */
			create_deal?: boolean;
		};
	};
	'leadConversions.list': {
		/** Page number to start from. Page numbering starts at 1 and omitting the `page` parameter will result in returning the first page. The maximum requested page can be 50. */
		page?: number;
		/** Number of records to return on one page. The default limit is _25_ and the maximum size of page is _200_. */
		per_page?: number;
		/** Pagination token for an iteration over the records. It allows for fetching a set of subsequent data. */
		cursor?: string;
		/** Unique identifier of the lead that has been converted. */
		lead_id?: number;
		/** Unique identifier of the contact (individual) created as a result of the conversion. */
		individual_id?: number;
		/** Unique identifier of the contact (organization) created as a result of the conversion. */
		organization_id?: number;
		/** Unique identifier of the deal created as a result of the conversion. */
		deal_id?: number;
		/** Unique identifier of the user who converted the lead. */
		creator_id?: number;
	};
	'leadSources.create': {
		data: {
			/** **Must** be unique. */
			name: string;
			/** e.g. `lead` */
			resource_type?: 'lead' | 'contact' | 'deal';
		};
	};
	'leadSources.delete': {
		/** Unique identifier of the source. */
		id: number;
	};
	'leadSources.get': {
		/** Unique identifier of the source. */
		id: number;
	};
	'leadSources.list': {
		/** Page number to start from. Page numbering starts at 1, and omitting the `page` parameter will return the first page. */
		page?: number;
		/** Number of records to return per page. The default limit is _25_ and the maximum number that can be returned is _100_. */
		per_page?: number;
		/** A field to sort by. The **default** ordering is **ascending**. If you want to change the sort order to descending, append `:desc` to the field e.g. `sort_by=name:desc`. Possible values: `id`, `name`, `updated_at`, `created_at` */
		sort_by?: string;
		/** Comma-separated list of lead source IDs to be returned in a request. */
		ids?: string;
		/** Name of the source to search for. This parameter is used in a strict sense. */
		name?: string;
	};
	'leadSources.update': {
		/** Source ID. */
		id: number;
		data: {
			/** **Must** be unique. */
			name?: string;
			/** e.g. `lead` */
			resource_type?: 'lead' | 'contact' | 'deal';
		};
	};
	'leadUnqualifiedReasons.list': {
		/** Page number to start from. Page numbering starts at 1, and omitting the `page` parameter will return the first page. */
		page?: number;
		/** Number of records to return per page. The default limit is _25_ and the maximum number that can be returned is _100_. */
		per_page?: number;
	};
	'leads.create': {
		data: {
			/** Required only if a lead is an individual. `company_name` is empty. */
			last_name?: string;
			/** Required only if a lead is an organization. `last_name` is empty. */
			organization_name?: string;
			first_name?: string;
			/** Defaults to user's unique identifier the lead is created by. */
			owner_id?: number;
			status?: string;
			source_id?: number;
			unqualified_reason_id?: number;
			title?: string;
			description?: string;
			industry?: string;
			website?: string;
			email?: string;
			phone?: string;
			mobile?: string;
			fax?: string;
			twitter?: string;
			facebook?: string;
			linkedin?: string;
			skype?: string;
			address?: {
				line1?: string;
				line2?: string;
				city?: string;
				postal_code?: string;
				state?: string;
				country?: string;
			};
			/** Example: `["important"]` */
			tags?: Array<string>;
			/** Example: `{"known_via": "tom"}`. See Custom Fields. */
			custom_fields?: Record<
				string,
				| (
						| string
						| number
						| boolean
						| Array<string>
						| {
								line1?: string;
								line2?: string;
								city?: string;
								postal_code?: string;
								state?: string;
								country?: string;
						  }
				  )
				| null
			>;
		};
	};
	'leads.delete': {
		/** Unique identifier of the lead. */
		id: number;
	};
	'leads.get': {
		/** Unique identifier of the lead. */
		id: number;
	};
	'leads.list': {
		/** Page number to start from. Page numbering starts at 1 and omitting the `page` parameter will return the first page. */
		page?: number;
		/** Number of records to return per page. The default limit is _25_ and the maximum number that can be returned is _100_. */
		per_page?: number;
		/** A field to sort by. You can sort by filterable custom fields as well. Example: To sort by a custom field named "external_id", use `?sort_by=custom_fields:external_id`. Supported custom field types: Number, Single Line Text, Dropdown, Multi Select). The default ordering is ascending. If you want… */
		sort_by?: string;
		/** Comma-separated list of lead IDs to be returned in a request. */
		ids?: string;
		/** User ID. Returns all leads created by that user. */
		creator_id?: number;
		/** User ID. Returns all leads owned by that user. */
		owner_id?: number;
		/** Id of the Source. */
		source_id?: number;
		/** First name of the lead. */
		first_name?: string;
		/** Last name of the lead. */
		last_name?: string;
		/** Organization name of the lead. */
		organization_name?: string;
		/** Status of the lead. */
		status?: string;
		/** Email address of the lead. */
		email?: string;
		/** Phone number of the lead. */
		phone?: string;
		/** Mobile phone number of the lead. */
		mobile?: string;
		/** City name. */
		'address[city]'?: string;
		/** Zip or Postal code */
		'address[postal_code]'?: string;
		/** State/region name. */
		'address[state]'?: string;
		/** Country name. */
		'address[country]'?: string;
		/** Filterable custom field. Example: To find leads with a custom field named "external_id" with a value of "SKU01", use the following: `?custom_fields[external_id]=SKU01`. Supported custom field types: Number, Single Line Text, Dropdown, Multi Select. Custom fields must be defined and have a… */
		custom_fields?: Record<string, string>;
		/** Indicates how filters should be combine. `true` value, the default, uses AND logic. `false` value uses OR logic to combine filters. */
		inclusive?: boolean;
	};
	'leads.update': {
		/** Unique identifier of the lead. */
		id: number;
		data: {
			owner_id?: number;
			/** e.g.`Mark` */
			first_name?: string;
			/** e.g.`Johnson` */
			last_name?: string;
			/** e.g.`Design Services Company` */
			organization_name?: string;
			/** e.g.`Unqualified` */
			status?: string;
			source_id?: number;
			unqualified_reason_id?: number;
			/** e.g.`CEO` */
			title?: string;
			/** e.g.`I know him via Tom` */
			description?: string;
			/** e.g.`Design Services` */
			industry?: string;
			/** e.g.`www.designservices.com` */
			website?: string;
			/** e.g.`mark@designservices.com` */
			email?: string;
			/** e.g.`508-778-6516` */
			phone?: string;
			/** e.g.`508-778-6516` */
			mobile?: string;
			/** e.g.`+44-208-1234567` */
			fax?: string;
			/** e.g.`mjohnson` */
			twitter?: string;
			/** `mjohnson` */
			facebook?: string;
			/** e.g. `mjohnson` */
			linkedin?: string;
			/** e.g. `mjohnson` */
			skype?: string;
			address?: {
				line1?: string;
				line2?: string;
				city?: string;
				postal_code?: string;
				state?: string;
				country?: string;
			};
			/** To modify the list, you must supply the entire updated list. Example: `["important"]` */
			tags?: Array<string>;
			/** Example: `{"known_via": "tom"}`. See Custom Fields. */
			custom_fields?: Record<
				string,
				| (
						| string
						| number
						| boolean
						| Array<string>
						| {
								line1?: string;
								line2?: string;
								city?: string;
								postal_code?: string;
								state?: string;
								country?: string;
						  }
				  )
				| null
			>;
		};
	};
	'leads.upsert': {
		/** User ID. Returns all leads created by that user. */
		creator_id?: number;
		/** User ID. Returns all leads owned by that user. */
		owner_id?: number;
		/** Id of the Source. */
		source_id?: number;
		/** First name of the lead. */
		first_name?: string;
		/** Last name of the lead. */
		last_name?: string;
		/** Organization name of the lead. */
		organization_name?: string;
		/** Status of the lead. */
		status?: string;
		/** Email address of the lead. */
		email?: string;
		/** Phone number of the lead. */
		phone?: string;
		/** Mobile phone number of the lead. */
		mobile?: string;
		/** City name. */
		'address[city]'?: string;
		/** Zip or Postal code */
		'address[postal_code]'?: string;
		/** Country name. */
		'address[country]'?: string;
		/** Filter by the values of fields marked filterable in Sell. */
		custom_fields?: Record<string, string | number>;
		/** Indicates how filters should be combine. `true` value, the default, uses AND logic. `false` value uses OR logic to combine filters. */
		inclusive?: boolean;
		data: {
			owner_id?: number;
			/** e.g.`Mark` */
			first_name?: string;
			/** e.g.`Johnson` */
			last_name?: string;
			/** e.g.`Design Services Company` */
			organization_name?: string;
			/** e.g.`Unqualified` */
			status?: string;
			source_id?: number;
			unqualified_reason_id?: number;
			/** e.g.`CEO` */
			title?: string;
			/** e.g.`I know him via Tom` */
			description?: string;
			/** e.g.`Design Services` */
			industry?: string;
			/** e.g.`www.designservices.com` */
			website?: string;
			/** e.g.`mark@designservices.com` */
			email?: string;
			/** e.g.`508-778-6516` */
			phone?: string;
			/** e.g.`508-778-6516` */
			mobile?: string;
			/** e.g.`+44-208-1234567` */
			fax?: string;
			/** e.g.`mjohnson` */
			twitter?: string;
			/** `mjohnson` */
			facebook?: string;
			/** e.g. `mjohnson` */
			linkedin?: string;
			/** e.g. `mjohnson` */
			skype?: string;
			address?: {
				line1?: string;
				line2?: string;
				city?: string;
				postal_code?: string;
				state?: string;
				country?: string;
			};
			/** To modify the list, you must supply the entire updated list. Example: `["important"]` */
			tags?: Array<string>;
			/** Example: `{"known_via": "tom"}`. See Custom Fields. */
			custom_fields?: Record<
				string,
				| (
						| string
						| number
						| boolean
						| Array<string>
						| {
								line1?: string;
								line2?: string;
								city?: string;
								postal_code?: string;
								state?: string;
								country?: string;
						  }
				  )
				| null
			>;
		};
	};
	'lineItems.create': {
		/** Unique identifier for the order. */
		order_id: number;
		data: {
			/** Unique identifier for the product. */
			product_id: number;
			/** Value of one unit of the product. It is product’s price after applying markup equal to `variation`. */
			value?: number | string;
			/** Variation of the product's price for this line item. Value of 5 means that 5% markup is added. */
			variation?: number | string;
			/** Currency of the line item, specified in 3-character currency code (ISO4217) format. Used to choose price from product. */
			currency: string;
			/** Quantity of line item. */
			quantity?: number;
		};
	};
	'lineItems.delete': {
		/** Unique identifier of the order. */
		order_id: number;
		/** Unique identifier of the line item. */
		line_item_id: number;
	};
	'lineItems.get': {
		/** Unique identifier of the order. */
		order_id: number;
		/** Unique identifier of the line item. */
		line_item_id: number;
	};
	'lineItems.list': {
		/** Page number to start from. Page numbering starts at 1, and omitting the `page` parameter will return the first page. */
		page?: number;
		/** Number of records to return per page. Defaults to all records. */
		per_page?: number;
		/** A field to sort by. **Default** ordering is **ascending**. If you want to change the sort ordering to descending, append `:desc` to the field e.g. `sort_by=value:desc`. Possible values: `id`, `value`, `quantity`, `updated_at`, `created_at` */
		sort_by?: string;
		/** Comma-separated list of line item IDs to be returned in a request. */
		ids?: string;
		/** Quantity of line item. */
		quantity?: number;
		/** Value of line item. */
		value?: number | string;
		order_id: number;
	};
	'lineItems.update': {
		/** Unique identifier for the order. */
		order_id: number;
		/** Unique identifier for the line item. */
		line_item_id: number;
		data: {
			/** Value of one unit of the product, which is the product’s price after applying a markup equal to `variation`. */
			value?: number | string;
			/** Variation of the product's price for this line item. For example, a value of `5` means that 5% markup is added. */
			variation?: number | string;
			/** Currency of the line item, specified in a three-character currency code (ISO4217) format. Used to choose price from product. */
			currency: string;
			/** Quantity of line item. */
			quantity?: number;
			product_id?: number;
		};
	};
	'lossReasons.create': {
		data: {
			/** **Must** be unique. e.g. `Lack of communication` */
			name: string;
		};
	};
	'lossReasons.delete': {
		/** Unique identifier of the loss reason. */
		id: number;
	};
	'lossReasons.get': {
		/** Unique identifier of the loss reason. */
		id: number;
	};
	'lossReasons.list': {
		/** Page number to start from. Page numbering is 1-based and omitting `page` parameter will return the first page. */
		page?: number;
		/** Number of records to return per page. Default limit is _25_ and maximum number that can be returned is _100_. */
		per_page?: number;
		/** A field to sort by. **Default** ordering is **ascending**. If you want to change the sort ordering to descending, append `:desc` to the field e.g. `sort_by=name:desc`. Possible values: `id`, `name`, `updated_at`, `created_at` */
		sort_by?: string;
		/** Comma separated list of deal loss reasons unique identifiers to be returned in a request. */
		ids?: string;
		/** Name of the loss reason to search for. This parameter is used in a strict sense. */
		name?: string;
	};
	'lossReasons.update': {
		/** Unique identifier of the loss reason. */
		id: number;
		data: {
			/** **Must** be unique. */
			name?: string;
		};
	};
	'notes.create': {
		data: {
			/** e.g. `lead` */
			resource_type: 'lead' | 'contact' | 'deal';
			resource_id: number;
			/** e.g.`Highly important.` */
			content: string;
			is_important?: boolean;
			/** e.g. `"tags":["premium"]` */
			tags?: Array<string>;
			/** e.g. `"type":regular` */
			type?: string;
		};
	};
	'notes.delete': {
		/** Unique identifier of the note. */
		id: number;
	};
	'notes.get': {
		/** Unique identifier of the note. */
		id: number;
	};
	'notes.list': {
		/** Page number to start from. Page numbering starts at 1, and omitting the `page` parameter will return the first page. */
		page?: number;
		/** Number of records to return per page. The default limit is _25_ and the maximum number that can be returned at one time is _100_. */
		per_page?: number;
		/** A field to sort by. **Default** ordering is **ascending**. If you want to change the sort ordering to descending, append `:desc` to the field e.g. `sort_by=resource_type:desc`. Possible values, `resource_type`, `created_at`, `updated_at` */
		sort_by?: string;
		/** Comma-separated list of note IDs to be returned in a request. */
		ids?: string;
		/** Unique identifier of the user. Returns all notes created by the user. */
		creator_id?: number;
		/** A query string to search for. Performs a full text search on the `content` field. */
		q?: string;
		/** Name of the type of resource to search for. Possible values: `lead`, `contact`, `deal` */
		resource_type?:
			| 'lead'
			| 'contact'
			| 'deal'
			| 'leads'
			| 'contacts'
			| 'deals';
		/** Unique identifier of the resource to search for. */
		resource_id?: number;
	};
	'notes.update': {
		id: number;
		data: {
			/** e.g.`lead` */
			resource_type?: 'lead' | 'contact' | 'deal';
			/** e.g.`1` */
			resource_id?: number;
			/** e.g. `Highly important. Assign to Tom.`) */
			content?: string;
			is_important?: boolean;
			/** e.g. `["premium"]` */
			tags?: Array<string>;
			/** e.g. `regular` */
			type?: string;
		};
	};
	'orders.create': {
		data: {
			/** Order's Deal ID, e.g. `"deal_id": "12"` */
			deal_id: number;
			/** Overall discount on the order in percents, e.g. `e.g. "discount": "50"`, default: 0 */
			discount?: number;
		};
	};
	'orders.delete': {
		/** Unique id of the order. */
		id: number;
	};
	'orders.get': {
		/** Unique identifier of the order. */
		id: number;
	};
	'orders.list': {
		/** Page number to start from. Page numbering starts at 1, and omitting the `page` parameter will return the first page. e.g. `?page=2` */
		page?: number;
		/** Number of records to return per page. Defaults to `25`. Maximum is `500`. */
		per_page?: number;
		/** Comma-separated list of IDs to be returned in request. e.g. `?ids=1,2,3` */
		ids?: string;
		/** A field to sort by. Default ordering is **ascending**. If you want to change the sort ordering to descending, append `:desc` to the field e.g. `sort_by=value:desc`. */
		sort_by?: string;
		/** Id of the deal order is associated to. e.g. `?deal_id=12` */
		deal_id?: number;
	};
	'orders.update': {
		id: number;
		data: {
			/** Overall discount on the order in percents, e.g. `"discount": "25"` */
			discount: number;
		};
	};
	'pipelines.list': {
		/** Page number to start from. Page numbering starts at 1, and omitting the `page` parameter will return the first page. e.g. `?page=2` */
		page?: number;
		/** Number of records to return per page. Default limit is `25` and the maximum number that can be returned is `100`. e.g. `?per_page=20` */
		per_page?: number;
		/** Comma-separated list of IDs to be returned in request. e.g. `?ids=1,2,3` */
		ids?: string;
		/** Comma-separated list of fields to sort by. The sort criteria is applied in the order specified. The default ordering is ascending. If you want to change the sort ordering to descending, append `:desc` to the field e.g. `sort_by=name:desc`. Possible values: `id`, `name` */
		sort_by?: string;
		/** Name of the pipeline to search for. This parameter is used in a strict sense. e.g. `?name=Default%20Sales%20Pipeline` */
		name?: string;
		/** Parameter that determines whether to return disabled or enabled pipelines. e.g. `?disabled=false` */
		disabled?: string;
	};
	'products.create': {
		data: {
			/** e.g. `Enterprise Plan` */
			name: string;
			/** e.g. `enterprise-plan` */
			sku?: string;
			/** Description of the product. */
			description?: string;
			/** Whether the product is active. Defaults to true. */
			active?: boolean;
			/** e.g. `1000` */
			cost?: number | string;
			/** e.g. `EUR` */
			cost_currency?: string;
			/** Maximum discount on product. Accepts `0`-`100` (inclusive). Defaults to `0`. */
			max_discount?: number;
			/** Maximum markup on product. Minimum is `0`. Defaults to `0`. */
			max_markup?: number;
			/** e.g. `[{"amount": "1599.99", "currency": "USD"}, {"amount": "3599.99", "currency": "PLN"}]` */
			prices: Array<{
				amount: number | string;
				currency: string;
			}>;
		};
	};
	'products.delete': {
		/** Unique identifier for the product. */
		id: number;
	};
	'products.get': {
		/** Unique identifier for the product. */
		id: number;
	};
	'products.list': {
		/** Page number to start from. Page numbering starts at 1, and omitting the `page` parameter will return the first page. */
		page?: number;
		/** Number of records to return per page. Maximum is `500`. Defaults to `25`. */
		per_page?: number;
		/** A field to sort by. **Default** ordering is **ascending**. If you want to change the sort ordering to descending, append `:desc` to the field e.g. `sort_by=value:desc`. Possible values: `id`, `updated_at`, `created_at` */
		sort_by?: string;
		/** Comma-separated list of product IDs to be returned in a request. */
		ids?: string;
		/** Name of the product. */
		name?: string;
		/** SKU of the product. */
		sku?: string;
		/** Indicator of whether or not the product is active. */
		active?: boolean;
	};
	'products.update': {
		/** Unique identifier for the product. */
		id: number;
		data: {
			/** Name of the product. */
			name?: string;
			/** Description of the product. */
			description?: string;
			/** Stock Keeping Unit identification code. */
			sku?: string;
			/** Indicator of whether or not the product can be used in new line items. */
			active?: boolean;
			/** Maximum discount that can be applied to the product in percents. */
			max_discount?: number;
			/** Maximum markup that can be applied to the product in percents. */
			max_markup?: number;
			/** Cost of the product. */
			cost?: number | string;
			/** Currency of the product cost, specified in 3-character currency code (ISO4217) format. */
			cost_currency?: string;
			/** Array specifying products prices in different currencies. e.g. `[{"currency": "USD", "amount": "1599.99"}, {"currency": "PLN", "amount": "3599.99"}]` */
			prices?: Array<{
				amount: number | string;
				currency: string;
			}>;
		};
	};
	'sequenceEnrollments.create': {
		data: {
			/** Unique identifier of Sequence that resource should be enrolled to */
			sequence_id: number;
			/** Type of the resource, a sequence should be started for. Possible values, `lead`, `contact` */
			resource_type: 'lead' | 'contact' | 'deal';
			/** Unique identifier of resource that sequence should be started for */
			resource_id: number;
			/** Unique identifier of the user on whose behalf sequence should be executed. This user will be emails sender and for that person tasks will be created. */
			actor_id?: number;
		};
	};
	'sequenceEnrollments.finishForResource': {
		data: {
			/** Unique identifier of the resource, to finish the sequences for. */
			resource_id?: number;
			/** Type of the resource, to finish the sequences for. Possible values: `lead`, `contact` */
			resource_type?: 'lead' | 'contact';
			/** Optional array with IDs of sequences to finish. If is empty or skipped then all ongoing sequences will be finished. */
			sequence_ids?: Array<number> | null;
		};
	};
	'sequenceEnrollments.get': {
		/** Unique identifier of the enrollment. */
		id: number;
	};
	'sequenceEnrollments.list': {
		/** Page number to start from. Page numbering starts at 1, and omitting the `page` parameter will return the first page. */
		page?: number;
		/** Number of records to return per page. Default limit is _25_ and the maximum number that can be returned is _100_. */
		per_page?: number;
		/** Comma-separated list of enrollment identifiers to be returned in a request. */
		ids?: string;
		/** Comma-separated list of resource ids */
		resource_ids?: string;
		/** Type of resources in "resource_ids" parameter. Possible values: `lead`, `contact` */
		resource_type?: 'lead' | 'contact';
	};
	'sequenceEnrollments.update': {
		/** Unique identifier of enrollment */
		id: number;
		data: {
			/** State of the sequence. Used to resume blocked sequence and finish active sequence in PUT request. Possible values:`active`, `finished` */
			state?: string;
		};
	};
	'sequences.list': {
		/** Page number to start from. Page numbering starts at 1, and omitting the `page` parameter will return the first page. e.g. `?page=2` */
		page?: number;
		/** Number of records to return per page. Default limit is `25` and the maximum number that can be returned is `100`. e.g. `?per_page=20` */
		per_page?: number;
		/** Comma-separated list of IDs to be returned in request. e.g. `?ids=1,2,3` */
		ids?: string;
		/** Sequence’s name substring. All matching sequence will be returned. e.g. `?name=1` */
		name?: string | number;
	};
	'stages.list': {
		/** The unique identifier of the pipeline that contains this stage. */
		pipeline_id?: number;
		/** The page number to start from. Page numbering starts at 1, and omitting the `page` parameter will return the first page. */
		page?: number;
		/** The number of records to return per page. The default limit is _25_ and the maximum number that can be returned is _100_. */
		per_page?: number;
		/** Comma-separated list of fields to sort by. The sort criteria is applied in the order specified. The **default** ordering is **ascending**. If you want to change the sort ordering to descending, append `:desc` to the field e.g. `sort_by=position:desc`. Possible values: `pipeline_id`, `id`,… */
		sort_by?: string;
		/** Comma-separated list of stage IDs to be returned in a request. */
		ids?: string;
		/** Name of the stage you're searching for. This parameter is used in a strict sense. */
		name?: string;
		/** Parameter that determines whether to return active or inactive stages. */
		active?: boolean;
	};
	'tags.create': {
		data: {
			/** **Must** be unique within the scope of the `resource_type`. */
			name: string;
			/** e.g. `"resource_type": "contact"` */
			resource_type: 'lead' | 'contact' | 'deal';
		};
	};
	'tags.delete': {
		/** Unique identifier of the tag. */
		id: number;
	};
	'tags.get': {
		/** Unique identifier of the tag. */
		id: number;
	};
	'tags.list': {
		/** Page number to start from. Page numbering starts at 1, and omitting the `page` parameter will return the first page. */
		page?: number;
		/** Number of records to return per page. The default limit is _25_ and the maximum number that can be returned is _100_. */
		per_page?: number;
		/** A field to sort by. The **default** order is **ascending**. If you want to change the sort order to descending, append `:desc` to the field e.g. `sort_by=name:desc`. Possible values: `name`, `updated_at`, `created_at` */
		sort_by?: string;
		/** Comma-separated list of deal tag IDs to be returned in a request. */
		ids?: string;
		/** User ID. Returns all tags created by that user. */
		creator_id?: number;
		/** Name of the tag to search for. This parameter is used in a strict sense. */
		name?: string;
		/** Type name of resource to search for. Possible values: `lead`, `contact`, `deal` */
		resource_type?: 'lead' | 'contact' | 'deal';
	};
	'tags.update': {
		/** Unique identifier of the tag. */
		id: number;
		data: {
			/** **Must** be unique within the scope of the `resource_type`. */
			name?: string;
			/** e.g. `contact` */
			resource_type?: 'lead' | 'contact' | 'deal';
		};
	};
	'tasks.create': {
		data: {
			/** e.g. `Contact Tom` */
			content: string;
			/** e.g. `2014-09-27T16:32:56Z` */
			due_date?: string;
			/** Defaults to the unique identifier of the user who created the task. */
			owner_id?: number;
			/** e.g. `lead` */
			resource_type?: 'lead' | 'contact' | 'deal';
			/** e.g. `1` */
			resource_id?: number;
			/** e.g. `true` */
			completed?: boolean;
			/** e.g. `2014-09-26T15:32:56Z` */
			remind_at?: string;
		};
	};
	'tasks.delete': {
		/** Unique identifier of the task. */
		id: number;
	};
	'tasks.get': {
		/** Unique identifier of the task. */
		id: number;
	};
	'tasks.list': {
		/** Page number to start from. Page numbering starts at 1 and omitting the `page` parameter will return the first page. */
		page?: number;
		/** Number of records to return per page. The default limit is _25_ and the maximum number that can be returned is _100_. */
		per_page?: number;
		/** A field to sort by. The **default** ordering is **ascending**. If you want to change the sort order to descending, append `:desc` to the field e.g. `sort_by=resource_type:desc`. Possible values: `resource_type`, `completed_at`, `due_date`, `created_at`, `updated_at` */
		sort_by?: string;
		/** Comma-separated list of task IDs to be returned in a request. */
		ids?: string;
		/** Unique identifier of the user. Returns all tasks created by the user. */
		creator_id?: number;
		/** Unique identifier of the user. Returns all tasks owned by the user. */
		owner_id?: number;
		/** A query string to search for. Performs a full text search on the `content` field. */
		q?: string;
		/** Type of tasks to search for. Possible values: `floating`, `related` */
		type?: string;
		/** Name of the resource type to search for. Possible values: `lead`, `contact`, `deal` */
		resource_type?:
			| 'lead'
			| 'contact'
			| 'deal'
			| 'leads'
			| 'contacts'
			| 'deals';
		/** Unique identifier of the resource that you're searching for. */
		resource_id?: number;
		/** Indicates whether the query will return tasks that are completed or not. */
		completed?: boolean;
		/** Indicates whether the query will return tasks where the `due_date` parameter has been passed or not. */
		overdue?: boolean;
		/** Indicates whether the query will return tasks with reminders or without reminders. */
		remind?: boolean;
	};
	'tasks.update': {
		/** Unique identifier of the task. */
		id: number;
		data: {
			/** e.g. `Contact Tom` */
			content?: string;
			/** e.g. `2014-09-27T16:32:56Z` */
			due_date?: string;
			/** e.g. `1` */
			owner_id?: number;
			/** e.g. `lead` */
			resource_type?: 'lead' | 'contact' | 'deal';
			/** e.g. `1` */
			resource_id?: number;
			/** `true` */
			completed?: boolean;
			/** e.g. `2014-09-29T15:32:56Z` */
			remind_at?: string;
		};
	};
	'textMessages.get': {
		/** Unique identifier of the text message. */
		id: number;
	};
	'textMessages.list': {
		/** Page number to start from. Page numbering starts at 1 and omitting the `page` parameter will return the first page. Maximum page that can be returned is _1000_. */
		page?: number;
		/** Number of records to return per page. The default limit is _25_ and the maximum number that can be returned is _100_. */
		per_page?: number;
		/** Comma-separated list of text message IDs to be returned in request. */
		ids?: string;
		/** Name of the type of a resource text messages are attached to. Requires also `resource_id` to be specified. Possible values: `lead`, `contact` */
		resource_type?: 'lead' | 'contact';
		/** Unique identifier of a resource text messages are attached to. Requires also resource_type to be specified */
		resource_id?: number;
		/** A field to sort by. Default ordering is descending. If you want to change the sort ordering to ascending, append `:asc` to the field e.g. `sort_by=id:desc`. Possible values: `id` */
		sort_by?: string;
	};
	'users.get': {
		id: number;
	};
	'users.getCurrent': Record<string, never>;
	'users.list': {
		/** Page number to start from. Page numbering starts at 1, and omitting the `page` parameter will return the first page. */
		page?: number;
		/** Number of records to return per page. The default limit is _25_, and the maximum number that can be returned is _100_. */
		per_page?: number;
		/** A field to sort by. The **default** order is **ascending**. If you want to change the sort order to descending, append `:desc` to the field e.g. `sort_by=name:desc`. Possible values: `id`, `name`, `created_at`, `updated_at` */
		sort_by?: string;
		/** Comma-separated list of user IDs to be returned in a request. */
		ids?: string;
		/** Name of the user. This parameter is used in a strict sense. */
		name?: string;
		/** Email of the user. This parameter is used in a strict sense. */
		email?: string;
		/** Role of user to search for. Possible values: `user`, `admin` */
		role?: string;
		/** The unique identifier of the role. */
		role_id?: number;
		/** Status of user accounts to search for. Possible values: `active`, `inactive` */
		status?: string;
		/** Indicator whether to return only confirmed user accounts or not. */
		confirmed?: boolean;
		/** Comma-separated list of Zendesk user IDs. If your Sell account is linked to a Zendesk account, the user will have a Zendesk user ID. */
		zendesk_user_ids?: string;
		/** The user can be either a person (an agent) or an integration (an internal system user). Possible values: `person`, `integration` */
		identity_type?: string;
	};
	'visitOutcomes.list': { page?: number; per_page?: number };
	'visits.list': {
		page?: number;
		per_page?: number;
		sort_by?:
			| 'id'
			| 'id:asc'
			| 'id:desc'
			| 'visited_at'
			| 'visited_at:asc'
			| 'visited_at:desc';
		outcome_id?: number;
		creator_id?: number;
		resource_type?: 'lead' | 'contact';
		resource_id?: number;
		rep_location_verification_status?:
			| 'verified'
			| 'resource_location_too_far'
			| 'location_unknown'
			| 'location_services_disabled';
	};
};

export type ZendeskSellOperationOutputs = {
	'account.get': {
		data?: {
			created_at?: string | null;
			currency?: string | null;
			id?: number | null;
			name?: string | null;
			phone?: string | null;
			subdomain?: string | null;
			time_format?: string | null;
			timezone?: string | null;
			updated_at?: string | null;
		} | null;
		meta?: {
			type?: string | null;
		} | null;
	};
	'associatedContacts.create': {
		data?: {
			contact_id?: number | null;
			created_at?: string | null;
			role?: string | null;
			updated_at?: string | null;
		} | null;
		meta?: {
			type?: string | null;
		} | null;
	};
	'associatedContacts.delete': ZendeskSellJsonValue;
	'associatedContacts.list': {
		items?: Array<{
			data?: {
				contact_id?: number | null;
				created_at?: string | null;
				role?: string | null;
				updated_at?: string | null;
			} | null;
			meta?: {
				type?: string | null;
			} | null;
		}> | null;
		meta?: {
			count?: number | null;
			links?: {
				self?: string | null;
				next?: string | null;
			} | null;
			type?: string | null;
		} | null;
	};
	'callOutcomes.list': {
		items?: Array<{
			data?: {
				id?: number | null;
				creator_id?: number | null;
				created_at?: string | null;
				name?: string | null;
				updated_at?: string | null;
			} | null;
			meta?: {
				type?: string | null;
			} | null;
		}> | null;
		meta?: {
			count?: number | null;
			links?: {
				self?: string | null;
				next?: string | null;
			} | null;
			type?: string | null;
		} | null;
	};
	'calls.create': {
		data?: {
			associated_deal_ids?: Array<number> | null;
			duration?: number | null;
			external_id?: string | null;
			id?: number | null;
			incoming?: boolean | null;
			made_at?: string | null;
			missed?: boolean | null;
			outcome_id?: number | null;
			phone_number?: string | null;
			resource_id?: number | null;
			resource_type?: string | null;
			summary?: string | null;
			updated_at?: string | null;
			user_id?: number | null;
		} | null;
		meta?: {
			type?: string | null;
		} | null;
	};
	'calls.delete': ZendeskSellJsonValue;
	'calls.downloadRecording': FileOutput;
	'calls.get': {
		data?: {
			associated_deal_ids?: Array<number> | null;
			duration?: number | null;
			external_id?: string | null;
			id?: number | null;
			incoming?: boolean | null;
			made_at?: string | null;
			missed?: boolean | null;
			outcome_id?: number | null;
			phone_number?: string | null;
			resource_id?: number | null;
			resource_type?: string | null;
			summary?: string | null;
			updated_at?: string | null;
			user_id?: number | null;
		} | null;
		meta?: {
			type?: string | null;
		} | null;
	};
	'calls.list': {
		items?: Array<{
			data?: {
				associated_deal_ids?: Array<number> | null;
				duration?: number | null;
				external_id?: string | null;
				id?: number | null;
				incoming?: boolean | null;
				made_at?: string | null;
				missed?: boolean | null;
				outcome_id?: number | null;
				phone_number?: string | null;
				resource_id?: number | null;
				resource_type?: string | null;
				summary?: string | null;
				updated_at?: string | null;
				user_id?: number | null;
			} | null;
			meta?: {
				type?: string | null;
			} | null;
		}> | null;
		meta?: {
			count?: number | null;
			links?: {
				self?: string | null;
				next?: string | null;
			} | null;
			type?: string | null;
		} | null;
	};
	'calls.update': {
		data?: {
			associated_deal_ids?: Array<number> | null;
			duration?: number | null;
			id?: number | null;
			incoming?: boolean | null;
			made_at?: string | null;
			missed?: boolean | null;
			outcome_id?: number | null;
			phone_number?: string | null;
			resource_id?: number | null;
			resource_type?: string | null;
			summary?: string | null;
			updated_at?: string | null;
			user_id?: number | null;
		} | null;
		meta?: {
			type?: string | null;
		} | null;
	};
	'collaborations.create': {
		data?: {
			collaborator_id?: number | null;
			created_at?: string | null;
			creator_id?: number | null;
			id?: number | null;
			resource_id?: number | null;
			resource_type?: string | null;
			updated_at?: string | null;
		} | null;
		meta?: {
			type?: string | null;
		} | null;
	};
	'collaborations.delete': ZendeskSellJsonValue;
	'collaborations.get': {
		data?: {
			collaborator_id?: number | null;
			created_at?: string | null;
			creator_id?: number | null;
			id?: number | null;
			resource_id?: number | null;
			resource_type?: string | null;
			updated_at?: string | null;
		} | null;
		meta?: {
			type?: string | null;
		} | null;
	};
	'collaborations.list': {
		items?: Array<{
			data?: {
				collaborator_id?: number | null;
				created_at?: string | null;
				creator_id?: number | null;
				id?: number | null;
				resource_id?: number | null;
				resource_type?: string | null;
				updated_at?: string | null;
			} | null;
			meta?: {
				type?: string | null;
			} | null;
		}> | null;
		meta?: {
			count?: number | null;
			links?: {
				self?: string | null;
				next?: string | null;
			} | null;
			type?: string | null;
		} | null;
	};
	'contacts.create': {
		data?: {
			address?: {
				city?: string | null;
				country?: string | null;
				line1?: string | null;
				postal_code?: string | null;
				state?: string | null;
			} | null;
			billing_address?: ZendeskSellJsonValue | null;
			contact_id?: number | null;
			created_at?: string | null;
			creator_id?: number | null;
			customer_status?: string | null;
			description?: string | null;
			email?: string | null;
			facebook?: string | null;
			fax?: string | null;
			first_name?: string | null;
			id?: number | null;
			industry?: string | null;
			is_organization?: boolean | null;
			last_name?: string | null;
			linkedin?: string | null;
			mobile?: string | null;
			name?: string | null;
			owner_id?: number | null;
			parent_organization_id?: ZendeskSellJsonValue | null;
			phone?: string | null;
			prospect_status?: string | null;
			shipping_address?: ZendeskSellJsonValue | null;
			skype?: string | null;
			title?: string | null;
			twitter?: string | null;
			updated_at?: string | null;
			website?: string | null;
		} | null;
		meta?: {
			type?: string | null;
		} | null;
	};
	'contacts.delete': ZendeskSellJsonValue;
	'contacts.get': {
		data?: {
			address?: {
				city?: string | null;
				country?: string | null;
				line1?: string | null;
				postal_code?: string | null;
				state?: string | null;
			} | null;
			billing_address?: ZendeskSellJsonValue | null;
			contact_id?: number | null;
			created_at?: string | null;
			creator_id?: number | null;
			customer_status?: string | null;
			description?: string | null;
			email?: string | null;
			facebook?: string | null;
			fax?: string | null;
			first_name?: string | null;
			id?: number | null;
			industry?: string | null;
			is_organization?: boolean | null;
			last_name?: string | null;
			linkedin?: string | null;
			mobile?: string | null;
			name?: string | null;
			owner_id?: number | null;
			parent_organization_id?: ZendeskSellJsonValue | null;
			phone?: string | null;
			prospect_status?: string | null;
			shipping_address?: ZendeskSellJsonValue | null;
			skype?: string | null;
			title?: string | null;
			twitter?: string | null;
			updated_at?: string | null;
			website?: string | null;
		} | null;
		meta?: {
			type?: string | null;
		} | null;
	};
	'contacts.list': {
		items?: Array<{
			data?: {
				address?: {
					city?: string | null;
					country?: string | null;
					line1?: string | null;
					postal_code?: string | null;
					state?: string | null;
				} | null;
				billing_address?: ZendeskSellJsonValue | null;
				contact_id?: number | null;
				created_at?: string | null;
				creator_id?: number | null;
				custom_fields?: {
					known_via?: string | null;
				} | null;
				customer_status?: string | null;
				description?: string | null;
				email?: string | null;
				facebook?: string | null;
				fax?: string | null;
				first_name?: string | null;
				id?: number | null;
				industry?: string | null;
				is_organization?: boolean | null;
				last_name?: string | null;
				linkedin?: string | null;
				mobile?: string | null;
				name?: string | null;
				owner_id?: number | null;
				parent_organization_id?: number | null;
				phone?: string | null;
				prospect_status?: string | null;
				shipping_address?: ZendeskSellJsonValue | null;
				skype?: string | null;
				tags?: Array<string> | null;
				title?: string | null;
				twitter?: string | null;
				updated_at?: string | null;
				website?: string | null;
			} | null;
			meta?: {
				type?: string | null;
			} | null;
		}> | null;
		meta?: {
			count?: number | null;
			links?: {
				self?: string | null;
				next?: string | null;
			} | null;
			type?: string | null;
		} | null;
	};
	'contacts.update': {
		data?: {
			address?: {
				city?: string | null;
				country?: string | null;
				line1?: string | null;
				postal_code?: string | null;
				state?: string | null;
			} | null;
			billing_address?: {
				city?: string | null;
				country?: string | null;
				line1?: string | null;
				postal_code?: string | null;
				state?: string | null;
			} | null;
			contact_id?: number | null;
			created_at?: string | null;
			creator_id?: number | null;
			custom_fields?: {
				referral_website?: string | null;
			} | null;
			customer_status?: string | null;
			description?: string | null;
			email?: string | null;
			facebook?: string | null;
			fax?: string | null;
			first_name?: string | null;
			id?: number | null;
			industry?: string | null;
			is_organization?: boolean | null;
			last_name?: string | null;
			linkedin?: string | null;
			mobile?: string | null;
			name?: string | null;
			owner_id?: number | null;
			parent_organization_id?: ZendeskSellJsonValue | null;
			phone?: string | null;
			prospect_status?: string | null;
			shipping_address?: {
				city?: ZendeskSellJsonValue | null;
				country?: ZendeskSellJsonValue | null;
				line1?: ZendeskSellJsonValue | null;
				postal_code?: ZendeskSellJsonValue | null;
				state?: ZendeskSellJsonValue | null;
			} | null;
			skype?: string | null;
			tags?: Array<string> | null;
			title?: string | null;
			twitter?: string | null;
			updated_at?: string | null;
			website?: string | null;
		} | null;
		meta?: {
			type?: string | null;
		} | null;
	};
	'contacts.upsert': {
		data?: {
			address?: {
				city?: string | null;
				country?: string | null;
				line1?: string | null;
				postal_code?: string | null;
				state?: string | null;
			} | null;
			billing_address?: ZendeskSellJsonValue | null;
			contact_id?: number | null;
			created_at?: string | null;
			creator_id?: number | null;
			custom_fields?: {
				external_id?: string | null;
				referral_website?: string | null;
			} | null;
			customer_status?: string | null;
			description?: string | null;
			email?: string | null;
			facebook?: string | null;
			fax?: string | null;
			first_name?: string | null;
			id?: number | null;
			industry?: string | null;
			is_organization?: boolean | null;
			last_name?: string | null;
			linkedin?: string | null;
			mobile?: string | null;
			name?: string | null;
			owner_id?: number | null;
			parent_organization_id?: ZendeskSellJsonValue | null;
			phone?: string | null;
			prospect_status?: string | null;
			shipping_address?: ZendeskSellJsonValue | null;
			skype?: string | null;
			tags?: Array<string> | null;
			title?: string | null;
			twitter?: string | null;
			updated_at?: string | null;
			website?: string | null;
		} | null;
		meta?: {
			type?: string | null;
		} | null;
	};
	'customFields.list': {
		items?: Array<{
			data?: {
				choices?: Array<{
					id?: number | null;
					name?: string | null;
				}> | null;
				created_at?: string | null;
				for_contact?: boolean | null;
				for_organisation?: boolean | null;
				id?: number | null;
				name?: string | null;
				type?: string | null;
				updated_at?: string | null;
			} | null;
			meta?: {
				type?: string | null;
			} | null;
		}> | null;
		meta?: {
			count?: number | null;
			links?: {
				next?: string | null;
			} | null;
			type?: string | null;
		} | null;
	};
	'dealSources.create': {
		data?: {
			created_at?: string | null;
			creator_id?: number | null;
			id?: number | null;
			name?: string | null;
			resource_type?: string | null;
			updated_at?: string | null;
		} | null;
		meta?: {
			type?: string | null;
		} | null;
	};
	'dealSources.delete': ZendeskSellJsonValue;
	'dealSources.get': {
		data?: {
			created_at?: string | null;
			creator_id?: number | null;
			id?: number | null;
			name?: string | null;
			resource_type?: string | null;
			updated_at?: string | null;
		} | null;
		meta?: {
			type?: string | null;
		} | null;
	};
	'dealSources.list': {
		items?: Array<{
			data?: {
				created_at?: string | null;
				creator_id?: number | null;
				id?: number | null;
				name?: string | null;
				resource_type?: string | null;
				updated_at?: string | null;
			} | null;
			meta?: {
				type?: string | null;
			} | null;
		}> | null;
		meta?: {
			count?: number | null;
			links?: {
				self?: string | null;
				next?: string | null;
			} | null;
			type?: string | null;
		} | null;
	};
	'dealSources.update': {
		data?: {
			created_at?: string | null;
			creator_id?: number | null;
			id?: number | null;
			name?: string | null;
			resource_type?: string | null;
			updated_at?: string | null;
		} | null;
		meta?: {
			type?: string | null;
		} | null;
	};
	'dealUnqualifiedReasons.create': {
		data?: {
			created_at?: string | null;
			creator_id?: number | null;
			id?: number | null;
			name?: string | null;
			updated_at?: string | null;
		} | null;
		meta?: {
			type?: string | null;
		} | null;
	};
	'dealUnqualifiedReasons.delete': ZendeskSellJsonValue;
	'dealUnqualifiedReasons.get': {
		data?: {
			created_at?: string | null;
			creator_id?: number | null;
			id?: number | null;
			name?: string | null;
			updated_at?: string | null;
		} | null;
		meta?: {
			type?: string | null;
		} | null;
	};
	'dealUnqualifiedReasons.list': {
		items?: Array<{
			data?: {
				created_at?: string | null;
				creator_id?: number | null;
				id?: number | null;
				name?: string | null;
				updated_at?: string | null;
			} | null;
			meta?: {
				type?: string | null;
			} | null;
		}> | null;
		meta?: {
			count?: number | null;
			links?: {
				self?: string | null;
				next?: string | null;
			} | null;
			type?: string | null;
		} | null;
	};
	'dealUnqualifiedReasons.update': {
		data?: {
			created_at?: string | null;
			creator_id?: number | null;
			id?: number | null;
			name?: string | null;
			updated_at?: string | null;
		} | null;
		meta?: {
			type?: string | null;
		} | null;
	};
	'deals.create': {
		data?: {
			contact_id?: number | null;
			created_at?: string | null;
			creator_id?: number | null;
			currency?: string | null;
			custom_fields?: {
				website?: string | null;
			} | null;
			dropbox_email?: string | null;
			estimated_close_date?: ZendeskSellJsonValue | null;
			hot?: boolean | null;
			id?: number | null;
			last_activity_at?: string | null;
			last_stage_change_at?: string | null;
			last_stage_change_by_id?: number | null;
			loss_reason_id?: ZendeskSellJsonValue | null;
			name?: string | null;
			organization_id?: number | null;
			owner_id?: number | null;
			source_id?: number | null;
			stage_id?: number | null;
			tags?: Array<string> | null;
			unqualified_reason_id?: ZendeskSellJsonValue | null;
			updated_at?: string | null;
			value?: string | null;
		} | null;
		meta?: {
			type?: string | null;
		} | null;
	};
	'deals.delete': ZendeskSellJsonValue;
	'deals.get': {
		data?: {
			contact_id?: number | null;
			created_at?: string | null;
			creator_id?: number | null;
			currency?: string | null;
			custom_fields?: {
				website?: string | null;
			} | null;
			dropbox_email?: string | null;
			estimated_close_date?: ZendeskSellJsonValue | null;
			hot?: boolean | null;
			id?: number | null;
			last_activity_at?: string | null;
			last_stage_change_at?: string | null;
			last_stage_change_by_id?: number | null;
			loss_reason_id?: ZendeskSellJsonValue | null;
			name?: string | null;
			organization_id?: number | null;
			owner_id?: number | null;
			source_id?: number | null;
			stage_id?: number | null;
			tags?: Array<string> | null;
			unqualified_reason_id?: ZendeskSellJsonValue | null;
			updated_at?: string | null;
			value?: string | null;
		} | null;
		meta?: {
			type?: string | null;
		} | null;
	};
	'deals.list': {
		items?: Array<{
			data?: {
				contact_id?: number | null;
				created_at?: string | null;
				creator_id?: number | null;
				currency?: string | null;
				custom_fields?: {
					website?: string | null;
				} | null;
				customized_win_likelihood?: number | null;
				dropbox_email?: string | null;
				estimated_close_date?: ZendeskSellJsonValue | null;
				hot?: boolean | null;
				id?: number | null;
				last_activity_at?: string | null;
				last_stage_change_at?: string | null;
				last_stage_change_by_id?: number | null;
				loss_reason_id?: ZendeskSellJsonValue | null;
				name?: string | null;
				organization_id?: number | null;
				owner_id?: number | null;
				source_id?: number | null;
				stage_id?: number | null;
				tags?: Array<string> | null;
				unqualified_reason_id?: ZendeskSellJsonValue | null;
				updated_at?: string | null;
				value?: string | null;
			} | null;
			meta?: {
				type?: string | null;
			} | null;
		}> | null;
		meta?: {
			count?: number | null;
			links?: {
				self?: string | null;
				next?: string | null;
			} | null;
			type?: string | null;
		} | null;
	};
	'deals.update': {
		data?: {
			contact_id?: number | null;
			created_at?: string | null;
			creator_id?: number | null;
			currency?: string | null;
			custom_fields?: {
				website?: string | null;
			} | null;
			customized_win_likelihood?: number | null;
			dropbox_email?: string | null;
			estimated_close_date?: ZendeskSellJsonValue | null;
			hot?: boolean | null;
			id?: number | null;
			last_activity_at?: string | null;
			last_stage_change_at?: string | null;
			last_stage_change_by_id?: number | null;
			loss_reason_id?: ZendeskSellJsonValue | null;
			name?: string | null;
			organization_id?: number | null;
			owner_id?: number | null;
			source_id?: number | null;
			stage_id?: number | null;
			tags?: Array<string> | null;
			unqualified_reason_id?: ZendeskSellJsonValue | null;
			updated_at?: string | null;
			value?: string | null;
		} | null;
		meta?: {
			type?: string | null;
		} | null;
	};
	'deals.upsert': {
		data?: {
			contact_id?: number | null;
			created_at?: string | null;
			creator_id?: number | null;
			currency?: string | null;
			custom_fields?: {
				external_id?: string | null;
				website?: string | null;
			} | null;
			customized_win_likelihood?: number | null;
			dropbox_email?: string | null;
			estimated_close_date?: ZendeskSellJsonValue | null;
			hot?: boolean | null;
			id?: number | null;
			last_activity_at?: string | null;
			last_stage_change_at?: string | null;
			last_stage_change_by_id?: number | null;
			loss_reason_id?: ZendeskSellJsonValue | null;
			name?: string | null;
			organization_id?: number | null;
			owner_id?: number | null;
			source_id?: number | null;
			stage_id?: number | null;
			tags?: Array<string> | null;
			unqualified_reason_id?: ZendeskSellJsonValue | null;
			updated_at?: string | null;
			value?: string | null;
		} | null;
		meta?: {
			type?: string | null;
		} | null;
	};
	'documents.download': FileOutput;
	'documents.get': {
		data?: {
			content_type?: string | null;
			created_at?: string | null;
			creator_id?: number | null;
			id?: number | null;
			name?: string | null;
			resource_id?: number | null;
			resource_type?: string | null;
			size?: number | null;
			updated_at?: string | null;
		} | null;
		meta?: {
			type?: string | null;
		} | null;
	};
	'documents.list': {
		items?: Array<{
			data?: {
				content_type?: string | null;
				created_at?: string | null;
				creator_id?: number | null;
				id?: number | null;
				name?: string | null;
				resource_id?: number | null;
				resource_type?: string | null;
				size?: number | null;
				updated_at?: string | null;
			} | null;
			meta?: {
				type?: string | null;
			} | null;
		}> | null;
		meta?: {
			count?: number | null;
			links?: {
				self?: string | null;
				next?: string | null;
			} | null;
			type?: string | null;
		} | null;
	};
	'leadConversions.create': {
		data?: {
			created_at?: string | null;
			creator_id?: number | null;
			deal_id?: ZendeskSellJsonValue | null;
			id?: number | null;
			individual_id?: number | null;
			lead_id?: number | null;
			organization_id?: number | null;
		} | null;
		meta?: {
			links?: {
				deal?: ZendeskSellJsonValue | null;
				individual?: string | null;
				organization?: string | null;
			} | null;
			type?: string | null;
		} | null;
	};
	'leadConversions.list': {
		items?: Array<{
			data?: {
				created_at?: string | null;
				creator_id?: number | null;
				deal_id?: number | null;
				id?: number | null;
				individual_id?: number | null;
				lead_id?: number | null;
				organization_id?: number | null;
			} | null;
			meta?: {
				links?: {
					deal?: string | null;
					individual?: string | null;
					organization?: string | null;
				} | null;
				type?: string | null;
			} | null;
		}> | null;
		meta?: {
			count?: number | null;
			links?: {
				next_page?: string | null;
				next?: string | null;
			} | null;
			type?: string | null;
		} | null;
	};
	'leadSources.create': {
		data?: {
			created_at?: string | null;
			creator_id?: number | null;
			id?: number | null;
			name?: string | null;
			resource_type?: string | null;
			updated_at?: string | null;
		} | null;
		meta?: {
			type?: string | null;
		} | null;
	};
	'leadSources.delete': ZendeskSellJsonValue;
	'leadSources.get': {
		data?: {
			created_at?: string | null;
			creator_id?: number | null;
			id?: number | null;
			name?: string | null;
			resource_type?: string | null;
			updated_at?: string | null;
		} | null;
		meta?: {
			type?: string | null;
		} | null;
	};
	'leadSources.list': {
		items?: Array<{
			data?: {
				created_at?: string | null;
				creator_id?: number | null;
				id?: number | null;
				name?: string | null;
				resource_type?: string | null;
				updated_at?: string | null;
			} | null;
			meta?: {
				type?: string | null;
			} | null;
		}> | null;
		meta?: {
			count?: number | null;
			links?: {
				self?: string | null;
				next?: string | null;
			} | null;
			type?: string | null;
		} | null;
	};
	'leadSources.update': {
		data?: {
			created_at?: string | null;
			creator_id?: number | null;
			id?: number | null;
			name?: string | null;
			resource_type?: string | null;
			updated_at?: string | null;
		} | null;
		meta?: {
			type?: string | null;
		} | null;
	};
	'leadUnqualifiedReasons.list': {
		items?: Array<{
			data?: {
				created_at?: string | null;
				creator_id?: number | null;
				id?: number | null;
				name?: string | null;
				updated_at?: string | null;
			} | null;
			meta?: {
				type?: string | null;
			} | null;
		}> | null;
		meta?: {
			count?: number | null;
			links?: {
				self?: string | null;
				next?: string | null;
			} | null;
			type?: string | null;
		} | null;
	};
	'leads.create': {
		data?: {
			address?: {
				city?: string | null;
				country?: string | null;
				line1?: string | null;
				postal_code?: string | null;
				state?: string | null;
			} | null;
			created_at?: string | null;
			creator_id?: number | null;
			custom_fields?: {
				known_via?: string | null;
			} | null;
			description?: string | null;
			email?: string | null;
			facebook?: string | null;
			fax?: string | null;
			first_name?: string | null;
			id?: number | null;
			industry?: string | null;
			last_name?: string | null;
			linkedin?: string | null;
			mobile?: string | null;
			organization_name?: string | null;
			owner_id?: number | null;
			phone?: string | null;
			skype?: string | null;
			source_id?: number | null;
			status?: string | null;
			tags?: Array<string> | null;
			title?: string | null;
			twitter?: string | null;
			updated_at?: string | null;
			website?: string | null;
		} | null;
		meta?: {
			type?: string | null;
		} | null;
	};
	'leads.delete': ZendeskSellJsonValue;
	'leads.get': {
		data?: {
			address?: {
				city?: string | null;
				country?: string | null;
				line1?: string | null;
				postal_code?: string | null;
				state?: string | null;
			} | null;
			created_at?: string | null;
			creator_id?: number | null;
			custom_fields?: {
				known_via?: string | null;
			} | null;
			description?: string | null;
			email?: string | null;
			facebook?: string | null;
			fax?: string | null;
			first_name?: string | null;
			id?: number | null;
			industry?: string | null;
			last_name?: string | null;
			linkedin?: string | null;
			mobile?: string | null;
			organization_name?: string | null;
			owner_id?: number | null;
			phone?: string | null;
			skype?: string | null;
			source_id?: number | null;
			status?: string | null;
			tags?: Array<string> | null;
			title?: string | null;
			twitter?: string | null;
			updated_at?: string | null;
			website?: string | null;
		} | null;
		meta?: {
			type?: string | null;
		} | null;
	};
	'leads.list': {
		items?: Array<{
			data?: {
				address?: {
					city?: string | null;
					country?: string | null;
					line1?: string | null;
					postal_code?: string | null;
					state?: string | null;
				} | null;
				created_at?: string | null;
				creator_id?: number | null;
				custom_fields?: {
					known_via?: string | null;
				} | null;
				description?: string | null;
				email?: string | null;
				facebook?: string | null;
				fax?: string | null;
				first_name?: string | null;
				id?: number | null;
				industry?: string | null;
				last_name?: string | null;
				linkedin?: string | null;
				mobile?: string | null;
				organization_name?: string | null;
				owner_id?: number | null;
				phone?: string | null;
				skype?: string | null;
				source_id?: number | null;
				status?: string | null;
				tags?: Array<string> | null;
				title?: string | null;
				twitter?: string | null;
				updated_at?: string | null;
				website?: string | null;
			} | null;
			meta?: {
				type?: string | null;
			} | null;
		}> | null;
		meta?: {
			count?: number | null;
			links?: {
				self?: string | null;
				next?: string | null;
			} | null;
			type?: string | null;
		} | null;
	};
	'leads.update': {
		data?: {
			address?: {
				city?: string | null;
				country?: string | null;
				line1?: string | null;
				postal_code?: string | null;
				state?: string | null;
			} | null;
			created_at?: string | null;
			creator_id?: number | null;
			custom_fields?: {
				known_via?: string | null;
			} | null;
			description?: string | null;
			email?: string | null;
			facebook?: string | null;
			fax?: string | null;
			first_name?: string | null;
			id?: number | null;
			industry?: string | null;
			last_name?: string | null;
			linkedin?: string | null;
			mobile?: string | null;
			organization_name?: string | null;
			owner_id?: number | null;
			phone?: string | null;
			skype?: string | null;
			source_id?: number | null;
			status?: string | null;
			tags?: Array<string> | null;
			title?: string | null;
			twitter?: string | null;
			updated_at?: string | null;
			website?: string | null;
		} | null;
		meta?: {
			type?: string | null;
		} | null;
	};
	'leads.upsert': {
		data?: {
			address?: {
				city?: string | null;
				country?: string | null;
				line1?: string | null;
				postal_code?: string | null;
				state?: string | null;
			} | null;
			created_at?: string | null;
			creator_id?: number | null;
			custom_fields?: {
				external_id?: string | null;
				known_via?: string | null;
			} | null;
			description?: string | null;
			email?: string | null;
			facebook?: string | null;
			fax?: string | null;
			first_name?: string | null;
			id?: number | null;
			industry?: string | null;
			last_name?: string | null;
			linkedin?: string | null;
			mobile?: string | null;
			organization_name?: string | null;
			owner_id?: number | null;
			phone?: string | null;
			skype?: string | null;
			status?: string | null;
			tags?: Array<string> | null;
			title?: string | null;
			twitter?: string | null;
			updated_at?: string | null;
			website?: string | null;
		} | null;
		meta?: {
			type?: string | null;
		} | null;
	};
	'lineItems.create': {
		data?: {
			created_at?: string | null;
			currency?: string | null;
			description?: string | null;
			id?: number | null;
			name?: string | null;
			price?: string | null;
			quantity?: number | null;
			sku?: string | null;
			updated_at?: string | null;
			value?: string | null;
			variation?: string | null;
		} | null;
		meta?: {
			type?: string | null;
		} | null;
	};
	'lineItems.delete': ZendeskSellJsonValue;
	'lineItems.get': {
		data?: {
			created_at?: string | null;
			currency?: string | null;
			description?: string | null;
			id?: number | null;
			name?: string | null;
			price?: string | null;
			quantity?: number | null;
			sku?: string | null;
			updated_at?: string | null;
			value?: string | null;
			variation?: string | null;
		} | null;
		meta?: {
			type?: string | null;
		} | null;
	};
	'lineItems.list': {
		items?: Array<{
			data?: {
				created_at?: string | null;
				currency?: string | null;
				description?: string | null;
				id?: number | null;
				name?: string | null;
				price?: string | null;
				quantity?: number | null;
				sku?: string | null;
				updated_at?: string | null;
				value?: string | null;
				variation?: string | null;
			} | null;
			meta?: {
				type?: string | null;
			} | null;
		}> | null;
		meta?: {
			count?: number | null;
			links?: {
				self?: string | null;
				next?: string | null;
			} | null;
			type?: string | null;
		} | null;
	};
	'lineItems.update': {
		items?: Array<{
			data?: {
				created_at?: string | null;
				currency?: string | null;
				description?: string | null;
				id?: number | null;
				name?: string | null;
				price?: string | null;
				quantity?: number | null;
				sku?: string | null;
				updated_at?: string | null;
				value?: string | null;
				variation?: string | null;
			} | null;
			meta?: {
				type?: string | null;
			} | null;
		}> | null;
		meta?: {
			count?: number | null;
			links?: {
				self?: string | null;
			} | null;
			type?: string | null;
		} | null;
	};
	'lossReasons.create': {
		data?: {
			created_at?: string | null;
			creator_id?: number | null;
			id?: number | null;
			name?: string | null;
			updated_at?: string | null;
		} | null;
		meta?: {
			type?: string | null;
		} | null;
	};
	'lossReasons.delete': ZendeskSellJsonValue;
	'lossReasons.get': {
		data?: {
			created_at?: string | null;
			creator_id?: number | null;
			id?: number | null;
			name?: string | null;
			updated_at?: string | null;
		} | null;
		meta?: {
			type?: string | null;
		} | null;
	};
	'lossReasons.list': {
		items?: Array<{
			data?: {
				created_at?: string | null;
				creator_id?: number | null;
				id?: number | null;
				name?: string | null;
				updated_at?: string | null;
			} | null;
			meta?: {
				type?: string | null;
			} | null;
		}> | null;
		meta?: {
			count?: number | null;
			links?: {
				self?: string | null;
				next?: string | null;
			} | null;
			type?: string | null;
		} | null;
	};
	'lossReasons.update': {
		data?: {
			created_at?: string | null;
			creator_id?: number | null;
			id?: number | null;
			name?: string | null;
			updated_at?: string | null;
		} | null;
		meta?: {
			type?: string | null;
		} | null;
	};
	'notes.create': {
		data?: {
			content?: string | null;
			created_at?: string | null;
			creator_id?: number | null;
			id?: number | null;
			is_important?: boolean | null;
			resource_id?: number | null;
			resource_type?: string | null;
			tags?: Array<string> | null;
			type?: string | null;
			updated_at?: string | null;
		} | null;
		meta?: {
			type?: string | null;
		} | null;
	};
	'notes.delete': ZendeskSellJsonValue;
	'notes.get': {
		data?: {
			content?: string | null;
			created_at?: string | null;
			creator_id?: number | null;
			id?: number | null;
			is_important?: boolean | null;
			resource_id?: number | null;
			resource_type?: string | null;
			tags?: Array<string> | null;
			type?: string | null;
			updated_at?: string | null;
		} | null;
		meta?: {
			type?: string | null;
		} | null;
	};
	'notes.list': {
		items?: Array<{
			data?: {
				content?: string | null;
				created_at?: string | null;
				creator_id?: number | null;
				id?: number | null;
				is_important?: boolean | null;
				resource_id?: number | null;
				resource_type?: string | null;
				tags?: Array<string> | null;
				type?: string | null;
				updated_at?: string | null;
			} | null;
			meta?: {
				type?: string | null;
			} | null;
		}> | null;
		meta?: {
			count?: number | null;
			links?: {
				self?: string | null;
				next?: string | null;
			} | null;
			type?: string | null;
		} | null;
	};
	'notes.update': {
		data?: {
			content?: string | null;
			created_at?: string | null;
			creator_id?: number | null;
			id?: number | null;
			is_important?: boolean | null;
			resource_id?: number | null;
			resource_type?: string | null;
			tags?: Array<string> | null;
			type?: string | null;
			updated_at?: string | null;
		} | null;
		meta?: {
			type?: string | null;
		} | null;
	};
	'orders.create': {
		data?: {
			created_at?: string | null;
			deal_id?: number | null;
			discount?: number | null;
			id?: number | null;
			updated_at?: string | null;
		} | null;
		meta?: {
			type?: string | null;
		} | null;
	};
	'orders.delete': ZendeskSellJsonValue;
	'orders.get': {
		data?: {
			created_at?: string | null;
			deal_id?: number | null;
			discount?: number | null;
			id?: number | null;
			updated_at?: string | null;
		} | null;
		meta?: {
			type?: string | null;
		} | null;
	};
	'orders.list': {
		items?: Array<{
			data?: {
				created_at?: string | null;
				deal_id?: number | null;
				discount?: number | null;
				id?: number | null;
				updated_at?: string | null;
			} | null;
			meta?: {
				type?: string | null;
			} | null;
		}> | null;
		meta?: {
			count?: number | null;
			links?: {
				self?: string | null;
				next?: string | null;
			} | null;
			type?: string | null;
		} | null;
	};
	'orders.update': {
		data?: {
			created_at?: string | null;
			deal_id?: number | null;
			discount?: number | null;
			id?: number | null;
			updated_at?: string | null;
		} | null;
		meta?: {
			type?: string | null;
		} | null;
	};
	'pipelines.list': {
		items?: Array<{
			data?: {
				created_at?: string | null;
				disabled?: boolean | null;
				id?: number | null;
				name?: string | null;
				updated_at?: string | null;
			} | null;
			meta?: {
				type?: string | null;
			} | null;
		}> | null;
		meta?: {
			count?: number | null;
			links?: {
				self?: string | null;
				next?: string | null;
			} | null;
			type?: string | null;
		} | null;
	};
	'products.create': {
		data?: {
			active?: boolean | null;
			cost?: string | null;
			cost_currency?: string | null;
			created_at?: string | null;
			description?: string | null;
			id?: number | null;
			max_discount?: number | null;
			max_markup?: ZendeskSellJsonValue | null;
			name?: string | null;
			prices?: Array<{
				amount?: string | null;
				currency?: string | null;
			}> | null;
			sku?: string | null;
			updated_at?: string | null;
		} | null;
		meta?: {
			type?: string | null;
		} | null;
	};
	'products.delete': ZendeskSellJsonValue;
	'products.get': {
		data?: {
			active?: boolean | null;
			cost?: string | null;
			cost_currency?: string | null;
			created_at?: string | null;
			description?: string | null;
			id?: number | null;
			max_discount?: number | null;
			max_markup?: ZendeskSellJsonValue | null;
			name?: string | null;
			prices?: Array<{
				amount?: string | null;
				currency?: string | null;
			}> | null;
			sku?: string | null;
			updated_at?: string | null;
		} | null;
		meta?: {
			type?: string | null;
		} | null;
	};
	'products.list': {
		items?: Array<{
			data?: {
				active?: boolean | null;
				cost?: string | null;
				cost_currency?: string | null;
				created_at?: string | null;
				description?: string | null;
				id?: number | null;
				max_discount?: number | null;
				max_markup?: ZendeskSellJsonValue | null;
				name?: string | null;
				prices?: Array<{
					amount?: string | null;
					currency?: string | null;
				}> | null;
				sku?: string | null;
				updated_at?: string | null;
			} | null;
			meta?: {
				type?: string | null;
			} | null;
		}> | null;
		meta?: {
			count?: number | null;
			links?: {
				self?: string | null;
				next?: string | null;
			} | null;
			type?: string | null;
		} | null;
	};
	'products.update': {
		data?: {
			active?: boolean | null;
			cost?: string | null;
			cost_currency?: string | null;
			created_at?: string | null;
			description?: string | null;
			id?: number | null;
			max_discount?: number | null;
			max_markup?: ZendeskSellJsonValue | null;
			name?: string | null;
			prices?: Array<{
				amount?: string | null;
				currency?: string | null;
			}> | null;
			sku?: string | null;
			updated_at?: string | null;
		} | null;
		meta?: {
			type?: string | null;
		} | null;
	};
	'sequenceEnrollments.create': {
		data?: {
			actor_id?: number | null;
			created_at?: string | null;
			current_step_position?: number | null;
			enrollment_steps?: {
				items?: Array<{
					data?: {
						action?: {
							data?: {
								estimated_execute_at?: string | null;
								executed_at?: ZendeskSellJsonValue | null;
								failure_reason?: ZendeskSellJsonValue | null;
								status?: string | null;
							} | null;
							meta?: {
								type?: string | null;
							} | null;
						} | null;
						action_properties?: {
							email_template_id?: number | null;
							is_reply?: boolean | null;
						} | null;
						action_type?: string | null;
						delay_from_previous_step?: number | null;
						delay_from_previous_step_unit?: string | null;
						overdue?: boolean | null;
						position?: number | null;
					} | null;
					meta?: {
						type?: string | null;
					} | null;
				}> | null;
				meta?: {
					count?: number | null;
					type?: string | null;
				} | null;
			} | null;
			finished_actor_id?: ZendeskSellJsonValue | null;
			finished_at?: ZendeskSellJsonValue | null;
			finished_reason?: ZendeskSellJsonValue | null;
			id?: number | null;
			resource_id?: number | null;
			resource_type?: string | null;
			sequence?: {
				data?: {
					created_at?: string | null;
					creator_id?: number | null;
					id?: number | null;
					name?: string | null;
					steps_total?: number | null;
					unsubscribe_settings?: {
						enabled?: boolean | null;
						locale?: string | null;
					} | null;
					updated_at?: string | null;
				} | null;
				meta?: {
					type?: string | null;
				} | null;
			} | null;
			state?: string | null;
			updated_at?: string | null;
		} | null;
		meta?: {
			type?: string | null;
		} | null;
	};
	'sequenceEnrollments.finishForResource': {
		data?: {
			enrollment_action?: string | null;
			updated_enrollments?: {
				items?: Array<{
					data?: {
						actor_id?: number | null;
						created_at?: string | null;
						current_step_position?: number | null;
						enrollment_steps?: {
							items?: Array<{
								data?: {
									action?: {
										data?: {
											estimated_execute_at?: ZendeskSellJsonValue | null;
											executed_at?: ZendeskSellJsonValue | null;
											failure_reason?: ZendeskSellJsonValue | null;
											status?: string | null;
										} | null;
										meta?: {
											type?: string | null;
										} | null;
									} | null;
									action_properties?: {
										email_template_id?: number | null;
										is_reply?: boolean | null;
									} | null;
									action_type?: string | null;
									delay_from_previous_step?: number | null;
									delay_from_previous_step_unit?: string | null;
									overdue?: boolean | null;
									position?: number | null;
								} | null;
								meta?: {
									type?: string | null;
								} | null;
							}> | null;
							meta?: {
								count?: number | null;
								type?: string | null;
							} | null;
						} | null;
						finished_actor_id?: number | null;
						finished_at?: string | null;
						finished_reason?: string | null;
						id?: number | null;
						resource_id?: number | null;
						resource_type?: string | null;
						sequence?: {
							data?: {
								created_at?: string | null;
								creator_id?: number | null;
								id?: number | null;
								name?: string | null;
								steps_total?: number | null;
								unsubscribe_settings?: {
									enabled?: boolean | null;
									locale?: string | null;
								} | null;
								updated_at?: string | null;
							} | null;
							meta?: {
								type?: string | null;
							} | null;
						} | null;
						state?: string | null;
						updated_at?: string | null;
					} | null;
					meta?: {
						type?: string | null;
					} | null;
				}> | null;
				meta?: {
					count?: number | null;
					type?: string | null;
				} | null;
			} | null;
		} | null;
		meta?: {
			type?: string | null;
		} | null;
	};
	'sequenceEnrollments.get': {
		data?: {
			actor_id?: number | null;
			created_at?: string | null;
			current_step_position?: number | null;
			enrollment_steps?: {
				items?: Array<{
					data?: {
						action?: {
							data?: {
								estimated_execute_at?: string | null;
								executed_at?: ZendeskSellJsonValue | null;
								failure_reason?: ZendeskSellJsonValue | null;
								status?: string | null;
							} | null;
							meta?: {
								type?: string | null;
							} | null;
						} | null;
						action_properties?: {
							email_template_id?: number | null;
							is_reply?: boolean | null;
						} | null;
						action_type?: string | null;
						delay_from_previous_step?: number | null;
						delay_from_previous_step_unit?: string | null;
						overdue?: boolean | null;
						position?: number | null;
					} | null;
					meta?: {
						type?: string | null;
					} | null;
				}> | null;
				meta?: {
					count?: number | null;
					type?: string | null;
				} | null;
			} | null;
			finished_actor_id?: ZendeskSellJsonValue | null;
			finished_at?: ZendeskSellJsonValue | null;
			finished_reason?: ZendeskSellJsonValue | null;
			id?: number | null;
			resource_id?: number | null;
			resource_type?: string | null;
			sequence?: {
				data?: {
					created_at?: string | null;
					creator_id?: number | null;
					id?: number | null;
					name?: string | null;
					steps_total?: number | null;
					unsubscribe_settings?: {
						enabled?: boolean | null;
						locale?: string | null;
					} | null;
					updated_at?: string | null;
				} | null;
				meta?: {
					type?: string | null;
				} | null;
			} | null;
			state?: string | null;
			updated_at?: string | null;
		} | null;
		meta?: {
			type?: string | null;
		} | null;
	};
	'sequenceEnrollments.list': {
		items?: Array<{
			data?: {
				actor_id?: number | null;
				created_at?: string | null;
				current_step_position?: number | null;
				enrollment_steps?: {
					items?: Array<{
						data?: {
							action?: {
								data?: {
									estimated_execute_at?: string | null;
									executed_at?: string | null;
									failure_reason?: ZendeskSellJsonValue | null;
									status?: string | null;
								} | null;
								meta?: {
									type?: string | null;
								} | null;
							} | null;
							action_properties?: {
								email_template_id?: number | null;
								is_reply?: boolean | null;
							} | null;
							action_type?: string | null;
							delay_from_previous_step?: number | null;
							delay_from_previous_step_unit?: string | null;
							overdue?: boolean | null;
							position?: number | null;
						} | null;
						meta?: {
							type?: string | null;
						} | null;
					}> | null;
					meta?: {
						count?: number | null;
						type?: string | null;
					} | null;
				} | null;
				finished_actor_id?: ZendeskSellJsonValue | null;
				finished_at?: ZendeskSellJsonValue | null;
				finished_reason?: ZendeskSellJsonValue | null;
				id?: number | null;
				resource_id?: number | null;
				resource_type?: string | null;
				sequence?: {
					data?: {
						created_at?: string | null;
						creator_id?: number | null;
						id?: number | null;
						name?: string | null;
						steps_total?: number | null;
						unsubscribe_settings?: {
							enabled?: boolean | null;
							locale?: string | null;
						} | null;
						updated_at?: string | null;
					} | null;
					meta?: {
						type?: string | null;
					} | null;
				} | null;
				state?: string | null;
				updated_at?: string | null;
			} | null;
			meta?: {
				type?: string | null;
			} | null;
		}> | null;
		meta?: {
			count?: number | null;
			links?: {
				self?: string | null;
				next?: string | null;
			} | null;
			type?: string | null;
		} | null;
	};
	'sequenceEnrollments.update': {
		data?: {
			actor_id?: number | null;
			created_at?: string | null;
			current_step_position?: number | null;
			enrollment_steps?: {
				items?: Array<{
					data?: {
						action?: {
							data?: {
								estimated_execute_at?: ZendeskSellJsonValue | null;
								executed_at?: ZendeskSellJsonValue | null;
								failure_reason?: ZendeskSellJsonValue | null;
								status?: string | null;
							} | null;
							meta?: {
								type?: string | null;
							} | null;
						} | null;
						action_properties?: {
							email_template_id?: number | null;
							is_reply?: boolean | null;
						} | null;
						action_type?: string | null;
						delay_from_previous_step?: number | null;
						delay_from_previous_step_unit?: string | null;
						overdue?: boolean | null;
						position?: number | null;
					} | null;
					meta?: {
						type?: string | null;
					} | null;
				}> | null;
				meta?: {
					count?: number | null;
					type?: string | null;
				} | null;
			} | null;
			finished_actor_id?: number | null;
			finished_at?: string | null;
			finished_reason?: string | null;
			id?: number | null;
			resource_id?: number | null;
			resource_type?: string | null;
			sequence?: {
				data?: {
					created_at?: string | null;
					creator_id?: number | null;
					id?: number | null;
					name?: string | null;
					steps_total?: number | null;
					unsubscribe_settings?: {
						enabled?: boolean | null;
						locale?: string | null;
					} | null;
					updated_at?: string | null;
				} | null;
				meta?: {
					type?: string | null;
				} | null;
			} | null;
			state?: string | null;
			updated_at?: string | null;
		} | null;
		meta?: {
			type?: string | null;
		} | null;
	};
	'sequences.list': {
		items?: Array<{
			data?: {
				created_at?: string | null;
				creator_id?: number | null;
				id?: number | null;
				name?: string | null;
				steps?: {
					items?: Array<{
						data?: {
							action_properties?: {
								email_template_id?: number | null;
								is_reply?: boolean | null;
								task_content?: string | null;
							} | null;
							action_type?: string | null;
							delay_from_previous_step?: number | null;
							delay_from_previous_step_unit?: string | null;
							id?: number | null;
							position?: number | null;
						} | null;
						meta?: {
							type?: string | null;
						} | null;
					}> | null;
					meta?: {
						count?: number | null;
						type?: string | null;
					} | null;
				} | null;
				steps_total?: number | null;
				unsubscribe_settings?: {
					enabled?: boolean | null;
					locale?: string | null;
				} | null;
				updated_at?: string | null;
			} | null;
			meta?: {
				type?: string | null;
			} | null;
		}> | null;
		meta?: {
			count?: number | null;
			links?: {
				self?: string | null;
				next?: string | null;
			} | null;
			type?: string | null;
		} | null;
	};
	'stages.list': {
		items?: Array<{
			data?: {
				active?: boolean | null;
				category?: string | null;
				created_at?: string | null;
				id?: number | null;
				likelihood?: number | null;
				name?: string | null;
				pipeline_id?: number | null;
				position?: number | null;
				updated_at?: string | null;
			} | null;
			meta?: {
				type?: string | null;
			} | null;
		}> | null;
		meta?: {
			count?: number | null;
			links?: {
				self?: string | null;
				next?: string | null;
			} | null;
			type?: string | null;
		} | null;
	};
	'tags.create': {
		data?: {
			created_at?: string | null;
			creator_id?: number | null;
			id?: number | null;
			name?: string | null;
			resource_type?: string | null;
			updated_at?: string | null;
		} | null;
		meta?: {
			type?: string | null;
		} | null;
	};
	'tags.delete': ZendeskSellJsonValue;
	'tags.get': {
		data?: {
			created_at?: string | null;
			creator_id?: number | null;
			id?: number | null;
			name?: string | null;
			resource_type?: string | null;
			updated_at?: string | null;
		} | null;
		meta?: {
			type?: string | null;
		} | null;
	};
	'tags.list': {
		items?: Array<{
			data?: {
				created_at?: string | null;
				creator_id?: number | null;
				id?: number | null;
				name?: string | null;
				resource_type?: string | null;
				updated_at?: string | null;
			} | null;
			meta?: {
				type?: string | null;
			} | null;
		}> | null;
		meta?: {
			count?: number | null;
			links?: {
				self?: string | null;
				next?: string | null;
			} | null;
			type?: string | null;
		} | null;
	};
	'tags.update': {
		data?: {
			created_at?: string | null;
			creator_id?: number | null;
			id?: number | null;
			name?: string | null;
			resource_type?: string | null;
			updated_at?: string | null;
		} | null;
		meta?: {
			type?: string | null;
		} | null;
	};
	'tasks.create': {
		data?: {
			completed?: boolean | null;
			completed_at?: string | null;
			content?: string | null;
			created_at?: string | null;
			creator_id?: number | null;
			due_date?: string | null;
			id?: number | null;
			overdue?: boolean | null;
			owner_id?: number | null;
			remind_at?: string | null;
			resource_id?: number | null;
			resource_type?: string | null;
			updated_at?: string | null;
		} | null;
		meta?: {
			type?: string | null;
		} | null;
	};
	'tasks.delete': ZendeskSellJsonValue;
	'tasks.get': {
		data?: {
			completed?: boolean | null;
			completed_at?: string | null;
			content?: string | null;
			created_at?: string | null;
			creator_id?: number | null;
			due_date?: string | null;
			id?: number | null;
			overdue?: boolean | null;
			owner_id?: number | null;
			remind_at?: string | null;
			resource_id?: number | null;
			resource_type?: string | null;
			updated_at?: string | null;
		} | null;
		meta?: {
			type?: string | null;
		} | null;
	};
	'tasks.list': {
		items?: Array<{
			data?: {
				completed?: boolean | null;
				completed_at?: string | null;
				content?: string | null;
				created_at?: string | null;
				creator_id?: number | null;
				due_date?: string | null;
				id?: number | null;
				overdue?: boolean | null;
				owner_id?: number | null;
				remind_at?: string | null;
				resource_id?: number | null;
				resource_type?: string | null;
				updated_at?: string | null;
			} | null;
			meta?: {
				type?: string | null;
			} | null;
		}> | null;
		meta?: {
			count?: number | null;
			links?: {
				self?: string | null;
				next?: string | null;
			} | null;
			type?: string | null;
		} | null;
	};
	'tasks.update': {
		data?: {
			completed?: boolean | null;
			completed_at?: ZendeskSellJsonValue | null;
			content?: string | null;
			created_at?: string | null;
			creator_id?: number | null;
			due_date?: string | null;
			id?: number | null;
			overdue?: boolean | null;
			owner_id?: number | null;
			remind_at?: string | null;
			resource_id?: number | null;
			resource_type?: string | null;
			updated_at?: string | null;
		} | null;
		meta?: {
			type?: string | null;
		} | null;
	};
	'textMessages.get': {
		data?: {
			associated_deal_ids?: Array<number> | null;
			content?: string | null;
			created_at?: string | null;
			id?: number | null;
			incoming?: boolean | null;
			resource_id?: number | null;
			resource_phone_number?: string | null;
			resource_type?: string | null;
			send_at?: string | null;
			updated_at?: string | null;
			user_id?: number | null;
			user_phone_number?: string | null;
		} | null;
		meta?: {
			type?: string | null;
		} | null;
	};
	'textMessages.list': {
		items?: Array<{
			data?: {
				associated_deal_ids?: Array<number> | null;
				content?: string | null;
				created_at?: string | null;
				id?: number | null;
				incoming?: boolean | null;
				resource_id?: number | null;
				resource_phone_number?: string | null;
				resource_type?: string | null;
				send_at?: string | null;
				updated_at?: string | null;
				user_id?: number | null;
				user_phone_number?: string | null;
			} | null;
			meta?: {
				type?: string | null;
			} | null;
		}> | null;
		meta?: {
			count?: number | null;
			links?: {
				self?: string | null;
				next?: string | null;
			} | null;
			type?: string | null;
		} | null;
	};
	'users.get': {
		data?: {
			confirmed?: boolean | null;
			created_at?: string | null;
			deleted_at?: ZendeskSellJsonValue | null;
			email?: string | null;
			group?: {
				id?: number | null;
				name?: string | null;
			} | null;
			id?: number | null;
			invited?: boolean | null;
			name?: string | null;
			phone_number?: string | null;
			reports_to?: number | null;
			role?: string | null;
			roles?: Array<{
				id?: number | null;
				name?: string | null;
			}> | null;
			status?: string | null;
			team_name?: string | null;
			timezone?: string | null;
			updated_at?: string | null;
		} | null;
		meta?: {
			type?: string | null;
		} | null;
	};
	'users.getCurrent': {
		data?: {
			confirmed?: boolean | null;
			created_at?: string | null;
			deleted_at?: ZendeskSellJsonValue | null;
			email?: string | null;
			group?: {
				id?: number | null;
				name?: string | null;
			} | null;
			id?: number | null;
			invited?: boolean | null;
			name?: string | null;
			phone_number?: string | null;
			reports_to?: number | null;
			role?: string | null;
			roles?: Array<{
				id?: number | null;
				name?: string | null;
			}> | null;
			status?: string | null;
			team_name?: string | null;
			timezone?: string | null;
			updated_at?: string | null;
		} | null;
		meta?: {
			type?: string | null;
		} | null;
	};
	'users.list': {
		items?: Array<{
			data?: {
				confirmed?: boolean | null;
				created_at?: string | null;
				deleted_at?: ZendeskSellJsonValue | null;
				email?: string | null;
				group?: {
					id?: number | null;
					name?: string | null;
				} | null;
				id?: number | null;
				invited?: boolean | null;
				name?: string | null;
				phone_number?: string | null;
				reports_to?: number | null;
				role?: string | null;
				roles?: Array<{
					id?: number | null;
					name?: string | null;
				}> | null;
				status?: string | null;
				team_name?: string | null;
				timezone?: string | null;
				updated_at?: string | null;
			} | null;
			meta?: {
				type?: string | null;
			} | null;
		}> | null;
		meta?: {
			count?: number | null;
			links?: {
				self?: string | null;
				next?: string | null;
			} | null;
			type?: string | null;
		} | null;
	};
	'visitOutcomes.list': {
		items?: Array<{
			data?: {
				created_at?: string | null;
				id?: number | null;
				name?: string | null;
				updated_at?: string | null;
			} | null;
			meta?: {
				type?: string | null;
			} | null;
		}> | null;
		meta?: {
			count?: number | null;
			links?: {
				next?: string | null;
			} | null;
			type?: string | null;
		} | null;
	};
	'visits.list': {
		items?: Array<{
			data?: {
				created_at?: string | null;
				creator_id?: number | null;
				id?: number | null;
				outcome_id?: number | null;
				rep_location_verification_status?: string | null;
				resource_address?: string | null;
				resource_id?: number | null;
				resource_type?: string | null;
				summary?: string | null;
				updated_at?: string | null;
				visited_at?: string | null;
			} | null;
			meta?: {
				type?: string | null;
			} | null;
		}> | null;
		meta?: {
			count?: number | null;
			links?: {
				next?: string | null;
			} | null;
			type?: string | null;
		} | null;
	};
};
