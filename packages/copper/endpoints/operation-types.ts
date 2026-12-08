// Generated from Copper's OpenAPI spec (https://developer.copper.com/download/copper_postman_collection.json,
// fetched 2026-12-08); copper-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

export type CopperJsonValue =
	| null
	| boolean
	| number
	| string
	| CopperJsonValue[]
	| { [key: string]: CopperJsonValue | undefined };

export const COPPER_OPERATION_IDS = [
	'account.get',
	'activities.create',
	'activities.delete',
	'activities.get',
	'activities.search',
	'activityTypes.list',
	'companies.create',
	'companies.delete',
	'companies.get',
	'companies.listActivities',
	'companies.search',
	'companies.update',
	'contactTypes.list',
	'customActivityTypes.create',
	'customActivityTypes.get',
	'customActivityTypes.list',
	'customActivityTypes.update',
	'customFieldDefinitions.create',
	'customFieldDefinitions.delete',
	'customFieldDefinitions.get',
	'customFieldDefinitions.list',
	'customFieldDefinitions.update',
	'customerSources.list',
	'files.create',
	'files.get',
	'files.list',
	'leadStatuses.list',
	'leads.convert',
	'leads.create',
	'leads.delete',
	'leads.get',
	'leads.listActivities',
	'leads.search',
	'leads.update',
	'leads.upsert',
	'lossReasons.list',
	'opportunities.create',
	'opportunities.delete',
	'opportunities.get',
	'opportunities.search',
	'opportunities.update',
	'people.create',
	'people.delete',
	'people.get',
	'people.getByEmail',
	'people.listActivities',
	'people.search',
	'people.update',
	'pipelineStages.list',
	'pipelineStages.listByPipeline',
	'pipelines.list',
	'projects.create',
	'projects.delete',
	'projects.get',
	'projects.search',
	'projects.update',
	'records.searchByCustomField',
	'relatedLinks.create',
	'relatedLinks.delete',
	'relatedLinks.list',
	'relationships.create',
	'relationships.list',
	'relationships.listByType',
	'relationships.remove',
	'tasks.create',
	'tasks.delete',
	'tasks.get',
	'tasks.search',
	'tasks.update',
	'users.get',
	'users.search',
	'webhooks.create',
	'webhooks.delete',
	'webhooks.get',
	'webhooks.list',
	'webhooks.update',
] as const;

export type CopperOperationId = (typeof COPPER_OPERATION_IDS)[number];

export type CopperOperationInputs = {
	'account.get': Record<string, never>;
	'activities.create': {
		parent?: {
			type?: string;
			id?: number;
		};
		type?: {
			category?: string;
			id?: number;
		};
		details?: string;
		page_number?: number;
		page_size?: number;
	};
	'activities.delete': {
		activity_id: number;
	};
	'activities.get': {
		activity_id: number;
	};
	'activities.search': {
		page_size?: number;
		minimum_activity_date?: number;
		maximum_activity_date?: number;
		page_number?: number;
	};
	'activityTypes.list': Record<string, never>;
	'companies.create': {
		name?: string;
		address?: {
			street?: string;
			city?: string;
			state?: string;
			postal_code?: string;
			country?: string;
		};
		email_domain?: string;
		details?: string;
		phone_numbers?: Array<{
			number?: string;
			category?: string;
		}>;
	};
	'companies.delete': {
		company_id: number;
	};
	'companies.get': {
		company_id: number;
	};
	'companies.listActivities': {
		company_id: number;
		activity_types?: Array<{
			id?: number;
			category?: string;
		}>;
		page_number?: number;
		page_size?: number;
	};
	'companies.search': {
		page_size?: number;
		sort_by?: string;
		email_domains?: Array<string>;
		city?: string;
		postal_code?: string;
		custom_fields?: Array<{
			custom_field_definition_id?: number;
			minimum_value?: number;
			maximum_value?: number;
		}>;
		minimum_interaction_date?: number;
		maximum_interaction_date?: number;
		contact_type_ids?: Array<number>;
		page_number?: number;
	};
	'companies.update': {
		company_id: number;
		details?: string;
	};
	'contactTypes.list': Record<string, never>;
	'customActivityTypes.create': {
		name?: string;
		icon_type?: string;
	};
	'customActivityTypes.get': {
		custom_activity_type_id: number;
	};
	'customActivityTypes.list': Record<string, never>;
	'customActivityTypes.update': {
		custom_activity_type_id: number;
		icon_type?: string;
	};
	'customFieldDefinitions.create': {
		name?: string;
		data_type?: string;
		available_on?: Array<string>;
		options?: Array<{
			name?: string;
		}>;
		currency?: string;
	};
	'customFieldDefinitions.delete': {
		custom_field_definition_id: number;
	};
	'customFieldDefinitions.get': {
		custom_field_definition_id: number;
	};
	'customFieldDefinitions.list': Record<string, never>;
	'customFieldDefinitions.update': {
		custom_field_definition_id: number;
		available_on?: Array<string>;
		options?: Array<{
			name?: string;
		}>;
		name?: string;
	};
	'customerSources.list': Record<string, never>;
	'files.create': {
		entity_type:
			| 'leads'
			| 'people'
			| 'companies'
			| 'opportunities'
			| 'projects';
		entity_id: number;
		file_name?: string;
		key?: string;
	};
	'files.get': {
		entity: 'leads' | 'people' | 'companies' | 'opportunities' | 'projects';
		entity_id: number;
		file_id: number;
	};
	'files.list': {
		entity_type:
			| 'leads'
			| 'people'
			| 'companies'
			| 'opportunities'
			| 'projects';
		entity_id: number;
	};
	'leadStatuses.list': Record<string, never>;
	'leads.convert': {
		lead_id: number;
		details?: {
			person?: {
				name?: string;
			};
			opportunity?: {
				name?: string;
				pipeline_id?: number;
				pipeline_stage_id?: number;
				monetary_value?: number;
			};
		};
	};
	'leads.create': {
		name: string;
		email?: {
			email?: string;
			category?: string;
		};
		phone_numbers?: Array<{
			number?: string;
			category?: string;
		}>;
		address?: {
			street?: string;
			city?: string;
			state?: string;
			postal_code?: string;
			country?: string;
		};
		custom_fields?: Array<{
			custom_field_definition_id?: number;
			value?: string;
		}>;
		customer_source_id?: number;
	};
	'leads.delete': {
		lead_id: number;
	};
	'leads.get': {
		lead_id: number;
	};
	'leads.listActivities': {
		lead_id: number;
		activity_types?: Array<{
			id?: number;
			category?: string;
		}>;
		page_number?: number;
		page_size?: number;
	};
	'leads.search': {
		page_size?: number;
		sort_by?: string;
		customer_source_ids?: Array<number>;
		emails?: string;
		custom_fields?: Array<{
			custom_field_definition_id?: number;
			allow_empty?: boolean;
		}>;
		tags?: {
			option?: string;
			value?: Array<string>;
		};
		followed?: number;
		city?: {
			allow_empty?: boolean;
			value?: string;
		};
		status_ids?: Array<number>;
		assignee_ids?: Array<number>;
		phone_number?: string;
		minimum_status_change_date?: number;
		maximum_status_change_date?: number;
		state?: string;
		minimum_created_date?: number;
		maximum_created_date?: number;
		minimum_monetary_value?: number;
		maximum_monetary_value?: number;
		minimum_interaction_count?: number;
		maximum_interaction_count?: number;
		country?: string;
		name?: string;
		minimum_modified_date?: number;
		maximum_modified_date?: number;
		postal_code?: string;
		minimum_interaction_date?: number;
		maximum_interaction_date?: number;
		page_number?: number;
	};
	'leads.update': {
		lead_id: number;
		details?: string;
		custom_fields?: Array<{
			custom_field_definition_id?: number;
			value?: (string | number | boolean | Array<number>) | null;
		}>;
	};
	'leads.upsert': {
		properties?: {
			name?: string;
			email?: {
				email?: string;
				category?: string;
			};
		};
		match?: {
			field_name?: string;
			field_value?:
				| string
				| {
						custom_field_definition_id: number;
						value: (string | number | boolean | Array<number>) | null;
				  };
		};
	};
	'lossReasons.list': Record<string, never>;
	'opportunities.create': {
		name?: string;
		primary_contact_id?: number;
		customer_source_id?: number;
	};
	'opportunities.delete': {
		opportunity_id: number;
	};
	'opportunities.get': {
		opportunity_id: number;
	};
	'opportunities.search': {
		page_size?: number;
		sort_by?: string;
		tags?: {
			option?: string;
			value?: Array<string>;
		};
		custom_fields?: Array<{
			custom_field_definition_id?: number;
			allow_empty?: boolean;
		}>;
		minimum_stage_change_date?: number;
		maximum_stage_change_date?: number;
		minimum_interaction_count?: number;
		maximum_interaction_count?: number;
		minimum_monetary_value?: number;
		maximum_monetary_value?: number;
		priorities?: Array<string>;
		customer_source_ids?: Array<number>;
		minimum_interaction_date?: number;
		maximum_interaction_date?: number;
		minimum_created_date?: number;
		maximum_created_date?: number;
		minimum_close_date?: number;
		maximum_close_date?: number;
		assignee_ids?: Array<number>;
		company_ids?: Array<number>;
		statuses?: Array<string>;
		followed?: number;
		pipeline_stage_ids?: Array<number>;
		name?: string;
		loss_reason_ids?: Array<number>;
		page_number?: number;
	};
	'opportunities.update': {
		opportunity_id: number;
		details?: string;
	};
	'people.create': {
		name?: string;
		emails?: Array<{
			email?: string;
			category?: string;
		}>;
		address?: {
			street?: string;
			city?: string;
			state?: string;
			postal_code?: string;
			country?: string;
		};
		phone_numbers?: Array<{
			number?: string;
			category?: string;
		}>;
	};
	'people.delete': {
		person_id: number;
	};
	'people.get': {
		person_id: number;
	};
	'people.getByEmail': {
		email: string;
	};
	'people.listActivities': {
		person_id: number;
		activity_types?: Array<{
			id?: number;
			category?: string;
		}>;
		page_number?: number;
		page_size?: number;
	};
	'people.search': {
		page_size?: number;
		sort_by?: string;
		followed?: number;
		assignee_ids?: Array<number>;
		company_id?: number;
		custom_fields?: Array<{
			custom_field_definition_id?: number;
			allow_empty?: boolean;
		}>;
		postal_code?: string;
		city?: string;
		tags?: {
			option?: string;
			value?: Array<string>;
		};
		state?: string;
		minimum_interaction_count?: number;
		maximum_interaction_count?: number;
		opportunity_ids?: Array<number>;
		minimum_created_date?: number;
		maximum_created_date?: number;
		phone_number?: string;
		page_number?: number;
	};
	'people.update': {
		person_id: number;
		details?: string;
	};
	'pipelineStages.list': Record<string, never>;
	'pipelineStages.listByPipeline': {
		pipeline_id: number;
	};
	'pipelines.list': Record<string, never>;
	'projects.create': {
		name?: string;
	};
	'projects.delete': {
		project_id: number;
	};
	'projects.get': {
		project_id: number;
	};
	'projects.search': {
		page_size?: number;
		sort_by?: string;
		tags?: {
			option?: string;
			value?: Array<string>;
		};
		assignee_ids?: Array<number>;
		statuses?: Array<string>;
		custom_fields?: Array<{
			custom_field_definition_id?: number;
			minimum_value?: number;
			maximum_value?: number;
		}>;
		page_number?: number;
	};
	'projects.update': {
		project_id: number;
		details?: string;
	};
	'records.searchByCustomField': {
		entity_name_in_plural:
			| 'leads'
			| 'people'
			| 'companies'
			| 'opportunities'
			| 'projects'
			| 'tasks';
		page_size?: number;
		sort_by?: string;
		custom_fields?: Array<{
			custom_field_definition_id?: number;
			value?: boolean;
		}>;
		page_number?: number;
	};
	'relatedLinks.create': {
		custom_field_definition_id?: number;
		source?: {
			id?: number;
			entity_type?: string;
		};
		target?: {
			id?: number;
			entity_type?: string;
		};
	};
	'relatedLinks.delete': {
		connection_id: number;
	};
	'relatedLinks.list': {
		custom_field_definition_id?: string;
		source_type?: string;
		source_id?: string;
	};
	'relationships.create': {
		entity:
			| 'leads'
			| 'people'
			| 'companies'
			| 'opportunities'
			| 'projects'
			| 'tasks';
		entity_id: number;
		resource?: {
			id?: number;
			type?: string;
		};
	};
	'relationships.list': {
		entity:
			| 'leads'
			| 'people'
			| 'companies'
			| 'opportunities'
			| 'projects'
			| 'tasks';
		entity_id: number;
	};
	'relationships.listByType': {
		entity:
			| 'leads'
			| 'people'
			| 'companies'
			| 'opportunities'
			| 'projects'
			| 'tasks';
		entity_id: number;
		related_entity_name:
			| 'leads'
			| 'people'
			| 'companies'
			| 'opportunities'
			| 'projects'
			| 'tasks';
	};
	'relationships.remove': {
		entity:
			| 'leads'
			| 'people'
			| 'companies'
			| 'opportunities'
			| 'projects'
			| 'tasks';
		entity_id: number;
		resource?: {
			id?: number;
			type?: string;
		};
	};
	'tasks.create': {
		name?: string;
		related_resource?: {
			id?: number;
			type?: string;
		};
		assignee_id?: number;
		due_date?: number;
		reminder_date?: CopperJsonValue | null;
		priority?: string;
		status?: string;
		details?: string;
		tags?: Array<CopperJsonValue>;
		custom_fields?: Array<CopperJsonValue>;
	};
	'tasks.delete': {
		task_id: number;
	};
	'tasks.get': {
		task_id: number;
	};
	'tasks.search': {
		page_size?: number;
		sort_by?: string;
		custom_fields?: Array<{
			custom_field_definition_id?: number;
			allow_empty?: boolean;
		}>;
		project_ids?: Array<number>;
		assignee_ids?: Array<number>;
		minimum_due_date?: number;
		maximum_due_date?: number;
		followed?: number;
		opportunity_ids?: Array<number>;
		tags?: {
			option?: string;
			value?: Array<string>;
		};
		statuses?: Array<string>;
		page_number?: number;
	};
	'tasks.update': {
		task_id: number;
		details?: string | null;
		name?: string;
		related_resource?: {
			id?: number;
			type?: string;
		};
		assignee_id?: number;
		due_date?: number;
		reminder_date?: CopperJsonValue | null;
		priority?: 'None' | 'Low' | 'Medium' | 'High' | null;
		status?: 'Open' | 'Completed';
		tags?: Array<CopperJsonValue>;
		custom_fields?: Array<CopperJsonValue>;
	};
	'users.get': {
		user_id: number;
	};
	'users.search': {
		page_number?: number;
		page_size?: number;
	};
	'webhooks.create': {
		target: string;
		type:
			| 'lead'
			| 'person'
			| 'company'
			| 'opportunity'
			| 'project'
			| 'task'
			| 'activity_log';
		event: 'new' | 'update' | 'delete';
		secret?: Record<string, string>;
		headers?: Record<string, string>;
		custom_field_computed_values?: boolean;
	};
	'webhooks.delete': {
		webhook_id: number;
	};
	'webhooks.get': {
		webhook_id: number;
	};
	'webhooks.list': Record<string, never>;
	'webhooks.update': {
		webhook_id: number;
		target?: string;
		type?:
			| 'lead'
			| 'person'
			| 'company'
			| 'opportunity'
			| 'project'
			| 'task'
			| 'activity_log';
		event?: 'new' | 'update' | 'delete';
		secret?: Record<string, string>;
		headers?: Record<string, string>;
		custom_field_computed_values?: boolean;
	};
};

export type CopperOperationOutputs = {
	'account.get': {
		id?: number | null;
		name?: string | null;
	};
	'activities.create': {
		id?: number | null;
		parent?: {
			id?: number | null;
			type?: string | null;
		} | null;
		type?: {
			id?: number | null;
			category?: string | null;
		} | null;
		user_id?: number | null;
		details?: string | null;
		activity_date?: number | null;
		old_value?: CopperJsonValue | null;
		new_value?: CopperJsonValue | null;
		date_created?: number | null;
		date_modified?: number | null;
	};
	'activities.delete': {
		id?: number | null;
		is_deleted?: boolean | null;
	};
	'activities.get': {
		id?: number | null;
		parent?: {
			id?: number | null;
			type?: string | null;
		} | null;
		type?: {
			id?: number | null;
			category?: string | null;
		} | null;
		user_id?: number | null;
		details?: string | null;
		activity_date?: number | null;
		old_value?: CopperJsonValue | null;
		new_value?: CopperJsonValue | null;
		date_created?: number | null;
		date_modified?: number | null;
	};
	'activities.search': Array<{
		id?: number | null;
		parent?: {
			id?: number | null;
			type?: string | null;
		} | null;
		type?: {
			id?: number | null;
			category?: string | null;
		} | null;
		user_id?: number | null;
		details?: CopperJsonValue | null;
		activity_date?: number | null;
		old_value?: CopperJsonValue | null;
		new_value?: CopperJsonValue | null;
		date_created?: number | null;
		date_modified?: number | null;
	}>;
	'activityTypes.list': {
		user?: Array<{
			id?: number | null;
			category?: string | null;
			name?: string | null;
			is_disabled?: boolean | null;
			count_as_interaction?: boolean | null;
		}> | null;
		system?: Array<{
			id?: number | null;
			category?: string | null;
			name?: string | null;
			is_disabled?: boolean | null;
			count_as_interaction?: boolean | null;
		}> | null;
	};
	'companies.create': {
		id?: number | null;
		name?: string | null;
		address?: {
			street?: string | null;
			city?: string | null;
			state?: string | null;
			postal_code?: string | null;
			country?: CopperJsonValue | null;
		} | null;
		assignee_id?: CopperJsonValue | null;
		contact_type_id?: CopperJsonValue | null;
		details?: string | null;
		email_domain?: string | null;
		phone_numbers?: Array<{
			number?: string | null;
			category?: string | null;
		}> | null;
		socials?: Array<CopperJsonValue> | null;
		tags?: Array<CopperJsonValue> | null;
		websites?: Array<CopperJsonValue> | null;
		custom_fields?: Array<{
			custom_field_definition_id?: number | null;
			value?: CopperJsonValue | null;
		}> | null;
		interaction_count?: number | null;
		date_created?: number | null;
		date_modified?: number | null;
	};
	'companies.delete': {
		id?: number | null;
		is_deleted?: boolean | null;
	};
	'companies.get': {
		id?: number | null;
		name?: string | null;
		address?: {
			street?: string | null;
			city?: string | null;
			state?: string | null;
			postal_code?: string | null;
			country?: string | null;
		} | null;
		assignee_id?: CopperJsonValue | null;
		contact_type_id?: CopperJsonValue | null;
		details?: string | null;
		email_domain?: string | null;
		phone_numbers?: Array<{
			number?: string | null;
			category?: string | null;
		}> | null;
		socials?: Array<CopperJsonValue> | null;
		tags?: Array<CopperJsonValue> | null;
		websites?: Array<{
			url?: string | null;
			category?: string | null;
		}> | null;
		custom_fields?: Array<{
			custom_field_definition_id?: number | null;
			value?: CopperJsonValue | null;
		}> | null;
		interaction_count?: number | null;
		date_created?: number | null;
		date_modified?: number | null;
	};
	'companies.listActivities': Array<{
		id?: number | null;
		parent?: {
			id?: number | null;
			type?: string | null;
		} | null;
		type?: {
			id?: number | null;
			category?: string | null;
		} | null;
		user_id?: number | null;
		details?: string | null;
		activity_date?: number | null;
		old_value?: CopperJsonValue | null;
		new_value?: CopperJsonValue | null;
		date_created?: number | null;
		date_modified?: number | null;
	}>;
	'companies.search': Array<{
		id?: number | null;
		name?: string | null;
		address?: {
			street?: string | null;
			city?: string | null;
			state?: string | null;
			postal_code?: string | null;
			country?: CopperJsonValue | null;
		} | null;
		assignee_id?: CopperJsonValue | null;
		contact_type_id?: CopperJsonValue | null;
		details?: CopperJsonValue | null;
		email_domain?: string | null;
		phone_numbers?: Array<{
			number?: string | null;
			category?: string | null;
		}> | null;
		socials?: Array<CopperJsonValue> | null;
		tags?: Array<CopperJsonValue> | null;
		websites?: Array<{
			url?: string | null;
			category?: string | null;
		}> | null;
		custom_fields?: Array<CopperJsonValue> | null;
		interaction_count?: number | null;
		date_created?: number | null;
		date_modified?: number | null;
	}>;
	'companies.update': {
		id?: number | null;
		name?: string | null;
		address?: {
			street?: string | null;
			city?: string | null;
			state?: string | null;
			postal_code?: string | null;
			country?: string | null;
		} | null;
		assignee_id?: CopperJsonValue | null;
		contact_type_id?: CopperJsonValue | null;
		details?: string | null;
		email_domain?: string | null;
		phone_numbers?: Array<{
			number?: string | null;
			category?: string | null;
		}> | null;
		socials?: Array<CopperJsonValue> | null;
		tags?: Array<CopperJsonValue> | null;
		websites?: Array<{
			url?: string | null;
			category?: string | null;
		}> | null;
		custom_fields?: Array<{
			custom_field_definition_id?: number | null;
			value?: CopperJsonValue | null;
		}> | null;
		interaction_count?: number | null;
		date_created?: number | null;
		date_modified?: number | null;
	};
	'contactTypes.list': Array<{
		id?: number | null;
		name?: string | null;
	}>;
	'customActivityTypes.create': {
		id?: number | null;
		company_id?: number | null;
		icon_type?: string | null;
		is_disabled?: boolean | null;
		is_interaction?: boolean | null;
		name?: string | null;
		is_default_task_type?: CopperJsonValue | null;
	};
	'customActivityTypes.get': {
		id?: number | null;
		company_id?: number | null;
		icon_type?: string | null;
		is_disabled?: boolean | null;
		is_interaction?: boolean | null;
		name?: string | null;
		is_default_task_type?: CopperJsonValue | null;
	};
	'customActivityTypes.list': Array<{
		id?: number | null;
		company_id?: number | null;
		icon_type?: string | null;
		is_disabled?: boolean | null;
		is_interaction?: boolean | null;
		name?: string | null;
		is_default_task_type?: CopperJsonValue | null;
	}>;
	'customActivityTypes.update': {
		id?: number | null;
		company_id?: number | null;
		icon_type?: string | null;
		is_disabled?: boolean | null;
		is_interaction?: boolean | null;
		name?: string | null;
		is_default_task_type?: CopperJsonValue | null;
	};
	'customFieldDefinitions.create': {
		id?: number | null;
		name?: string | null;
		canonical_name?: CopperJsonValue | null;
		data_type?: string | null;
		available_on?: Array<string> | null;
		options?: Array<{
			id?: number | null;
			name?: string | null;
			rank?: number | null;
		}> | null;
	};
	'customFieldDefinitions.delete': {
		id?: number | null;
		is_deleted?: boolean | null;
	};
	'customFieldDefinitions.get': {
		id?: number | null;
		name?: string | null;
		data_type?: string | null;
		available_on?: Array<string> | null;
		options?: Array<{
			id?: number | null;
			name?: string | null;
			rank?: number | null;
		}> | null;
	};
	'customFieldDefinitions.list': Array<{
		id?: number | null;
		name?: string | null;
		data_type?: string | null;
		available_on?: Array<string> | null;
	}>;
	'customFieldDefinitions.update': {
		id?: number | null;
		name?: string | null;
		canonical_name?: CopperJsonValue | null;
		data_type?: string | null;
		available_on?: Array<string> | null;
		options?: Array<{
			id?: number | null;
			name?: string | null;
			rank?: number | null;
		}> | null;
	};
	'customerSources.list': Array<{
		id?: number | null;
		name?: string | null;
	}>;
	'files.create': {
		id?: number | null;
		is_deleted?: boolean | null;
		file_name?: string | null;
		file_size?: number | null;
		content_type?: string | null;
		creator_id?: number | null;
		date_created?: number | null;
		date_modified?: number | null;
	};
	'files.get': {
		id?: number | null;
		is_deleted?: boolean | null;
		file_name?: string | null;
		file_size?: number | null;
		content_type?: string | null;
		creator_id?: number | null;
		date_created?: number | null;
		date_modified?: number | null;
	};
	'files.list': Array<{
		id?: number | null;
		is_deleted?: boolean | null;
		file_name?: string | null;
		file_size?: number | null;
		content_type?: string | null;
		creator_id?: number | null;
		date_created?: number | null;
		date_modified?: CopperJsonValue | null;
	}>;
	'leadStatuses.list': Array<{
		id?: number | null;
		name?: string | null;
		order?: number | null;
		is_default?: boolean | null;
	}>;
	'leads.convert': {
		person?: {
			id?: number | null;
			name?: string | null;
			prefix?: CopperJsonValue | null;
			first_name?: string | null;
			middle_name?: CopperJsonValue | null;
			last_name?: string | null;
			suffix?: CopperJsonValue | null;
			address?: CopperJsonValue | null;
			assignee_id?: CopperJsonValue | null;
			company_id?: number | null;
			company_name?: string | null;
			contact_type_id?: number | null;
			details?: CopperJsonValue | null;
			emails?: Array<{
				email?: string | null;
				category?: string | null;
			}> | null;
			phone_numbers?: Array<CopperJsonValue> | null;
			socials?: Array<CopperJsonValue> | null;
			tags?: Array<CopperJsonValue> | null;
			title?: CopperJsonValue | null;
			websites?: Array<CopperJsonValue> | null;
			custom_fields?: Array<{
				custom_field_definition_id?: number | null;
				value?: string | null;
			}> | null;
			date_created?: number | null;
			date_modified?: number | null;
			interaction_count?: number | null;
		} | null;
		company?: {
			id?: number | null;
			name?: string | null;
			address?: CopperJsonValue | null;
			assignee_id?: number | null;
			contact_type_id?: number | null;
			details?: CopperJsonValue | null;
			email_domain?: string | null;
			phone_numbers?: Array<CopperJsonValue> | null;
			socials?: Array<CopperJsonValue> | null;
			tags?: Array<CopperJsonValue> | null;
			websites?: Array<CopperJsonValue> | null;
			custom_fields?: Array<{
				custom_field_definition_id?: number | null;
				value?: string | null;
			}> | null;
			interaction_count?: number | null;
			date_created?: number | null;
			date_modified?: number | null;
		} | null;
		opportunity?: {
			id?: number | null;
			name?: string | null;
			assignee_id?: CopperJsonValue | null;
			close_date?: CopperJsonValue | null;
			company_id?: number | null;
			company_name?: string | null;
			customer_source_id?: CopperJsonValue | null;
			details?: string | null;
			loss_reason_id?: CopperJsonValue | null;
			pipeline_id?: number | null;
			pipeline_stage_id?: number | null;
			primary_contact_id?: number | null;
			priority?: CopperJsonValue | null;
			status?: string | null;
			tags?: Array<CopperJsonValue> | null;
			interaction_count?: number | null;
			monetary_value?: number | null;
			win_probability?: number | null;
			date_created?: number | null;
			date_modified?: number | null;
			custom_fields?: Array<{
				custom_field_definition_id?: number | null;
				value?: string | null;
			}> | null;
		} | null;
	};
	'leads.create': {
		id?: number | null;
		name?: string | null;
		prefix?: CopperJsonValue | null;
		first_name?: string | null;
		last_name?: string | null;
		middle_name?: CopperJsonValue | null;
		suffix?: CopperJsonValue | null;
		address?: CopperJsonValue | null;
		assignee_id?: CopperJsonValue | null;
		company_name?: CopperJsonValue | null;
		customer_source_id?: number | null;
		details?: CopperJsonValue | null;
		email?: {
			email?: string | null;
			category?: string | null;
		} | null;
		interaction_count?: number | null;
		monetary_value?: CopperJsonValue | null;
		socials?: Array<CopperJsonValue> | null;
		status?: string | null;
		status_id?: number | null;
		tags?: Array<CopperJsonValue> | null;
		title?: CopperJsonValue | null;
		websites?: Array<CopperJsonValue> | null;
		phone_numbers?: Array<{
			number?: string | null;
			category?: string | null;
		}> | null;
		custom_fields?: Array<{
			custom_field_definition_id?: number | null;
			value?: string | null;
		}> | null;
		date_created?: number | null;
		date_modified?: number | null;
		date_last_contacted?: CopperJsonValue | null;
	};
	'leads.delete': {
		id?: number | null;
		is_deleted?: boolean | null;
	};
	'leads.get': {
		id?: number | null;
		name?: string | null;
		prefix?: CopperJsonValue | null;
		first_name?: string | null;
		last_name?: string | null;
		middle_name?: CopperJsonValue | null;
		suffix?: CopperJsonValue | null;
		address?: {
			street?: string | null;
			city?: string | null;
			state?: string | null;
			postal_code?: string | null;
			country?: string | null;
		} | null;
		assignee_id?: number | null;
		company_name?: string | null;
		customer_source_id?: number | null;
		details?: string | null;
		email?: {
			email?: string | null;
			category?: string | null;
		} | null;
		monetary_value?: number | null;
		socials?: Array<{
			url?: string | null;
			category?: string | null;
		}> | null;
		status?: string | null;
		status_id?: number | null;
		tags?: Array<string> | null;
		title?: string | null;
		websites?: Array<{
			url?: string | null;
			category?: string | null;
		}> | null;
		phone_numbers?: Array<{
			number?: string | null;
			category?: string | null;
		}> | null;
		custom_fields?: Array<{
			custom_field_definition_id?: number | null;
			value?: CopperJsonValue | null;
		}> | null;
		date_created?: number | null;
		date_modified?: number | null;
	};
	'leads.listActivities': Array<{
		id?: number | null;
		parent?: {
			id?: number | null;
			type?: string | null;
		} | null;
		type?: {
			id?: number | null;
			category?: string | null;
		} | null;
		user_id?: number | null;
		details?: string | null;
		activity_date?: number | null;
		old_value?: CopperJsonValue | null;
		new_value?: CopperJsonValue | null;
		date_created?: number | null;
		date_modified?: number | null;
	}>;
	'leads.search': Array<{
		id?: number | null;
		name?: string | null;
		prefix?: CopperJsonValue | null;
		first_name?: string | null;
		last_name?: CopperJsonValue | null;
		middle_name?: CopperJsonValue | null;
		suffix?: CopperJsonValue | null;
		address?: {
			street?: string | null;
			city?: string | null;
			state?: string | null;
			postal_code?: string | null;
			country?: string | null;
		} | null;
		assignee_id?: number | null;
		company_name?: string | null;
		customer_source_id?: number | null;
		details?: string | null;
		email?: {
			email?: string | null;
			category?: string | null;
		} | null;
		interaction_count?: number | null;
		monetary_unit?: CopperJsonValue | null;
		monetary_value?: number | null;
		socials?: Array<CopperJsonValue> | null;
		status?: string | null;
		status_id?: number | null;
		tags?: Array<CopperJsonValue> | null;
		title?: string | null;
		websites?: Array<{
			url?: string | null;
			category?: string | null;
		}> | null;
		phone_numbers?: Array<{
			number?: string | null;
			category?: string | null;
		}> | null;
		custom_fields?: Array<CopperJsonValue> | null;
		date_created?: number | null;
		date_modified?: number | null;
		date_last_contacted?: CopperJsonValue | null;
	}>;
	'leads.update': {
		id?: number | null;
		name?: string | null;
		prefix?: CopperJsonValue | null;
		first_name?: string | null;
		last_name?: string | null;
		middle_name?: CopperJsonValue | null;
		suffix?: CopperJsonValue | null;
		address?: {
			street?: string | null;
			city?: string | null;
			state?: string | null;
			postal_code?: string | null;
			country?: string | null;
		} | null;
		assignee_id?: number | null;
		company_name?: string | null;
		customer_source_id?: number | null;
		details?: string | null;
		email?: {
			email?: string | null;
			category?: string | null;
		} | null;
		interaction_count?: number | null;
		monetary_unit?: CopperJsonValue | null;
		monetary_value?: number | null;
		socials?: Array<{
			url?: string | null;
			category?: string | null;
		}> | null;
		status?: string | null;
		status_id?: number | null;
		tags?: Array<string> | null;
		title?: string | null;
		websites?: Array<{
			url?: string | null;
			category?: string | null;
		}> | null;
		phone_numbers?: Array<{
			number?: string | null;
			category?: string | null;
		}> | null;
		custom_fields?: Array<{
			custom_field_definition_id?: number | null;
			value?: (string | number | boolean | Array<number>) | null;
		}> | null;
		date_created?: number | null;
		date_modified?: number | null;
		date_last_contacted?: CopperJsonValue | null;
	};
	'leads.upsert': {
		id?: number | null;
		name?: string | null;
		prefix?: CopperJsonValue | null;
		first_name?: string | null;
		last_name?: string | null;
		middle_name?: CopperJsonValue | null;
		suffix?: CopperJsonValue | null;
		address?: CopperJsonValue | null;
		assignee_id?: CopperJsonValue | null;
		company_name?: CopperJsonValue | null;
		customer_source_id?: CopperJsonValue | null;
		details?: CopperJsonValue | null;
		email?: {
			email?: string | null;
			category?: string | null;
		} | null;
		interaction_count?: number | null;
		monetary_unit?: CopperJsonValue | null;
		monetary_value?: CopperJsonValue | null;
		socials?: Array<CopperJsonValue> | null;
		status?: string | null;
		status_id?: number | null;
		tags?: Array<CopperJsonValue> | null;
		title?: CopperJsonValue | null;
		websites?: Array<CopperJsonValue> | null;
		phone_numbers?: Array<CopperJsonValue> | null;
		custom_fields?: Array<{
			custom_field_definition_id?: number | null;
			value?: CopperJsonValue | null;
		}> | null;
		date_created?: number | null;
		date_modified?: number | null;
		date_last_contacted?: CopperJsonValue | null;
	};
	'lossReasons.list': Array<{
		id?: number | null;
		name?: string | null;
	}>;
	'opportunities.create': {
		id?: number | null;
		name?: string | null;
		assignee_id?: CopperJsonValue | null;
		close_date?: CopperJsonValue | null;
		company_id?: number | null;
		company_name?: string | null;
		customer_source_id?: number | null;
		details?: CopperJsonValue | null;
		loss_reason_id?: CopperJsonValue | null;
		pipeline_id?: number | null;
		pipeline_stage_id?: number | null;
		primary_contact_id?: number | null;
		priority?: string | null;
		status?: string | null;
		tags?: Array<CopperJsonValue> | null;
		interaction_count?: number | null;
		monetary_value?: CopperJsonValue | null;
		win_probability?: number | null;
		date_last_contacted?: CopperJsonValue | null;
		leads_converted_from?: Array<CopperJsonValue> | null;
		date_created?: number | null;
		date_modified?: number | null;
		custom_fields?: Array<{
			custom_field_definition_id?: number | null;
			value?: CopperJsonValue | null;
		}> | null;
	};
	'opportunities.delete': {
		id?: number | null;
		is_deleted?: boolean | null;
	};
	'opportunities.get': {
		id?: number | null;
		name?: string | null;
		assignee_id?: CopperJsonValue | null;
		close_date?: string | null;
		company_id?: number | null;
		company_name?: string | null;
		customer_source_id?: number | null;
		details?: string | null;
		loss_reason_id?: CopperJsonValue | null;
		pipeline_id?: number | null;
		pipeline_stage_id?: number | null;
		primary_contact_id?: CopperJsonValue | null;
		priority?: string | null;
		status?: string | null;
		tags?: Array<CopperJsonValue> | null;
		interaction_count?: number | null;
		monetary_value?: number | null;
		win_probability?: number | null;
		date_created?: number | null;
		date_modified?: number | null;
		custom_fields?: Array<{
			custom_field_definition_id?: number | null;
			value?: CopperJsonValue | null;
		}> | null;
	};
	'opportunities.search': Array<{
		id?: number | null;
		name?: string | null;
		assignee_id?: CopperJsonValue | null;
		close_date?: string | null;
		company_id?: number | null;
		company_name?: string | null;
		customer_source_id?: CopperJsonValue | null;
		details?: string | null;
		loss_reason_id?: CopperJsonValue | null;
		pipeline_id?: number | null;
		pipeline_stage_id?: number | null;
		primary_contact_id?: number | null;
		priority?: string | null;
		status?: string | null;
		tags?: Array<string> | null;
		interaction_count?: number | null;
		monetary_unit?: string | null;
		monetary_value?: number | null;
		win_probability?: number | null;
		date_stage_changed?: number | null;
		date_last_contacted?: CopperJsonValue | null;
		leads_converted_from?: Array<CopperJsonValue> | null;
		date_lead_created?: CopperJsonValue | null;
		date_created?: number | null;
		date_modified?: number | null;
		custom_fields?: Array<{
			custom_field_definition_id?: number | null;
			value?: number | null;
		}> | null;
	}>;
	'opportunities.update': {
		id?: number | null;
		name?: string | null;
		assignee_id?: CopperJsonValue | null;
		close_date?: string | null;
		company_id?: number | null;
		company_name?: string | null;
		customer_source_id?: number | null;
		details?: string | null;
		loss_reason_id?: CopperJsonValue | null;
		pipeline_id?: number | null;
		pipeline_stage_id?: number | null;
		primary_contact_id?: CopperJsonValue | null;
		priority?: string | null;
		status?: string | null;
		tags?: Array<CopperJsonValue> | null;
		interaction_count?: number | null;
		monetary_value?: number | null;
		win_probability?: number | null;
		date_created?: number | null;
		date_modified?: number | null;
		custom_fields?: Array<{
			custom_field_definition_id?: number | null;
			value?: CopperJsonValue | null;
		}> | null;
	};
	'people.create': {
		id?: number | null;
		name?: string | null;
		prefix?: CopperJsonValue | null;
		first_name?: string | null;
		middle_name?: CopperJsonValue | null;
		last_name?: string | null;
		suffix?: CopperJsonValue | null;
		address?: CopperJsonValue | null;
		assignee_id?: CopperJsonValue | null;
		company_id?: CopperJsonValue | null;
		company_name?: CopperJsonValue | null;
		contact_type_id?: number | null;
		details?: CopperJsonValue | null;
		emails?: Array<{
			email?: string | null;
			category?: string | null;
		}> | null;
		phone_numbers?: Array<{
			number?: string | null;
			category?: string | null;
		}> | null;
		socials?: Array<CopperJsonValue> | null;
		tags?: Array<CopperJsonValue> | null;
		title?: CopperJsonValue | null;
		websites?: Array<CopperJsonValue> | null;
		custom_fields?: Array<{
			custom_field_definition_id?: number | null;
			value?: CopperJsonValue | null;
		}> | null;
		date_created?: number | null;
		date_modified?: number | null;
	};
	'people.delete': {
		id?: number | null;
		is_deleted?: boolean | null;
	};
	'people.get': {
		id?: number | null;
		name?: string | null;
		prefix?: CopperJsonValue | null;
		first_name?: string | null;
		middle_name?: CopperJsonValue | null;
		last_name?: string | null;
		suffix?: CopperJsonValue | null;
		address?: CopperJsonValue | null;
		assignee_id?: CopperJsonValue | null;
		company_id?: CopperJsonValue | null;
		company_name?: CopperJsonValue | null;
		contact_type_id?: number | null;
		details?: CopperJsonValue | null;
		emails?: Array<{
			email?: string | null;
			category?: string | null;
		}> | null;
		phone_numbers?: Array<{
			number?: string | null;
			category?: string | null;
		}> | null;
		socials?: Array<CopperJsonValue> | null;
		tags?: Array<CopperJsonValue> | null;
		title?: CopperJsonValue | null;
		websites?: Array<CopperJsonValue> | null;
		custom_fields?: Array<{
			custom_field_definition_id?: number | null;
			value?: CopperJsonValue | null;
		}> | null;
		date_created?: number | null;
		date_modified?: number | null;
		interaction_count?: number | null;
	};
	'people.getByEmail': {
		id?: number | null;
		name?: string | null;
		prefix?: CopperJsonValue | null;
		first_name?: string | null;
		middle_name?: CopperJsonValue | null;
		last_name?: string | null;
		suffix?: CopperJsonValue | null;
		address?: CopperJsonValue | null;
		assignee_id?: CopperJsonValue | null;
		company_id?: CopperJsonValue | null;
		company_name?: CopperJsonValue | null;
		contact_type_id?: number | null;
		details?: CopperJsonValue | null;
		emails?: Array<{
			email?: string | null;
			category?: string | null;
		}> | null;
		phone_numbers?: Array<{
			number?: string | null;
			category?: string | null;
		}> | null;
		socials?: Array<CopperJsonValue> | null;
		tags?: Array<CopperJsonValue> | null;
		title?: CopperJsonValue | null;
		websites?: Array<CopperJsonValue> | null;
		custom_fields?: Array<{
			custom_field_definition_id?: number | null;
			value?: CopperJsonValue | null;
		}> | null;
		date_created?: number | null;
		date_modified?: number | null;
		interaction_count?: number | null;
	};
	'people.listActivities': Array<{
		id?: number | null;
		parent?: {
			id?: number | null;
			type?: string | null;
		} | null;
		type?: {
			id?: number | null;
			category?: string | null;
		} | null;
		user_id?: number | null;
		details?: string | null;
		activity_date?: number | null;
		old_value?: CopperJsonValue | null;
		new_value?: CopperJsonValue | null;
		date_created?: number | null;
		date_modified?: number | null;
	}>;
	'people.search': Array<{
		id?: number | null;
		name?: string | null;
		prefix?: CopperJsonValue | null;
		first_name?: string | null;
		middle_name?: CopperJsonValue | null;
		last_name?: string | null;
		suffix?: string | null;
		address?: {
			street?: string | null;
			city?: string | null;
			state?: string | null;
			postal_code?: string | null;
			country?: string | null;
		} | null;
		assignee_id?: CopperJsonValue | null;
		company_id?: number | null;
		company_name?: string | null;
		contact_type_id?: number | null;
		details?: CopperJsonValue | null;
		emails?: Array<{
			email?: string | null;
			category?: string | null;
		}> | null;
		phone_numbers?: Array<CopperJsonValue> | null;
		socials?: Array<CopperJsonValue> | null;
		tags?: Array<CopperJsonValue> | null;
		title?: string | null;
		websites?: Array<CopperJsonValue> | null;
		custom_fields?: Array<{
			custom_field_definition_id?: number | null;
			value?: CopperJsonValue | null;
		}> | null;
		date_created?: number | null;
		date_modified?: number | null;
		date_last_contacted?: CopperJsonValue | null;
		interaction_count?: number | null;
		leads_converted_from?: Array<CopperJsonValue> | null;
		date_lead_created?: CopperJsonValue | null;
	}>;
	'people.update': {
		id?: number | null;
		name?: string | null;
		prefix?: CopperJsonValue | null;
		first_name?: string | null;
		middle_name?: CopperJsonValue | null;
		last_name?: string | null;
		suffix?: CopperJsonValue | null;
		address?: {
			street?: string | null;
			city?: string | null;
			state?: string | null;
			postal_code?: string | null;
			country?: string | null;
		} | null;
		assignee_id?: number | null;
		company_id?: CopperJsonValue | null;
		company_name?: CopperJsonValue | null;
		contact_type_id?: number | null;
		details?: string | null;
		emails?: Array<CopperJsonValue> | null;
		phone_numbers?: Array<CopperJsonValue> | null;
		socials?: Array<CopperJsonValue> | null;
		tags?: Array<CopperJsonValue> | null;
		title?: CopperJsonValue | null;
		websites?: Array<CopperJsonValue> | null;
		custom_fields?: Array<{
			custom_field_definition_id?: number | null;
			value?: CopperJsonValue | null;
		}> | null;
		date_created?: number | null;
		date_modified?: number | null;
		interaction_count?: number | null;
	};
	'pipelineStages.list': Array<{
		id?: number | null;
		name?: string | null;
		pipeline_id?: number | null;
		win_probability?: number | null;
	}>;
	'pipelineStages.listByPipeline': Array<{
		id?: number | null;
		name?: string | null;
		pipeline_id?: number | null;
		win_probability?: number | null;
	}>;
	'pipelines.list': Array<{
		id?: number | null;
		name?: string | null;
		stages?: Array<{
			id?: number | null;
			name?: string | null;
			win_probability?: number | null;
		}> | null;
	}>;
	'projects.create': {
		id?: number | null;
		name?: string | null;
		related_resource?: CopperJsonValue | null;
		assignee_id?: CopperJsonValue | null;
		status?: string | null;
		details?: CopperJsonValue | null;
		tags?: Array<CopperJsonValue> | null;
		custom_fields?: Array<CopperJsonValue> | null;
		date_created?: number | null;
		date_modified?: number | null;
	};
	'projects.delete': {
		id?: number | null;
		is_deleted?: boolean | null;
	};
	'projects.get': {
		id?: number | null;
		name?: string | null;
		related_resource?: {
			id?: number | null;
			type?: string | null;
		} | null;
		assignee_id?: CopperJsonValue | null;
		status?: string | null;
		details?: string | null;
		tags?: Array<CopperJsonValue> | null;
		custom_fields?: Array<CopperJsonValue> | null;
		date_created?: number | null;
		date_modified?: number | null;
	};
	'projects.search': Array<{
		id?: number | null;
		name?: string | null;
		address?: {
			street?: string | null;
			city?: string | null;
			state?: string | null;
			postal_code?: string | null;
			country?: CopperJsonValue | null;
		} | null;
		assignee_id?: CopperJsonValue | null;
		contact_type_id?: CopperJsonValue | null;
		details?: string | null;
		email_domain?: string | null;
		phone_numbers?: Array<{
			number?: string | null;
			category?: string | null;
		}> | null;
		socials?: Array<CopperJsonValue> | null;
		tags?: Array<CopperJsonValue> | null;
		websites?: Array<{
			url?: string | null;
			category?: string | null;
		}> | null;
		custom_fields?: Array<{
			custom_field_definition_id?: number | null;
			value?: CopperJsonValue | null;
		}> | null;
		interaction_count?: number | null;
		date_created?: number | null;
		date_modified?: number | null;
	}>;
	'projects.update': {
		id?: number | null;
		name?: string | null;
		related_resource?: {
			id?: number | null;
			type?: string | null;
		} | null;
		assignee_id?: CopperJsonValue | null;
		status?: string | null;
		details?: string | null;
		tags?: Array<CopperJsonValue> | null;
		custom_fields?: Array<CopperJsonValue> | null;
		date_created?: number | null;
		date_modified?: number | null;
	};
	'records.searchByCustomField': Array<{
		id?: number | null;
		name?: string | null;
		prefix?: CopperJsonValue | null;
		first_name?: string | null;
		last_name?: CopperJsonValue | null;
		middle_name?: CopperJsonValue | null;
		suffix?: CopperJsonValue | null;
		address?: {
			street?: string | null;
			city?: string | null;
			state?: string | null;
			postal_code?: string | null;
			country?: CopperJsonValue | null;
		} | null;
		assignee_id?: CopperJsonValue | null;
		company_name?: string | null;
		customer_source_id?: number | null;
		details?: string | null;
		email?: {
			email?: string | null;
			category?: string | null;
		} | null;
		interaction_count?: number | null;
		monetary_unit?: CopperJsonValue | null;
		monetary_value?: number | null;
		socials?: Array<CopperJsonValue> | null;
		status?: string | null;
		status_id?: number | null;
		tags?: Array<string> | null;
		title?: string | null;
		websites?: Array<{
			url?: string | null;
			category?: string | null;
		}> | null;
		phone_numbers?: Array<{
			number?: string | null;
			category?: string | null;
		}> | null;
		custom_fields?: Array<{
			custom_field_definition_id?: number | null;
			value?: string | null;
		}> | null;
		date_created?: number | null;
		date_modified?: number | null;
		date_last_contacted?: CopperJsonValue | null;
	}>;
	'relatedLinks.create': {
		id?: number | null;
		custom_field_definition_id?: number | null;
		source?: {
			id?: number | null;
			entity_type?: string | null;
			name?: string | null;
		} | null;
		target?: {
			id?: number | null;
			entity_type?: string | null;
			name?: string | null;
		} | null;
	};
	'relatedLinks.delete': {
		ids?: Array<number> | null;
		is_deleted?: boolean | null;
	};
	'relatedLinks.list': Array<{
		id?: number | null;
		custom_field_definition_id?: number | null;
		source?: {
			id?: number | null;
			entity_type?: string | null;
			name?: string | null;
		} | null;
		target?: {
			id?: number | null;
			entity_type?: string | null;
			name?: string | null;
		} | null;
	}>;
	'relationships.create': {
		added?: boolean | null;
		resource?: {
			id?: number | null;
			type?: string | null;
		} | null;
	};
	'relationships.list': Array<{
		id?: number | null;
		type?: string | null;
	}>;
	'relationships.listByType': Array<{
		id?: number | null;
		type?: string | null;
	}>;
	'relationships.remove': {
		removed?: boolean | null;
		resource?: {
			id?: number | null;
			type?: string | null;
		} | null;
	};
	'tasks.create': {
		id?: number | null;
		name?: string | null;
		related_resource?: {
			id?: CopperJsonValue | null;
			type?: CopperJsonValue | null;
		} | null;
		assignee_id?: number | null;
		due_date?: CopperJsonValue | null;
		reminder_date?: CopperJsonValue | null;
		completed_date?: CopperJsonValue | null;
		priority?: string | null;
		status?: string | null;
		details?: CopperJsonValue | null;
		tags?: Array<CopperJsonValue> | null;
		custom_fields?: Array<CopperJsonValue> | null;
		date_created?: number | null;
		date_modified?: number | null;
	};
	'tasks.delete': {
		id?: number | null;
		is_deleted?: boolean | null;
	};
	'tasks.get': {
		id?: number | null;
		name?: string | null;
		related_resource?: {
			id?: number | null;
			type?: string | null;
		} | null;
		assignee_id?: number | null;
		due_date?: number | null;
		reminder_date?: CopperJsonValue | null;
		completed_date?: CopperJsonValue | null;
		priority?: string | null;
		status?: string | null;
		details?: CopperJsonValue | null;
		tags?: Array<CopperJsonValue> | null;
		custom_fields?: Array<CopperJsonValue> | null;
		date_created?: number | null;
		date_modified?: number | null;
	};
	'tasks.search': Array<{
		id?: number | null;
		name?: string | null;
		related_resource?: {
			id?: number | null;
			type?: string | null;
		} | null;
		assignee_id?: CopperJsonValue | null;
		due_date?: number | null;
		reminder_date?: CopperJsonValue | null;
		completed_date?: number | null;
		priority?: string | null;
		status?: string | null;
		details?: CopperJsonValue | null;
		tags?: Array<CopperJsonValue> | null;
		custom_fields?: Array<{
			custom_field_definition_id?: number | null;
			value?: CopperJsonValue | null;
		}> | null;
		date_created?: number | null;
		date_modified?: number | null;
		custom_activity_type_id?: number | null;
	}>;
	'tasks.update': {
		id?: number | null;
		name?: string | null;
		related_resource?: {
			id?: number | null;
			type?: string | null;
		} | null;
		assignee_id?: number | null;
		due_date?: number | null;
		reminder_date?: CopperJsonValue | null;
		completed_date?: CopperJsonValue | null;
		priority?: string | null;
		status?: string | null;
		details?: string | null;
		tags?: Array<CopperJsonValue> | null;
		custom_fields?: Array<CopperJsonValue> | null;
		date_created?: number | null;
		date_modified?: number | null;
	};
	'users.get': {
		id?: number | null;
		name?: string | null;
		email?: string | null;
	};
	'users.search': Array<{
		id?: number | null;
		name?: string | null;
		email?: string | null;
	}>;
	'webhooks.create': {
		id?: number | null;
		target?: string | null;
		type?: string | null;
		event?: string | null;
		secret?: {
			secret?: string | null;
			key?: string | null;
		} | null;
		created_at?: number | null;
	};
	'webhooks.delete': {
		id?: number | null;
	};
	'webhooks.get': {
		id?: number | null;
		target?: string | null;
		type?: string | null;
		event?: string | null;
		secret?: {
			secret?: string | null;
			key?: string | null;
		} | null;
		created_at?: number | null;
	};
	'webhooks.list': Array<{
		id?: number | null;
		target?: string | null;
		type?: string | null;
		event?: string | null;
		secret?: {
			secret?: string | null;
			key?: string | null;
		} | null;
		created_at?: number | null;
	}>;
	'webhooks.update': {
		id?: number | null;
		target?: string | null;
		type?: string | null;
		event?: string | null;
		secret?: {
			secret?: string | null;
			key?: string | null;
		} | null;
		created_at?: number | null;
	};
};
