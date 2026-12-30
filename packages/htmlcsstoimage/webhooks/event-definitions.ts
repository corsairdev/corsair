import { z } from 'zod';

function event<Event extends string, Data extends z.ZodType>(
	type: Event,
	data: Data,
	description: string,
) {
	return {
		type,
		description,
		schema: z.looseObject({
			event_id: z.string().min(1),
			type: z.literal(type),
			schema_version: z.number().int().positive(),
			occurred_at: z.string().min(1),
			source: z.looseObject({ channel: z.string().min(1) }),
			data,
		}),
	};
}

/** Event names and their payloads from the HTML/CSS to Image event reference. */
export const eventDefinitions = {
	imageStored: event(
		'image_stored',
		z.looseObject({
			image_id: z.string(),
			width: z.number().int().nullish(),
			height: z.number().int().nullish(),
			file_size_bytes: z.number().int().nullish(),
			location: z.string(),
			location_details: z
				.looseObject({
					bucket: z.string().optional(),
					path: z.string().optional(),
					storage_destination_id: z.string().optional(),
				})
				.nullish(),
		}),
		'A rendered base file was saved.',
	),
	imageDeleted: event(
		'image_deleted',
		z.looseObject({ image_ids: z.array(z.string()) }),
		'A delete request removed images.',
	),
	recordingStored: event(
		'recording_stored',
		z.looseObject({
			recording_id: z.string(),
			format: z.string(),
			duration_ms: z.number().int().nullish(),
			file_size_bytes: z.number().int().nullish(),
			location: z.string(),
			location_details: z
				.looseObject({
					bucket: z.string().optional(),
					path: z.string().optional(),
					storage_destination_id: z.string().optional(),
				})
				.nullish(),
		}),
		'A finished recording was saved.',
	),
	recordingFailed: event(
		'recording_failed',
		z.looseObject({
			recording_id: z.string(),
			attempt_count: z.number().int(),
			error: z.looseObject({}),
		}),
		'A recording failed and won’t be retried.',
	),
	recordingDeleted: event(
		'recording_deleted',
		z.looseObject({ recording_ids: z.array(z.string()) }),
		'A delete request removed recordings.',
	),
	templateCreated: event(
		'template_created',
		z.looseObject({
			entity: z.looseObject({ type: z.string(), id: z.string() }),
			properties: z.looseObject({}),
		}),
		'A template was created.',
	),
	templateUpdated: event(
		'template_updated',
		z.looseObject({
			entity: z.looseObject({ type: z.string(), id: z.string() }),
			changes: z.looseObject({}),
		}),
		'A template changed.',
	),
	templateDeleted: event(
		'template_deleted',
		z.looseObject({
			entity: z.looseObject({ type: z.string(), id: z.string() }),
		}),
		'A template was deleted.',
	),
	proxyCreated: event(
		'proxy_created',
		z.looseObject({
			entity: z.looseObject({ type: z.string(), id: z.string() }),
			properties: z.looseObject({}),
		}),
		'A proxy was created.',
	),
	proxyUpdated: event(
		'proxy_updated',
		z.looseObject({
			entity: z.looseObject({ type: z.string(), id: z.string() }),
			changes: z.looseObject({}),
		}),
		'A proxy changed.',
	),
	proxyDeleted: event(
		'proxy_deleted',
		z.looseObject({
			entity: z.looseObject({ type: z.string(), id: z.string() }),
		}),
		'A proxy was deleted.',
	),
	storageDestinationCreated: event(
		'storage_destination_created',
		z.looseObject({
			entity: z.looseObject({ type: z.string(), id: z.string() }),
			properties: z.looseObject({}),
		}),
		'A storage destination was created.',
	),
	storageDestinationUpdated: event(
		'storage_destination_updated',
		z.looseObject({
			entity: z.looseObject({ type: z.string(), id: z.string() }),
			changes: z.looseObject({}),
		}),
		'A storage destination changed.',
	),
	storageDestinationDeleted: event(
		'storage_destination_deleted',
		z.looseObject({
			entity: z.looseObject({ type: z.string(), id: z.string() }),
		}),
		'A storage destination was deleted.',
	),
	ogConfigCreated: event(
		'og_config_created',
		z.looseObject({
			entity: z.looseObject({ type: z.string(), id: z.string() }),
			properties: z.looseObject({}),
		}),
		'An Open Graph configuration was created.',
	),
	ogConfigUpdated: event(
		'og_config_updated',
		z.looseObject({
			entity: z.looseObject({ type: z.string(), id: z.string() }),
			changes: z.looseObject({}),
		}),
		'An Open Graph configuration changed.',
	),
	ogConfigDeleted: event(
		'og_config_deleted',
		z.looseObject({
			entity: z.looseObject({ type: z.string(), id: z.string() }),
		}),
		'An Open Graph configuration was deleted.',
	),
	apiKeyCreated: event(
		'api_key_created',
		z.looseObject({
			entity: z.looseObject({ type: z.string(), id: z.string() }),
			properties: z.looseObject({}),
		}),
		'An API key was created.',
	),
	apiKeyUpdated: event(
		'api_key_updated',
		z.looseObject({
			entity: z.looseObject({ type: z.string(), id: z.string() }),
			changes: z.looseObject({}),
		}),
		'An API key’s metadata or permissions changed.',
	),
	apiKeyDeleted: event(
		'api_key_deleted',
		z.looseObject({
			entity: z.looseObject({ type: z.string(), id: z.string() }),
		}),
		'An API key was deleted.',
	),
	organizationPlanChanged: event(
		'organization_plan_changed',
		z.looseObject({
			previous_plan: z.string(),
			previous_credits_allowed: z.number().int(),
			new_plan: z.string(),
			new_credits_allowed: z.number().int(),
			changed_at: z.string(),
		}),
		'The effective plan changed.',
	),
	organizationUsageReset: event(
		'organization_usage_reset',
		z.looseObject({
			previous_period_credits_used: z.number().int(),
			period_start: z.string(),
			period_end: z.string(),
			plan: z.string(),
			credits_allowed: z.number().int(),
		}),
		'A new usage period started.',
	),
	organizationUsageAlert: event(
		'organization_usage_alert',
		z.looseObject({
			threshold_percent: z.number().int(),
			credits_used: z.number().int(),
			credits_allowed: z.number().int(),
			period_start: z.string(),
		}),
		'Usage crossed a threshold.',
	),
	webhookTest: event(
		'webhook_test',
		z.looseObject({ webhook_id: z.string(), config_version: z.number().int() }),
		'Check endpoint delivery.',
	),
};
