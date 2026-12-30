import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { Method } from '../client';
import { send } from '../client';
import type { MiruContext } from '../index';

function operation<
	// Resource-specific fields vary across operations. Keep the caller's
	// concrete input type in I and validate it with that operation's schema.
	I extends z.ZodType<Record<string, unknown>>,
	O extends z.ZodType,
>(
	id: string,
	method: Method,
	path: string,
	input: I,
	output: O,
	description: string,
	riskLevel: 'read' | 'write' | 'destructive',
	receiptStatus?: number,
) {
	const endpoint: CorsairEndpoint<
		MiruContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, raw) => {
		const parsed = input.safeParse(raw);
		if (!parsed.success) throw new Error('Invalid Miru ' + id + ' input');
		const response = await send(
			ctx.key,
			method,
			path,
			parsed.data,
			receiptStatus,
		);
		const result = output.safeParse(response);
		if (!result.success) throw new Error('Invalid Miru ' + id + ' response');
		return result.data;
	};
	return { endpoint, input, output, description, riskLevel };
}

const identifier = z.string().regex(/^[A-Za-z0-9_-]+$/);
const text = z.string().min(1);
const queryValue = text.refine((s) => !s.includes(','));
const gitRef = z
	.strictObject({ id: identifier.optional(), sha: text.optional() })
	.refine((r) => !!(r.id || r.sha));
const configRef = z
	.strictObject({ id: identifier.optional(), slug: text.optional() })
	.refine((r) => !!(r.id || r.slug));
const instanceFormat = z.enum(['json', 'yaml', 'jsonc', 'xml', 'csv', 'text']);
const slot = z.strictObject({
	key: z
		.string()
		.max(128)
		.regex(/^[a-z0-9][a-z0-9_-]*$/),
	name: text,
	filepath: text,
	required: z.boolean(),
	description: z.string().optional(),
});
function page<T extends z.ZodType>(resource: T) {
	return z.object({
		object: z.literal('list'),
		limit: z.int().positive(),
		offset: z.int().nonnegative(),
		has_more: z.boolean(),
		total_count: z.int().nonnegative().optional(),
		data: z.array(resource),
	});
}
const deviceResult = z.object({
	object: z.literal('device'),
	id: text,
	name: z.string().nullish(),
	description: z.string().nullish(),
	status: z.string().nullish(),
	agent_version: z.string().nullish(),
	os: z.string().nullish(),
	arch: z.string().nullish(),
	os_version: z.string().nullish(),
	kernel_version: z.string().nullish(),
	last_connected_at: z.string().nullish(),
	last_disconnected_at: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	group_id: z.string().nullish(),
	created_by_id: z.string().nullish(),
	archived_at: z.string().nullish(),
	archived_by_id: z.string().nullish(),
});
const groupResult = z.object({
	object: z.literal('group'),
	id: text,
	name: z.string().nullish(),
	parent_id: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	created_by_id: z.string().nullish(),
});
const calibrationResult = z.object({
	object: z.literal('calibration'),
	id: text,
	device_id: z.string().nullish(),
	component: z.string().nullish(),
	serial_number: z.string().nullish(),
	digest: z.string().nullish(),
	format: z.string().nullish(),
	report_id: z.string().nullish(),
	reported_at: z.string().nullish(),
	created_at: z.string().nullish(),
});
const configInstanceResult = z.object({
	object: z.literal('config_instance'),
	id: text,
	config_type_name: z.string().nullish(),
	slot_key: z.string().nullish(),
	created_at: z.string().nullish(),
	config_schema_id: z.string().nullish(),
	config_type_id: z.string().nullish(),
	created_by_id: z.string().nullish(),
});
// The response can include empty labels even though slot creation requires a name.
const slotResult = slot
	.strip()
	.extend({ name: z.string(), filepath: z.string() });
const configSchemaResult = z.object({
	object: z.literal('config_schema'),
	instance_slots: z.array(slotResult),
	id: text,
	digest: z.string().nullish(),
	os: z.string().nullish(),
	config_type_name: z.string().nullish(),
	instance_format: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	config_type_id: z.string().nullish(),
	language: z.string().nullish(),
	format: z.string().nullish(),
	created_by_id: z.string().nullish(),
});
const configTypeResult = z.object({
	object: z.literal('config_type'),
	id: text,
	name: z.string().nullish(),
	slug: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	created_by_id: z.string().nullish(),
	archived_at: z.string().nullish(),
	archived_by_id: z.string().nullish(),
});
const deploymentResult = z.object({
	object: z.literal('deployment'),
	id: text,
	description: z.string().nullish(),
	status: z.string().nullish(),
	activity_status: z.string().nullish(),
	error_status: z.string().nullish(),
	target_status: z.string().nullish(),
	device_id: z.string().nullish(),
	release_id: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	parent_id: z.string().nullish(),
	staged_at: z.string().nullish(),
	queued_at: z.string().nullish(),
	deployed_at: z.string().nullish(),
	archived_at: z.string().nullish(),
	created_by_id: z.string().nullish(),
	staged_by_id: z.string().nullish(),
	queued_by_id: z.string().nullish(),
});
const deletedDeviceResult = z.object({
	object: z.literal('device'),
	id: text,
	deleted: z.boolean(),
});
const fileRuleResult = z.object({
	object: z.literal('file_rule'),
	id: text,
	name: z.string().nullish(),
	digest: z.string().nullish(),
	os: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const gitCommitResult = z.object({
	object: z.literal('git_commit'),
	id: text,
	sha: z.string().nullish(),
	message: z.string().nullish(),
	repository_owner: z.string().nullish(),
	repository_name: z.string().nullish(),
	repository_type: z.string().nullish(),
	created_at: z.string().nullish(),
	created_by_id: z.string().nullish(),
});
const principalResult = z.object({
	object: z.literal('principal'),
	id: text,
	name: z.string().nullish(),
	type: z.string().nullish(),
});
const releaseResult = z.object({
	object: z.literal('release'),
	id: text,
	version: z.string().nullish(),
	description: z.string().nullish(),
	git_commit_id: z.string().nullish(),
	os: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	created_by_id: z.string().nullish(),
	archived_at: z.string().nullish(),
	archived_by_id: z.string().nullish(),
});
const deletedReleaseResult = z.object({
	object: z.literal('release'),
	id: text,
	deleted: z.boolean(),
});
const uploadCollectionResult = z.object({
	object: z.literal('upload_collection'),
	id: text,
	name: z.string().nullish(),
	slug: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	created_by_id: z.string().nullish(),
	archived_at: z.string().nullish(),
	archived_by_id: z.string().nullish(),
});
const uploadResult = z.object({
	object: z.literal('upload'),
	id: text,
	device_id: z.string().nullish(),
	file_rule_id: z.string().nullish(),
	upload_collection_id: z.string().nullish(),
	upload_collection_name: z.string().nullish(),
	digest: z.string().nullish(),
	size: z.int().nullish(),
	status: z.string().nullish(),
	release_id: z.string().nullish(),
	deployment_id: z.string().nullish(),
	uploaded_at: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	bundle_id: z.string().nullish(),
});
const userResult = z.object({
	object: z.literal('user'),
	id: text,
	status: z.string().nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
});

const operations = {
	'devices.create': operation(
		'devices.create',
		'POST',
		'/devices',
		z.strictObject({ body: z.strictObject({ name: text }) }),
		deviceResult,
		'Create device.',
		'write',
	),
	'devices.list': operation(
		'devices.list',
		'GET',
		'/devices',
		z.strictObject({
			offset: z.int().min(0).optional(),
			limit: z.int().min(1).max(100).optional(),
			order_by: z
				.array(
					z.enum([
						'id:asc',
						'id:desc',
						'created_at:desc',
						'created_at:asc',
						'status:asc',
						'status:desc',
					]),
				)
				.min(1)
				.optional(),
			expand: z.literal('total_count').optional(),
			id: z.array(queryValue).min(1).optional(),
			name: z.array(queryValue).min(1).optional(),
			agent_version: z.array(queryValue).min(1).optional(),
			current_release_id: z.array(queryValue).min(1).optional(),
			group_id: z.array(queryValue).min(1).optional(),
			status: z
				.array(
					z.enum(['inactive', 'activating', 'online', 'offline', 'archived']),
				)
				.min(1)
				.optional(),
		}),
		page(deviceResult),
		'List devices.',
		'read',
	),
	'groups.create': operation(
		'groups.create',
		'POST',
		'/groups',
		z.strictObject({
			body: z.strictObject({ name: text, parent_id: identifier.nullish() }),
		}),
		groupResult,
		'Create group.',
		'write',
	),
	'groups.list': operation(
		'groups.list',
		'GET',
		'/groups',
		z.strictObject({
			offset: z.int().min(0).optional(),
			limit: z.int().min(1).max(100).optional(),
			order_by: z
				.array(
					z.enum([
						'id:asc',
						'id:desc',
						'created_at:asc',
						'created_at:desc',
						'updated_at:asc',
						'updated_at:desc',
						'name:asc',
						'name:desc',
					]),
				)
				.min(1)
				.optional(),
			expand: z.literal('total_count').optional(),
			id: z.array(queryValue).min(1).optional(),
			name: z.array(queryValue).min(1).optional(),
			parent_id: z.array(queryValue).min(1).optional(),
		}),
		page(groupResult),
		'List groups.',
		'read',
	),
	'calibrations.get': operation(
		'calibrations.get',
		'GET',
		'/calibrations/{calibration_id}',
		z.strictObject({ calibration_id: identifier }),
		calibrationResult,
		'Get calibration.',
		'read',
	),
	'calibrations.list': operation(
		'calibrations.list',
		'GET',
		'/calibrations',
		z.strictObject({
			offset: z.int().min(0).optional(),
			limit: z.int().min(1).max(100).optional(),
			order_by: z
				.array(
					z.enum([
						'id:asc',
						'id:desc',
						'created_at:asc',
						'created_at:desc',
						'reported_at:asc',
						'reported_at:desc',
					]),
				)
				.min(1)
				.optional(),
			expand: z.literal('total_count').optional(),
			device_id: z.array(queryValue).min(1).optional(),
			component: z.array(queryValue).min(1).optional(),
			serial_number: z.array(queryValue).min(1).optional(),
			report_id: z.array(queryValue).min(1).optional(),
		}),
		page(calibrationResult),
		'List calibrations.',
		'read',
	),
	'configInstances.get': operation(
		'configInstances.get',
		'GET',
		'/config_instances/{config_instance_id}',
		z.strictObject({ config_instance_id: identifier }),
		configInstanceResult,
		'Get config instance.',
		'read',
	),
	'configInstances.list': operation(
		'configInstances.list',
		'GET',
		'/config_instances',
		z.strictObject({
			offset: z.int().min(0).optional(),
			limit: z.int().min(1).max(100).optional(),
			order_by: z
				.array(
					z.enum(['id:asc', 'id:desc', 'created_at:desc', 'created_at:asc']),
				)
				.min(1)
				.optional(),
			expand: z.literal('total_count').optional(),
			id: z.array(queryValue).min(1).optional(),
			config_schema_id: z.array(queryValue).min(1).optional(),
			config_type_id: z.array(queryValue).min(1).optional(),
			slot_key: z.array(queryValue).min(1).optional(),
		}),
		page(configInstanceResult),
		'List config instances.',
		'read',
	),
	'configInstances.create': operation(
		'configInstances.create',
		'POST',
		'/config_instances',
		z.strictObject({
			body: z.strictObject({
				config_schema_id: identifier,
				slot_key: text.optional(),
				content: z.strictObject({ format: instanceFormat, data: z.string() }),
			}),
		}),
		configInstanceResult,
		'Create config instance.',
		'write',
	),
	'configSchemas.get': operation(
		'configSchemas.get',
		'GET',
		'/config_schemas/{config_schema_id}',
		z.strictObject({ config_schema_id: identifier }),
		configSchemaResult,
		'Get config schema.',
		'read',
	),
	'configSchemas.list': operation(
		'configSchemas.list',
		'GET',
		'/config_schemas',
		z.strictObject({
			offset: z.int().min(0).optional(),
			limit: z.int().min(1).max(100).optional(),
			order_by: z
				.array(
					z.enum(['id:asc', 'id:desc', 'created_at:desc', 'created_at:asc']),
				)
				.min(1)
				.optional(),
			expand: z.literal('total_count').optional(),
			id: z.array(queryValue).min(1).optional(),
			config_type_id: z.array(queryValue).min(1).optional(),
		}),
		page(configSchemaResult),
		'List config schemas.',
		'read',
	),
	'configSchemas.create': operation(
		'configSchemas.create',
		'POST',
		'/config_schemas',
		z.strictObject({
			body: z.strictObject({
				config_type_ref: configRef,
				instance_slots: z.array(slot).min(1).optional(),
				instance_format: instanceFormat.optional(),
				language: z.enum(['jsonschema', 'cue', 'opaque']),
				format: z.enum(['json', 'yaml', 'cue']),
				documents: z.array(z.strictObject({ name: text, data: z.string() })),
				git_commit: z
					.strictObject({ commit_ref: gitRef, schema_filepaths: z.array(text) })
					.optional(),
			}),
		}),
		configSchemaResult,
		'Create config schema.',
		'write',
	),
	'configTypes.get': operation(
		'configTypes.get',
		'GET',
		'/config_types/{config_type_id}',
		z.strictObject({ config_type_id: identifier }),
		configTypeResult,
		'Get config type.',
		'read',
	),
	'configTypes.update': operation(
		'configTypes.update',
		'PATCH',
		'/config_types/{config_type_id}',
		z.strictObject({
			config_type_id: identifier,
			body: z.strictObject({ name: text }),
		}),
		configTypeResult,
		'Update config type.',
		'write',
	),
	'configTypes.list': operation(
		'configTypes.list',
		'GET',
		'/config_types',
		z.strictObject({
			offset: z.int().min(0).optional(),
			limit: z.int().min(1).max(100).optional(),
			order_by: z
				.array(
					z.enum(['id:asc', 'id:desc', 'created_at:desc', 'created_at:asc']),
				)
				.min(1)
				.optional(),
			expand: z.literal('total_count').optional(),
			id: z.array(queryValue).min(1).optional(),
			name: z.array(queryValue).min(1).optional(),
			slug: z.array(queryValue).min(1).optional(),
			archived: z.enum(['false', 'true', 'any']).optional(),
		}),
		page(configTypeResult),
		'List config types.',
		'read',
	),
	'configTypes.create': operation(
		'configTypes.create',
		'POST',
		'/config_types',
		z.strictObject({ body: z.strictObject({ name: text, slug: text }) }),
		configTypeResult,
		'Create config type.',
		'write',
	),
	'deployments.get': operation(
		'deployments.get',
		'GET',
		'/deployments/{deployment_id}',
		z.strictObject({ deployment_id: identifier }),
		deploymentResult,
		'Get deployment.',
		'read',
	),
	'deployments.list': operation(
		'deployments.list',
		'GET',
		'/deployments',
		z.strictObject({
			offset: z.int().min(0).optional(),
			limit: z.int().min(1).max(100).optional(),
			order_by: z
				.array(
					z.enum(['id:asc', 'id:desc', 'created_at:desc', 'created_at:asc']),
				)
				.min(1)
				.optional(),
			expand: z.literal('total_count').optional(),
			id: z.array(queryValue).min(1).optional(),
			target_status: z
				.array(z.enum(['staged', 'deployed', 'archived']))
				.min(1)
				.optional(),
			activity_status: z
				.array(
					z.enum([
						'drifted',
						'staged',
						'queued',
						'deployed',
						'removing',
						'archived',
					]),
				)
				.min(1)
				.optional(),
			error_status: z
				.array(z.enum(['none', 'failed', 'retrying']))
				.min(1)
				.optional(),
			device_id: z.array(queryValue).min(1).optional(),
			release_id: z.array(queryValue).min(1).optional(),
		}),
		page(deploymentResult),
		'List deployments.',
		'read',
	),
	'deployments.create': operation(
		'deployments.create',
		'POST',
		'/deployments',
		z.strictObject({
			body: z.strictObject({
				target_status: z.enum(['staged', 'deployed']),
				description: z.string(),
				release_id: identifier,
				parent_id: identifier.nullish(),
				device_id: identifier,
				config_instance_ids: z.array(identifier),
			}),
		}),
		deploymentResult,
		'Stage or deploy a configuration. Pass parent_id to enforce the expected target.',
		'destructive',
	),
	'deployments.deploy': operation(
		'deployments.deploy',
		'POST',
		'/deployments/{deployment_id}/deploy',
		z.strictObject({ deployment_id: identifier }),
		deploymentResult,
		'Queue a staged deployment for delivery to the device.',
		'destructive',
	),
	'deployments.archive': operation(
		'deployments.archive',
		'POST',
		'/deployments/{deployment_id}/archive',
		z.strictObject({ deployment_id: identifier }),
		deploymentResult,
		'Archive deployment.',
		'destructive',
	),
	'deployments.listDrifts': operation(
		'deployments.listDrifts',
		'GET',
		'/deployments/{deployment_id}/drifts',
		z.strictObject({ deployment_id: identifier }),
		page(deploymentResult),
		'List deployment drifts. Miru returns list metadata but this route does not accept offset or limit.',
		'read',
	),
	'devices.get': operation(
		'devices.get',
		'GET',
		'/devices/{device_id}',
		z.strictObject({ device_id: identifier }),
		deviceResult,
		'Get device.',
		'read',
	),
	'devices.update': operation(
		'devices.update',
		'PATCH',
		'/devices/{device_id}',
		z.strictObject({
			device_id: identifier,
			body: z.strictObject({ name: text }),
		}),
		deviceResult,
		'Update device.',
		'write',
	),
	'devices.delete': operation(
		'devices.delete',
		'DELETE',
		'/devices/{device_id}',
		z.strictObject({ device_id: identifier }),
		deletedDeviceResult,
		'Delete device.',
		'destructive',
	),
	'devices.ping': operation(
		'devices.ping',
		'POST',
		'/devices/{device_id}/ping',
		z.strictObject({
			device_id: identifier,
			body: z.strictObject({
				timeout_nanos: z.int().positive().max(10000000000),
			}),
		}),
		z.object({
			code: z.enum(['success', 'timeout']),
			round_trip_nanos: z.int().nullish(),
		}),
		'Ask a device to respond within a timeout of up to ten seconds.',
		'write',
	),
	'devices.archive': operation(
		'devices.archive',
		'POST',
		'/devices/{device_id}/archive',
		z.strictObject({ device_id: identifier }),
		deviceResult,
		'Archive device.',
		'destructive',
	),
	'fileRules.get': operation(
		'fileRules.get',
		'GET',
		'/file_rules/{file_rule_id}',
		z.strictObject({ file_rule_id: identifier }),
		fileRuleResult,
		'Get file rule.',
		'read',
	),
	'fileRules.list': operation(
		'fileRules.list',
		'GET',
		'/file_rules',
		z.strictObject({
			offset: z.int().min(0).optional(),
			limit: z.int().min(1).max(100).optional(),
			order_by: z
				.array(
					z.enum(['id:asc', 'id:desc', 'created_at:asc', 'created_at:desc']),
				)
				.min(1)
				.optional(),
			expand: z.literal('total_count').optional(),
			id: z.array(queryValue).min(1).optional(),
			bucket: z.array(queryValue).min(1).optional(),
			upload_collection_id: z.array(queryValue).min(1).optional(),
			upload_collection_slug: z.array(queryValue).min(1).optional(),
		}),
		page(fileRuleResult),
		'List file rules.',
		'read',
	),
	'gitCommits.get': operation(
		'gitCommits.get',
		'GET',
		'/git_commits/{git_commit_id}',
		z.strictObject({ git_commit_id: identifier }),
		gitCommitResult,
		'Get git commit.',
		'read',
	),
	'gitCommits.list': operation(
		'gitCommits.list',
		'GET',
		'/git_commits',
		z.strictObject({
			offset: z.int().min(0).optional(),
			limit: z.int().min(1).max(100).optional(),
			order_by: z
				.array(
					z.enum(['id:asc', 'id:desc', 'created_at:desc', 'created_at:asc']),
				)
				.min(1)
				.optional(),
			expand: z.literal('total_count').optional(),
			id: z.array(queryValue).min(1).optional(),
			sha: z.array(queryValue).min(1).optional(),
		}),
		page(gitCommitResult),
		'List git commits.',
		'read',
	),
	'gitCommits.create': operation(
		'gitCommits.create',
		'POST',
		'/git_commits',
		z.strictObject({
			body: z.strictObject({ sha: text, message: z.string(), origin: text }),
		}),
		gitCommitResult,
		'Create git commit.',
		'write',
	),
	'groups.get': operation(
		'groups.get',
		'GET',
		'/groups/{group_id}',
		z.strictObject({ group_id: identifier }),
		groupResult,
		'Get group.',
		'read',
	),
	'groups.update': operation(
		'groups.update',
		'PATCH',
		'/groups/{group_id}',
		z.strictObject({
			group_id: identifier,
			body: z.strictObject({ name: text }),
		}),
		groupResult,
		'Update group.',
		'write',
	),
	'groups.move': operation(
		'groups.move',
		'POST',
		'/groups/{group_id}/move',
		z.strictObject({
			group_id: identifier,
			body: z.strictObject({ parent_id: identifier.nullable() }),
		}),
		groupResult,
		'Move group.',
		'write',
	),
	'principal.getSelf': operation(
		'principal.getSelf',
		'GET',
		'/principal',
		z.strictObject({}),
		principalResult,
		'Read the authenticated principal.',
		'read',
	),
	'releases.get': operation(
		'releases.get',
		'GET',
		'/releases/{release_id}',
		z.strictObject({ release_id: identifier }),
		releaseResult,
		'Get release.',
		'read',
	),
	'releases.delete': operation(
		'releases.delete',
		'DELETE',
		'/releases/{release_id}',
		z.strictObject({ release_id: identifier }),
		deletedReleaseResult,
		'Delete release.',
		'destructive',
	),
	'releases.list': operation(
		'releases.list',
		'GET',
		'/releases',
		z.strictObject({
			offset: z.int().min(0).optional(),
			limit: z.int().min(1).max(100).optional(),
			order_by: z
				.array(
					z.enum(['id:asc', 'id:desc', 'created_at:desc', 'created_at:asc']),
				)
				.min(1)
				.optional(),
			expand: z.literal('total_count').optional(),
			id: z.array(queryValue).min(1).optional(),
			version: z.array(queryValue).min(1).optional(),
			archived: z.enum(['false', 'true', 'any']).optional(),
		}),
		page(releaseResult),
		'List releases.',
		'read',
	),
	'releases.create': operation(
		'releases.create',
		'POST',
		'/releases',
		z.strictObject({
			body: z.strictObject({
				version: text,
				description: z.string().nullish(),
				config_schema_ids: z.array(identifier),
				git_commit_ref: gitRef.optional(),
			}),
		}),
		releaseResult,
		'Create release.',
		'write',
	),
	'releases.archive': operation(
		'releases.archive',
		'POST',
		'/releases/{release_id}/archive',
		z.strictObject({ release_id: identifier }),
		releaseResult,
		'Archive release.',
		'destructive',
	),
	'releases.unarchive': operation(
		'releases.unarchive',
		'POST',
		'/releases/{release_id}/unarchive',
		z.strictObject({ release_id: identifier }),
		releaseResult,
		'Unarchive release.',
		'write',
	),
	'uploadCollections.get': operation(
		'uploadCollections.get',
		'GET',
		'/upload_collections/{upload_collection_id}',
		z.strictObject({ upload_collection_id: identifier }),
		uploadCollectionResult,
		'Get upload collection.',
		'read',
	),
	'uploadCollections.list': operation(
		'uploadCollections.list',
		'GET',
		'/upload_collections',
		z.strictObject({
			offset: z.int().min(0).optional(),
			limit: z.int().min(1).max(100).optional(),
			order_by: z
				.array(
					z.enum([
						'id:asc',
						'id:desc',
						'created_at:asc',
						'created_at:desc',
						'updated_at:asc',
						'updated_at:desc',
						'name:asc',
						'name:desc',
					]),
				)
				.min(1)
				.optional(),
			expand: z.literal('total_count').optional(),
			id: z.array(queryValue).min(1).optional(),
			name: z.array(queryValue).min(1).optional(),
			slug: z.array(queryValue).min(1).optional(),
			archived: z.enum(['false', 'true', 'any']).optional(),
		}),
		page(uploadCollectionResult),
		'List upload collections.',
		'read',
	),
	'uploads.get': operation(
		'uploads.get',
		'GET',
		'/uploads/{upload_id}',
		z.strictObject({ upload_id: identifier }),
		uploadResult,
		'Get upload.',
		'read',
	),
	'uploads.list': operation(
		'uploads.list',
		'GET',
		'/uploads',
		z.strictObject({
			offset: z.int().min(0).optional(),
			limit: z.int().min(1).max(100).optional(),
			order_by: z
				.array(
					z.enum([
						'id:asc',
						'id:desc',
						'created_at:asc',
						'created_at:desc',
						'uploaded_at:asc',
						'uploaded_at:desc',
					]),
				)
				.min(1)
				.optional(),
			expand: z.literal('total_count').optional(),
			id: z.array(queryValue).min(1).optional(),
			device_id: z.array(queryValue).min(1).optional(),
			file_rule_id: z.array(queryValue).min(1).optional(),
			upload_collection_id: z.array(queryValue).min(1).optional(),
			status: z
				.array(z.enum(['pending', 'uploaded']))
				.min(1)
				.optional(),
			bundle_id: z.array(queryValue).min(1).optional(),
		}),
		page(uploadResult),
		'List uploads.',
		'read',
	),
	'users.get': operation(
		'users.get',
		'GET',
		'/users/{user_id}',
		z.strictObject({ user_id: identifier }),
		userResult,
		'Get user.',
		'read',
	),
	'users.list': operation(
		'users.list',
		'GET',
		'/users',
		z.strictObject({
			offset: z.int().min(0).optional(),
			limit: z.int().min(1).max(100).optional(),
			order_by: z
				.array(
					z.enum([
						'id:asc',
						'id:desc',
						'created_at:desc',
						'created_at:asc',
						'first_name:asc',
						'first_name:desc',
						'last_name:asc',
						'last_name:desc',
					]),
				)
				.min(1)
				.optional(),
			expand: z.literal('total_count').optional(),
			id: z.array(queryValue).min(1).optional(),
		}),
		page(userResult),
		'List users.',
		'read',
	),
};
export const miruEndpoints = {
	devices: {
		create: operations['devices.create'].endpoint,
		list: operations['devices.list'].endpoint,
		get: operations['devices.get'].endpoint,
		update: operations['devices.update'].endpoint,
		delete: operations['devices.delete'].endpoint,
		ping: operations['devices.ping'].endpoint,
		archive: operations['devices.archive'].endpoint,
	},
	groups: {
		create: operations['groups.create'].endpoint,
		list: operations['groups.list'].endpoint,
		get: operations['groups.get'].endpoint,
		update: operations['groups.update'].endpoint,
		move: operations['groups.move'].endpoint,
	},
	calibrations: {
		get: operations['calibrations.get'].endpoint,
		list: operations['calibrations.list'].endpoint,
	},
	configInstances: {
		get: operations['configInstances.get'].endpoint,
		list: operations['configInstances.list'].endpoint,
		create: operations['configInstances.create'].endpoint,
	},
	configSchemas: {
		get: operations['configSchemas.get'].endpoint,
		list: operations['configSchemas.list'].endpoint,
		create: operations['configSchemas.create'].endpoint,
	},
	configTypes: {
		get: operations['configTypes.get'].endpoint,
		update: operations['configTypes.update'].endpoint,
		list: operations['configTypes.list'].endpoint,
		create: operations['configTypes.create'].endpoint,
	},
	deployments: {
		get: operations['deployments.get'].endpoint,
		list: operations['deployments.list'].endpoint,
		create: operations['deployments.create'].endpoint,
		deploy: operations['deployments.deploy'].endpoint,
		archive: operations['deployments.archive'].endpoint,
		listDrifts: operations['deployments.listDrifts'].endpoint,
	},
	fileRules: {
		get: operations['fileRules.get'].endpoint,
		list: operations['fileRules.list'].endpoint,
	},
	gitCommits: {
		get: operations['gitCommits.get'].endpoint,
		list: operations['gitCommits.list'].endpoint,
		create: operations['gitCommits.create'].endpoint,
	},
	principal: { getSelf: operations['principal.getSelf'].endpoint },
	releases: {
		get: operations['releases.get'].endpoint,
		delete: operations['releases.delete'].endpoint,
		list: operations['releases.list'].endpoint,
		create: operations['releases.create'].endpoint,
		archive: operations['releases.archive'].endpoint,
		unarchive: operations['releases.unarchive'].endpoint,
	},
	uploadCollections: {
		get: operations['uploadCollections.get'].endpoint,
		list: operations['uploadCollections.list'].endpoint,
	},
	uploads: {
		get: operations['uploads.get'].endpoint,
		list: operations['uploads.list'].endpoint,
	},
	users: {
		get: operations['users.get'].endpoint,
		list: operations['users.list'].endpoint,
	},
};
type Operations = typeof operations;
type OperationId = keyof Operations;
// Object.fromEntries loses the relationship between each ID and its field.
// Each projection keeps the original ID and reads only from that operation.
function project<K extends keyof Operations[OperationId]>(field: K) {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, op[field]]),
	) as {
		[Id in OperationId]: Operations[Id][K];
	};
}
// Preserve each ID's exact input/output pair after Object.fromEntries widens the keys.
export const miruEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
// The same one-to-one projection preserves the risk and description for each ID.
export const miruEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const miruEndpointInputSchemas = project('input');
export const miruEndpointOutputSchemas = project('output');
