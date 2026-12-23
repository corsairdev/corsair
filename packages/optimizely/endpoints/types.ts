import { z } from 'zod';

const segment = z
	.string()
	.trim()
	.min(1)
	.refine((x) => !['.', '..'].includes(x) && !/[\\/\x00-\x1f\x7f]/.test(x));

import { FileOutputSchema } from 'corsair/http';

// Variations, changes and extension configuration contain customer-defined JSON.
const json = z.json();
const identifier = z.union([
	z.number().int().nonnegative(),
	z.string().regex(/^\d+$/),
]);
export const optimizelyEndpointInputSchemas = {
	'attributes.create': z.strictObject({
		body: z
			.strictObject({
				archived: z.boolean().optional(),
				description: z.string().optional(),
				key: z.string(),
				name: z.string().optional(),
				project_id: identifier,
			})
			.refine((v) => Object.values(v).some((x) => x !== undefined)),
	}),
	'attributes.list': z.strictObject({
		per_page: z.number().int().positive().max(100).optional(),
		page: z.number().int().positive().optional(),
		project_id: identifier,
	}),
	'attributes.get': z.strictObject({ attribute_id: identifier }),
	'attributes.update': z.strictObject({
		attribute_id: identifier,
		body: z
			.strictObject({
				archived: z.boolean().optional(),
				description: z.string().optional(),
				key: z.string().optional(),
				name: z.string().optional(),
			})
			.refine((v) => Object.values(v).some((x) => x !== undefined)),
	}),
	'attributes.archive': z.strictObject({ attribute_id: identifier }),
	'attribution.getVisitor': z.strictObject({
		account_id: identifier,
		visitor_id: segment,
		start_time: z.string().optional(),
		end_time: z.string().optional(),
	}),
	'audiences.list': z.strictObject({
		per_page: z.number().int().positive().max(100).optional(),
		page: z.number().int().positive().optional(),
		project_id: identifier,
		for_journey: z.boolean().optional(),
		archived: z.boolean().optional(),
	}),
	'audiences.create': z.strictObject({
		body: z
			.strictObject({
				archived: z.boolean().optional(),
				conditions: z.string().optional(),
				description: z.string().optional(),
				for_journey: z.boolean().optional(),
				is_classic: z.boolean().optional(),
				name: z.string().optional(),
				project_id: identifier,
				segmentation: z.boolean().optional(),
			})
			.refine((v) => Object.values(v).some((x) => x !== undefined)),
	}),
	'audiences.get': z.strictObject({ audience_id: identifier }),
	'audiences.update': z.strictObject({
		audience_id: identifier,
		body: z
			.strictObject({
				archived: z.boolean().optional(),
				conditions: z.string().optional(),
				description: z.string().optional(),
				for_journey: z.boolean().optional(),
				name: z.string().optional(),
				segmentation: z.boolean().optional(),
			})
			.refine((v) => Object.values(v).some((x) => x !== undefined)),
	}),
	'billing.usage': z.strictObject({
		account_id: identifier,
		per_page: z.number().int().positive().max(100).optional(),
		page: z.number().int().positive().optional(),
		usage_date_from: z.string(),
		usage_date_to: z.string(),
		platforms: z.array(z.string()).optional(),
		query: z.string().optional(),
		sort: z.string().optional(),
		order: z.string().optional(),
	}),
	'billing.summary': z.strictObject({ account_id: identifier }),
	'campaigns.list': z.strictObject({
		per_page: z.number().int().positive().max(100).optional(),
		page: z.number().int().positive().optional(),
		project_id: identifier,
		for_journey: z.boolean().optional(),
		archived: z.boolean().optional(),
	}),
	'campaigns.create': z.strictObject({
		action: z.string().optional(),
		body: z
			.strictObject({
				archived: z.boolean().optional(),
				changes: z.array(json).optional(),
				custom_field_values: z.record(z.string(), json).optional(),
				description: z.string().optional(),
				experiment_priorities: z.array(json).optional(),
				for_journey: z.boolean().optional(),
				holdback: z.number().int().optional(),
				journey_id: z.string().optional(),
				metrics: z.array(json).optional(),
				name: z.string().optional(),
				page_ids: z.array(json).optional(),
				project_id: identifier,
				type: z.string().optional(),
				url_targeting: z.record(z.string(), json).optional(),
			})
			.refine((v) => Object.values(v).some((x) => x !== undefined)),
	}),
	'campaigns.archive': z.strictObject({ campaign_id: identifier }),
	'campaigns.update': z.strictObject({
		campaign_id: identifier,
		action: z.string().optional(),
		body: z
			.strictObject({
				changes: z.array(json).optional(),
				concluded: z.boolean().optional(),
				concluded_conclusions: z.string().optional(),
				concluded_results_outcome: z.string().optional(),
				description: z.string().optional(),
				experiment_priorities: z.array(json).optional(),
				for_journey: z.boolean().optional(),
				holdback: z.number().int().optional(),
				journey_id: z.string().optional(),
				metrics: z.array(json).optional(),
				name: z.string().optional(),
				page_ids: z.array(json).optional(),
				url_targeting: z.record(z.string(), json).optional(),
			})
			.refine((v) => Object.values(v).some((x) => x !== undefined)),
	}),
	'campaigns.get': z.strictObject({ campaign_id: identifier }),
	'campaigns.results': z.strictObject({
		campaign_id: identifier,
		start_time: z.string().optional(),
		end_time: z.string().optional(),
		browser: z.string().optional(),
		device: z.string().optional(),
		source: z.string().optional(),
		attribute_id: identifier.optional(),
		attribute_value: z.string().optional(),
		segment_conditions: z.string().optional(),
	}),
	'campaigns.shareResults': z.strictObject({ campaign_id: identifier }),
	'changes.list': z.strictObject({
		project_id: identifier,
		id: z.array(identifier).optional(),
		start_time: z.string().optional(),
		end_time: z.string().optional(),
		user: z.array(z.string()).optional(),
		entity_type: z.array(z.string()).optional(),
		source: z.string().optional(),
		entity: z.array(z.string()).optional(),
		per_page: z.number().int().positive().max(100).optional(),
		page: z.number().int().positive().optional(),
	}),
	'events.list': z.strictObject({
		per_page: z.number().int().positive().max(100).optional(),
		page: z.number().int().positive().optional(),
		project_id: identifier,
		include_classic: z.boolean().optional(),
		skip_views: z.boolean().optional(),
	}),
	'events.get': z.strictObject({
		event_id: identifier,
		include_classic: z.boolean().optional(),
	}),
	'experiments.list': z
		.strictObject({
			per_page: z.number().int().positive().max(100).optional(),
			page: z.number().int().positive().optional(),
			project_id: identifier.optional(),
			campaign_id: identifier.optional(),
		})
		.refine((v) => v.project_id !== undefined || v.campaign_id !== undefined),
	'experiments.create': z.strictObject({
		action: z.string().optional(),
		body: z
			.strictObject({
				audience_conditions: z.string().optional(),
				campaign_id: identifier.optional(),
				changes: z.array(json).optional(),
				custom_field_values: z.record(z.string(), json).optional(),
				description: z.string().optional(),
				environments: z.record(z.string(), json).optional(),
				feature_id: identifier.optional(),
				feature_key: z.string().optional(),
				feature_name: z.string().optional(),
				holdback: z.number().int().optional(),
				key: z.string().optional(),
				metrics: z.array(json).optional(),
				multivariate_traffic_policy: z.string().optional(),
				name: z.string().optional(),
				page_ids: z.array(json).optional(),
				project_id: identifier,
				results_token: z.string().optional(),
				schedule: z.record(z.string(), json).optional(),
				traffic_allocation: z.number().int().optional(),
				type: z.string().optional(),
				url_targeting: z.record(z.string(), json).optional(),
				variations: z.array(json).optional(),
				whitelist: z.array(json).optional(),
			})
			.refine((v) => Object.values(v).some((x) => x !== undefined)),
	}),
	'experiments.update': z.strictObject({
		experiment_id: identifier,
		action: z.string().optional(),
		body: z
			.strictObject({
				audience_conditions: z.string().optional(),
				changes: z.array(json).optional(),
				custom_field_values: z.record(z.string(), json).optional(),
				description: z.string().optional(),
				environments: z.record(z.string(), json).optional(),
				feature_id: identifier.optional(),
				holdback: z.number().int().optional(),
				key: z.string().optional(),
				metrics: z.array(json).optional(),
				name: z.string().optional(),
				page_ids: z.array(json).optional(),
				schedule: z.record(z.string(), json).optional(),
				traffic_allocation: z.number().int().optional(),
				url_targeting: z.record(z.string(), json).optional(),
				variations: z.array(json).optional(),
				whitelist: z.array(json).optional(),
			})
			.refine((v) => Object.values(v).some((x) => x !== undefined)),
	}),
	'experiments.archive': z.strictObject({ experiment_id: identifier }),
	'experiments.get': z.strictObject({ experiment_id: identifier }),
	'experiments.results': z.strictObject({
		experiment_id: identifier,
		baseline_variation_id: z.string().optional(),
		start_time: z.string().optional(),
		end_time: z.string().optional(),
		browser: z.string().optional(),
		device: z.string().optional(),
		source: z.string().optional(),
		attribute_id: identifier.optional(),
		attribute_value: z.string().optional(),
		segment_conditions: z.string().optional(),
	}),
	'experiments.shareResults': z.strictObject({ experiment_id: identifier }),
	'sections.create': z.strictObject({
		experiment_id: identifier,
		body: z
			.strictObject({
				archived: z.boolean().optional(),
				description: z.string().optional(),
				experiment_id: identifier.optional(),
				id: identifier.optional(),
				name: z.string().optional(),
				project_id: identifier.optional(),
				variations: z.array(json),
			})
			.refine((v) => Object.values(v).some((x) => x !== undefined)),
	}),
	'sections.list': z.strictObject({
		experiment_id: identifier,
		per_page: z.number().int().positive().max(100).optional(),
		page: z.number().int().positive().optional(),
	}),
	'sections.get': z.strictObject({
		section_id: identifier,
		experiment_id: identifier,
	}),
	'sections.update': z.strictObject({
		section_id: identifier,
		experiment_id: identifier,
		body: z
			.strictObject({
				archived: z.boolean().optional(),
				description: z.string().optional(),
				name: z.string().optional(),
				variations: z.array(json).optional(),
			})
			.refine((v) => Object.values(v).some((x) => x !== undefined)),
	}),
	'sections.archive': z.strictObject({
		section_id: identifier,
		experiment_id: identifier,
	}),
	'experiments.timeSeries': z.strictObject({
		experiment_id: identifier,
		baseline_variation_id: z.string().optional(),
		start_time: z.string().optional(),
		end_time: z.string().optional(),
		browser: z.string().optional(),
		device: z.string().optional(),
		source: z.string().optional(),
		attribute_id: identifier.optional(),
		attribute_value: z.string().optional(),
		segment_conditions: z.string().optional(),
	}),
	'campaigns.exportResults': z.strictObject({
		campaign_id: identifier,
		start_time: z.string().optional(),
		end_time: z.string().optional(),
		browser: z.string().optional(),
		device: z.string().optional(),
		source: z.string().optional(),
		attribute_id: identifier.optional(),
		attribute_value: z.string().optional(),
		segment_conditions: z.string().optional(),
	}),
	'experiments.exportResults': z.strictObject({
		experiment_id: identifier,
		baseline_variation_id: z.string().optional(),
		start_time: z.string().optional(),
		end_time: z.string().optional(),
		browser: z.string().optional(),
		device: z.string().optional(),
		source: z.string().optional(),
		attribute_id: identifier.optional(),
		attribute_value: z.string().optional(),
		segment_conditions: z.string().optional(),
	}),
	'extensions.list': z.strictObject({
		per_page: z.number().int().positive().max(100).optional(),
		page: z.number().int().positive().optional(),
		project_id: identifier,
	}),
	'extensions.create': z.strictObject({
		body: z
			.strictObject({
				description: z.string().optional(),
				edit_url: z.string(),
				enabled: z.boolean().optional(),
				fields: z.array(json).optional(),
				implementation: z.record(z.string(), json),
				name: z.string(),
				project_id: identifier,
			})
			.refine((v) => Object.values(v).some((x) => x !== undefined)),
	}),
	'extensions.update': z.strictObject({
		extension_id: identifier,
		body: z
			.strictObject({
				archived: z.boolean().optional(),
				description: z.string().optional(),
				edit_url: z.string().optional(),
				enabled: z.boolean().optional(),
				fields: z.array(json).optional(),
				implementation: z.record(z.string(), json).optional(),
				name: z.string().optional(),
			})
			.refine((v) => Object.values(v).some((x) => x !== undefined)),
	}),
	'extensions.archive': z.strictObject({ extension_id: identifier }),
	'extensions.get': z.strictObject({ extension_id: identifier }),
	'groups.list': z.strictObject({
		per_page: z.number().int().positive().max(100).optional(),
		page: z.number().int().positive().optional(),
		project_id: identifier,
	}),
	'groups.create': z.strictObject({
		body: z
			.strictObject({
				archived: z.boolean().optional(),
				description: z.string().optional(),
				entities: z.array(json).optional(),
				name: z.string(),
				project_id: identifier,
			})
			.refine((v) => Object.values(v).some((x) => x !== undefined)),
	}),
	'groups.get': z.strictObject({ group_id: identifier }),
	'groups.archive': z.strictObject({ group_id: identifier }),
	'groups.update': z.strictObject({
		group_id: identifier,
		body: z
			.strictObject({
				archived: z.boolean().optional(),
				description: z.string().optional(),
				entities: z.array(json).optional(),
				name: z.string().optional(),
			})
			.refine((v) => Object.values(v).some((x) => x !== undefined)),
	}),
	'privacy.listBySource': z.strictObject({
		per_page: z.number().int().positive().max(100).optional(),
		page: z.number().int().positive().optional(),
		data_source: z.string(),
		status: z.string(),
	}),
	'privacy.update': z.strictObject({
		request_id: identifier,
		body: z
			.strictObject({
				completed_at_time: z.string().optional(),
				export_location: z.string().optional(),
				processing_started_time: z.string().optional(),
				status: z.string(),
			})
			.refine((v) => Object.values(v).some((x) => x !== undefined)),
	}),
	'privacy.postUpdate': z.strictObject({
		request_id: identifier,
		body: z
			.strictObject({
				completed_at_time: z.string().optional(),
				export_location: z.string().optional(),
				processing_started_time: z.string().optional(),
				status: z.string(),
			})
			.refine((v) => Object.values(v).some((x) => x !== undefined)),
	}),
	'listAttributes.create': z.strictObject({
		body: z
			.strictObject({
				archived: z.boolean().optional(),
				description: z.string().optional(),
				key_field: z.string(),
				list_content: z.string().optional(),
				list_type: z.string().optional(),
				name: z.string(),
				project_id: identifier,
			})
			.refine((v) => Object.values(v).some((x) => x !== undefined)),
	}),
	'listAttributes.list': z.strictObject({
		project_id: identifier,
		per_page: z.number().int().positive().max(100).optional(),
		page: z.number().int().positive().optional(),
	}),
	'listAttributes.update': z.strictObject({
		list_attribute_id: identifier,
		body: z
			.strictObject({
				archived: z.boolean().optional(),
				description: z.string().optional(),
				key_field: z.string().optional(),
				list_content: z.string().optional(),
				list_type: z.string().optional(),
				name: z.string().optional(),
			})
			.refine((v) => Object.values(v).some((x) => x !== undefined)),
	}),
	'listAttributes.get': z.strictObject({ list_attribute_id: identifier }),
	'listAttributes.archive': z.strictObject({ list_attribute_id: identifier }),
	'pages.list': z.strictObject({
		per_page: z.number().int().positive().max(100).optional(),
		page: z.number().int().positive().optional(),
		project_id: identifier,
		include_single_use: z.boolean().optional(),
	}),
	'pages.create': z.strictObject({
		body: z
			.strictObject({
				activation_code: z.string().optional(),
				activation_type: z.string().optional(),
				archived: z.boolean().optional(),
				category: z.string().optional(),
				conditions: z.string().optional(),
				edit_url: z.string(),
				key: z.string().optional(),
				name: z.string(),
				page_type: z.string().optional(),
				project_id: identifier,
			})
			.refine((v) => Object.values(v).some((x) => x !== undefined)),
	}),
	'pages.archive': z.strictObject({ page_id: identifier }),
	'pages.get': z.strictObject({ page_id: identifier }),
	'pages.update': z.strictObject({
		page_id: identifier,
		body: z
			.strictObject({
				activation_code: z.string().optional(),
				activation_type: z.string().optional(),
				archived: z.boolean().optional(),
				category: z.string().optional(),
				conditions: z.string().optional(),
				edit_url: z.string().optional(),
				key: z.string().optional(),
				name: z.string().optional(),
				page_type: z.string().optional(),
			})
			.refine((v) => Object.values(v).some((x) => x !== undefined)),
	}),
	'pageEvents.create': z.strictObject({
		page_id: identifier,
		body: z
			.strictObject({
				archived: z.boolean().optional(),
				category: z.string().optional(),
				config: z.record(z.string(), json).optional(),
				description: z.string().optional(),
				event_type: z.string(),
				key: z.string().optional(),
				name: z.string(),
				variation_specific: z.boolean().optional(),
			})
			.refine((v) => Object.values(v).some((x) => x !== undefined)),
	}),
	'pageEvents.update': z.strictObject({
		page_id: identifier,
		event_id: identifier,
		body: z
			.strictObject({
				archived: z.boolean().optional(),
				category: z.string().optional(),
				config: z.record(z.string(), json).optional(),
				description: z.string().optional(),
				key: z.string().optional(),
				name: z.string().optional(),
				page_id: identifier.optional(),
				variation_specific: z.boolean().optional(),
			})
			.refine((v) => Object.values(v).some((x) => x !== undefined)),
	}),
	'pageEvents.archive': z.strictObject({
		page_id: identifier,
		event_id: identifier,
	}),
	'billing.plan': z.strictObject({}),
	'projects.create': z.strictObject({
		body: z
			.strictObject({
				confidence_threshold: z.number().optional(),
				dcp_service_id: identifier.optional(),
				description: z.string().optional(),
				is_flags_enabled: z.boolean().optional(),
				name: z.string(),
				platform: z.string().optional(),
				sdks: z.array(json).optional(),
				status: z.string().optional(),
				third_party_platform: z.string().optional(),
				web_snippet: z.record(z.string(), json).optional(),
			})
			.refine((v) => Object.values(v).some((x) => x !== undefined)),
	}),
	'projects.list': z.strictObject({
		filter: z.array(z.string()).optional(),
		per_page: z.number().int().positive().max(100).optional(),
		page: z.number().int().positive().optional(),
	}),
	'projects.update': z.strictObject({
		project_id: identifier,
		body: z
			.strictObject({
				confidence_threshold: z.number().optional(),
				dcp_service_id: identifier.optional(),
				description: z.string().optional(),
				name: z.string().optional(),
				status: z.string().optional(),
				web_snippet: z.record(z.string(), json).optional(),
			})
			.refine((v) => Object.values(v).some((x) => x !== undefined)),
	}),
	'projects.get': z.strictObject({ project_id: identifier }),
	'customEvents.create': z.strictObject({
		project_id: identifier,
		body: z
			.strictObject({
				archived: z.boolean().optional(),
				category: z.string().optional(),
				description: z.string().optional(),
				event_properties: z.array(json).optional(),
				event_type: z.string().optional(),
				key: z.string(),
				name: z.string().optional(),
			})
			.refine((v) => Object.values(v).some((x) => x !== undefined)),
	}),
	'customEvents.archive': z.strictObject({
		project_id: identifier,
		event_id: identifier,
	}),
	'customEvents.update': z.strictObject({
		project_id: identifier,
		event_id: identifier,
		body: z
			.strictObject({
				archived: z.boolean().optional(),
				category: z.string().optional(),
				description: z.string().optional(),
				key: z.string().optional(),
				name: z.string().optional(),
			})
			.refine((v) => Object.values(v).some((x) => x !== undefined)),
	}),
	'revisions.compare': z.strictObject({
		current: z.number().int(),
		target: z.number().int(),
		project_id: identifier,
	}),
	'search.query': z.strictObject({
		per_page: z.number().int().positive().max(100).optional(),
		page: z.number().int().positive().optional(),
		query: z.string(),
		project_id: z.array(identifier).optional(),
		type: z.array(z.string()).optional(),
		type_expand: z.array(z.string()).optional(),
		project_type: z.array(z.string()).optional(),
		expand: z.array(z.string()).optional(),
		archived: z.boolean().optional(),
		fullsearch: z.boolean().optional(),
		status: z.array(z.string()).optional(),
		sort: z.string().optional(),
		order: z.string().optional(),
		environment_key: z.string().optional(),
		audience_id: z.array(identifier).optional(),
	}),
	'privacy.create': z.strictObject({
		body: z
			.strictObject({
				data_type: z.string(),
				identifier: z.string(),
				identifier_type: z.string(),
				request_type: z.string(),
			})
			.refine((v) => Object.values(v).some((x) => x !== undefined)),
	}),
	'privacy.list': z.strictObject({
		per_page: z.number().int().positive().max(100).optional(),
		page: z.number().int().positive().optional(),
	}),
	'privacy.get': z.strictObject({ request_id: identifier }),
	'environments.list': z.strictObject({
		per_page: z.number().int().positive().max(100).optional(),
		page: z.number().int().positive().optional(),
		project_id: identifier,
	}),
	'environments.create': z.strictObject({
		body: z
			.strictObject({
				archived: z.boolean().optional(),
				description: z.string().optional(),
				has_restricted_permissions: z.boolean().optional(),
				key: z.string(),
				name: z.string(),
				priority: z.number().int().optional(),
				project_id: identifier,
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'environments.archive': z.strictObject({ environment_id: identifier }),
	'environments.get': z.strictObject({ environment_id: identifier }),
	'environments.update': z.strictObject({
		environment_id: identifier,
		body: z
			.strictObject({
				archived: z.boolean().optional(),
				description: z.string().optional(),
				has_restricted_permissions: z.boolean().optional(),
				key: z.string().optional(),
				name: z.string().optional(),
				priority: z.number().int().optional(),
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'environments.datafile': z.strictObject({ environment_id: identifier }),
	'features.list': z.strictObject({
		per_page: z.number().int().positive().max(100).optional(),
		page: z.number().int().positive().optional(),
		project_id: identifier,
	}),
	'features.create': z.strictObject({
		body: z
			.strictObject({
				archived: z.boolean().optional(),
				description: z.string().optional(),
				environments: z.record(z.string(), json).optional(),
				key: z.string(),
				name: z.string().optional(),
				project_id: identifier,
				variables: z.array(json).optional(),
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'features.archive': z.strictObject({ feature_id: identifier }),
	'features.get': z.strictObject({ feature_id: identifier }),
	'features.update': z.strictObject({
		feature_id: identifier,
		body: z
			.strictObject({
				archived: z.boolean().optional(),
				description: z.string().optional(),
				environments: z.record(z.string(), json).optional(),
				key: z.string().optional(),
				name: z.string().optional(),
				variables: z.array(json).optional(),
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'webhooks.list': z.strictObject({
		per_page: z.number().int().positive().max(100).optional(),
		page: z.number().int().positive().optional(),
		project_id: identifier,
	}),
	'webhooks.create': z.strictObject({
		project_id: identifier,
		body: z
			.strictObject({
				description: z.string().optional(),
				events: z
					.array(
						z.enum([
							'project.datafile_updated',
							'project.snippet_updated',
							'project.attribute_created',
							'project.attribute_updated',
							'project.attribute_deleted',
							'project.attribute_archived',
							'project.audience_created',
							'project.audience_updated',
							'project.audience_archived',
							'project.environment_created',
							'project.environment_updated',
							'project.environment_archived',
							'project.event_created',
							'project.event_updated',
							'project.event_deleted',
							'project.event_archived',
							'project.flag_created',
							'project.flag_updated',
							'project.flag_deleted',
							'project.flag_archived',
							'project.project_setting_created',
							'project.project_setting_updated',
							'project.project_setting_deleted',
							'project.ruleset_created',
							'project.ruleset_updated',
							'project.ruleset_deleted',
							'project.rule_created',
							'project.rule_updated',
							'project.rule_deleted',
							'project.variation_created',
							'project.variation_updated',
							'project.variation_deleted',
							'project.variation_archived',
							'project.variable_created',
							'project.variable_updated',
							'project.variable_deleted',
							'project.group_created',
							'project.group_updated',
							'project.group_deleted',
							'project.group_archived',
						]),
					)
					.min(1)
					.optional(),
				name: z.string(),
				project_id: identifier,
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'webhooks.remove': z.strictObject({ webhook_id: identifier }),
	'webhooks.get': z.strictObject({ webhook_id: identifier }),
	'webhooks.update': z.strictObject({
		webhook_id: identifier,
		body: z
			.strictObject({
				description: z.string().optional(),
				events: z
					.array(
						z.enum([
							'project.datafile_updated',
							'project.snippet_updated',
							'project.attribute_created',
							'project.attribute_updated',
							'project.attribute_deleted',
							'project.attribute_archived',
							'project.audience_created',
							'project.audience_updated',
							'project.audience_archived',
							'project.environment_created',
							'project.environment_updated',
							'project.environment_archived',
							'project.event_created',
							'project.event_updated',
							'project.event_deleted',
							'project.event_archived',
							'project.flag_created',
							'project.flag_updated',
							'project.flag_deleted',
							'project.flag_archived',
							'project.project_setting_created',
							'project.project_setting_updated',
							'project.project_setting_deleted',
							'project.ruleset_created',
							'project.ruleset_updated',
							'project.ruleset_deleted',
							'project.rule_created',
							'project.rule_updated',
							'project.rule_deleted',
							'project.variation_created',
							'project.variation_updated',
							'project.variation_deleted',
							'project.variation_archived',
							'project.variable_created',
							'project.variable_updated',
							'project.variable_deleted',
							'project.group_created',
							'project.group_updated',
							'project.group_deleted',
							'project.group_archived',
						]),
					)
					.min(1)
					.optional(),
				name: z.string().optional(),
				project_id: identifier.optional(),
			})
			.refine((v) => Object.keys(v).length > 0),
	}),
	'attributes.updateDescription': z.strictObject({
		attribute_id: identifier,
		description: z.string(),
	}),
	'audiences.updateDescription': z.strictObject({
		audience_id: identifier,
		description: z.string(),
	}),
	'listAttributes.updateDescription': z.strictObject({
		list_attribute_id: identifier,
		description: z.string(),
	}),
	'projects.updateDescription': z.strictObject({
		project_id: identifier,
		description: z.string(),
	}),
	'campaigns.updateDescription': z.strictObject({
		campaign_id: identifier,
		description: z.string(),
	}),
	'experiments.updateDescription': z.strictObject({
		experiment_id: identifier,
		description: z.string(),
	}),
	'extensions.updateDescription': z.strictObject({
		extension_id: identifier,
		description: z.string(),
	}),
	'environments.updateDescription': z.strictObject({
		environment_id: identifier,
		description: z.string(),
	}),
	'features.updateDescription': z.strictObject({
		feature_id: identifier,
		description: z.string(),
	}),
};
export const optimizelyEndpointOutputSchemas = {
	'attributes.create': z
		.looseObject({
			archived: z.boolean().nullish(),
			condition_type: z.string().nullish(),
			description: z.string().nullish(),
			id: identifier.or(z.literal('')).nullish(),
			key: z.string().nullish(),
			last_modified: z.string().nullish(),
			name: z.string().nullish(),
			project_id: identifier.nullish(),
		})
		.refine((v) => Object.keys(v).length > 0)
		.nullable(),
	'attributes.list': z.array(
		z
			.looseObject({
				archived: z.boolean().nullish(),
				condition_type: z.string().nullish(),
				description: z.string().nullish(),
				id: identifier.or(z.literal('')).nullish(),
				key: z.string().nullish(),
				last_modified: z.string().nullish(),
				name: z.string().nullish(),
				project_id: identifier.nullish(),
			})
			.refine((v) => Object.keys(v).length > 0),
	),
	'attributes.get': z
		.looseObject({
			archived: z.boolean().nullish(),
			condition_type: z.string().nullish(),
			description: z.string().nullish(),
			id: identifier.or(z.literal('')).nullish(),
			key: z.string().nullish(),
			last_modified: z.string().nullish(),
			name: z.string().nullish(),
			project_id: identifier.nullish(),
		})
		.refine((v) => Object.keys(v).length > 0),
	'attributes.update': z
		.looseObject({
			archived: z.boolean().nullish(),
			condition_type: z.string().nullish(),
			description: z.string().nullish(),
			id: identifier.or(z.literal('')).nullish(),
			key: z.string().nullish(),
			last_modified: z.string().nullish(),
			name: z.string().nullish(),
			project_id: identifier.nullish(),
		})
		.refine((v) => Object.keys(v).length > 0)
		.nullable(),
	'attributes.archive': z.null(),
	'attribution.getVisitor': z
		.looseObject({
			account_id: identifier.nullish(),
			bucketing_history: z.array(json).nullish(),
			visitor_id: z.string().nullish(),
		})
		.refine((v) => Object.keys(v).length > 0),
	'audiences.list': z.array(
		z
			.looseObject({
				archived: z.boolean().nullish(),
				conditions: z.string().nullish(),
				created: z.string().nullish(),
				description: z.string().nullish(),
				experiment_count: z.number().int().nullish(),
				for_journey: z.boolean().nullish(),
				id: identifier.nullish(),
				is_classic: z.boolean().nullish(),
				last_modified: z.string().nullish(),
				name: z.string().nullish(),
				project_id: identifier.nullish(),
				segmentation: z.boolean().nullish(),
			})
			.refine((v) => Object.keys(v).length > 0),
	),
	'audiences.create': z
		.looseObject({
			archived: z.boolean().nullish(),
			conditions: z.string().nullish(),
			created: z.string().nullish(),
			description: z.string().nullish(),
			experiment_count: z.number().int().nullish(),
			for_journey: z.boolean().nullish(),
			id: identifier.nullish(),
			is_classic: z.boolean().nullish(),
			last_modified: z.string().nullish(),
			name: z.string().nullish(),
			project_id: identifier.nullish(),
			segmentation: z.boolean().nullish(),
		})
		.refine((v) => Object.keys(v).length > 0)
		.nullable(),
	'audiences.get': z
		.looseObject({
			archived: z.boolean().nullish(),
			conditions: z.string().nullish(),
			created: z.string().nullish(),
			description: z.string().nullish(),
			experiment_count: z.number().int().nullish(),
			for_journey: z.boolean().nullish(),
			id: identifier.nullish(),
			is_classic: z.boolean().nullish(),
			last_modified: z.string().nullish(),
			name: z.string().nullish(),
			project_id: identifier.nullish(),
			segmentation: z.boolean().nullish(),
		})
		.refine((v) => Object.keys(v).length > 0),
	'audiences.update': z
		.looseObject({
			archived: z.boolean().nullish(),
			conditions: z.string().nullish(),
			created: z.string().nullish(),
			description: z.string().nullish(),
			experiment_count: z.number().int().nullish(),
			for_journey: z.boolean().nullish(),
			id: identifier.nullish(),
			is_classic: z.boolean().nullish(),
			last_modified: z.string().nullish(),
			name: z.string().nullish(),
			project_id: identifier.nullish(),
			segmentation: z.boolean().nullish(),
		})
		.refine((v) => Object.keys(v).length > 0)
		.nullable(),
	'billing.usage': z.array(
		z
			.looseObject({
				experiment_id: identifier.nullish(),
				experiment_name: z.string().nullish(),
				experiment_status: z.string().nullish(),
				impression_count: z.number().int().nullish(),
				platform: z.string().nullish(),
				project_id: identifier.nullish(),
				project_name: z.string().nullish(),
			})
			.refine((v) => Object.keys(v).length > 0),
	),
	'billing.summary': z
		.looseObject({
			allowance: z.number().int().nullish(),
			end_date: z.string().nullish(),
			last_update_date: z.string().nullish(),
			start_date: z.string().nullish(),
			usage: z.number().int().nullish(),
			usage_percentage: z.number().nullish(),
		})
		.refine((v) => Object.keys(v).length > 0),
	'campaigns.list': z.array(
		z
			.looseObject({
				archived: z.boolean().nullish(),
				changes: z.array(json).nullish(),
				concluded: z.boolean().nullish(),
				concluded_at: z.string().nullish(),
				concluded_by: z.string().nullish(),
				concluded_conclusions: z.string().nullish(),
				concluded_results_outcome: z.string().nullish(),
				created: z.string().nullish(),
				custom_field_values: z
					.union([z.record(z.string(), json), z.string()])
					.nullish(),
				description: z.string().nullish(),
				earliest: z.string().nullish(),
				experiment_priorities: z.array(json).nullish(),
				for_journey: z.boolean().nullish(),
				holdback: z.number().int().nullish(),
				id: identifier.nullish(),
				journey_id: z.string().nullish(),
				last_modified: z.string().nullish(),
				latest: z.string().nullish(),
				metrics: z.array(json).nullish(),
				name: z.string().nullish(),
				page_ids: z.array(json).nullish(),
				project_id: identifier.nullish(),
				status: z.string().nullish(),
				type: z.string().nullish(),
				url_targeting: z.record(z.string(), json).nullish(),
			})
			.refine((v) => Object.keys(v).length > 0),
	),
	'campaigns.create': z
		.looseObject({
			archived: z.boolean().nullish(),
			changes: z.array(json).nullish(),
			concluded: z.boolean().nullish(),
			concluded_at: z.string().nullish(),
			concluded_by: z.string().nullish(),
			concluded_conclusions: z.string().nullish(),
			concluded_results_outcome: z.string().nullish(),
			created: z.string().nullish(),
			custom_field_values: z
				.union([z.record(z.string(), json), z.string()])
				.nullish(),
			description: z.string().nullish(),
			earliest: z.string().nullish(),
			experiment_priorities: z.array(json).nullish(),
			for_journey: z.boolean().nullish(),
			holdback: z.number().int().nullish(),
			id: identifier.nullish(),
			journey_id: z.string().nullish(),
			last_modified: z.string().nullish(),
			latest: z.string().nullish(),
			metrics: z.array(json).nullish(),
			name: z.string().nullish(),
			page_ids: z.array(json).nullish(),
			project_id: identifier.nullish(),
			status: z.string().nullish(),
			type: z.string().nullish(),
			url_targeting: z.record(z.string(), json).nullish(),
		})
		.refine((v) => Object.keys(v).length > 0)
		.nullable(),
	'campaigns.archive': z.null(),
	'campaigns.update': z
		.looseObject({
			archived: z.boolean().nullish(),
			changes: z.array(json).nullish(),
			concluded: z.boolean().nullish(),
			concluded_at: z.string().nullish(),
			concluded_by: z.string().nullish(),
			concluded_conclusions: z.string().nullish(),
			concluded_results_outcome: z.string().nullish(),
			created: z.string().nullish(),
			custom_field_values: z
				.union([z.record(z.string(), json), z.string()])
				.nullish(),
			description: z.string().nullish(),
			earliest: z.string().nullish(),
			experiment_priorities: z.array(json).nullish(),
			for_journey: z.boolean().nullish(),
			holdback: z.number().int().nullish(),
			id: identifier.nullish(),
			journey_id: z.string().nullish(),
			last_modified: z.string().nullish(),
			latest: z.string().nullish(),
			metrics: z.array(json).nullish(),
			name: z.string().nullish(),
			page_ids: z.array(json).nullish(),
			project_id: identifier.nullish(),
			status: z.string().nullish(),
			type: z.string().nullish(),
			url_targeting: z.record(z.string(), json).nullish(),
		})
		.refine((v) => Object.keys(v).length > 0)
		.nullable(),
	'campaigns.get': z
		.looseObject({
			archived: z.boolean().nullish(),
			changes: z.array(json).nullish(),
			concluded: z.boolean().nullish(),
			concluded_at: z.string().nullish(),
			concluded_by: z.string().nullish(),
			concluded_conclusions: z.string().nullish(),
			concluded_results_outcome: z.string().nullish(),
			created: z.string().nullish(),
			custom_field_values: z
				.union([z.record(z.string(), json), z.string()])
				.nullish(),
			description: z.string().nullish(),
			earliest: z.string().nullish(),
			experiment_priorities: z.array(json).nullish(),
			for_journey: z.boolean().nullish(),
			holdback: z.number().int().nullish(),
			id: identifier.nullish(),
			journey_id: z.string().nullish(),
			last_modified: z.string().nullish(),
			latest: z.string().nullish(),
			metrics: z.array(json).nullish(),
			name: z.string().nullish(),
			page_ids: z.array(json).nullish(),
			project_id: identifier.nullish(),
			status: z.string().nullish(),
			type: z.string().nullish(),
			url_targeting: z.record(z.string(), json).nullish(),
		})
		.refine((v) => Object.keys(v).length > 0),
	'campaigns.results': z
		.looseObject({
			campaign_id: identifier.or(z.literal('')).nullish(),
			confidence_threshold: z.union([z.number(), z.string()]).nullish(),
			end_time: z.string().nullish(),
			is_stale: z.boolean().nullish(),
			metrics: z.array(json).nullish(),
			start_time: z.string().nullish(),
		})
		.refine((v) => Object.keys(v).length > 0)
		.nullable(),
	'campaigns.shareResults': z
		.looseObject({ url: z.string().nullish() })
		.refine((v) => Object.keys(v).length > 0),
	'changes.list': z.array(
		z
			.looseObject({
				change_type: z.string().nullish(),
				changes: z.array(json).nullish(),
				created: z.string().nullish(),
				entity: z.record(z.string(), json).nullish(),
				id: identifier.or(z.literal('')).nullish(),
				project_id: identifier.or(z.literal('')).nullish(),
				revisions: z.record(z.string(), json).nullish(),
				source: z.string().nullish(),
				summary: z.string().nullish(),
				user: z.record(z.string(), json).nullish(),
			})
			.refine((v) => Object.keys(v).length > 0),
	),
	'events.list': z.array(
		z
			.looseObject({
				archived: z.boolean().nullish(),
				category: z.string().nullish(),
				config: z.record(z.string(), json).nullish(),
				created: z.string().nullish(),
				description: z.string().nullish(),
				event_properties: z.array(json).nullish(),
				event_type: z.string().nullish(),
				experiment_count: z.number().int().nullish(),
				id: identifier.or(z.literal('')).nullish(),
				is_classic: z.boolean().nullish(),
				is_editable: z.boolean().nullish(),
				key: z.string().nullish(),
				last_modified: z.string().nullish(),
				name: z.string().nullish(),
				page_id: identifier.nullish(),
				project_id: identifier.nullish(),
				variation_specific: z.boolean().nullish(),
			})
			.refine((v) => Object.keys(v).length > 0),
	),
	'events.get': z
		.looseObject({
			archived: z.boolean().nullish(),
			category: z.string().nullish(),
			config: z.record(z.string(), json).nullish(),
			created: z.string().nullish(),
			description: z.string().nullish(),
			event_properties: z.array(json).nullish(),
			event_type: z.string().nullish(),
			experiment_count: z.number().int().nullish(),
			id: identifier.or(z.literal('')).nullish(),
			is_classic: z.boolean().nullish(),
			is_editable: z.boolean().nullish(),
			key: z.string().nullish(),
			last_modified: z.string().nullish(),
			name: z.string().nullish(),
			page_id: identifier.nullish(),
			project_id: identifier.nullish(),
			variation_specific: z.boolean().nullish(),
		})
		.refine((v) => Object.keys(v).length > 0),
	'experiments.list': z.array(
		z
			.looseObject({
				allocation_policy: z.string().nullish(),
				audience_conditions: z.string().nullish(),
				campaign_id: identifier.nullish(),
				changes: z.array(json).nullish(),
				created: z.string().nullish(),
				custom_field_values: z
					.union([z.record(z.string(), json), z.string()])
					.nullish(),
				description: z.string().nullish(),
				earliest: z.string().nullish(),
				environments: z
					.union([z.record(z.string(), json), z.string()])
					.nullish(),
				feature_id: identifier.nullish(),
				feature_key: z.string().nullish(),
				feature_name: z.string().nullish(),
				holdback: z.number().int().nullish(),
				id: identifier.nullish(),
				is_classic: z.boolean().nullish(),
				key: z.string().nullish(),
				last_modified: z.string().nullish(),
				latest: z.string().nullish(),
				metrics: z.array(json).nullish(),
				multivariate_traffic_policy: z.string().nullish(),
				name: z.string().nullish(),
				page_ids: z.array(json).nullish(),
				project_id: identifier.nullish(),
				schedule: z.record(z.string(), json).nullish(),
				status: z.string().nullish(),
				traffic_allocation: z.number().int().nullish(),
				type: z.string().nullish(),
				url_targeting: z.record(z.string(), json).nullish(),
				variations: z.array(json).nullish(),
				whitelist: z.array(json).nullish(),
			})
			.refine((v) => Object.keys(v).length > 0),
	),
	'experiments.create': z
		.looseObject({
			allocation_policy: z.string().nullish(),
			audience_conditions: z.string().nullish(),
			campaign_id: identifier.nullish(),
			changes: z.array(json).nullish(),
			created: z.string().nullish(),
			custom_field_values: z
				.union([z.record(z.string(), json), z.string()])
				.nullish(),
			description: z.string().nullish(),
			earliest: z.string().nullish(),
			environments: z.union([z.record(z.string(), json), z.string()]).nullish(),
			feature_id: identifier.nullish(),
			feature_key: z.string().nullish(),
			feature_name: z.string().nullish(),
			holdback: z.number().int().nullish(),
			id: identifier.nullish(),
			is_classic: z.boolean().nullish(),
			key: z.string().nullish(),
			last_modified: z.string().nullish(),
			latest: z.string().nullish(),
			metrics: z.array(json).nullish(),
			multivariate_traffic_policy: z.string().nullish(),
			name: z.string().nullish(),
			page_ids: z.array(json).nullish(),
			project_id: identifier.nullish(),
			schedule: z.record(z.string(), json).nullish(),
			status: z.string().nullish(),
			traffic_allocation: z.number().int().nullish(),
			type: z.string().nullish(),
			url_targeting: z.record(z.string(), json).nullish(),
			variations: z.array(json).nullish(),
			whitelist: z.array(json).nullish(),
		})
		.refine((v) => Object.keys(v).length > 0)
		.nullable(),
	'experiments.update': z
		.looseObject({
			allocation_policy: z.string().nullish(),
			audience_conditions: z.string().nullish(),
			campaign_id: identifier.nullish(),
			changes: z.array(json).nullish(),
			created: z.string().nullish(),
			custom_field_values: z
				.union([z.record(z.string(), json), z.string()])
				.nullish(),
			description: z.string().nullish(),
			earliest: z.string().nullish(),
			environments: z.union([z.record(z.string(), json), z.string()]).nullish(),
			feature_id: identifier.nullish(),
			feature_key: z.string().nullish(),
			feature_name: z.string().nullish(),
			holdback: z.number().int().nullish(),
			id: identifier.nullish(),
			is_classic: z.boolean().nullish(),
			key: z.string().nullish(),
			last_modified: z.string().nullish(),
			latest: z.string().nullish(),
			metrics: z.array(json).nullish(),
			multivariate_traffic_policy: z.string().nullish(),
			name: z.string().nullish(),
			page_ids: z.array(json).nullish(),
			project_id: identifier.nullish(),
			schedule: z.record(z.string(), json).nullish(),
			status: z.string().nullish(),
			traffic_allocation: z.number().int().nullish(),
			type: z.string().nullish(),
			url_targeting: z.record(z.string(), json).nullish(),
			variations: z.array(json).nullish(),
			whitelist: z.array(json).nullish(),
		})
		.refine((v) => Object.keys(v).length > 0)
		.nullable(),
	'experiments.archive': z.null(),
	'experiments.get': z
		.looseObject({
			allocation_policy: z.string().nullish(),
			audience_conditions: z.string().nullish(),
			campaign_id: identifier.nullish(),
			changes: z.array(json).nullish(),
			created: z.string().nullish(),
			custom_field_values: z
				.union([z.record(z.string(), json), z.string()])
				.nullish(),
			description: z.string().nullish(),
			earliest: z.string().nullish(),
			environments: z.union([z.record(z.string(), json), z.string()]).nullish(),
			feature_id: identifier.nullish(),
			feature_key: z.string().nullish(),
			feature_name: z.string().nullish(),
			holdback: z.number().int().nullish(),
			id: identifier.nullish(),
			is_classic: z.boolean().nullish(),
			key: z.string().nullish(),
			last_modified: z.string().nullish(),
			latest: z.string().nullish(),
			metrics: z.array(json).nullish(),
			multivariate_traffic_policy: z.string().nullish(),
			name: z.string().nullish(),
			page_ids: z.array(json).nullish(),
			project_id: identifier.nullish(),
			schedule: z.record(z.string(), json).nullish(),
			status: z.string().nullish(),
			traffic_allocation: z.number().int().nullish(),
			type: z.string().nullish(),
			url_targeting: z.record(z.string(), json).nullish(),
			variations: z.array(json).nullish(),
			whitelist: z.array(json).nullish(),
		})
		.refine((v) => Object.keys(v).length > 0),
	'experiments.results': z
		.looseObject({
			confidence_threshold: z.number().nullish(),
			end_time: z.string().nullish(),
			experiment_id: identifier.nullish(),
			is_stale: z.boolean().nullish(),
			metrics: z.array(json).nullish(),
			reach: z.record(z.string(), json).nullish(),
			start_time: z.string().nullish(),
			stats_config: z.record(z.string(), json).nullish(),
		})
		.refine((v) => Object.keys(v).length > 0)
		.nullable(),
	'experiments.shareResults': z
		.looseObject({ url: z.string().nullish() })
		.refine((v) => Object.keys(v).length > 0),
	'sections.create': z
		.looseObject({
			archived: z.boolean().nullish(),
			description: z.string().nullish(),
			experiment_id: identifier.nullish(),
			id: identifier.nullish(),
			name: z.string().nullish(),
			project_id: identifier.nullish(),
			variations: z.array(json).nullish(),
		})
		.refine((v) => Object.keys(v).length > 0)
		.nullable(),
	'sections.list': z.array(
		z
			.looseObject({
				archived: z.boolean().nullish(),
				description: z.string().nullish(),
				experiment_id: identifier.nullish(),
				id: identifier.nullish(),
				name: z.string().nullish(),
				project_id: identifier.nullish(),
				variations: z.array(json).nullish(),
			})
			.refine((v) => Object.keys(v).length > 0),
	),
	'sections.get': z
		.looseObject({
			archived: z.boolean().nullish(),
			description: z.string().nullish(),
			experiment_id: identifier.nullish(),
			id: identifier.nullish(),
			name: z.string().nullish(),
			project_id: identifier.nullish(),
			variations: z.array(json).nullish(),
		})
		.refine((v) => Object.keys(v).length > 0),
	'sections.update': z
		.looseObject({
			archived: z.boolean().nullish(),
			description: z.string().nullish(),
			experiment_id: identifier.nullish(),
			id: identifier.nullish(),
			name: z.string().nullish(),
			project_id: identifier.nullish(),
			variations: z.array(json).nullish(),
		})
		.refine((v) => Object.keys(v).length > 0)
		.nullable(),
	'sections.archive': z.null(),
	'experiments.timeSeries': z
		.looseObject({
			confidence_threshold: z.number().nullish(),
			end_time: z.string().nullish(),
			experiment_id: identifier.nullish(),
			is_stale: z.boolean().nullish(),
			metrics: z.array(json).nullish(),
			start_time: z.string().nullish(),
			stats_config: z.record(z.string(), json).nullish(),
		})
		.refine((v) => Object.keys(v).length > 0)
		.nullable(),
	'campaigns.exportResults': FileOutputSchema.nullable(),
	'experiments.exportResults': FileOutputSchema.nullable(),
	'extensions.list': z.array(
		z
			.looseObject({
				archived: z.boolean().nullish(),
				created: z.string().nullish(),
				description: z.string().nullish(),
				edit_url: z.string().nullish(),
				enabled: z.boolean().nullish(),
				experiment_count: z.number().int().nullish(),
				fields: z.array(json).nullish(),
				id: identifier.nullish(),
				implementation: z.record(z.string(), json).nullish(),
				last_modified: z.string().nullish(),
				name: z.string().nullish(),
				project_id: identifier.nullish(),
			})
			.refine((v) => Object.keys(v).length > 0),
	),
	'extensions.create': z
		.looseObject({
			archived: z.boolean().nullish(),
			created: z.string().nullish(),
			description: z.string().nullish(),
			edit_url: z.string().nullish(),
			enabled: z.boolean().nullish(),
			experiment_count: z.number().int().nullish(),
			fields: z.array(json).nullish(),
			id: identifier.nullish(),
			implementation: z.record(z.string(), json).nullish(),
			last_modified: z.string().nullish(),
			name: z.string().nullish(),
			project_id: identifier.nullish(),
		})
		.refine((v) => Object.keys(v).length > 0)
		.nullable(),
	'extensions.update': z
		.looseObject({
			archived: z.boolean().nullish(),
			created: z.string().nullish(),
			description: z.string().nullish(),
			edit_url: z.string().nullish(),
			enabled: z.boolean().nullish(),
			experiment_count: z.number().int().nullish(),
			fields: z.array(json).nullish(),
			id: identifier.nullish(),
			implementation: z.record(z.string(), json).nullish(),
			last_modified: z.string().nullish(),
			name: z.string().nullish(),
			project_id: identifier.nullish(),
		})
		.refine((v) => Object.keys(v).length > 0)
		.nullable(),
	'extensions.archive': z.null(),
	'extensions.get': z
		.looseObject({
			archived: z.boolean().nullish(),
			created: z.string().nullish(),
			description: z.string().nullish(),
			edit_url: z.string().nullish(),
			enabled: z.boolean().nullish(),
			experiment_count: z.number().int().nullish(),
			fields: z.array(json).nullish(),
			id: identifier.nullish(),
			implementation: z.record(z.string(), json).nullish(),
			last_modified: z.string().nullish(),
			name: z.string().nullish(),
			project_id: identifier.nullish(),
		})
		.refine((v) => Object.keys(v).length > 0),
	'groups.list': z.array(
		z
			.looseObject({
				archived: z.boolean().nullish(),
				created: z.string().nullish(),
				description: z.string().nullish(),
				entities: z.array(json).nullish(),
				id: identifier.nullish(),
				last_modified: z.string().nullish(),
				name: z.string().nullish(),
				project_id: identifier.nullish(),
			})
			.refine((v) => Object.keys(v).length > 0),
	),
	'groups.create': z
		.looseObject({
			archived: z.boolean().nullish(),
			created: z.string().nullish(),
			description: z.string().nullish(),
			entities: z.array(json).nullish(),
			id: identifier.nullish(),
			last_modified: z.string().nullish(),
			name: z.string().nullish(),
			project_id: identifier.nullish(),
		})
		.refine((v) => Object.keys(v).length > 0)
		.nullable(),
	'groups.get': z
		.looseObject({
			archived: z.boolean().nullish(),
			created: z.string().nullish(),
			description: z.string().nullish(),
			entities: z.array(json).nullish(),
			id: identifier.nullish(),
			last_modified: z.string().nullish(),
			name: z.string().nullish(),
			project_id: identifier.nullish(),
		})
		.refine((v) => Object.keys(v).length > 0),
	'groups.archive': z.null(),
	'groups.update': z
		.looseObject({
			archived: z.boolean().nullish(),
			created: z.string().nullish(),
			description: z.string().nullish(),
			entities: z.array(json).nullish(),
			id: identifier.nullish(),
			last_modified: z.string().nullish(),
			name: z.string().nullish(),
			project_id: identifier.nullish(),
		})
		.refine((v) => Object.keys(v).length > 0)
		.nullable(),
	'privacy.listBySource': z.array(
		z
			.looseObject({
				account_id: identifier.or(z.literal('')).nullish(),
				completed_at_time: z.string().nullish(),
				data_source: z.string().nullish(),
				data_type: z.string().nullish(),
				expired_at_time: z.string().nullish(),
				id: identifier.nullish(),
				identifier: z.string().nullish(),
				identifier_type: z.string().nullish(),
				parent_request_id: identifier.nullish(),
				processing_started_time: z.string().nullish(),
				request_type: z.string().nullish(),
				requested_at_time: z.string().nullish(),
				sla_deadline_time: z.string().nullish(),
				status: z.string().nullish(),
			})
			.refine((v) => Object.keys(v).length > 0),
	),
	'privacy.update': z
		.looseObject({
			account_id: identifier.or(z.literal('')).nullish(),
			completed_at_time: z.string().nullish(),
			data_source: z.string().nullish(),
			data_type: z.string().nullish(),
			expired_at_time: z.string().nullish(),
			id: identifier.nullish(),
			identifier: z.string().nullish(),
			identifier_type: z.string().nullish(),
			parent_request_id: identifier.nullish(),
			processing_started_time: z.string().nullish(),
			request_type: z.string().nullish(),
			requested_at_time: z.string().nullish(),
			sla_deadline_time: z.string().nullish(),
			status: z.string().nullish(),
		})
		.refine((v) => Object.keys(v).length > 0)
		.nullable(),
	'privacy.postUpdate': z
		.looseObject({
			account_id: identifier.or(z.literal('')).nullish(),
			completed_at_time: z.string().nullish(),
			data_source: z.string().nullish(),
			data_type: z.string().nullish(),
			expired_at_time: z.string().nullish(),
			id: identifier.nullish(),
			identifier: z.string().nullish(),
			identifier_type: z.string().nullish(),
			parent_request_id: identifier.nullish(),
			processing_started_time: z.string().nullish(),
			request_type: z.string().nullish(),
			requested_at_time: z.string().nullish(),
			sla_deadline_time: z.string().nullish(),
			status: z.string().nullish(),
		})
		.refine((v) => Object.keys(v).length > 0)
		.nullable(),
	'listAttributes.create': z
		.looseObject({
			account_id: identifier.or(z.literal('')).nullish(),
			archived: z.boolean().nullish(),
			created: z.string().nullish(),
			description: z.string().nullish(),
			id: identifier.or(z.literal('')).nullish(),
			key_field: z.string().nullish(),
			last_modified: z.string().nullish(),
			list_content: z.string().nullish(),
			list_type: z.string().nullish(),
			name: z.string().nullish(),
			project_id: identifier.or(z.literal('')).nullish(),
			s3_path: z.string().nullish(),
		})
		.refine((v) => Object.keys(v).length > 0)
		.nullable(),
	'listAttributes.list': z.array(
		z
			.looseObject({
				account_id: identifier.or(z.literal('')).nullish(),
				archived: z.boolean().nullish(),
				created: z.string().nullish(),
				description: z.string().nullish(),
				id: identifier.or(z.literal('')).nullish(),
				key_field: z.string().nullish(),
				last_modified: z.string().nullish(),
				list_content: z.string().nullish(),
				list_type: z.string().nullish(),
				name: z.string().nullish(),
				project_id: identifier.or(z.literal('')).nullish(),
				s3_path: z.string().nullish(),
			})
			.refine((v) => Object.keys(v).length > 0),
	),
	'listAttributes.update': z
		.looseObject({
			account_id: identifier.or(z.literal('')).nullish(),
			archived: z.boolean().nullish(),
			created: z.string().nullish(),
			description: z.string().nullish(),
			id: identifier.or(z.literal('')).nullish(),
			key_field: z.string().nullish(),
			last_modified: z.string().nullish(),
			list_content: z.string().nullish(),
			list_type: z.string().nullish(),
			name: z.string().nullish(),
			project_id: identifier.or(z.literal('')).nullish(),
			s3_path: z.string().nullish(),
		})
		.refine((v) => Object.keys(v).length > 0)
		.nullable(),
	'listAttributes.get': z
		.looseObject({
			account_id: identifier.or(z.literal('')).nullish(),
			archived: z.boolean().nullish(),
			created: z.string().nullish(),
			description: z.string().nullish(),
			id: identifier.or(z.literal('')).nullish(),
			key_field: z.string().nullish(),
			last_modified: z.string().nullish(),
			list_content: z.string().nullish(),
			list_type: z.string().nullish(),
			name: z.string().nullish(),
			project_id: identifier.or(z.literal('')).nullish(),
			s3_path: z.string().nullish(),
		})
		.refine((v) => Object.keys(v).length > 0),
	'listAttributes.archive': z.null(),
	'pages.list': z.array(
		z
			.looseObject({
				activation_code: z.string().nullish(),
				activation_type: z.string().nullish(),
				archived: z.boolean().nullish(),
				category: z.string().nullish(),
				conditions: z.string().nullish(),
				created: z.string().nullish(),
				edit_url: z.string().nullish(),
				experiment_count: z.number().int().nullish(),
				id: identifier.nullish(),
				key: z.string().nullish(),
				last_modified: z.string().nullish(),
				name: z.string().nullish(),
				page_type: z.string().nullish(),
				project_id: identifier.nullish(),
				single_use: z.boolean().nullish(),
			})
			.refine((v) => Object.keys(v).length > 0),
	),
	'pages.create': z
		.looseObject({
			activation_code: z.string().nullish(),
			activation_type: z.string().nullish(),
			archived: z.boolean().nullish(),
			category: z.string().nullish(),
			conditions: z.string().nullish(),
			created: z.string().nullish(),
			edit_url: z.string().nullish(),
			experiment_count: z.number().int().nullish(),
			id: identifier.nullish(),
			key: z.string().nullish(),
			last_modified: z.string().nullish(),
			name: z.string().nullish(),
			page_type: z.string().nullish(),
			project_id: identifier.nullish(),
			single_use: z.boolean().nullish(),
		})
		.refine((v) => Object.keys(v).length > 0)
		.nullable(),
	'pages.archive': z.null(),
	'pages.get': z
		.looseObject({
			activation_code: z.string().nullish(),
			activation_type: z.string().nullish(),
			archived: z.boolean().nullish(),
			category: z.string().nullish(),
			conditions: z.string().nullish(),
			created: z.string().nullish(),
			edit_url: z.string().nullish(),
			experiment_count: z.number().int().nullish(),
			id: identifier.nullish(),
			key: z.string().nullish(),
			last_modified: z.string().nullish(),
			name: z.string().nullish(),
			page_type: z.string().nullish(),
			project_id: identifier.nullish(),
			single_use: z.boolean().nullish(),
		})
		.refine((v) => Object.keys(v).length > 0),
	'pages.update': z
		.looseObject({
			activation_code: z.string().nullish(),
			activation_type: z.string().nullish(),
			archived: z.boolean().nullish(),
			category: z.string().nullish(),
			conditions: z.string().nullish(),
			created: z.string().nullish(),
			edit_url: z.string().nullish(),
			experiment_count: z.number().int().nullish(),
			id: identifier.nullish(),
			key: z.string().nullish(),
			last_modified: z.string().nullish(),
			name: z.string().nullish(),
			page_type: z.string().nullish(),
			project_id: identifier.nullish(),
			single_use: z.boolean().nullish(),
		})
		.refine((v) => Object.keys(v).length > 0)
		.nullable(),
	'pageEvents.create': z
		.looseObject({
			archived: z.boolean().nullish(),
			category: z.string().nullish(),
			config: z.record(z.string(), json).nullish(),
			created: z.string().nullish(),
			description: z.string().nullish(),
			event_type: z.string().nullish(),
			experiment_count: z.number().int().nullish(),
			id: identifier.or(z.literal('')).nullish(),
			is_classic: z.boolean().nullish(),
			is_editable: z.boolean().nullish(),
			key: z.string().nullish(),
			last_modified: z.string().nullish(),
			name: z.string().nullish(),
			page_id: identifier.or(z.literal('')).nullish(),
			project_id: identifier.nullish(),
			variation_specific: z.boolean().nullish(),
		})
		.refine((v) => Object.keys(v).length > 0)
		.nullable(),
	'pageEvents.update': z
		.looseObject({
			archived: z.boolean().nullish(),
			category: z.string().nullish(),
			config: z.record(z.string(), json).nullish(),
			created: z.string().nullish(),
			description: z.string().nullish(),
			event_type: z.string().nullish(),
			experiment_count: z.number().int().nullish(),
			id: identifier.or(z.literal('')).nullish(),
			is_classic: z.boolean().nullish(),
			is_editable: z.boolean().nullish(),
			key: z.string().nullish(),
			last_modified: z.string().nullish(),
			name: z.string().nullish(),
			page_id: identifier.or(z.literal('')).nullish(),
			project_id: identifier.nullish(),
			variation_specific: z.boolean().nullish(),
		})
		.refine((v) => Object.keys(v).length > 0)
		.nullable(),
	'pageEvents.archive': z.null(),
	'billing.plan': z
		.looseObject({
			account_id: identifier.nullish(),
			plan_name: z.string().nullish(),
			product_usages: z.array(json).nullish(),
			status: z.string().nullish(),
			unit_of_measurement: z.string().nullish(),
		})
		.refine((v) => Object.keys(v).length > 0),
	'projects.create': z
		.looseObject({
			account_id: identifier.nullish(),
			confidence_threshold: z.number().nullish(),
			created: z.string().nullish(),
			dcp_service_id: identifier.nullish(),
			description: z.string().nullish(),
			id: identifier.nullish(),
			is_classic: z.boolean().nullish(),
			is_flags_enabled: z.boolean().nullish(),
			last_modified: z.string().nullish(),
			name: z.string().nullish(),
			platform: z.string().nullish(),
			sdks: z.array(json).nullish(),
			status: z.string().nullish(),
			third_party_platform: z.string().nullish(),
			web_snippet: z.record(z.string(), json).nullish(),
		})
		.refine((v) => Object.keys(v).length > 0)
		.nullable(),
	'projects.list': z.array(
		z
			.looseObject({
				account_id: identifier.nullish(),
				confidence_threshold: z.number().nullish(),
				created: z.string().nullish(),
				dcp_service_id: identifier.nullish(),
				description: z.string().nullish(),
				id: identifier.nullish(),
				is_classic: z.boolean().nullish(),
				is_flags_enabled: z.boolean().nullish(),
				last_modified: z.string().nullish(),
				name: z.string().nullish(),
				platform: z.string().nullish(),
				sdks: z.array(json).nullish(),
				status: z.string().nullish(),
				third_party_platform: z.string().nullish(),
				web_snippet: z.record(z.string(), json).nullish(),
			})
			.refine((v) => Object.keys(v).length > 0),
	),
	'projects.update': z
		.looseObject({
			account_id: identifier.nullish(),
			confidence_threshold: z.number().nullish(),
			created: z.string().nullish(),
			dcp_service_id: identifier.nullish(),
			description: z.string().nullish(),
			id: identifier.nullish(),
			is_classic: z.boolean().nullish(),
			is_flags_enabled: z.boolean().nullish(),
			last_modified: z.string().nullish(),
			name: z.string().nullish(),
			platform: z.string().nullish(),
			sdks: z.array(json).nullish(),
			status: z.string().nullish(),
			third_party_platform: z.string().nullish(),
			web_snippet: z.record(z.string(), json).nullish(),
		})
		.refine((v) => Object.keys(v).length > 0)
		.nullable(),
	'projects.get': z
		.looseObject({
			account_id: identifier.nullish(),
			confidence_threshold: z.number().nullish(),
			created: z.string().nullish(),
			dcp_service_id: identifier.nullish(),
			description: z.string().nullish(),
			id: identifier.nullish(),
			is_classic: z.boolean().nullish(),
			is_flags_enabled: z.boolean().nullish(),
			last_modified: z.string().nullish(),
			name: z.string().nullish(),
			platform: z.string().nullish(),
			sdks: z.array(json).nullish(),
			status: z.string().nullish(),
			third_party_platform: z.string().nullish(),
			web_snippet: z.record(z.string(), json).nullish(),
		})
		.refine((v) => Object.keys(v).length > 0),
	'customEvents.create': z
		.looseObject({
			archived: z.boolean().nullish(),
			category: z.string().nullish(),
			created: z.string().nullish(),
			description: z.string().nullish(),
			event_properties: z.array(json).nullish(),
			event_type: z.string().nullish(),
			id: identifier.or(z.literal('')).nullish(),
			is_classic: z.boolean().nullish(),
			is_editable: z.boolean().nullish(),
			key: z.string().nullish(),
			name: z.string().nullish(),
			project_id: identifier.nullish(),
		})
		.refine((v) => Object.keys(v).length > 0)
		.nullable(),
	'customEvents.archive': z.null(),
	'customEvents.update': z
		.looseObject({
			archived: z.boolean().nullish(),
			category: z.string().nullish(),
			created: z.string().nullish(),
			description: z.string().nullish(),
			event_properties: z.array(json).nullish(),
			event_type: z.string().nullish(),
			id: identifier.or(z.literal('')).nullish(),
			is_classic: z.boolean().nullish(),
			is_editable: z.boolean().nullish(),
			key: z.string().nullish(),
			name: z.string().nullish(),
			project_id: identifier.nullish(),
		})
		.refine((v) => Object.keys(v).length > 0)
		.nullable(),
	'revisions.compare': z
		.looseObject({
			current: z.record(z.string(), json).nullish(),
			target: z.record(z.string(), json).nullish(),
		})
		.refine((v) => Object.keys(v).length > 0),
	'search.query': z.array(
		z
			.looseObject({
				archived: z.union([z.boolean(), z.string()]).nullish(),
				audience_ids: z.array(json).nullish(),
				campaign_type: z.string().nullish(),
				created: z.string().nullish(),
				description: z.string().nullish(),
				enabled: z.union([z.boolean(), z.string()]).nullish(),
				environment_key: z.string().nullish(),
				event_type: z.string().nullish(),
				experiment_count: z.number().int().nullish(),
				experiment_type: z.string().nullish(),
				feature_key: z.string().nullish(),
				feature_name: z.string().nullish(),
				flag_key: z.string().nullish(),
				group_id: identifier.nullish(),
				id: identifier.nullish(),
				key: z.string().nullish(),
				last_modified: z.string().nullish(),
				name: z.string().nullish(),
				page_id: identifier.or(z.literal('')).nullish(),
				project_id: identifier.nullish(),
				project_name: z.string().nullish(),
				rule_type: z.string().nullish(),
				ruleset_enabled: z.union([z.boolean(), z.string()]).nullish(),
				status: z.string().nullish(),
				type: z.string().nullish(),
				updated_time: z.string().nullish(),
				variation_specific: z.boolean().nullish(),
			})
			.refine((v) => Object.keys(v).length > 0),
	),
	'privacy.create': z
		.looseObject({
			account_id: identifier.nullish(),
			completed_at_time: z.string().nullish(),
			data_type: z.string().nullish(),
			expired_at_time: z.string().nullish(),
			id: identifier.nullish(),
			identifier: z.string().nullish(),
			identifier_type: z.string().nullish(),
			processing_started_time: z.string().nullish(),
			request_type: z.string().nullish(),
			requested_at_time: z.string().nullish(),
			sla_deadline_time: z.string().nullish(),
			status: z.string().nullish(),
		})
		.refine((v) => Object.keys(v).length > 0)
		.nullable(),
	'privacy.list': z.array(
		z
			.looseObject({
				account_id: identifier.nullish(),
				completed_at_time: z.string().nullish(),
				data_type: z.string().nullish(),
				expired_at_time: z.string().nullish(),
				id: identifier.nullish(),
				identifier: z.string().nullish(),
				identifier_type: z.string().nullish(),
				processing_started_time: z.string().nullish(),
				request_type: z.string().nullish(),
				requested_at_time: z.string().nullish(),
				sla_deadline_time: z.string().nullish(),
				status: z.string().nullish(),
			})
			.refine((v) => Object.keys(v).length > 0),
	),
	'privacy.get': z
		.looseObject({
			account_id: identifier.nullish(),
			completed_at_time: z.string().nullish(),
			data_type: z.string().nullish(),
			expired_at_time: z.string().nullish(),
			id: identifier.nullish(),
			identifier: z.string().nullish(),
			identifier_type: z.string().nullish(),
			processing_started_time: z.string().nullish(),
			request_type: z.string().nullish(),
			requested_at_time: z.string().nullish(),
			sla_deadline_time: z.string().nullish(),
			status: z.string().nullish(),
		})
		.refine((v) => Object.keys(v).length > 0),
	'environments.list': z.array(
		z.looseObject({
			id: identifier,
			project_id: identifier.nullish(),
			name: z.string().nullish(),
			key: z.string().nullish(),
		}),
	),
	'environments.create': z
		.looseObject({
			id: identifier,
			project_id: identifier.nullish(),
			name: z.string().nullish(),
			key: z.string().nullish(),
		})
		.nullable(),
	'environments.archive': z.null(),
	'environments.get': z.looseObject({
		id: identifier,
		project_id: identifier.nullish(),
		name: z.string().nullish(),
		key: z.string().nullish(),
	}),
	'environments.update': z
		.looseObject({
			id: identifier,
			project_id: identifier.nullish(),
			name: z.string().nullish(),
			key: z.string().nullish(),
		})
		.nullable(),
	'environments.datafile': z.looseObject({
		revision: z.union([z.string(), z.number()]),
		projectId: identifier.nullish(),
	}),
	'features.list': z.array(
		z.looseObject({
			id: identifier,
			project_id: identifier.nullish(),
			name: z.string().nullish(),
			key: z.string().nullish(),
		}),
	),
	'features.create': z
		.looseObject({
			id: identifier,
			project_id: identifier.nullish(),
			name: z.string().nullish(),
			key: z.string().nullish(),
		})
		.nullable(),
	'features.archive': z.null(),
	'features.get': z.looseObject({
		id: identifier,
		project_id: identifier.nullish(),
		name: z.string().nullish(),
		key: z.string().nullish(),
	}),
	'features.update': z
		.looseObject({
			id: identifier,
			project_id: identifier.nullish(),
			name: z.string().nullish(),
			key: z.string().nullish(),
		})
		.nullable(),
	'webhooks.list': z.array(
		z.looseObject({
			id: identifier,
			project_id: identifier.nullish(),
			name: z.string().nullish(),
			key: z.string().nullish(),
		}),
	),
	'webhooks.create': z
		.looseObject({
			id: identifier,
			project_id: identifier.nullish(),
			name: z.string().nullish(),
			key: z.string().nullish(),
		})
		.nullable(),
	'webhooks.remove': z.null(),
	'webhooks.get': z.looseObject({
		id: identifier,
		project_id: identifier.nullish(),
		name: z.string().nullish(),
		key: z.string().nullish(),
	}),
	'webhooks.update': z
		.looseObject({
			id: identifier,
			project_id: identifier.nullish(),
			name: z.string().nullish(),
			key: z.string().nullish(),
		})
		.nullable(),
	'attributes.updateDescription': z
		.looseObject({
			archived: z.boolean().nullish(),
			condition_type: z.string().nullish(),
			description: z.string().nullish(),
			id: identifier.or(z.literal('')).nullish(),
			key: z.string().nullish(),
			last_modified: z.string().nullish(),
			name: z.string().nullish(),
			project_id: identifier.nullish(),
		})
		.refine((v) => Object.keys(v).length > 0)
		.nullable(),
	'audiences.updateDescription': z
		.looseObject({
			archived: z.boolean().nullish(),
			conditions: z.string().nullish(),
			created: z.string().nullish(),
			description: z.string().nullish(),
			experiment_count: z.number().int().nullish(),
			for_journey: z.boolean().nullish(),
			id: identifier.nullish(),
			is_classic: z.boolean().nullish(),
			last_modified: z.string().nullish(),
			name: z.string().nullish(),
			project_id: identifier.nullish(),
			segmentation: z.boolean().nullish(),
		})
		.refine((v) => Object.keys(v).length > 0)
		.nullable(),
	'listAttributes.updateDescription': z
		.looseObject({
			account_id: identifier.or(z.literal('')).nullish(),
			archived: z.boolean().nullish(),
			created: z.string().nullish(),
			description: z.string().nullish(),
			id: identifier.or(z.literal('')).nullish(),
			key_field: z.string().nullish(),
			last_modified: z.string().nullish(),
			list_content: z.string().nullish(),
			list_type: z.string().nullish(),
			name: z.string().nullish(),
			project_id: identifier.or(z.literal('')).nullish(),
			s3_path: z.string().nullish(),
		})
		.refine((v) => Object.keys(v).length > 0)
		.nullable(),
	'projects.updateDescription': z
		.looseObject({
			account_id: identifier.nullish(),
			confidence_threshold: z.number().nullish(),
			created: z.string().nullish(),
			dcp_service_id: identifier.nullish(),
			description: z.string().nullish(),
			id: identifier.nullish(),
			is_classic: z.boolean().nullish(),
			is_flags_enabled: z.boolean().nullish(),
			last_modified: z.string().nullish(),
			name: z.string().nullish(),
			platform: z.string().nullish(),
			sdks: z.array(json).nullish(),
			status: z.string().nullish(),
			third_party_platform: z.string().nullish(),
			web_snippet: z.record(z.string(), json).nullish(),
		})
		.refine((v) => Object.keys(v).length > 0)
		.nullable(),
	'campaigns.updateDescription': z
		.looseObject({
			archived: z.boolean().nullish(),
			changes: z.array(json).nullish(),
			concluded: z.boolean().nullish(),
			concluded_at: z.string().nullish(),
			concluded_by: z.string().nullish(),
			concluded_conclusions: z.string().nullish(),
			concluded_results_outcome: z.string().nullish(),
			created: z.string().nullish(),
			custom_field_values: z
				.union([z.record(z.string(), json), z.string()])
				.nullish(),
			description: z.string().nullish(),
			earliest: z.string().nullish(),
			experiment_priorities: z.array(json).nullish(),
			for_journey: z.boolean().nullish(),
			holdback: z.number().int().nullish(),
			id: identifier.nullish(),
			journey_id: z.string().nullish(),
			last_modified: z.string().nullish(),
			latest: z.string().nullish(),
			metrics: z.array(json).nullish(),
			name: z.string().nullish(),
			page_ids: z.array(json).nullish(),
			project_id: identifier.nullish(),
			status: z.string().nullish(),
			type: z.string().nullish(),
			url_targeting: z.record(z.string(), json).nullish(),
		})
		.refine((v) => Object.keys(v).length > 0)
		.nullable(),
	'experiments.updateDescription': z
		.looseObject({
			allocation_policy: z.string().nullish(),
			audience_conditions: z.string().nullish(),
			campaign_id: identifier.nullish(),
			changes: z.array(json).nullish(),
			created: z.string().nullish(),
			custom_field_values: z
				.union([z.record(z.string(), json), z.string()])
				.nullish(),
			description: z.string().nullish(),
			earliest: z.string().nullish(),
			environments: z.union([z.record(z.string(), json), z.string()]).nullish(),
			feature_id: identifier.nullish(),
			feature_key: z.string().nullish(),
			feature_name: z.string().nullish(),
			holdback: z.number().int().nullish(),
			id: identifier.nullish(),
			is_classic: z.boolean().nullish(),
			key: z.string().nullish(),
			last_modified: z.string().nullish(),
			latest: z.string().nullish(),
			metrics: z.array(json).nullish(),
			multivariate_traffic_policy: z.string().nullish(),
			name: z.string().nullish(),
			page_ids: z.array(json).nullish(),
			project_id: identifier.nullish(),
			schedule: z.record(z.string(), json).nullish(),
			status: z.string().nullish(),
			traffic_allocation: z.number().int().nullish(),
			type: z.string().nullish(),
			url_targeting: z.record(z.string(), json).nullish(),
			variations: z.array(json).nullish(),
			whitelist: z.array(json).nullish(),
		})
		.refine((v) => Object.keys(v).length > 0)
		.nullable(),
	'extensions.updateDescription': z
		.looseObject({
			archived: z.boolean().nullish(),
			created: z.string().nullish(),
			description: z.string().nullish(),
			edit_url: z.string().nullish(),
			enabled: z.boolean().nullish(),
			experiment_count: z.number().int().nullish(),
			fields: z.array(json).nullish(),
			id: identifier.nullish(),
			implementation: z.record(z.string(), json).nullish(),
			last_modified: z.string().nullish(),
			name: z.string().nullish(),
			project_id: identifier.nullish(),
		})
		.refine((v) => Object.keys(v).length > 0)
		.nullable(),
	'environments.updateDescription': z
		.looseObject({
			id: identifier,
			project_id: identifier.nullish(),
			name: z.string().nullish(),
			key: z.string().nullish(),
		})
		.nullable(),
	'features.updateDescription': z
		.looseObject({
			id: identifier,
			project_id: identifier.nullish(),
			name: z.string().nullish(),
			key: z.string().nullish(),
		})
		.nullable(),
};
