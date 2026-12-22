// https://www.koyeb.com/docs/reference/api
import { z } from 'zod';

const segment = z
	.string()
	.trim()
	.min(1)
	.max(512)
	.refine(
		(s) => s !== '.' && s !== '..' && !/[\\/\u0000-\u001f\u007f]/.test(s),
	);
const numeric = z.union([
	z.number(),
	z.string().regex(/^-?\d+(?:\.\d+)?(?:e[+-]?\d+)?$/i),
]);

const pathId = z.union([segment, z.number().int()]);
// A missing collection indicates an unexpected response. An empty collection is valid.
function hasCollection(value: unknown, key: string) {
	return Boolean(
		value &&
			typeof value === 'object' &&
			Array.isArray(Reflect.get(value, key)),
	);
}
function hasResult(value: unknown) {
	return (
		value === null ||
		typeof value !== 'object' ||
		Array.isArray(value) ||
		Object.keys(value).length > 0
	);
}
export const koyebEndpointInputSchemas = {
	'account.listActivities': z.strictObject({
		limit: z.union([z.number().int(), z.string()]).optional(),
		offset: z.union([z.number().int(), z.string()]).optional(),
	}),
	'account.getCurrentOrganization': z.strictObject({}),
	'account.listUserOrganizations': z.strictObject({
		limit: z.union([z.number().int(), z.string()]).optional(),
		offset: z.union([z.number().int(), z.string()]).optional(),
		order: z.string().optional(),
		search: z.string().optional(),
		statuses: z
			.array(
				z.enum([
					'WARNING',
					'LOCKED',
					'ACTIVE',
					'DEACTIVATING',
					'DEACTIVATED',
					'DELETING',
					'DELETED',
				]),
			)
			.optional(),
	}),
	'account.getCurrentUser': z.strictObject({}),
	'account.getSettings': z.strictObject({}),
	'account.updateSettings': z.strictObject({
		body: z.strictObject({
			failed_deployment_email_notification: z.boolean().optional(),
		}),
	}),
	'billing.checkUnpaidInvoices': z.strictObject({}),
	'billing.getNextInvoice': z.strictObject({}),
	'organizations.create': z.strictObject({
		body: z.strictObject({ name: z.string().optional() }),
	}),
	'organizations.get': z.strictObject({ id: pathId }),
	'organizations.delete': z.strictObject({ id: pathId }),
	'organizations.update': z.strictObject({
		id: pathId,
		body: z.strictObject({
			name: z.string().optional(),
			address1: z.string().optional(),
			address2: z.string().optional(),
			city: z.string().optional(),
			postal_code: z.string().optional(),
			state: z.string().optional(),
			country: z.string().optional(),
		}),
	}),
	'organizations.deactivate': z.strictObject({
		id: pathId,
		body: z.strictObject({ skip_confirmation: z.boolean().optional() }),
	}),
	'organizations.setDefaultProject': z.strictObject({
		id: pathId,
		body: z.strictObject({
			default_project_id: z.union([z.string(), z.number().int()]).optional(),
		}),
	}),
	'organizations.rename': z.strictObject({
		id: pathId,
		body: z.strictObject({ name: z.string().optional() }),
	}),
	'organizations.changePlan': z.strictObject({
		id: pathId,
		body: z.strictObject({
			plan: z
				.enum([
					'hobby',
					'starter',
					'startup',
					'business',
					'enterprise',
					'internal',
					'hobby23',
					'no_plan',
					'pro',
					'scale',
					'partner_csp',
					'partner_csp_unit',
				])
				.optional(),
			coupon_code: z.string().optional(),
		}),
	}),
	'organizations.reactivate': z.strictObject({
		id: pathId,
		body: z.record(z.string(), z.json()),
	}),
	'organizations.getBudget': z.strictObject({ organization_id: pathId }),
	'organizations.deleteBudget': z.strictObject({ organization_id: pathId }),
	'organizations.createBudget': z.strictObject({
		organization_id: pathId,
		body: z.strictObject({ amount: z.string().optional() }),
	}),
	'organizations.updateBudget': z.strictObject({
		organization_id: pathId,
		body: z.strictObject({ amount: z.string().optional() }),
	}),
	'account.updateProfile': z.strictObject({
		body: z.strictObject({
			id: z.union([z.string(), z.number().int()]).optional(),
			email: z.string().optional(),
			current_password: z.string().optional(),
			password: z.string().optional(),
			newsletter_subscribed: z.boolean().optional(),
			name: z.string().optional(),
		}),
		update_mask: z.string().optional(),
	}),
	'coupons.redeem': z.strictObject({
		body: z.strictObject({ code: z.string().optional() }),
	}),
	'coupons.check': z.strictObject({ code: pathId }),
	'organizationInvitations.list': z.strictObject({
		limit: z.union([z.number().int(), z.string()]).optional(),
		offset: z.union([z.number().int(), z.string()]).optional(),
		statuses: z
			.array(z.enum(['INVALID', 'PENDING', 'ACCEPTED', 'REFUSED', 'EXPIRED']))
			.optional(),
		user_id: z.union([z.string(), z.number().int()]).optional(),
	}),
	'organizationInvitations.create': z.strictObject({
		body: z.strictObject({ email: z.string().optional() }),
	}),
	'organizationInvitations.get': z.strictObject({
		id: pathId,
	}),
	'organizationInvitations.delete': z.strictObject({
		id: pathId,
	}),
	'organizationInvitations.resend': z.strictObject({
		id: pathId,
		body: z.record(z.string(), z.json()),
	}),
	'organizationMembers.list': z.strictObject({
		limit: z.union([z.number().int(), z.string()]).optional(),
		offset: z.union([z.number().int(), z.string()]).optional(),
		organization_id: z.union([z.string(), z.number().int()]).optional(),
		user_id: z.union([z.string(), z.number().int()]).optional(),
		organization_statuses: z
			.array(
				z.enum([
					'WARNING',
					'LOCKED',
					'ACTIVE',
					'DEACTIVATING',
					'DEACTIVATED',
					'DELETING',
					'DELETED',
				]),
			)
			.optional(),
	}),
	'organizationMembers.remove': z.strictObject({
		id: pathId,
	}),
	'projects.list': z.strictObject({
		limit: z.union([z.number().int(), z.string()]).optional(),
		offset: z.union([z.number().int(), z.string()]).optional(),
		name: z.string().optional(),
	}),
	'projects.create': z.strictObject({
		body: z.strictObject({
			name: z.string().optional(),
			description: z.string().optional(),
		}),
	}),
	'projects.get': z.strictObject({ id: pathId }),
	'projects.delete': z.strictObject({ id: pathId }),
	'projects.update': z.strictObject({
		id: pathId,
		body: z.strictObject({
			name: z.string().optional(),
			description: z.string().optional(),
		}),
	}),
	'organizations.getQuotas': z.strictObject({ organization_id: pathId }),
	'subscriptions.get': z.strictObject({ id: pathId }),
	'organizations.getSummary': z.strictObject({
		organization_id: pathId,
	}),
	'users.delete': z.strictObject({ id: pathId }),
	'activities.list': z.strictObject({
		limit: z.union([z.number().int(), z.string()]).optional(),
		offset: z.union([z.number().int(), z.string()]).optional(),
		types: z.array(z.string()).optional(),
	}),
	'notifications.list': z.strictObject({
		limit: z.union([z.number().int(), z.string()]).optional(),
		offset: z.union([z.number().int(), z.string()]).optional(),

		unread: z.string().optional(),
		unseen: z.string().optional(),
	}),
	'catalog.listDatacenters': z.strictObject({}),
	'catalog.listInstances': z.strictObject({
		limit: z.union([z.number().int(), z.string()]).optional(),
		offset: z.union([z.number().int(), z.string()]).optional(),
		id: z.union([z.string(), z.number().int()]).optional(),
	}),
	'catalog.getInstance': z.strictObject({ id: pathId }),
	'catalog.listRegions': z.strictObject({
		limit: z.union([z.number().int(), z.string()]).optional(),
		offset: z.union([z.number().int(), z.string()]).optional(),
		id: z.union([z.string(), z.number().int()]).optional(),
	}),
	'catalog.getRegion': z.strictObject({ id: pathId }),
	'catalog.listUsage': z.strictObject({ region: z.string().optional() }),
	'quotas.getWorkspaceLimits': z.strictObject({
		organization_id: pathId,
		workspace_id: pathId,
	}),
	'search.query': z.strictObject({ query: z.string().optional() }),
	'appEvents.list': z.strictObject({
		app_id: z.union([z.string(), z.number().int()]).optional(),
		types: z.array(z.string()).optional(),
		limit: z.union([z.number().int(), z.string()]).optional(),
		offset: z.union([z.number().int(), z.string()]).optional(),
		order: z.string().optional(),
	}),
	'apps.list': z.strictObject({
		limit: z.union([z.number().int(), z.string()]).optional(),
		offset: z.union([z.number().int(), z.string()]).optional(),
		name: z.string().optional(),
		ids: z.array(z.string()).optional(),
	}),
	'apps.create': z.strictObject({
		body: z.strictObject({ name: z.string().min(1) }),
	}),
	'apps.get': z.strictObject({ id: pathId }),
	'apps.delete': z.strictObject({ id: pathId }),
	'apps.update': z.strictObject({
		id: pathId,
		body: z.strictObject({ name: z.string().min(1) }),
	}),
	'apps.pause': z.strictObject({ id: pathId }),
	'apps.resume': z.strictObject({ id: pathId }),
	'deployments.getScaling': z.strictObject({
		id: pathId,
		region: z.string().optional(),
		replica_index: z.number().int().optional(),
	}),
	'deploymentEvents.list': z.strictObject({
		deployment_id: z.union([z.string(), z.number().int()]).optional(),
		types: z.array(z.string()).optional(),
		limit: z.union([z.number().int(), z.string()]).optional(),
		offset: z.union([z.number().int(), z.string()]).optional(),
		order: z.string().optional(),
	}),
	'deployments.list': z.strictObject({
		app_id: z.union([z.string(), z.number().int()]).optional(),
		service_id: z.union([z.string(), z.number().int()]).optional(),
		limit: z.union([z.number().int(), z.string()]).optional(),
		offset: z.union([z.number().int(), z.string()]).optional(),
		statuses: z
			.array(
				z.enum([
					'PENDING',
					'PROVISIONING',
					'SCHEDULED',
					'CANCELING',
					'CANCELED',
					'ALLOCATING',
					'STARTING',
					'HEALTHY',
					'DEGRADED',
					'UNHEALTHY',
					'STOPPING',
					'STOPPED',
					'ERRORING',
					'ERROR',
					'STASHED',
					'SLEEPING',
				]),
			)
			.optional(),
		ids: z.array(z.string()).optional(),
	}),
	'deployments.get': z.strictObject({ id: pathId }),
	'deployments.cancel': z.strictObject({ id: pathId }),
	'domains.list': z.strictObject({
		limit: z.union([z.number().int(), z.string()]).optional(),
		offset: z.union([z.number().int(), z.string()]).optional(),
		types: z.array(z.enum(['AUTOASSIGNED', 'CUSTOM'])).optional(),
		statuses: z
			.array(z.enum(['PENDING', 'ACTIVE', 'ERROR', 'DELETING', 'DELETED']))
			.optional(),
		app_ids: z.array(z.string()).optional(),
		name: z.string().optional(),
		ids: z.array(z.string()).optional(),
	}),
	'domains.create': z.strictObject({
		body: z.strictObject({
			name: z.string().optional(),
			type: z.enum(['AUTOASSIGNED', 'CUSTOM']).optional(),
			app_id: z.union([z.string(), z.number().int()]).optional(),
			cloudflare: z.record(z.string(), z.json()).optional(),
			koyeb: z
				.strictObject({ request_timeout_seconds: z.number().int().optional() })
				.optional(),
		}),
	}),
	'domains.get': z.strictObject({ id: pathId }),
	'domains.delete': z.strictObject({ id: pathId }),
	'domains.update': z.strictObject({
		id: pathId,
		body: z.strictObject({
			app_id: z.union([z.string(), z.number().int()]).optional(),
			subdomain: z.string().optional(),
		}),
		update_mask: z.string().optional(),
		dry_run: z.boolean().optional(),
	}),
	'instanceSnapshotEvents.list': z.strictObject({
		instance_snapshot_id: z.union([z.string(), z.number().int()]).optional(),
		types: z.array(z.string()).optional(),
		limit: z.union([z.number().int(), z.string()]).optional(),
		offset: z.union([z.number().int(), z.string()]).optional(),
		order: z.string().optional(),
	}),
	'instanceSnapshots.list': z.strictObject({
		limit: z.union([z.number().int(), z.string()]).optional(),
		offset: z.union([z.number().int(), z.string()]).optional(),
		name: z.string().optional(),
		statuses: z
			.array(
				z.enum([
					'INSTANCE_SNAPSHOT_STATUS_INVALID',
					'INSTANCE_SNAPSHOT_STATUS_CREATING',
					'INSTANCE_SNAPSHOT_STATUS_AVAILABLE',
					'INSTANCE_SNAPSHOT_STATUS_ERROR',
					'INSTANCE_SNAPSHOT_STATUS_DELETING',
					'INSTANCE_SNAPSHOT_STATUS_DELETED',
				]),
			)
			.optional(),
		type: z
			.enum([
				'INSTANCE_SNAPSHOT_TYPE_INVALID',
				'INSTANCE_SNAPSHOT_TYPE_FILESYSTEM',
				'INSTANCE_SNAPSHOT_TYPE_FULL',
			])
			.optional(),
		ids: z.array(z.string()).optional(),
	}),
	'instanceSnapshots.create': z.strictObject({
		body: z.strictObject({
			instance_id: z.union([z.string(), z.number().int()]).optional(),
			name: z.string().optional(),
			type: z
				.enum([
					'INSTANCE_SNAPSHOT_TYPE_INVALID',
					'INSTANCE_SNAPSHOT_TYPE_FILESYSTEM',
					'INSTANCE_SNAPSHOT_TYPE_FULL',
				])
				.optional(),
		}),
	}),
	'instanceSnapshots.get': z.strictObject({ id: pathId }),
	'instanceSnapshots.delete': z.strictObject({ id: pathId }),
	'instanceEvents.list': z.strictObject({
		instance_ids: z.array(z.string()).optional(),
		types: z.array(z.string()).optional(),
		limit: z.union([z.number().int(), z.string()]).optional(),
		offset: z.union([z.number().int(), z.string()]).optional(),
		order: z.string().optional(),
	}),
	'instances.list': z.strictObject({
		app_id: z.union([z.string(), z.number().int()]).optional(),
		service_id: z.union([z.string(), z.number().int()]).optional(),
		deployment_id: z.union([z.string(), z.number().int()]).optional(),
		regional_deployment_id: z.union([z.string(), z.number().int()]).optional(),
		allocation_id: z.union([z.string(), z.number().int()]).optional(),
		replica_index: z.string().optional(),
		statuses: z
			.array(
				z.enum([
					'ALLOCATING',
					'STARTING',
					'HEALTHY',
					'UNHEALTHY',
					'STOPPING',
					'STOPPED',
					'ERROR',
					'SLEEPING',
				]),
			)
			.optional(),
		limit: z.union([z.number().int(), z.string()]).optional(),
		offset: z.union([z.number().int(), z.string()]).optional(),
		order: z.string().optional(),
		starting_time: z.string().optional(),
		ending_time: z.string().optional(),
		ids: z.array(z.string()).optional(),
	}),
	'instances.get': z.strictObject({ id: pathId }),
	'volumeEvents.list': z.strictObject({
		persistent_volume_id: z.union([z.string(), z.number().int()]).optional(),
		types: z.array(z.string()).optional(),
		limit: z.union([z.number().int(), z.string()]).optional(),
		offset: z.union([z.number().int(), z.string()]).optional(),
		order: z.string().optional(),
	}),
	'volumes.list': z.strictObject({
		limit: z.union([z.number().int(), z.string()]).optional(),
		offset: z.union([z.number().int(), z.string()]).optional(),
		service_id: z.union([z.string(), z.number().int()]).optional(),
		region: z.string().optional(),
		name: z.string().optional(),
		ids: z.array(z.string()).optional(),
	}),
	'volumes.create': z.strictObject({
		body: z.strictObject({
			volume_type: z
				.enum([
					'PERSISTENT_VOLUME_BACKING_STORE_INVALID',
					'PERSISTENT_VOLUME_BACKING_STORE_LOCAL_BLK',
				])
				.optional(),
			name: z.string().optional(),
			region: z.string().optional(),
			read_only: z.boolean().optional(),
			max_size: z.number().int().optional(),
			snapshot_id: z.union([z.string(), z.number().int()]).optional(),
		}),
	}),
	'volumes.get': z.strictObject({ id: pathId }),
	'volumes.delete': z.strictObject({ id: pathId }),
	'volumes.update': z.strictObject({
		id: pathId,
		body: z.strictObject({
			name: z.string().optional(),
			max_size: z.number().int().optional(),
		}),
	}),
	'quotas.getUsage': z.strictObject({
		organization_id: pathId,
	}),
	'regionalDeploymentEvents.list': z.strictObject({
		regional_deployment_id: z.union([z.string(), z.number().int()]).optional(),
		types: z.array(z.string()).optional(),
		limit: z.union([z.number().int(), z.string()]).optional(),
		offset: z.union([z.number().int(), z.string()]).optional(),
		order: z.string().optional(),
	}),
	'regionalDeployments.list': z.strictObject({
		deployment_id: z.union([z.string(), z.number().int()]).optional(),
		limit: z.union([z.number().int(), z.string()]).optional(),
		offset: z.union([z.number().int(), z.string()]).optional(),
		ids: z.array(z.string()).optional(),
	}),
	'regionalDeployments.get': z.strictObject({ id: pathId }),
	'servicePools.list': z.strictObject({
		name: z.string().optional(),
		limit: z.union([z.number().int(), z.string()]).optional(),
		offset: z.union([z.number().int(), z.string()]).optional(),
		status: z.string().optional(),
	}),
	'servicePools.create': z.strictObject({
		body: z.strictObject({
			name: z.string().optional(),
			size: z.number().int().optional(),
			definition: z
				.strictObject({
					name: z.string().optional(),
					type: z
						.enum([
							'INVALID',
							'WEB',
							'WORKER',
							'DATABASE',
							'SANDBOX',
							'INFERENCE',
						])
						.optional(),
					strategy: z
						.strictObject({
							type: z
								.enum([
									'DEPLOYMENT_STRATEGY_TYPE_INVALID',
									'DEPLOYMENT_STRATEGY_TYPE_DEFAULT',
									'DEPLOYMENT_STRATEGY_TYPE_CANARY',
									'DEPLOYMENT_STRATEGY_TYPE_ROLLING',
									'DEPLOYMENT_STRATEGY_TYPE_BLUE_GREEN',
									'DEPLOYMENT_STRATEGY_TYPE_IMMEDIATE',
								])
								.optional(),
						})
						.optional(),
					routes: z
						.array(
							z.strictObject({
								port: z.number().int().optional(),
								path: z.string().optional(),
								security_policies: z
									.strictObject({
										basic_auths: z.json().optional(),
										api_keys: z.json().optional(),
									})
									.optional(),
							}),
						)
						.optional(),
					ports: z
						.array(
							z.strictObject({
								port: z.number().int().optional(),
								protocol: z.string().optional(),
							}),
						)
						.optional(),
					proxy_ports: z
						.array(
							z.strictObject({
								port: z.number().int().optional(),
								protocol: z.enum(['tcp']).optional(),
							}),
						)
						.optional(),
					env: z
						.array(
							z.strictObject({
								scopes: z.array(z.string()).optional(),
								key: z.string().optional(),
								value: z.string().optional(),
								secret: z.string().optional(),
							}),
						)
						.optional(),
					regions: z.array(z.string()).optional(),
					scalings: z
						.array(
							z.strictObject({
								scopes: z.array(z.string()).optional(),
								min: z.number().int().optional(),
								max: z.number().int().optional(),
								targets: z.array(z.json()).optional(),
							}),
						)
						.optional(),
					instance_types: z
						.array(
							z.strictObject({
								scopes: z.array(z.string()).optional(),
								type: z.string().optional(),
							}),
						)
						.optional(),
					health_checks: z
						.array(
							z.strictObject({
								grace_period: z.number().int().optional(),
								interval: z.number().int().optional(),
								restart_limit: z
									.union([z.number().int(), z.string().regex(/^\d+$/)])
									.optional(),
								timeout: z.number().int().optional(),
								tcp: z
									.strictObject({ port: z.number().int().optional() })
									.optional(),
								http: z
									.strictObject({
										port: z.number().int().optional(),
										path: z.string().optional(),
										method: z.string().optional(),
										headers: z.json().optional(),
									})
									.optional(),
								grpc: z
									.strictObject({
										port: z.number().int().optional(),
										service: z.string().optional(),
									})
									.optional(),
							}),
						)
						.optional(),
					volumes: z
						.array(
							z.strictObject({
								id: z.union([z.string(), z.number().int()]).optional(),
								path: z.string().optional(),
								replica_index: z.number().int().optional(),
								scopes: z.array(z.string()).optional(),
							}),
						)
						.optional(),
					config_files: z
						.array(
							z.strictObject({
								path: z.string().optional(),
								permissions: z.string().optional(),
								content: z.string().optional(),
							}),
						)
						.optional(),
					skip_cache: z.boolean().optional(),
					mesh: z
						.enum([
							'DEPLOYMENT_MESH_AUTO',
							'DEPLOYMENT_MESH_ENABLED',
							'DEPLOYMENT_MESH_DISABLED',
						])
						.optional(),
					network_policy: z
						.strictObject({
							egress: z
								.strictObject({
									mode: z
										.enum([
											'EGRESS_POLICY_MODE_DEFAULT',
											'EGRESS_POLICY_MODE_DENY_ALL',
										])
										.optional(),
									allow_list: z.array(z.json()).optional(),
								})
								.optional(),
							mesh: z
								.strictObject({
									scope: z
										.enum([
											'MESH_SCOPE_UNSPECIFIED',
											'MESH_SCOPE_ORGANIZATION',
											'MESH_SCOPE_WORKSPACE',
											'MESH_SCOPE_APP',
											'MESH_SCOPE_CUSTOM',
										])
										.optional(),
									name: z.string().optional(),
								})
								.optional(),
						})
						.optional(),
					kill_timeout_secs: z.number().int().optional(),
					container_runtime: z.string().optional(),
					image_volumes: z
						.array(
							z.strictObject({
								image: z.string().optional(),
								path: z.string().optional(),
							}),
						)
						.optional(),
					docker: z
						.strictObject({
							image: z.string().optional(),
							command: z.string().optional(),
							args: z.array(z.string()).optional(),
							image_registry_secret: z.string().optional(),
							entrypoint: z.array(z.string()).optional(),
							privileged: z.boolean().optional(),
						})
						.optional(),
					git: z
						.strictObject({
							repository: z.string().optional(),
							branch: z.string().optional(),
							tag: z.string().optional(),
							sha: z.string().optional(),
							build_command: z.string().optional(),
							run_command: z.string().optional(),
							no_deploy_on_push: z.boolean().optional(),
							workdir: z.string().optional(),
							buildpack: z
								.strictObject({
									build_command: z.string().optional(),
									run_command: z.string().optional(),
									privileged: z.boolean().optional(),
								})
								.optional(),
							docker: z
								.strictObject({
									dockerfile: z.string().optional(),
									entrypoint: z.array(z.string()).optional(),
									command: z.string().optional(),
									args: z.array(z.string()).optional(),
									target: z.string().optional(),
									privileged: z.boolean().optional(),
								})
								.optional(),
							credential_source: z.string().optional(),
							skip_submodules: z.boolean().optional(),
						})
						.optional(),
					database: z
						.strictObject({
							neon_postgres: z
								.strictObject({
									pg_version: z.number().int().optional(),
									region: z.string().optional(),
									instance_type: z.string().optional(),
									roles: z.array(z.json()).optional(),
									databases: z.array(z.json()).optional(),
								})
								.optional(),
						})
						.optional(),
					archive: z
						.strictObject({
							id: z.union([z.string(), z.number().int()]).optional(),
							buildpack: z
								.strictObject({
									build_command: z.string().optional(),
									run_command: z.string().optional(),
									privileged: z.boolean().optional(),
								})
								.optional(),
							docker: z
								.strictObject({
									dockerfile: z.string().optional(),
									entrypoint: z.array(z.string()).optional(),
									command: z.string().optional(),
									args: z.array(z.string()).optional(),
									target: z.string().optional(),
									privileged: z.boolean().optional(),
								})
								.optional(),
						})
						.optional(),
					model: z
						.strictObject({
							model: z.string().optional(),
							version: z.string().optional(),
							flavor: z.string().optional(),
						})
						.optional(),
				})
				.optional(),
		}),
	}),
	'servicePools.get': z.strictObject({ id: pathId }),
	'servicePools.delete': z.strictObject({ id: pathId }),
	'servicePools.update': z.strictObject({
		id: pathId,
		body: z.strictObject({
			size: z.number().int().optional(),
			definition: z
				.strictObject({
					name: z.string().optional(),
					type: z
						.enum([
							'INVALID',
							'WEB',
							'WORKER',
							'DATABASE',
							'SANDBOX',
							'INFERENCE',
						])
						.optional(),
					strategy: z
						.strictObject({
							type: z
								.enum([
									'DEPLOYMENT_STRATEGY_TYPE_INVALID',
									'DEPLOYMENT_STRATEGY_TYPE_DEFAULT',
									'DEPLOYMENT_STRATEGY_TYPE_CANARY',
									'DEPLOYMENT_STRATEGY_TYPE_ROLLING',
									'DEPLOYMENT_STRATEGY_TYPE_BLUE_GREEN',
									'DEPLOYMENT_STRATEGY_TYPE_IMMEDIATE',
								])
								.optional(),
						})
						.optional(),
					routes: z
						.array(
							z.strictObject({
								port: z.number().int().optional(),
								path: z.string().optional(),
								security_policies: z
									.strictObject({
										basic_auths: z.json().optional(),
										api_keys: z.json().optional(),
									})
									.optional(),
							}),
						)
						.optional(),
					ports: z
						.array(
							z.strictObject({
								port: z.number().int().optional(),
								protocol: z.string().optional(),
							}),
						)
						.optional(),
					proxy_ports: z
						.array(
							z.strictObject({
								port: z.number().int().optional(),
								protocol: z.enum(['tcp']).optional(),
							}),
						)
						.optional(),
					env: z
						.array(
							z.strictObject({
								scopes: z.array(z.string()).optional(),
								key: z.string().optional(),
								value: z.string().optional(),
								secret: z.string().optional(),
							}),
						)
						.optional(),
					regions: z.array(z.string()).optional(),
					scalings: z
						.array(
							z.strictObject({
								scopes: z.array(z.string()).optional(),
								min: z.number().int().optional(),
								max: z.number().int().optional(),
								targets: z.array(z.json()).optional(),
							}),
						)
						.optional(),
					instance_types: z
						.array(
							z.strictObject({
								scopes: z.array(z.string()).optional(),
								type: z.string().optional(),
							}),
						)
						.optional(),
					health_checks: z
						.array(
							z.strictObject({
								grace_period: z.number().int().optional(),
								interval: z.number().int().optional(),
								restart_limit: z
									.union([z.number().int(), z.string().regex(/^\d+$/)])
									.optional(),
								timeout: z.number().int().optional(),
								tcp: z
									.strictObject({ port: z.number().int().optional() })
									.optional(),
								http: z
									.strictObject({
										port: z.number().int().optional(),
										path: z.string().optional(),
										method: z.string().optional(),
										headers: z.json().optional(),
									})
									.optional(),
								grpc: z
									.strictObject({
										port: z.number().int().optional(),
										service: z.string().optional(),
									})
									.optional(),
							}),
						)
						.optional(),
					volumes: z
						.array(
							z.strictObject({
								id: z.union([z.string(), z.number().int()]).optional(),
								path: z.string().optional(),
								replica_index: z.number().int().optional(),
								scopes: z.array(z.string()).optional(),
							}),
						)
						.optional(),
					config_files: z
						.array(
							z.strictObject({
								path: z.string().optional(),
								permissions: z.string().optional(),
								content: z.string().optional(),
							}),
						)
						.optional(),
					skip_cache: z.boolean().optional(),
					mesh: z
						.enum([
							'DEPLOYMENT_MESH_AUTO',
							'DEPLOYMENT_MESH_ENABLED',
							'DEPLOYMENT_MESH_DISABLED',
						])
						.optional(),
					network_policy: z
						.strictObject({
							egress: z
								.strictObject({
									mode: z
										.enum([
											'EGRESS_POLICY_MODE_DEFAULT',
											'EGRESS_POLICY_MODE_DENY_ALL',
										])
										.optional(),
									allow_list: z.array(z.json()).optional(),
								})
								.optional(),
							mesh: z
								.strictObject({
									scope: z
										.enum([
											'MESH_SCOPE_UNSPECIFIED',
											'MESH_SCOPE_ORGANIZATION',
											'MESH_SCOPE_WORKSPACE',
											'MESH_SCOPE_APP',
											'MESH_SCOPE_CUSTOM',
										])
										.optional(),
									name: z.string().optional(),
								})
								.optional(),
						})
						.optional(),
					kill_timeout_secs: z.number().int().optional(),
					container_runtime: z.string().optional(),
					image_volumes: z
						.array(
							z.strictObject({
								image: z.string().optional(),
								path: z.string().optional(),
							}),
						)
						.optional(),
					docker: z
						.strictObject({
							image: z.string().optional(),
							command: z.string().optional(),
							args: z.array(z.string()).optional(),
							image_registry_secret: z.string().optional(),
							entrypoint: z.array(z.string()).optional(),
							privileged: z.boolean().optional(),
						})
						.optional(),
					git: z
						.strictObject({
							repository: z.string().optional(),
							branch: z.string().optional(),
							tag: z.string().optional(),
							sha: z.string().optional(),
							build_command: z.string().optional(),
							run_command: z.string().optional(),
							no_deploy_on_push: z.boolean().optional(),
							workdir: z.string().optional(),
							buildpack: z
								.strictObject({
									build_command: z.string().optional(),
									run_command: z.string().optional(),
									privileged: z.boolean().optional(),
								})
								.optional(),
							docker: z
								.strictObject({
									dockerfile: z.string().optional(),
									entrypoint: z.array(z.string()).optional(),
									command: z.string().optional(),
									args: z.array(z.string()).optional(),
									target: z.string().optional(),
									privileged: z.boolean().optional(),
								})
								.optional(),
							credential_source: z.string().optional(),
							skip_submodules: z.boolean().optional(),
						})
						.optional(),
					database: z
						.strictObject({
							neon_postgres: z
								.strictObject({
									pg_version: z.number().int().optional(),
									region: z.string().optional(),
									instance_type: z.string().optional(),
									roles: z.array(z.json()).optional(),
									databases: z.array(z.json()).optional(),
								})
								.optional(),
						})
						.optional(),
					archive: z
						.strictObject({
							id: z.union([z.string(), z.number().int()]).optional(),
							buildpack: z
								.strictObject({
									build_command: z.string().optional(),
									run_command: z.string().optional(),
									privileged: z.boolean().optional(),
								})
								.optional(),
							docker: z
								.strictObject({
									dockerfile: z.string().optional(),
									entrypoint: z.array(z.string()).optional(),
									command: z.string().optional(),
									args: z.array(z.string()).optional(),
									target: z.string().optional(),
									privileged: z.boolean().optional(),
								})
								.optional(),
						})
						.optional(),
					model: z
						.strictObject({
							model: z.string().optional(),
							version: z.string().optional(),
							flavor: z.string().optional(),
						})
						.optional(),
				})
				.optional(),
		}),
		update_mask: z.string().optional(),
	}),
	'serviceEvents.list': z.strictObject({
		service_id: z.union([z.string(), z.number().int()]).optional(),
		types: z.array(z.string()).optional(),
		limit: z.union([z.number().int(), z.string()]).optional(),
		offset: z.union([z.number().int(), z.string()]).optional(),
		order: z.string().optional(),
	}),
	'services.list': z.strictObject({
		app_id: z.union([z.string(), z.number().int()]).optional(),
		limit: z.union([z.number().int(), z.string()]).optional(),
		offset: z.union([z.number().int(), z.string()]).optional(),
		name: z.string().optional(),
		types: z
			.array(
				z.enum([
					'INVALID_TYPE',
					'WEB',
					'WORKER',
					'DATABASE',
					'SANDBOX',
					'INFERENCE',
				]),
			)
			.optional(),
		statuses: z
			.array(
				z.enum([
					'STARTING',
					'HEALTHY',
					'DEGRADED',
					'UNHEALTHY',
					'DELETING',
					'DELETED',
					'PAUSING',
					'PAUSED',
					'RESUMING',
				]),
			)
			.optional(),
		regions: z.array(z.string()).optional(),
		ids: z.array(z.string()).optional(),
	}),
	'services.create': z.strictObject({
		body: z.strictObject({
			app_id: z.union([z.string(), z.number().int()]).optional(),
			definition: z
				.strictObject({
					name: z.string().optional(),
					type: z
						.enum([
							'INVALID',
							'WEB',
							'WORKER',
							'DATABASE',
							'SANDBOX',
							'INFERENCE',
						])
						.optional(),
					strategy: z
						.strictObject({
							type: z
								.enum([
									'DEPLOYMENT_STRATEGY_TYPE_INVALID',
									'DEPLOYMENT_STRATEGY_TYPE_DEFAULT',
									'DEPLOYMENT_STRATEGY_TYPE_CANARY',
									'DEPLOYMENT_STRATEGY_TYPE_ROLLING',
									'DEPLOYMENT_STRATEGY_TYPE_BLUE_GREEN',
									'DEPLOYMENT_STRATEGY_TYPE_IMMEDIATE',
								])
								.optional(),
						})
						.optional(),
					routes: z
						.array(
							z.strictObject({
								port: z.number().int().optional(),
								path: z.string().optional(),
								security_policies: z
									.strictObject({
										basic_auths: z.json().optional(),
										api_keys: z.json().optional(),
									})
									.optional(),
							}),
						)
						.optional(),
					ports: z
						.array(
							z.strictObject({
								port: z.number().int().optional(),
								protocol: z.string().optional(),
							}),
						)
						.optional(),
					proxy_ports: z
						.array(
							z.strictObject({
								port: z.number().int().optional(),
								protocol: z.enum(['tcp']).optional(),
							}),
						)
						.optional(),
					env: z
						.array(
							z.strictObject({
								scopes: z.array(z.string()).optional(),
								key: z.string().optional(),
								value: z.string().optional(),
								secret: z.string().optional(),
							}),
						)
						.optional(),
					regions: z.array(z.string()).optional(),
					scalings: z
						.array(
							z.strictObject({
								scopes: z.array(z.string()).optional(),
								min: z.number().int().optional(),
								max: z.number().int().optional(),
								targets: z.array(z.json()).optional(),
							}),
						)
						.optional(),
					instance_types: z
						.array(
							z.strictObject({
								scopes: z.array(z.string()).optional(),
								type: z.string().optional(),
							}),
						)
						.optional(),
					health_checks: z
						.array(
							z.strictObject({
								grace_period: z.number().int().optional(),
								interval: z.number().int().optional(),
								restart_limit: z
									.union([z.number().int(), z.string().regex(/^\d+$/)])
									.optional(),
								timeout: z.number().int().optional(),
								tcp: z
									.strictObject({ port: z.number().int().optional() })
									.optional(),
								http: z
									.strictObject({
										port: z.number().int().optional(),
										path: z.string().optional(),
										method: z.string().optional(),
										headers: z.json().optional(),
									})
									.optional(),
								grpc: z
									.strictObject({
										port: z.number().int().optional(),
										service: z.string().optional(),
									})
									.optional(),
							}),
						)
						.optional(),
					volumes: z
						.array(
							z.strictObject({
								id: z.union([z.string(), z.number().int()]).optional(),
								path: z.string().optional(),
								replica_index: z.number().int().optional(),
								scopes: z.array(z.string()).optional(),
							}),
						)
						.optional(),
					config_files: z
						.array(
							z.strictObject({
								path: z.string().optional(),
								permissions: z.string().optional(),
								content: z.string().optional(),
							}),
						)
						.optional(),
					skip_cache: z.boolean().optional(),
					mesh: z
						.enum([
							'DEPLOYMENT_MESH_AUTO',
							'DEPLOYMENT_MESH_ENABLED',
							'DEPLOYMENT_MESH_DISABLED',
						])
						.optional(),
					network_policy: z
						.strictObject({
							egress: z
								.strictObject({
									mode: z
										.enum([
											'EGRESS_POLICY_MODE_DEFAULT',
											'EGRESS_POLICY_MODE_DENY_ALL',
										])
										.optional(),
									allow_list: z.array(z.json()).optional(),
								})
								.optional(),
							mesh: z
								.strictObject({
									scope: z
										.enum([
											'MESH_SCOPE_UNSPECIFIED',
											'MESH_SCOPE_ORGANIZATION',
											'MESH_SCOPE_WORKSPACE',
											'MESH_SCOPE_APP',
											'MESH_SCOPE_CUSTOM',
										])
										.optional(),
									name: z.string().optional(),
								})
								.optional(),
						})
						.optional(),
					kill_timeout_secs: z.number().int().optional(),
					container_runtime: z.string().optional(),
					image_volumes: z
						.array(
							z.strictObject({
								image: z.string().optional(),
								path: z.string().optional(),
							}),
						)
						.optional(),
					docker: z
						.strictObject({
							image: z.string().optional(),
							command: z.string().optional(),
							args: z.array(z.string()).optional(),
							image_registry_secret: z.string().optional(),
							entrypoint: z.array(z.string()).optional(),
							privileged: z.boolean().optional(),
						})
						.optional(),
					git: z
						.strictObject({
							repository: z.string().optional(),
							branch: z.string().optional(),
							tag: z.string().optional(),
							sha: z.string().optional(),
							build_command: z.string().optional(),
							run_command: z.string().optional(),
							no_deploy_on_push: z.boolean().optional(),
							workdir: z.string().optional(),
							buildpack: z
								.strictObject({
									build_command: z.string().optional(),
									run_command: z.string().optional(),
									privileged: z.boolean().optional(),
								})
								.optional(),
							docker: z
								.strictObject({
									dockerfile: z.string().optional(),
									entrypoint: z.array(z.string()).optional(),
									command: z.string().optional(),
									args: z.array(z.string()).optional(),
									target: z.string().optional(),
									privileged: z.boolean().optional(),
								})
								.optional(),
							credential_source: z.string().optional(),
							skip_submodules: z.boolean().optional(),
						})
						.optional(),
					database: z
						.strictObject({
							neon_postgres: z
								.strictObject({
									pg_version: z.number().int().optional(),
									region: z.string().optional(),
									instance_type: z.string().optional(),
									roles: z.array(z.json()).optional(),
									databases: z.array(z.json()).optional(),
								})
								.optional(),
						})
						.optional(),
					archive: z
						.strictObject({
							id: z.union([z.string(), z.number().int()]).optional(),
							buildpack: z
								.strictObject({
									build_command: z.string().optional(),
									run_command: z.string().optional(),
									privileged: z.boolean().optional(),
								})
								.optional(),
							docker: z
								.strictObject({
									dockerfile: z.string().optional(),
									entrypoint: z.array(z.string()).optional(),
									command: z.string().optional(),
									args: z.array(z.string()).optional(),
									target: z.string().optional(),
									privileged: z.boolean().optional(),
								})
								.optional(),
						})
						.optional(),
					model: z
						.strictObject({
							model: z.string().optional(),
							version: z.string().optional(),
							flavor: z.string().optional(),
						})
						.optional(),
				})
				.optional(),
			life_cycle: z
				.strictObject({
					delete_after_sleep: z.number().int().optional(),
					delete_after_create: z.number().int().optional(),
				})
				.optional(),
			instance_snapshot_id: z.union([z.string(), z.number().int()]).optional(),
			name: z.string().optional(),
			provisioning_only_service_account: z.boolean().optional(),
			service_account_id: z.union([z.string(), z.number().int()]).optional(),
		}),
		dry_run: z.boolean().optional(),
	}),
	'services.get': z.strictObject({ id: pathId }),
	'services.delete': z.strictObject({ id: pathId }),
	'services.update': z.strictObject({
		id: pathId,
		body: z.strictObject({
			definition: z
				.strictObject({
					name: z.string().optional(),
					type: z
						.enum([
							'INVALID',
							'WEB',
							'WORKER',
							'DATABASE',
							'SANDBOX',
							'INFERENCE',
						])
						.optional(),
					strategy: z
						.strictObject({
							type: z
								.enum([
									'DEPLOYMENT_STRATEGY_TYPE_INVALID',
									'DEPLOYMENT_STRATEGY_TYPE_DEFAULT',
									'DEPLOYMENT_STRATEGY_TYPE_CANARY',
									'DEPLOYMENT_STRATEGY_TYPE_ROLLING',
									'DEPLOYMENT_STRATEGY_TYPE_BLUE_GREEN',
									'DEPLOYMENT_STRATEGY_TYPE_IMMEDIATE',
								])
								.optional(),
						})
						.optional(),
					routes: z
						.array(
							z.strictObject({
								port: z.number().int().optional(),
								path: z.string().optional(),
								security_policies: z
									.strictObject({
										basic_auths: z.json().optional(),
										api_keys: z.json().optional(),
									})
									.optional(),
							}),
						)
						.optional(),
					ports: z
						.array(
							z.strictObject({
								port: z.number().int().optional(),
								protocol: z.string().optional(),
							}),
						)
						.optional(),
					proxy_ports: z
						.array(
							z.strictObject({
								port: z.number().int().optional(),
								protocol: z.enum(['tcp']).optional(),
							}),
						)
						.optional(),
					env: z
						.array(
							z.strictObject({
								scopes: z.array(z.string()).optional(),
								key: z.string().optional(),
								value: z.string().optional(),
								secret: z.string().optional(),
							}),
						)
						.optional(),
					regions: z.array(z.string()).optional(),
					scalings: z
						.array(
							z.strictObject({
								scopes: z.array(z.string()).optional(),
								min: z.number().int().optional(),
								max: z.number().int().optional(),
								targets: z.array(z.json()).optional(),
							}),
						)
						.optional(),
					instance_types: z
						.array(
							z.strictObject({
								scopes: z.array(z.string()).optional(),
								type: z.string().optional(),
							}),
						)
						.optional(),
					health_checks: z
						.array(
							z.strictObject({
								grace_period: z.number().int().optional(),
								interval: z.number().int().optional(),
								restart_limit: z
									.union([z.number().int(), z.string().regex(/^\d+$/)])
									.optional(),
								timeout: z.number().int().optional(),
								tcp: z
									.strictObject({ port: z.number().int().optional() })
									.optional(),
								http: z
									.strictObject({
										port: z.number().int().optional(),
										path: z.string().optional(),
										method: z.string().optional(),
										headers: z.json().optional(),
									})
									.optional(),
								grpc: z
									.strictObject({
										port: z.number().int().optional(),
										service: z.string().optional(),
									})
									.optional(),
							}),
						)
						.optional(),
					volumes: z
						.array(
							z.strictObject({
								id: z.union([z.string(), z.number().int()]).optional(),
								path: z.string().optional(),
								replica_index: z.number().int().optional(),
								scopes: z.array(z.string()).optional(),
							}),
						)
						.optional(),
					config_files: z
						.array(
							z.strictObject({
								path: z.string().optional(),
								permissions: z.string().optional(),
								content: z.string().optional(),
							}),
						)
						.optional(),
					skip_cache: z.boolean().optional(),
					mesh: z
						.enum([
							'DEPLOYMENT_MESH_AUTO',
							'DEPLOYMENT_MESH_ENABLED',
							'DEPLOYMENT_MESH_DISABLED',
						])
						.optional(),
					network_policy: z
						.strictObject({
							egress: z
								.strictObject({
									mode: z
										.enum([
											'EGRESS_POLICY_MODE_DEFAULT',
											'EGRESS_POLICY_MODE_DENY_ALL',
										])
										.optional(),
									allow_list: z.array(z.json()).optional(),
								})
								.optional(),
							mesh: z
								.strictObject({
									scope: z
										.enum([
											'MESH_SCOPE_UNSPECIFIED',
											'MESH_SCOPE_ORGANIZATION',
											'MESH_SCOPE_WORKSPACE',
											'MESH_SCOPE_APP',
											'MESH_SCOPE_CUSTOM',
										])
										.optional(),
									name: z.string().optional(),
								})
								.optional(),
						})
						.optional(),
					kill_timeout_secs: z.number().int().optional(),
					container_runtime: z.string().optional(),
					image_volumes: z
						.array(
							z.strictObject({
								image: z.string().optional(),
								path: z.string().optional(),
							}),
						)
						.optional(),
					docker: z
						.strictObject({
							image: z.string().optional(),
							command: z.string().optional(),
							args: z.array(z.string()).optional(),
							image_registry_secret: z.string().optional(),
							entrypoint: z.array(z.string()).optional(),
							privileged: z.boolean().optional(),
						})
						.optional(),
					git: z
						.strictObject({
							repository: z.string().optional(),
							branch: z.string().optional(),
							tag: z.string().optional(),
							sha: z.string().optional(),
							build_command: z.string().optional(),
							run_command: z.string().optional(),
							no_deploy_on_push: z.boolean().optional(),
							workdir: z.string().optional(),
							buildpack: z
								.strictObject({
									build_command: z.string().optional(),
									run_command: z.string().optional(),
									privileged: z.boolean().optional(),
								})
								.optional(),
							docker: z
								.strictObject({
									dockerfile: z.string().optional(),
									entrypoint: z.array(z.string()).optional(),
									command: z.string().optional(),
									args: z.array(z.string()).optional(),
									target: z.string().optional(),
									privileged: z.boolean().optional(),
								})
								.optional(),
							credential_source: z.string().optional(),
							skip_submodules: z.boolean().optional(),
						})
						.optional(),
					database: z
						.strictObject({
							neon_postgres: z
								.strictObject({
									pg_version: z.number().int().optional(),
									region: z.string().optional(),
									instance_type: z.string().optional(),
									roles: z.array(z.json()).optional(),
									databases: z.array(z.json()).optional(),
								})
								.optional(),
						})
						.optional(),
					archive: z
						.strictObject({
							id: z.union([z.string(), z.number().int()]).optional(),
							buildpack: z
								.strictObject({
									build_command: z.string().optional(),
									run_command: z.string().optional(),
									privileged: z.boolean().optional(),
								})
								.optional(),
							docker: z
								.strictObject({
									dockerfile: z.string().optional(),
									entrypoint: z.array(z.string()).optional(),
									command: z.string().optional(),
									args: z.array(z.string()).optional(),
									target: z.string().optional(),
									privileged: z.boolean().optional(),
								})
								.optional(),
						})
						.optional(),
					model: z
						.strictObject({
							model: z.string().optional(),
							version: z.string().optional(),
							flavor: z.string().optional(),
						})
						.optional(),
				})
				.optional(),
			metadata: z
				.strictObject({
					trigger: z
						.strictObject({
							type: z
								.enum(['UNKNOWN_TYPE', 'GIT', 'RESUME', 'DATABASE_SYNC'])
								.optional(),
							actor: z.enum(['UNKNOWN_ACTOR', 'USER', 'SYSTEM']).optional(),
							git: z
								.strictObject({
									provider: z.enum(['UNKNOWN', 'GITHUB']).optional(),
									repository: z.string().optional(),
									branch: z.string().optional(),
									sha: z.string().optional(),
									message: z.string().optional(),
									sender_username: z.string().optional(),
									sender_avatar_url: z.string().optional(),
									sender_profile_url: z.string().optional(),
								})
								.optional(),
						})
						.optional(),
					database: z
						.strictObject({
							neon_postgres: z
								.strictObject({
									reset_role_passwords: z.array(z.string()).optional(),
								})
								.optional(),
						})
						.optional(),
					git: z
						.strictObject({
							last_provisioned_deployment_id: z
								.union([z.string(), z.number().int()])
								.optional(),
							git_env: z
								.strictObject({
									sha: z.string().optional(),
									commit_author: z.string().optional(),
									commit_message: z.string().optional(),
								})
								.optional(),
						})
						.optional(),
					archive: z
						.strictObject({
							last_provisioned_deployment_id: z
								.union([z.string(), z.number().int()])
								.optional(),
						})
						.optional(),
					proxy_ports: z
						.array(
							z.strictObject({
								host: z.string().optional(),
								public_port: z.number().int().optional(),
								port: z.number().int().optional(),
								protocol: z.enum(['tcp']).optional(),
							}),
						)
						.optional(),
					sandbox: z
						.strictObject({
							public_url: z.string().optional(),
							routing_key: z.string().optional(),
							internal_url: z.string().optional(),
						})
						.optional(),
					docker: z
						.strictObject({
							resolved_digest: z.string().optional(),
							resolved_entrypoint: z.array(z.string()).optional(),
							resolved_cmd: z.array(z.string()).optional(),
						})
						.optional(),
				})
				.optional(),
			skip_build: z.boolean().optional(),
			save_only: z.boolean().optional(),
			life_cycle: z
				.strictObject({
					delete_after_sleep: z.number().int().optional(),
					delete_after_create: z.number().int().optional(),
				})
				.optional(),
			instance_snapshot_id: z.union([z.string(), z.number().int()]).optional(),
		}),
		update_mask: z.string().optional(),
		dry_run: z.boolean().optional(),
	}),
	'services.pause': z.strictObject({ id: pathId }),
	'services.redeploy': z.strictObject({
		id: pathId,
		body: z.strictObject({
			deployment_group: z.string().optional(),
			sha: z.string().optional(),
			use_cache: z.boolean().optional(),
			skip_build: z.boolean().optional(),
		}),
	}),
	'services.resume': z.strictObject({
		id: pathId,
		skip_build: z.boolean().optional(),
		use_cache: z.boolean().optional(),
	}),
	'services.getScaling': z.strictObject({ id: pathId }),
	'services.deleteScaling': z.strictObject({ id: pathId }),
	'services.updateScaling': z.strictObject({
		id: pathId,
		body: z.strictObject({
			scalings: z
				.array(
					z.strictObject({
						scopes: z.array(z.string()).optional(),
						instances: z.number().int().optional(),
					}),
				)
				.optional(),
		}),
	}),
	'views.queryServices': z.strictObject({
		search: z.string().optional(),
		'filters.types': z
			.array(
				z.enum([
					'INVALID_TYPE',
					'WEB',
					'WORKER',
					'DATABASE',
					'SANDBOX',
					'INFERENCE',
				]),
			)
			.optional(),
		'filters.statuses': z
			.array(
				z.enum([
					'STARTING',
					'HEALTHY',
					'DEGRADED',
					'UNHEALTHY',
					'DELETING',
					'DELETED',
					'PAUSING',
					'PAUSED',
					'RESUMING',
				]),
			)
			.optional(),
		'filters.regions': z.array(z.string()).optional(),
		'filters.app_ids': z.array(z.string()).optional(),
		'filters.active_deployment_states': z
			.array(
				z.enum([
					'NONE',
					'STARTING',
					'HEALTHY',
					'DEGRADED',
					'UNHEALTHY',
					'STOPPING',
					'PAUSED',
					'SLEEPING',
				]),
			)
			.optional(),
		'filters.latest_deployment_states': z
			.array(z.enum(['NONE', 'STARTING', 'STOPPING', 'FAILED']))
			.optional(),
		'filters.needs_attention': z.boolean().optional(),
		'sort.field': z
			.enum([
				'CREATED_AT',
				'UPDATED_AT',
				'NAME',
				'APP_NAME',
				'ACTIVE_DEPLOYMENT_STATE',
				'LATEST_DEPLOYMENT_STATE',
			])
			.optional(),
		'sort.direction': z.enum(['ASC', 'DESC']).optional(),
		group_by: z.enum(['NO_GROUP', 'APP']).optional(),
		limit: z.union([z.number().int(), z.string()]).optional(),
		offset: z.union([z.number().int(), z.string()]).optional(),
		facets: z
			.array(
				z.enum([
					'TYPE',
					'STATUS',
					'REGION',
					'APP',
					'ACTIVE_DEPLOYMENT_STATE',
					'LATEST_DEPLOYMENT_STATE',
					'NEEDS_ATTENTION',
				]),
			)
			.optional(),
	}),
	'snapshots.list': z.strictObject({
		limit: z.union([z.number().int(), z.string()]).optional(),
		offset: z.union([z.number().int(), z.string()]).optional(),
		organization_id: z.union([z.string(), z.number().int()]).optional(),
		statuses: z
			.array(
				z.enum([
					'SNAPSHOT_STATUS_INVALID',
					'SNAPSHOT_STATUS_CREATING',
					'SNAPSHOT_STATUS_AVAILABLE',
					'SNAPSHOT_STATUS_MIGRATING',
					'SNAPSHOT_STATUS_DELETING',
					'SNAPSHOT_STATUS_DELETED',
					'SNAPSHOT_STATUS_ERROR',
				]),
			)
			.optional(),
		region: z.string().optional(),
		ids: z.array(z.string()).optional(),
	}),
	'snapshots.create': z.strictObject({
		body: z.strictObject({
			parent_volume_id: z.union([z.string(), z.number().int()]).optional(),
			name: z.string().optional(),
		}),
	}),
	'snapshots.get': z.strictObject({ id: pathId }),
	'snapshots.delete': z.strictObject({ id: pathId }),
	'snapshots.rename': z.strictObject({
		id: pathId,
		body: z.strictObject({ name: z.string().optional() }),
	}),
	'usages.getOrganization': z.strictObject({
		starting_time: z.string().optional(),
		ending_time: z.string().optional(),
	}),
	'usages.getOrganizationDetails': z.strictObject({
		starting_time: z.string().optional(),
		ending_time: z.string().optional(),
		limit: z.union([z.number().int(), z.string()]).optional(),
		offset: z.union([z.number().int(), z.string()]).optional(),
		order: z.string().optional(),
	}),
	'organizations.updateAdministration': z.strictObject({
		id: pathId,
		body: z.strictObject({
			id: z.union([z.string(), z.number().int()]).optional(),
			external_id: z.union([z.string(), z.number().int()]).optional(),
			provisioning: z.boolean().optional(),
			address1: z.string().optional(),
			address2: z.string().optional(),
			city: z.string().optional(),
			postal_code: z.string().optional(),
			state: z.string().optional(),
			country: z.string().optional(),
			company: z.boolean().optional(),
			vat_number: z.string().optional(),
			billing_name: z.string().optional(),
			billing_email: z.string().optional(),
			name: z.string().optional(),
			plan: z
				.enum([
					'hobby',
					'starter',
					'startup',
					'business',
					'enterprise',
					'internal',
					'hobby23',
					'no_plan',
					'pro',
					'scale',
					'partner_csp',
					'partner_csp_unit',
				])
				.optional(),
			plan_updated_at: z.string().optional(),
			has_payment_method: z.boolean().optional(),
			subscription_id: z.union([z.string(), z.number().int()]).optional(),
			current_subscription_id: z
				.union([z.string(), z.number().int()])
				.optional(),
			latest_subscription_id: z
				.union([z.string(), z.number().int()])
				.optional(),
			signup_qualification: z.record(z.string(), z.json()).optional(),
			status: z
				.enum([
					'WARNING',
					'LOCKED',
					'ACTIVE',
					'DEACTIVATING',
					'DEACTIVATED',
					'DELETING',
					'DELETED',
				])
				.optional(),
			status_message: z
				.enum([
					'NEW',
					'EMAIL_NOT_VALIDATED',
					'BILLING_INFO_MISSING',
					'LOCKED',
					'PAYMENT_FAILURE',
					'VALID',
					'PENDING_VERIFICATION',
					'VERIFICATION_FAILED',
					'REVIEWING_ACCOUNT',
					'PLAN_UPGRADE_REQUIRED',
				])
				.optional(),
			deactivation_reason: z
				.enum([
					'INVALID',
					'REQUESTED_BY_OWNER',
					'SUBSCRIPTION_TERMINATION',
					'LOCKED_BY_ADMIN',
					'VERIFICATION_FAILED',
					'TRIAL_DID_NOT_CONVERT',
				])
				.optional(),
			verified: z.boolean().optional(),
			qualifies_for_hobby23: z.boolean().optional(),
			reprocess_after: z.string().optional(),
			trialing: z.boolean().optional(),
			trial_starts_at: z.string().optional(),
			trial_ends_at: z.string().optional(),
			email_domain_allowlist: z.array(z.string()).optional(),
			default_project_id: z.union([z.string(), z.number().int()]).optional(),
		}),
		update_mask: z.string().optional(),
	}),
	'apps.createWithLifecycle': z.strictObject({
		body: z.strictObject({
			name: z.string().optional(),
			life_cycle: z
				.strictObject({ delete_when_empty: z.boolean().optional() })
				.optional(),
		}),
	}),
	'apps.updateLifecycle': z.strictObject({
		id: pathId,
		body: z.strictObject({
			name: z.string().optional(),
			life_cycle: z
				.strictObject({ delete_when_empty: z.boolean().optional() })
				.optional(),
		}),
		update_mask: z.string().optional(),
	}),
	'logs.query': z.strictObject({
		type: z.string().optional(),
		app_id: z.union([z.string(), z.number().int()]).optional(),
		service_id: z.union([z.string(), z.number().int()]).optional(),
		deployment_id: z.union([z.string(), z.number().int()]).optional(),
		regional_deployment_id: z.union([z.string(), z.number().int()]).optional(),
		instance_ids: z.array(z.string()).optional(),
		streams: z.array(z.string()).optional(),
		start: z.string().optional(),
		end: z.string().optional(),
		order: z.string().optional(),
		limit: z.union([z.string(), z.number().int()]).optional(),
		regex: z.string().optional(),
		text: z.string().optional(),
		regions: z.array(z.string()).optional(),
	}),
	'metrics.get': z.strictObject({
		service_id: z.union([z.string(), z.number().int()]).optional(),
		instance_id: z.union([z.string(), z.number().int()]).optional(),
		name: z.string().optional(),
		start: z.string().optional(),
		end: z.string().optional(),
		step: z.string().optional(),
	}),
	'secrets.list': z.strictObject({
		name: z.string().optional(),
		limit: z.union([z.string(), z.number().int()]).optional(),
		offset: z.union([z.string(), z.number().int()]).optional(),
		types: z.array(z.string()).optional(),
		ids: z.array(z.string()).optional(),
	}),
	'secrets.create': z.strictObject({
		body: z.strictObject({
			name: z.string().min(1),
			type: z.literal('SIMPLE').default('SIMPLE'),
			value: z.string().min(1),
		}),
	}),
	'secrets.update': z.strictObject({
		id: pathId,
		body: z.strictObject({
			name: z.string().optional(),
			value: z.string().min(1),
		}),
	}),
	'services.setImage': z.strictObject({
		id: pathId,
		body: z.strictObject({ image: z.string().min(1) }),
	}),
	'services.setEnv': z.strictObject({
		id: pathId,
		body: z.strictObject({
			env: z
				.array(
					z
						.strictObject({
							key: z.string().min(1),
							scopes: z.array(z.string()).optional(),
							value: z.string().optional(),
							secret: z.string().optional(),
						})
						.refine(
							(x) => (x.value === undefined) !== (x.secret === undefined),
							'Specify value or secret',
						),
				)
				.min(1),
		}),
	}),
};
const secretInfo = z.object({
	id: pathId,
	name: z.string().optional(),
	type: z.string().optional(),
	created_at: z.string().optional(),
	updated_at: z.string().optional(),
});
export const koyebEndpointOutputSchemas = {
	'account.listActivities': z
		.looseObject({
			activities: z
				.array(
					z.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						created_at: z.string().nullish(),
					}),
				)
				.nullish(),
			limit: numeric.nullish(),
			offset: numeric.nullish(),
			has_next: z.boolean().nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'activities'),
			'Expected activities collection',
		),
	'account.getCurrentOrganization': z
		.looseObject({
			organization: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					external_id: z.union([z.string(), z.number()]).nullish(),
					provisioning: z.boolean().nullish(),
					address1: z.string().nullish(),
					address2: z.string().nullish(),
					city: z.string().nullish(),
					postal_code: z.string().nullish(),
					state: z.string().nullish(),
					country: z.string().nullish(),
					company: z.boolean().nullish(),
					vat_number: z.string().nullish(),
					billing_name: z.string().nullish(),
					billing_email: z.string().nullish(),
					name: z.string().nullish(),
					plan: z.string().nullish(),
					plan_updated_at: z.string().nullish(),
					has_payment_method: z.boolean().nullish(),
					subscription_id: z.union([z.string(), z.number()]).nullish(),
					current_subscription_id: z.union([z.string(), z.number()]).nullish(),
					latest_subscription_id: z.union([z.string(), z.number()]).nullish(),
					signup_qualification: z.record(z.string(), z.json()).nullish(),
					status: z.string().nullish(),
					status_message: z.string().nullish(),
					deactivation_reason: z.string().nullish(),
					verified: z.boolean().nullish(),
					qualifies_for_hobby23: z.boolean().nullish(),
					reprocess_after: z.string().nullish(),
					trialing: z.boolean().nullish(),
					trial_starts_at: z.string().nullish(),
					trial_ends_at: z.string().nullish(),
					email_domain_allowlist: z.array(z.string()).nullish(),
					default_project_id: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'account.listUserOrganizations': z
		.looseObject({
			organizations: z
				.array(
					z.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						state: z.string().nullish(),
						name: z.string().nullish(),
						status: z.string().nullish(),
					}),
				)
				.nullish(),
			limit: numeric.nullish(),
			offset: numeric.nullish(),
			has_next: z.boolean().nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'organizations'),
			'Expected organizations collection',
		),
	'account.getCurrentUser': z
		.looseObject({
			user: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					email: z.string().nullish(),
					avatar_url: z.string().nullish(),
					two_factor_authentication: z.boolean().nullish(),
					last_login: z.string().nullish(),
					last_login_ip: z.string().nullish(),
					updated_at: z.string().nullish(),
					created_at: z.string().nullish(),
					newsletter_subscribed: z.boolean().nullish(),
					github_id: z.union([z.string(), z.number()]).nullish(),
					github_user: z.string().nullish(),
					flags: z.array(z.string()).nullish(),
					name: z.string().nullish(),
					email_validated: z.boolean().nullish(),
					trialed: z.boolean().nullish(),
				})
				.nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'account.getSettings': z
		.looseObject({
			settings: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					user_id: z.union([z.string(), z.number()]).nullish(),
					failed_deployment_email_notification: z.boolean().nullish(),
				})
				.nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'account.updateSettings': z
		.looseObject({
			settings: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					user_id: z.union([z.string(), z.number()]).nullish(),
					failed_deployment_email_notification: z.boolean().nullish(),
				})
				.nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'billing.checkUnpaidInvoices': z
		.looseObject({
			has_unpaid_invoices: z.boolean().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'billing.getNextInvoice': z
		.looseObject({
			stripe_invoice: z.record(z.string(), z.json()).nullish(),
			lines: z.array(z.looseObject({})).nullish(),
			discounts: z
				.array(
					z.looseObject({
						type: z.string().nullish(),
						name: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'organizations.create': z
		.looseObject({
			organization: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					external_id: z.union([z.string(), z.number()]).nullish(),
					provisioning: z.boolean().nullish(),
					address1: z.string().nullish(),
					address2: z.string().nullish(),
					city: z.string().nullish(),
					postal_code: z.string().nullish(),
					state: z.string().nullish(),
					country: z.string().nullish(),
					company: z.boolean().nullish(),
					vat_number: z.string().nullish(),
					billing_name: z.string().nullish(),
					billing_email: z.string().nullish(),
					name: z.string().nullish(),
					plan: z.string().nullish(),
					plan_updated_at: z.string().nullish(),
					has_payment_method: z.boolean().nullish(),
					subscription_id: z.union([z.string(), z.number()]).nullish(),
					current_subscription_id: z.union([z.string(), z.number()]).nullish(),
					latest_subscription_id: z.union([z.string(), z.number()]).nullish(),
					signup_qualification: z.record(z.string(), z.json()).nullish(),
					status: z.string().nullish(),
					status_message: z.string().nullish(),
					deactivation_reason: z.string().nullish(),
					verified: z.boolean().nullish(),
					qualifies_for_hobby23: z.boolean().nullish(),
					reprocess_after: z.string().nullish(),
					trialing: z.boolean().nullish(),
					trial_starts_at: z.string().nullish(),
					trial_ends_at: z.string().nullish(),
					email_domain_allowlist: z.array(z.string()).nullish(),
					default_project_id: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'organizations.get': z
		.looseObject({
			organization: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					external_id: z.union([z.string(), z.number()]).nullish(),
					provisioning: z.boolean().nullish(),
					address1: z.string().nullish(),
					address2: z.string().nullish(),
					city: z.string().nullish(),
					postal_code: z.string().nullish(),
					state: z.string().nullish(),
					country: z.string().nullish(),
					company: z.boolean().nullish(),
					vat_number: z.string().nullish(),
					billing_name: z.string().nullish(),
					billing_email: z.string().nullish(),
					name: z.string().nullish(),
					plan: z.string().nullish(),
					plan_updated_at: z.string().nullish(),
					has_payment_method: z.boolean().nullish(),
					subscription_id: z.union([z.string(), z.number()]).nullish(),
					current_subscription_id: z.union([z.string(), z.number()]).nullish(),
					latest_subscription_id: z.union([z.string(), z.number()]).nullish(),
					signup_qualification: z.record(z.string(), z.json()).nullish(),
					status: z.string().nullish(),
					status_message: z.string().nullish(),
					deactivation_reason: z.string().nullish(),
					verified: z.boolean().nullish(),
					qualifies_for_hobby23: z.boolean().nullish(),
					reprocess_after: z.string().nullish(),
					trialing: z.boolean().nullish(),
					trial_starts_at: z.string().nullish(),
					trial_ends_at: z.string().nullish(),
					email_domain_allowlist: z.array(z.string()).nullish(),
					default_project_id: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'organizations.delete': z
		.looseObject({
			organization: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					external_id: z.union([z.string(), z.number()]).nullish(),
					provisioning: z.boolean().nullish(),
					address1: z.string().nullish(),
					address2: z.string().nullish(),
					city: z.string().nullish(),
					postal_code: z.string().nullish(),
					state: z.string().nullish(),
					country: z.string().nullish(),
					company: z.boolean().nullish(),
					vat_number: z.string().nullish(),
					billing_name: z.string().nullish(),
					billing_email: z.string().nullish(),
					name: z.string().nullish(),
					plan: z.string().nullish(),
					plan_updated_at: z.string().nullish(),
					has_payment_method: z.boolean().nullish(),
					subscription_id: z.union([z.string(), z.number()]).nullish(),
					current_subscription_id: z.union([z.string(), z.number()]).nullish(),
					latest_subscription_id: z.union([z.string(), z.number()]).nullish(),
					signup_qualification: z.record(z.string(), z.json()).nullish(),
					status: z.string().nullish(),
					status_message: z.string().nullish(),
					deactivation_reason: z.string().nullish(),
					verified: z.boolean().nullish(),
					qualifies_for_hobby23: z.boolean().nullish(),
					reprocess_after: z.string().nullish(),
					trialing: z.boolean().nullish(),
					trial_starts_at: z.string().nullish(),
					trial_ends_at: z.string().nullish(),
					email_domain_allowlist: z.array(z.string()).nullish(),
					default_project_id: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'organizations.update': z
		.looseObject({
			organization: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					external_id: z.union([z.string(), z.number()]).nullish(),
					provisioning: z.boolean().nullish(),
					address1: z.string().nullish(),
					address2: z.string().nullish(),
					city: z.string().nullish(),
					postal_code: z.string().nullish(),
					state: z.string().nullish(),
					country: z.string().nullish(),
					company: z.boolean().nullish(),
					vat_number: z.string().nullish(),
					billing_name: z.string().nullish(),
					billing_email: z.string().nullish(),
					name: z.string().nullish(),
					plan: z.string().nullish(),
					plan_updated_at: z.string().nullish(),
					has_payment_method: z.boolean().nullish(),
					subscription_id: z.union([z.string(), z.number()]).nullish(),
					current_subscription_id: z.union([z.string(), z.number()]).nullish(),
					latest_subscription_id: z.union([z.string(), z.number()]).nullish(),
					signup_qualification: z.record(z.string(), z.json()).nullish(),
					status: z.string().nullish(),
					status_message: z.string().nullish(),
					deactivation_reason: z.string().nullish(),
					verified: z.boolean().nullish(),
					qualifies_for_hobby23: z.boolean().nullish(),
					reprocess_after: z.string().nullish(),
					trialing: z.boolean().nullish(),
					trial_starts_at: z.string().nullish(),
					trial_ends_at: z.string().nullish(),
					email_domain_allowlist: z.array(z.string()).nullish(),
					default_project_id: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'organizations.deactivate': z
		.looseObject({
			organization: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					external_id: z.union([z.string(), z.number()]).nullish(),
					provisioning: z.boolean().nullish(),
					address1: z.string().nullish(),
					address2: z.string().nullish(),
					city: z.string().nullish(),
					postal_code: z.string().nullish(),
					state: z.string().nullish(),
					country: z.string().nullish(),
					company: z.boolean().nullish(),
					vat_number: z.string().nullish(),
					billing_name: z.string().nullish(),
					billing_email: z.string().nullish(),
					name: z.string().nullish(),
					plan: z.string().nullish(),
					plan_updated_at: z.string().nullish(),
					has_payment_method: z.boolean().nullish(),
					subscription_id: z.union([z.string(), z.number()]).nullish(),
					current_subscription_id: z.union([z.string(), z.number()]).nullish(),
					latest_subscription_id: z.union([z.string(), z.number()]).nullish(),
					signup_qualification: z.record(z.string(), z.json()).nullish(),
					status: z.string().nullish(),
					status_message: z.string().nullish(),
					deactivation_reason: z.string().nullish(),
					verified: z.boolean().nullish(),
					qualifies_for_hobby23: z.boolean().nullish(),
					reprocess_after: z.string().nullish(),
					trialing: z.boolean().nullish(),
					trial_starts_at: z.string().nullish(),
					trial_ends_at: z.string().nullish(),
					email_domain_allowlist: z.array(z.string()).nullish(),
					default_project_id: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'organizations.setDefaultProject': z
		.looseObject({
			organization: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					external_id: z.union([z.string(), z.number()]).nullish(),
					provisioning: z.boolean().nullish(),
					address1: z.string().nullish(),
					address2: z.string().nullish(),
					city: z.string().nullish(),
					postal_code: z.string().nullish(),
					state: z.string().nullish(),
					country: z.string().nullish(),
					company: z.boolean().nullish(),
					vat_number: z.string().nullish(),
					billing_name: z.string().nullish(),
					billing_email: z.string().nullish(),
					name: z.string().nullish(),
					plan: z.string().nullish(),
					plan_updated_at: z.string().nullish(),
					has_payment_method: z.boolean().nullish(),
					subscription_id: z.union([z.string(), z.number()]).nullish(),
					current_subscription_id: z.union([z.string(), z.number()]).nullish(),
					latest_subscription_id: z.union([z.string(), z.number()]).nullish(),
					signup_qualification: z.record(z.string(), z.json()).nullish(),
					status: z.string().nullish(),
					status_message: z.string().nullish(),
					deactivation_reason: z.string().nullish(),
					verified: z.boolean().nullish(),
					qualifies_for_hobby23: z.boolean().nullish(),
					reprocess_after: z.string().nullish(),
					trialing: z.boolean().nullish(),
					trial_starts_at: z.string().nullish(),
					trial_ends_at: z.string().nullish(),
					email_domain_allowlist: z.array(z.string()).nullish(),
					default_project_id: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'organizations.rename': z
		.looseObject({
			organization: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					external_id: z.union([z.string(), z.number()]).nullish(),
					provisioning: z.boolean().nullish(),
					address1: z.string().nullish(),
					address2: z.string().nullish(),
					city: z.string().nullish(),
					postal_code: z.string().nullish(),
					state: z.string().nullish(),
					country: z.string().nullish(),
					company: z.boolean().nullish(),
					vat_number: z.string().nullish(),
					billing_name: z.string().nullish(),
					billing_email: z.string().nullish(),
					name: z.string().nullish(),
					plan: z.string().nullish(),
					plan_updated_at: z.string().nullish(),
					has_payment_method: z.boolean().nullish(),
					subscription_id: z.union([z.string(), z.number()]).nullish(),
					current_subscription_id: z.union([z.string(), z.number()]).nullish(),
					latest_subscription_id: z.union([z.string(), z.number()]).nullish(),
					signup_qualification: z.record(z.string(), z.json()).nullish(),
					status: z.string().nullish(),
					status_message: z.string().nullish(),
					deactivation_reason: z.string().nullish(),
					verified: z.boolean().nullish(),
					qualifies_for_hobby23: z.boolean().nullish(),
					reprocess_after: z.string().nullish(),
					trialing: z.boolean().nullish(),
					trial_starts_at: z.string().nullish(),
					trial_ends_at: z.string().nullish(),
					email_domain_allowlist: z.array(z.string()).nullish(),
					default_project_id: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'organizations.changePlan': z
		.looseObject({
			organization: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					external_id: z.union([z.string(), z.number()]).nullish(),
					provisioning: z.boolean().nullish(),
					address1: z.string().nullish(),
					address2: z.string().nullish(),
					city: z.string().nullish(),
					postal_code: z.string().nullish(),
					state: z.string().nullish(),
					country: z.string().nullish(),
					company: z.boolean().nullish(),
					vat_number: z.string().nullish(),
					billing_name: z.string().nullish(),
					billing_email: z.string().nullish(),
					name: z.string().nullish(),
					plan: z.string().nullish(),
					plan_updated_at: z.string().nullish(),
					has_payment_method: z.boolean().nullish(),
					subscription_id: z.union([z.string(), z.number()]).nullish(),
					current_subscription_id: z.union([z.string(), z.number()]).nullish(),
					latest_subscription_id: z.union([z.string(), z.number()]).nullish(),
					signup_qualification: z.record(z.string(), z.json()).nullish(),
					status: z.string().nullish(),
					status_message: z.string().nullish(),
					deactivation_reason: z.string().nullish(),
					verified: z.boolean().nullish(),
					qualifies_for_hobby23: z.boolean().nullish(),
					reprocess_after: z.string().nullish(),
					trialing: z.boolean().nullish(),
					trial_starts_at: z.string().nullish(),
					trial_ends_at: z.string().nullish(),
					email_domain_allowlist: z.array(z.string()).nullish(),
					default_project_id: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'organizations.reactivate': z
		.looseObject({
			organization: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					external_id: z.union([z.string(), z.number()]).nullish(),
					provisioning: z.boolean().nullish(),
					address1: z.string().nullish(),
					address2: z.string().nullish(),
					city: z.string().nullish(),
					postal_code: z.string().nullish(),
					state: z.string().nullish(),
					country: z.string().nullish(),
					company: z.boolean().nullish(),
					vat_number: z.string().nullish(),
					billing_name: z.string().nullish(),
					billing_email: z.string().nullish(),
					name: z.string().nullish(),
					plan: z.string().nullish(),
					plan_updated_at: z.string().nullish(),
					has_payment_method: z.boolean().nullish(),
					subscription_id: z.union([z.string(), z.number()]).nullish(),
					current_subscription_id: z.union([z.string(), z.number()]).nullish(),
					latest_subscription_id: z.union([z.string(), z.number()]).nullish(),
					signup_qualification: z.record(z.string(), z.json()).nullish(),
					status: z.string().nullish(),
					status_message: z.string().nullish(),
					deactivation_reason: z.string().nullish(),
					verified: z.boolean().nullish(),
					qualifies_for_hobby23: z.boolean().nullish(),
					reprocess_after: z.string().nullish(),
					trialing: z.boolean().nullish(),
					trial_starts_at: z.string().nullish(),
					trial_ends_at: z.string().nullish(),
					email_domain_allowlist: z.array(z.string()).nullish(),
					default_project_id: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'organizations.getBudget': z
		.looseObject({
			budget: z
				.looseObject({
					amount: z.string().nullish(),
					thresholds: z.array(z.string()).nullish(),
				})
				.nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'organizations.deleteBudget': z.record(z.string(), z.json()),
	'organizations.createBudget': z
		.looseObject({
			budget: z
				.looseObject({
					amount: z.string().nullish(),
					thresholds: z.array(z.string()).nullish(),
				})
				.nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'organizations.updateBudget': z
		.looseObject({
			budget: z
				.looseObject({
					amount: z.string().nullish(),
					thresholds: z.array(z.string()).nullish(),
				})
				.nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'account.updateProfile': z
		.looseObject({
			user: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					email: z.string().nullish(),
					avatar_url: z.string().nullish(),
					two_factor_authentication: z.boolean().nullish(),
					last_login: z.string().nullish(),
					last_login_ip: z.string().nullish(),
					updated_at: z.string().nullish(),
					created_at: z.string().nullish(),
					newsletter_subscribed: z.boolean().nullish(),
					github_id: z.union([z.string(), z.number()]).nullish(),
					github_user: z.string().nullish(),
					flags: z.array(z.string()).nullish(),
					name: z.string().nullish(),
					email_validated: z.boolean().nullish(),
					trialed: z.boolean().nullish(),
				})
				.nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'coupons.redeem': z.record(z.string(), z.json()),
	'coupons.check': z.looseObject({
		name: z.string(),
		percent_off: numeric.nullish(),
		amount_off: z.string().nullish(),
		currency: z.string().nullish(),
	}),
	'organizationInvitations.list': z
		.looseObject({
			invitations: z
				.array(
					z.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						status: z.string().nullish(),
					}),
				)
				.nullish(),
			limit: numeric.nullish(),
			offset: numeric.nullish(),
			count: numeric.nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'invitations'),
			'Expected invitations collection',
		),
	'organizationInvitations.create': z
		.looseObject({
			invitation: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					email: z.string().nullish(),
					role: z.string().nullish(),
					status: z.string().nullish(),
					expires_at: z.string().nullish(),
					organization_id: z.union([z.string(), z.number()]).nullish(),
					organization: z
						.looseObject({
							id: z.union([z.string(), z.number()]).nullish(),
							name: z.string().nullish(),
							status: z.string().nullish(),
						})
						.nullish(),
					invitee_id: z.union([z.string(), z.number()]).nullish(),
					invitee: z
						.looseObject({
							id: z.union([z.string(), z.number()]).nullish(),
							name: z.string().nullish(),
						})
						.nullish(),
					inviter_id: z.union([z.string(), z.number()]).nullish(),
					inviter: z
						.looseObject({
							id: z.union([z.string(), z.number()]).nullish(),
							name: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'organizationInvitations.get': z
		.looseObject({
			invitation: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					email: z.string().nullish(),
					role: z.string().nullish(),
					status: z.string().nullish(),
					expires_at: z.string().nullish(),
					organization_id: z.union([z.string(), z.number()]).nullish(),
					organization: z
						.looseObject({
							id: z.union([z.string(), z.number()]).nullish(),
							name: z.string().nullish(),
							status: z.string().nullish(),
						})
						.nullish(),
					invitee_id: z.union([z.string(), z.number()]).nullish(),
					invitee: z
						.looseObject({
							id: z.union([z.string(), z.number()]).nullish(),
							name: z.string().nullish(),
						})
						.nullish(),
					inviter_id: z.union([z.string(), z.number()]).nullish(),
					inviter: z
						.looseObject({
							id: z.union([z.string(), z.number()]).nullish(),
							name: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'organizationInvitations.delete': z.record(z.string(), z.json()),
	'organizationInvitations.resend': z
		.looseObject({
			invitation: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					email: z.string().nullish(),
					role: z.string().nullish(),
					status: z.string().nullish(),
					expires_at: z.string().nullish(),
					organization_id: z.union([z.string(), z.number()]).nullish(),
					organization: z
						.looseObject({
							id: z.union([z.string(), z.number()]).nullish(),
							name: z.string().nullish(),
							status: z.string().nullish(),
						})
						.nullish(),
					invitee_id: z.union([z.string(), z.number()]).nullish(),
					invitee: z
						.looseObject({
							id: z.union([z.string(), z.number()]).nullish(),
							name: z.string().nullish(),
						})
						.nullish(),
					inviter_id: z.union([z.string(), z.number()]).nullish(),
					inviter: z
						.looseObject({
							id: z.union([z.string(), z.number()]).nullish(),
							name: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'organizationMembers.list': z
		.looseObject({
			members: z
				.array(
					z.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						status: z.string().nullish(),
					}),
				)
				.nullish(),
			limit: numeric.nullish(),
			offset: numeric.nullish(),
			count: numeric.nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'members'),
			'Expected members collection',
		),
	'organizationMembers.remove': z
		.looseObject({
			member: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					organization_id: z.union([z.string(), z.number()]).nullish(),
					user_id: z.union([z.string(), z.number()]).nullish(),
					external_id: z.union([z.string(), z.number()]).nullish(),
					joined_at: z.string().nullish(),
					role: z.string().nullish(),
					status: z.string().nullish(),
					user: z
						.looseObject({
							id: z.union([z.string(), z.number()]).nullish(),
							name: z.string().nullish(),
						})
						.nullish(),
					organization: z
						.looseObject({
							id: z.union([z.string(), z.number()]).nullish(),
							name: z.string().nullish(),
							status: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'projects.list': z
		.looseObject({
			projects: z
				.array(
					z.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						name: z.string().nullish(),
						created_at: z.string().nullish(),
					}),
				)
				.nullish(),
			limit: numeric.nullish(),
			offset: numeric.nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'projects'),
			'Expected projects collection',
		),
	'projects.create': z
		.looseObject({
			project: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					organization_id: z.union([z.string(), z.number()]).nullish(),
					updated_at: z.string().nullish(),
					created_at: z.string().nullish(),
					service_count: z.string().nullish(),
				})
				.nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'projects.get': z
		.looseObject({
			project: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					organization_id: z.union([z.string(), z.number()]).nullish(),
					updated_at: z.string().nullish(),
					created_at: z.string().nullish(),
					service_count: z.string().nullish(),
				})
				.nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'projects.delete': z.record(z.string(), z.json()),
	'projects.update': z
		.looseObject({
			project: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					organization_id: z.union([z.string(), z.number()]).nullish(),
					updated_at: z.string().nullish(),
					created_at: z.string().nullish(),
					service_count: z.string().nullish(),
				})
				.nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'organizations.getQuotas': z
		.looseObject({
			quotas: z
				.looseObject({
					apps: z.string().nullish(),
					services: z.string().nullish(),
					domains: z.string().nullish(),
					service_provisioning_concurrency: z.string().nullish(),
					memory_mb: z.string().nullish(),
					instance_types: z.array(z.string()).nullish(),
					regions: z.array(z.string()).nullish(),
					max_organization_members: z.string().nullish(),
					max_instances_by_type: z.record(z.string(), z.json()).nullish(),
					persistent_volumes_by_region: z
						.record(z.string(), z.json())
						.nullish(),
					custom_domains: z.string().nullish(),
					domains_load_balancer: z.looseObject({}).nullish(),
					metrics_retention: numeric.nullish(),
					logs_retention: numeric.nullish(),
					access_reserved_subdomains: z.array(z.string()).nullish(),
					proxy_ports: numeric.nullish(),
					scale_to_zero: z.looseObject({}).nullish(),
					archives: z.string().nullish(),
					archive_max_size_mb: z.string().nullish(),
					lifecycle: z.looseObject({}).nullish(),
					max_projects: z.string().nullish(),
					instance_snapshots: z.looseObject({}).nullish(),
					persistent_volumes_disabled: z.boolean().nullish(),
					max_instances_per_service: numeric.nullish(),
				})
				.nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'subscriptions.get': z
		.looseObject({
			subscription: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					version: z.string().nullish(),
					organization_id: z.union([z.string(), z.number()]).nullish(),
					stripe_subscription_id: z.union([z.string(), z.number()]).nullish(),
					status: z.string().nullish(),
					messages: z.array(z.string()).nullish(),
					has_pending_update: z.boolean().nullish(),
					stripe_pending_invoice_id: z
						.union([z.string(), z.number()])
						.nullish(),
					terminate_at: z.string().nullish(),
					canceled_at: z.string().nullish(),
					terminated_at: z.string().nullish(),
					current_period_start: z.string().nullish(),
					current_period_end: z.string().nullish(),
					currency: z.string().nullish(),
					amount_payable: z.string().nullish(),
					amount_paid: z.string().nullish(),
					amount_remaining: z.string().nullish(),
					payment_failure: z.looseObject({}).nullish(),
					trialing: z.boolean().nullish(),
					trial_ends_at: z.string().nullish(),
					trial_max_spend: z.string().nullish(),
					current_spend: z.string().nullish(),
				})
				.nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'organizations.getSummary': z
		.looseObject({
			summary: z
				.looseObject({
					organization_id: z.union([z.string(), z.number()]).nullish(),
					instances: z.looseObject({}).nullish(),
					apps: z.looseObject({}).nullish(),
					services: z.record(z.string(), z.json()).nullish(),
					domains: z.looseObject({}).nullish(),
					secrets: z.looseObject({}).nullish(),
					neon_postgres: z.looseObject({}).nullish(),
					members: z.looseObject({}).nullish(),
				})
				.nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'users.delete': z
		.looseObject({
			user: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					email: z.string().nullish(),
					avatar_url: z.string().nullish(),
					two_factor_authentication: z.boolean().nullish(),
					last_login: z.string().nullish(),
					last_login_ip: z.string().nullish(),
					updated_at: z.string().nullish(),
					created_at: z.string().nullish(),
					newsletter_subscribed: z.boolean().nullish(),
					github_id: z.union([z.string(), z.number()]).nullish(),
					github_user: z.string().nullish(),
					flags: z.array(z.string()).nullish(),
					name: z.string().nullish(),
					email_validated: z.boolean().nullish(),
					trialed: z.boolean().nullish(),
				})
				.nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'activities.list': z
		.looseObject({
			activities: z
				.array(
					z.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						created_at: z.string().nullish(),
					}),
				)
				.nullish(),
			limit: numeric.nullish(),
			offset: numeric.nullish(),
			has_next: z.boolean().nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'activities'),
			'Expected activities collection',
		),
	'notifications.list': z
		.looseObject({
			notifications: z
				.array(
					z.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						created_at: z.string().nullish(),
					}),
				)
				.nullish(),
			limit: numeric.nullish(),
			offset: numeric.nullish(),
			count: numeric.nullish(),
			is_read: z.boolean().nullish(),
			is_seen: z.boolean().nullish(),
			unread: numeric.nullish(),
			unseen: numeric.nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'notifications'),
			'Expected notifications collection',
		),
	'catalog.listDatacenters': z
		.looseObject({
			datacenters: z
				.array(
					z.looseObject({ id: z.union([z.string(), z.number()]).nullish() }),
				)
				.nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'datacenters'),
			'Expected datacenters collection',
		),
	'catalog.listInstances': z
		.looseObject({
			instances: z
				.array(
					z.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						status: z.string().nullish(),
						type: z.string().nullish(),
					}),
				)
				.nullish(),
			limit: numeric.nullish(),
			offset: numeric.nullish(),
			count: numeric.nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'instances'),
			'Expected instances collection',
		),
	'catalog.getInstance': z
		.looseObject({
			instance: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					description: z.string().nullish(),
					vcpu: numeric.nullish(),
					memory: z.string().nullish(),
					disk: z.string().nullish(),
					price_per_second: z.string().nullish(),
					price_hourly: z.string().nullish(),
					price_monthly: z.string().nullish(),
					regions: z.array(z.string()).nullish(),
					status: z.string().nullish(),
					require_plan: z.array(z.string()).nullish(),
					vcpu_shares: numeric.nullish(),
					display_name: z.string().nullish(),
					aliases: z.array(z.string()).nullish(),
					type: z.string().nullish(),
					gpu: z.looseObject({ name: z.string().nullish() }).nullish(),
					service_types: z.array(z.string()).nullish(),
					volumes_enabled: z.boolean().nullish(),
					light_sleep_enabled: z.boolean().nullish(),
					container_runtimes: z.array(z.string()).nullish(),
				})
				.nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'catalog.listRegions': z
		.looseObject({
			regions: z
				.array(
					z.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						name: z.string().nullish(),
						status: z.string().nullish(),
					}),
				)
				.nullish(),
			limit: numeric.nullish(),
			offset: numeric.nullish(),
			count: numeric.nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'regions'),
			'Expected regions collection',
		),
	'catalog.getRegion': z
		.looseObject({
			region: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					coordinates: z.array(z.string()).nullish(),
					status: z.string().nullish(),
					instances: z.array(z.string()).nullish(),
					datacenters: z.array(z.string()).nullish(),
					volumes_enabled: z.boolean().nullish(),
					scope: z.string().nullish(),
					container_runtimes: z.array(z.string()).nullish(),
				})
				.nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'catalog.listUsage': z
		.looseObject({
			usage: z
				.looseObject({ instances: z.record(z.string(), z.json()).nullish() })
				.nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'quotas.getWorkspaceLimits': z
		.looseObject({
			quotas: z
				.looseObject({
					apps: z.string().nullish(),
					services: z.string().nullish(),
					domains: z.string().nullish(),
					service_provisioning_concurrency: z.string().nullish(),
					memory_mb: z.string().nullish(),
					instance_types: z.array(z.string()).nullish(),
					regions: z.array(z.string()).nullish(),
					max_organization_members: z.string().nullish(),
					max_instances_by_type: z.record(z.string(), z.json()).nullish(),
					persistent_volumes_by_region: z
						.record(z.string(), z.json())
						.nullish(),
					custom_domains: z.string().nullish(),
					domains_load_balancer: z.looseObject({}).nullish(),
					metrics_retention: numeric.nullish(),
					logs_retention: numeric.nullish(),
					access_reserved_subdomains: z.array(z.string()).nullish(),
					proxy_ports: numeric.nullish(),
					scale_to_zero: z.looseObject({}).nullish(),
					archives: z.string().nullish(),
					archive_max_size_mb: z.string().nullish(),
					lifecycle: z.looseObject({}).nullish(),
					max_projects: z.string().nullish(),
					instance_snapshots: z.looseObject({}).nullish(),
					persistent_volumes_disabled: z.boolean().nullish(),
					max_instances_per_service: numeric.nullish(),
				})
				.nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'search.query': z
		.looseObject({
			organizations: z
				.array(
					z.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						name: z.string().nullish(),
					}),
				)
				.nullish(),
			users: z
				.array(
					z.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						name: z.string().nullish(),
					}),
				)
				.nullish(),
			apps: z
				.array(
					z.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						name: z.string().nullish(),
					}),
				)
				.nullish(),
			services: z
				.array(
					z.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						name: z.string().nullish(),
					}),
				)
				.nullish(),
			global_deployments: z
				.array(
					z.looseObject({ id: z.union([z.string(), z.number()]).nullish() }),
				)
				.nullish(),
			regional_deployments: z
				.array(
					z.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						region: z.string().nullish(),
					}),
				)
				.nullish(),
			instances: z
				.array(
					z.looseObject({ id: z.union([z.string(), z.number()]).nullish() }),
				)
				.nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'appEvents.list': z
		.looseObject({
			events: z
				.array(
					z.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						type: z.string().nullish(),
					}),
				)
				.nullish(),
			limit: numeric.nullish(),
			offset: numeric.nullish(),
			order: z.string().nullish(),
			has_next: z.boolean().nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'events'),
			'Expected events collection',
		),
	'apps.list': z.looseObject({
		apps: z
			.array(
				z.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					created_at: z.string().nullish(),
					status: z.string().nullish(),
				}),
			)
			.nullish(),
		limit: numeric.nullish(),
		offset: numeric.nullish(),
		count: numeric.nullish(),
		has_next: z.boolean().nullish(),
	}),
	'apps.create': z
		.looseObject({
			app: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					organization_id: z.union([z.string(), z.number()]).nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					started_at: z.string().nullish(),
					succeeded_at: z.string().nullish(),
					paused_at: z.string().nullish(),
					resumed_at: z.string().nullish(),
					terminated_at: z.string().nullish(),
					status: z.string().nullish(),
					messages: z.array(z.string()).nullish(),
					version: z.string().nullish(),
					domains: z.array(z.json()).nullish(),
					life_cycle: z.looseObject({}).nullish(),
				})
				.nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'apps.get': z
		.looseObject({
			app: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					organization_id: z.union([z.string(), z.number()]).nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					started_at: z.string().nullish(),
					succeeded_at: z.string().nullish(),
					paused_at: z.string().nullish(),
					resumed_at: z.string().nullish(),
					terminated_at: z.string().nullish(),
					status: z.string().nullish(),
					messages: z.array(z.string()).nullish(),
					version: z.string().nullish(),
					domains: z.array(z.json()).nullish(),
					life_cycle: z.looseObject({}).nullish(),
				})
				.nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'apps.delete': z.record(z.string(), z.json()),
	'apps.update': z
		.looseObject({
			app: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					organization_id: z.union([z.string(), z.number()]).nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					started_at: z.string().nullish(),
					succeeded_at: z.string().nullish(),
					paused_at: z.string().nullish(),
					resumed_at: z.string().nullish(),
					terminated_at: z.string().nullish(),
					status: z.string().nullish(),
					messages: z.array(z.string()).nullish(),
					version: z.string().nullish(),
					domains: z.array(z.json()).nullish(),
					life_cycle: z.looseObject({}).nullish(),
				})
				.nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'apps.pause': z.record(z.string(), z.json()),
	'apps.resume': z.record(z.string(), z.json()),
	'deployments.getScaling': z
		.looseObject({
			replicas: z
				.array(z.looseObject({ region: z.string().nullish() }))
				.nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'deploymentEvents.list': z
		.looseObject({
			events: z
				.array(
					z.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						type: z.string().nullish(),
					}),
				)
				.nullish(),
			limit: numeric.nullish(),
			offset: numeric.nullish(),
			order: z.string().nullish(),
			has_next: z.boolean().nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'events'),
			'Expected events collection',
		),
	'deployments.list': z
		.looseObject({
			deployments: z
				.array(
					z.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						created_at: z.string().nullish(),
						status: z.string().nullish(),
					}),
				)
				.nullish(),
			limit: numeric.nullish(),
			offset: numeric.nullish(),
			count: numeric.nullish(),
			has_next: z.boolean().nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'deployments'),
			'Expected deployments collection',
		),
	'deployments.get': z
		.looseObject({
			deployment: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					allocated_at: z.string().nullish(),
					started_at: z.string().nullish(),
					succeeded_at: z.string().nullish(),
					terminated_at: z.string().nullish(),
					organization_id: z.union([z.string(), z.number()]).nullish(),
					project_id: z.union([z.string(), z.number()]).nullish(),
					app_id: z.union([z.string(), z.number()]).nullish(),
					service_id: z.union([z.string(), z.number()]).nullish(),
					parent_id: z.union([z.string(), z.number()]).nullish(),
					child_id: z.union([z.string(), z.number()]).nullish(),
					status: z.string().nullish(),
					metadata: z.looseObject({}).nullish(),
					definition: z
						.looseObject({
							name: z.string().nullish(),
							type: z.string().nullish(),
						})
						.nullish(),
					messages: z.array(z.string()).nullish(),
					provisioning_info: z.looseObject({}).nullish(),
					database_info: z.looseObject({}).nullish(),
					skip_build: z.boolean().nullish(),
					role: z.string().nullish(),
					version: z.string().nullish(),
					deployment_group: z.string().nullish(),
					instance_snapshot_id: z.union([z.string(), z.number()]).nullish(),
					created_by: z.string().nullish(),
				})
				.nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'deployments.cancel': z.record(z.string(), z.json()),
	'domains.list': z
		.looseObject({
			domains: z
				.array(
					z.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						name: z.string().nullish(),
						created_at: z.string().nullish(),
						status: z.string().nullish(),
						type: z.string().nullish(),
					}),
				)
				.nullish(),
			limit: numeric.nullish(),
			offset: numeric.nullish(),
			count: numeric.nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'domains'),
			'Expected domains collection',
		),
	'domains.create': z
		.looseObject({
			domain: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					organization_id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					status: z.string().nullish(),
					type: z.string().nullish(),
					app_id: z.union([z.string(), z.number()]).nullish(),
					deployment_group: z.string().nullish(),
					verified_at: z.string().nullish(),
					intended_cname: z.string().nullish(),
					messages: z.array(z.string()).nullish(),
					version: z.string().nullish(),
					cloudflare: z.record(z.string(), z.json()).nullish(),
					koyeb: z.looseObject({}).nullish(),
					project_id: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'domains.get': z
		.looseObject({
			domain: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					organization_id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					status: z.string().nullish(),
					type: z.string().nullish(),
					app_id: z.union([z.string(), z.number()]).nullish(),
					deployment_group: z.string().nullish(),
					verified_at: z.string().nullish(),
					intended_cname: z.string().nullish(),
					messages: z.array(z.string()).nullish(),
					version: z.string().nullish(),
					cloudflare: z.record(z.string(), z.json()).nullish(),
					koyeb: z.looseObject({}).nullish(),
					project_id: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'domains.delete': z.record(z.string(), z.json()),
	'domains.update': z
		.looseObject({
			domain: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					organization_id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					status: z.string().nullish(),
					type: z.string().nullish(),
					app_id: z.union([z.string(), z.number()]).nullish(),
					deployment_group: z.string().nullish(),
					verified_at: z.string().nullish(),
					intended_cname: z.string().nullish(),
					messages: z.array(z.string()).nullish(),
					version: z.string().nullish(),
					cloudflare: z.record(z.string(), z.json()).nullish(),
					koyeb: z.looseObject({}).nullish(),
					project_id: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'instanceSnapshotEvents.list': z
		.looseObject({
			events: z
				.array(
					z.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						type: z.string().nullish(),
					}),
				)
				.nullish(),
			limit: numeric.nullish(),
			offset: numeric.nullish(),
			order: z.string().nullish(),
			has_next: z.boolean().nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'events'),
			'Expected events collection',
		),
	'instanceSnapshots.list': z
		.looseObject({
			instance_snapshots: z
				.array(
					z.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						name: z.string().nullish(),
						created_at: z.string().nullish(),
						status: z.string().nullish(),
						type: z.string().nullish(),
					}),
				)
				.nullish(),
			limit: numeric.nullish(),
			offset: numeric.nullish(),
			count: numeric.nullish(),
			has_next: z.boolean().nullish(),
		})
		.refine(
			(value) =>
				Array.isArray(value) || hasCollection(value, 'instance_snapshots'),
			'Expected instance_snapshots collection',
		),
	'instanceSnapshots.create': z
		.looseObject({
			instance_snapshot: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					available_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
					organization_id: z.union([z.string(), z.number()]).nullish(),
					project_id: z.union([z.string(), z.number()]).nullish(),
					service_id: z.union([z.string(), z.number()]).nullish(),
					deployment_id: z.union([z.string(), z.number()]).nullish(),
					regional_deployment_id: z.union([z.string(), z.number()]).nullish(),
					instance_id: z.union([z.string(), z.number()]).nullish(),
					status: z.string().nullish(),
					type: z.string().nullish(),
					version: z.string().nullish(),
					messages: z.array(z.string()).nullish(),
				})
				.nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'instanceSnapshots.get': z
		.looseObject({
			instance_snapshot: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					available_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
					organization_id: z.union([z.string(), z.number()]).nullish(),
					project_id: z.union([z.string(), z.number()]).nullish(),
					service_id: z.union([z.string(), z.number()]).nullish(),
					deployment_id: z.union([z.string(), z.number()]).nullish(),
					regional_deployment_id: z.union([z.string(), z.number()]).nullish(),
					instance_id: z.union([z.string(), z.number()]).nullish(),
					status: z.string().nullish(),
					type: z.string().nullish(),
					version: z.string().nullish(),
					messages: z.array(z.string()).nullish(),
				})
				.nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'instanceSnapshots.delete': z
		.looseObject({
			instance_snapshot: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					available_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
					organization_id: z.union([z.string(), z.number()]).nullish(),
					project_id: z.union([z.string(), z.number()]).nullish(),
					service_id: z.union([z.string(), z.number()]).nullish(),
					deployment_id: z.union([z.string(), z.number()]).nullish(),
					regional_deployment_id: z.union([z.string(), z.number()]).nullish(),
					instance_id: z.union([z.string(), z.number()]).nullish(),
					status: z.string().nullish(),
					type: z.string().nullish(),
					version: z.string().nullish(),
					messages: z.array(z.string()).nullish(),
				})
				.nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'instanceEvents.list': z
		.looseObject({
			events: z
				.array(
					z.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						type: z.string().nullish(),
					}),
				)
				.nullish(),
			limit: numeric.nullish(),
			offset: numeric.nullish(),
			order: z.string().nullish(),
			has_next: z.boolean().nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'events'),
			'Expected events collection',
		),
	'instances.list': z
		.looseObject({
			instances: z
				.array(
					z.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						created_at: z.string().nullish(),
						type: z.string().nullish(),
						region: z.string().nullish(),
						status: z.string().nullish(),
					}),
				)
				.nullish(),
			limit: numeric.nullish(),
			offset: numeric.nullish(),
			count: numeric.nullish(),
			order: z.string().nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'instances'),
			'Expected instances collection',
		),
	'instances.get': z
		.looseObject({
			instance: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					organization_id: z.union([z.string(), z.number()]).nullish(),
					app_id: z.union([z.string(), z.number()]).nullish(),
					service_id: z.union([z.string(), z.number()]).nullish(),
					regional_deployment_id: z.union([z.string(), z.number()]).nullish(),
					allocation_id: z.union([z.string(), z.number()]).nullish(),
					type: z.string().nullish(),
					replica_index: numeric.nullish(),
					region: z.string().nullish(),
					datacenter: z.string().nullish(),
					hypervisor: z.string().nullish(),
					status: z.string().nullish(),
					messages: z.array(z.string()).nullish(),
					started_at: z.string().nullish(),
					succeeded_at: z.string().nullish(),
					terminated_at: z.string().nullish(),
					xyz_deployment_id: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'volumeEvents.list': z
		.looseObject({
			events: z
				.array(
					z.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						type: z.string().nullish(),
					}),
				)
				.nullish(),
			limit: numeric.nullish(),
			offset: numeric.nullish(),
			order: z.string().nullish(),
			has_next: z.boolean().nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'events'),
			'Expected events collection',
		),
	'volumes.list': z
		.looseObject({
			volumes: z
				.array(
					z.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						name: z.string().nullish(),
						created_at: z.string().nullish(),
						region: z.string().nullish(),
						status: z.string().nullish(),
					}),
				)
				.nullish(),
			limit: numeric.nullish(),
			offset: numeric.nullish(),
			has_next: z.boolean().nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'volumes'),
			'Expected volumes collection',
		),
	'volumes.create': z
		.looseObject({
			volume: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					snapshot_id: z.union([z.string(), z.number()]).nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
					organization_id: z.union([z.string(), z.number()]).nullish(),
					service_id: z.union([z.string(), z.number()]).nullish(),
					region: z.string().nullish(),
					read_only: z.boolean().nullish(),
					max_size: numeric.nullish(),
					cur_size: numeric.nullish(),
					status: z.string().nullish(),
					backing_store: z.string().nullish(),
				})
				.nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'volumes.get': z
		.looseObject({
			volume: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					snapshot_id: z.union([z.string(), z.number()]).nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
					organization_id: z.union([z.string(), z.number()]).nullish(),
					service_id: z.union([z.string(), z.number()]).nullish(),
					region: z.string().nullish(),
					read_only: z.boolean().nullish(),
					max_size: numeric.nullish(),
					cur_size: numeric.nullish(),
					status: z.string().nullish(),
					backing_store: z.string().nullish(),
				})
				.nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'volumes.delete': z
		.looseObject({
			volume: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					snapshot_id: z.union([z.string(), z.number()]).nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
					organization_id: z.union([z.string(), z.number()]).nullish(),
					service_id: z.union([z.string(), z.number()]).nullish(),
					region: z.string().nullish(),
					read_only: z.boolean().nullish(),
					max_size: numeric.nullish(),
					cur_size: numeric.nullish(),
					status: z.string().nullish(),
					backing_store: z.string().nullish(),
				})
				.nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'volumes.update': z
		.looseObject({
			volume: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					snapshot_id: z.union([z.string(), z.number()]).nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
					organization_id: z.union([z.string(), z.number()]).nullish(),
					service_id: z.union([z.string(), z.number()]).nullish(),
					region: z.string().nullish(),
					read_only: z.boolean().nullish(),
					max_size: numeric.nullish(),
					cur_size: numeric.nullish(),
					status: z.string().nullish(),
					backing_store: z.string().nullish(),
				})
				.nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'quotas.getUsage': z
		.looseObject({
			usage: z
				.looseObject({
					apps_used: numeric.nullish(),
					apps_limit: numeric.nullish(),
					services_used: numeric.nullish(),
					services_limit: numeric.nullish(),
					memory_mb_used: numeric.nullish(),
					memory_mb_limit: numeric.nullish(),
					custom_domains_used: numeric.nullish(),
					custom_domains_limit: numeric.nullish(),
					koyeb_lb_domains_used: numeric.nullish(),
					koyeb_lb_domains_limit: numeric.nullish(),
					proxy_ports_used: numeric.nullish(),
					proxy_ports_limit: numeric.nullish(),
					instances_by_type: z.array(z.json()).nullish(),
					persistent_volumes_by_region: z.array(z.json()).nullish(),
					instance_snapshots_by_type: z.array(z.json()).nullish(),
				})
				.nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'regionalDeploymentEvents.list': z
		.looseObject({
			events: z
				.array(
					z.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						type: z.string().nullish(),
					}),
				)
				.nullish(),
			limit: numeric.nullish(),
			offset: numeric.nullish(),
			order: z.string().nullish(),
			has_next: z.boolean().nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'events'),
			'Expected events collection',
		),
	'regionalDeployments.list': z
		.looseObject({
			regional_deployments: z
				.array(
					z.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						created_at: z.string().nullish(),
						region: z.string().nullish(),
						status: z.string().nullish(),
					}),
				)
				.nullish(),
			limit: numeric.nullish(),
			offset: numeric.nullish(),
			count: numeric.nullish(),
			has_next: z.boolean().nullish(),
		})
		.refine(
			(value) =>
				Array.isArray(value) || hasCollection(value, 'regional_deployments'),
			'Expected regional_deployments collection',
		),
	'regionalDeployments.get': z
		.looseObject({
			regional_deployment: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					scheduled_at: z.string().nullish(),
					allocated_at: z.string().nullish(),
					started_at: z.string().nullish(),
					succeeded_at: z.string().nullish(),
					terminated_at: z.string().nullish(),
					organization_id: z.union([z.string(), z.number()]).nullish(),
					app_id: z.union([z.string(), z.number()]).nullish(),
					service_id: z.union([z.string(), z.number()]).nullish(),
					region: z.string().nullish(),
					parent_id: z.union([z.string(), z.number()]).nullish(),
					child_id: z.union([z.string(), z.number()]).nullish(),
					status: z.string().nullish(),
					messages: z.array(z.string()).nullish(),
					definition: z
						.looseObject({
							name: z.string().nullish(),
							type: z.string().nullish(),
							region: z.string().nullish(),
						})
						.nullish(),
					datacenters: z.array(z.string()).nullish(),
					metadata: z.looseObject({}).nullish(),
					provisioning_info: z.looseObject({}).nullish(),
					role: z.string().nullish(),
					instance_snapshot_id: z.union([z.string(), z.number()]).nullish(),
					version: z.string().nullish(),
					deployment_group: z.string().nullish(),
					deployment_id: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'servicePools.list': z
		.looseObject({
			service_pools: z
				.array(
					z.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						created_at: z.string().nullish(),
						name: z.string().nullish(),
						status: z.string().nullish(),
					}),
				)
				.nullish(),
			limit: numeric.nullish(),
			offset: numeric.nullish(),
			count: numeric.nullish(),
			has_next: z.boolean().nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'service_pools'),
			'Expected service_pools collection',
		),
	'servicePools.create': z
		.looseObject({
			service_pool: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					organization_id: z.union([z.string(), z.number()]).nullish(),
					workspace_id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					size: numeric.nullish(),
					ready_count: numeric.nullish(),
					definition: z
						.looseObject({
							name: z.string().nullish(),
							type: z.string().nullish(),
						})
						.nullish(),
					status: z.string().nullish(),
					messages: z.array(z.string()).nullish(),
					generation: z.string().nullish(),
				})
				.nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'servicePools.get': z
		.looseObject({
			service_pool: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					organization_id: z.union([z.string(), z.number()]).nullish(),
					workspace_id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					size: numeric.nullish(),
					ready_count: numeric.nullish(),
					definition: z
						.looseObject({
							name: z.string().nullish(),
							type: z.string().nullish(),
						})
						.nullish(),
					status: z.string().nullish(),
					messages: z.array(z.string()).nullish(),
					generation: z.string().nullish(),
				})
				.nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'servicePools.delete': z.record(z.string(), z.json()),
	'servicePools.update': z
		.looseObject({
			service_pool: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					organization_id: z.union([z.string(), z.number()]).nullish(),
					workspace_id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					size: numeric.nullish(),
					ready_count: numeric.nullish(),
					definition: z
						.looseObject({
							name: z.string().nullish(),
							type: z.string().nullish(),
						})
						.nullish(),
					status: z.string().nullish(),
					messages: z.array(z.string()).nullish(),
					generation: z.string().nullish(),
				})
				.nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'serviceEvents.list': z
		.looseObject({
			events: z
				.array(
					z.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						type: z.string().nullish(),
					}),
				)
				.nullish(),
			limit: numeric.nullish(),
			offset: numeric.nullish(),
			order: z.string().nullish(),
			has_next: z.boolean().nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'events'),
			'Expected events collection',
		),
	'services.list': z
		.looseObject({
			services: z
				.array(
					z.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						name: z.string().nullish(),
						type: z.string().nullish(),
						created_at: z.string().nullish(),
						status: z.string().nullish(),
						state: z.json().nullish(),
					}),
				)
				.nullish(),
			limit: numeric.nullish(),
			offset: numeric.nullish(),
			count: numeric.nullish(),
			has_next: z.boolean().nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'services'),
			'Expected services collection',
		),
	'services.create': z
		.looseObject({
			service: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					started_at: z.string().nullish(),
					succeeded_at: z.string().nullish(),
					paused_at: z.string().nullish(),
					resumed_at: z.string().nullish(),
					terminated_at: z.string().nullish(),
					name: z.string().nullish(),
					type: z.string().nullish(),
					organization_id: z.union([z.string(), z.number()]).nullish(),
					project_id: z.union([z.string(), z.number()]).nullish(),
					app_id: z.union([z.string(), z.number()]).nullish(),
					status: z.string().nullish(),
					messages: z.array(z.string()).nullish(),
					version: z.string().nullish(),
					active_deployment_id: z.union([z.string(), z.number()]).nullish(),
					latest_deployment_id: z.union([z.string(), z.number()]).nullish(),
					last_provisioned_deployment_id: z
						.union([z.string(), z.number()])
						.nullish(),
					state: z.looseObject({}).nullish(),
					life_cycle: z.looseObject({}).nullish(),
					service_account_id: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'services.get': z
		.looseObject({
			service: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					started_at: z.string().nullish(),
					succeeded_at: z.string().nullish(),
					paused_at: z.string().nullish(),
					resumed_at: z.string().nullish(),
					terminated_at: z.string().nullish(),
					name: z.string().nullish(),
					type: z.string().nullish(),
					organization_id: z.union([z.string(), z.number()]).nullish(),
					project_id: z.union([z.string(), z.number()]).nullish(),
					app_id: z.union([z.string(), z.number()]).nullish(),
					status: z.string().nullish(),
					messages: z.array(z.string()).nullish(),
					version: z.string().nullish(),
					active_deployment_id: z.union([z.string(), z.number()]).nullish(),
					latest_deployment_id: z.union([z.string(), z.number()]).nullish(),
					last_provisioned_deployment_id: z
						.union([z.string(), z.number()])
						.nullish(),
					state: z.looseObject({}).nullish(),
					life_cycle: z.looseObject({}).nullish(),
					service_account_id: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'services.delete': z.record(z.string(), z.json()),
	'services.update': z
		.looseObject({
			service: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					started_at: z.string().nullish(),
					succeeded_at: z.string().nullish(),
					paused_at: z.string().nullish(),
					resumed_at: z.string().nullish(),
					terminated_at: z.string().nullish(),
					name: z.string().nullish(),
					type: z.string().nullish(),
					organization_id: z.union([z.string(), z.number()]).nullish(),
					project_id: z.union([z.string(), z.number()]).nullish(),
					app_id: z.union([z.string(), z.number()]).nullish(),
					status: z.string().nullish(),
					messages: z.array(z.string()).nullish(),
					version: z.string().nullish(),
					active_deployment_id: z.union([z.string(), z.number()]).nullish(),
					latest_deployment_id: z.union([z.string(), z.number()]).nullish(),
					last_provisioned_deployment_id: z
						.union([z.string(), z.number()])
						.nullish(),
					state: z.looseObject({}).nullish(),
					life_cycle: z.looseObject({}).nullish(),
					service_account_id: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'services.pause': z.record(z.string(), z.json()),
	'services.redeploy': z
		.looseObject({
			deployment: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					allocated_at: z.string().nullish(),
					started_at: z.string().nullish(),
					succeeded_at: z.string().nullish(),
					terminated_at: z.string().nullish(),
					organization_id: z.union([z.string(), z.number()]).nullish(),
					project_id: z.union([z.string(), z.number()]).nullish(),
					app_id: z.union([z.string(), z.number()]).nullish(),
					service_id: z.union([z.string(), z.number()]).nullish(),
					parent_id: z.union([z.string(), z.number()]).nullish(),
					child_id: z.union([z.string(), z.number()]).nullish(),
					status: z.string().nullish(),
					metadata: z.looseObject({}).nullish(),
					definition: z
						.looseObject({
							name: z.string().nullish(),
							type: z.string().nullish(),
						})
						.nullish(),
					messages: z.array(z.string()).nullish(),
					provisioning_info: z.looseObject({}).nullish(),
					database_info: z.looseObject({}).nullish(),
					skip_build: z.boolean().nullish(),
					role: z.string().nullish(),
					version: z.string().nullish(),
					deployment_group: z.string().nullish(),
					instance_snapshot_id: z.union([z.string(), z.number()]).nullish(),
					created_by: z.string().nullish(),
				})
				.nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'services.resume': z.record(z.string(), z.json()),
	'services.getScaling': z
		.looseObject({
			scalings: z.array(z.looseObject({})).nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'services.deleteScaling': z.record(z.string(), z.json()),
	'services.updateScaling': z.record(z.string(), z.json()),
	'views.queryServices': z
		.looseObject({
			services: z
				.array(
					z.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						name: z.string().nullish(),
						type: z.string().nullish(),
						status: z.string().nullish(),
						created_at: z.string().nullish(),
					}),
				)
				.nullish(),
			groups: z.array(z.looseObject({})).nullish(),
			facets: z.array(z.looseObject({})).nullish(),
			limit: numeric.nullish(),
			offset: numeric.nullish(),
			count: numeric.nullish(),
			has_next: z.boolean().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'snapshots.list': z
		.looseObject({
			snapshots: z
				.array(
					z.looseObject({
						id: z.union([z.string(), z.number()]).nullish(),
						name: z.string().nullish(),
						created_at: z.string().nullish(),
						region: z.string().nullish(),
						status: z.string().nullish(),
						type: z.string().nullish(),
					}),
				)
				.nullish(),
			limit: numeric.nullish(),
			offset: numeric.nullish(),
			has_next: z.boolean().nullish(),
		})
		.refine(
			(value) => Array.isArray(value) || hasCollection(value, 'snapshots'),
			'Expected snapshots collection',
		),
	'snapshots.create': z
		.looseObject({
			snapshot: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					size: numeric.nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
					organization_id: z.union([z.string(), z.number()]).nullish(),
					parent_volume_id: z.union([z.string(), z.number()]).nullish(),
					region: z.string().nullish(),
					status: z.string().nullish(),
					type: z.string().nullish(),
				})
				.nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'snapshots.get': z
		.looseObject({
			snapshot: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					size: numeric.nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
					organization_id: z.union([z.string(), z.number()]).nullish(),
					parent_volume_id: z.union([z.string(), z.number()]).nullish(),
					region: z.string().nullish(),
					status: z.string().nullish(),
					type: z.string().nullish(),
				})
				.nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'snapshots.delete': z
		.looseObject({
			snapshot: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					size: numeric.nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
					organization_id: z.union([z.string(), z.number()]).nullish(),
					parent_volume_id: z.union([z.string(), z.number()]).nullish(),
					region: z.string().nullish(),
					status: z.string().nullish(),
					type: z.string().nullish(),
				})
				.nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'snapshots.rename': z
		.looseObject({
			snapshot: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					size: numeric.nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
					organization_id: z.union([z.string(), z.number()]).nullish(),
					parent_volume_id: z.union([z.string(), z.number()]).nullish(),
					region: z.string().nullish(),
					status: z.string().nullish(),
					type: z.string().nullish(),
				})
				.nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'usages.getOrganization': z
		.looseObject({
			usage: z
				.looseObject({
					organization_id: z.union([z.string(), z.number()]).nullish(),
					periods: z.record(z.string(), z.json()).nullish(),
				})
				.nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'usages.getOrganizationDetails': z
		.looseObject({
			usage_details: z
				.array(z.looseObject({ region: z.string().nullish() }))
				.nullish(),
			database_details: z.array(z.looseObject({})).nullish(),
			limit: numeric.nullish(),
			offset: numeric.nullish(),
			count: numeric.nullish(),
			order: z.string().nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'organizations.updateAdministration': z
		.looseObject({
			organization: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					external_id: z.union([z.string(), z.number()]).nullish(),
					provisioning: z.boolean().nullish(),
					address1: z.string().nullish(),
					address2: z.string().nullish(),
					city: z.string().nullish(),
					postal_code: z.string().nullish(),
					state: z.string().nullish(),
					country: z.string().nullish(),
					company: z.boolean().nullish(),
					vat_number: z.string().nullish(),
					billing_name: z.string().nullish(),
					billing_email: z.string().nullish(),
					name: z.string().nullish(),
					plan: z.string().nullish(),
					plan_updated_at: z.string().nullish(),
					has_payment_method: z.boolean().nullish(),
					subscription_id: z.union([z.string(), z.number()]).nullish(),
					current_subscription_id: z.union([z.string(), z.number()]).nullish(),
					latest_subscription_id: z.union([z.string(), z.number()]).nullish(),
					signup_qualification: z.record(z.string(), z.json()).nullish(),
					status: z.string().nullish(),
					status_message: z.string().nullish(),
					deactivation_reason: z.string().nullish(),
					verified: z.boolean().nullish(),
					qualifies_for_hobby23: z.boolean().nullish(),
					reprocess_after: z.string().nullish(),
					trialing: z.boolean().nullish(),
					trial_starts_at: z.string().nullish(),
					trial_ends_at: z.string().nullish(),
					email_domain_allowlist: z.array(z.string()).nullish(),
					default_project_id: z.union([z.string(), z.number()]).nullish(),
				})
				.nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'apps.createWithLifecycle': z
		.looseObject({
			app: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					organization_id: z.union([z.string(), z.number()]).nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					started_at: z.string().nullish(),
					succeeded_at: z.string().nullish(),
					paused_at: z.string().nullish(),
					resumed_at: z.string().nullish(),
					terminated_at: z.string().nullish(),
					status: z.string().nullish(),
					messages: z.array(z.string()).nullish(),
					version: z.string().nullish(),
					domains: z.array(z.json()).nullish(),
					life_cycle: z.looseObject({}).nullish(),
				})
				.nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'apps.updateLifecycle': z
		.looseObject({
			app: z
				.looseObject({
					id: z.union([z.string(), z.number()]).nullish(),
					name: z.string().nullish(),
					organization_id: z.union([z.string(), z.number()]).nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					started_at: z.string().nullish(),
					succeeded_at: z.string().nullish(),
					paused_at: z.string().nullish(),
					resumed_at: z.string().nullish(),
					terminated_at: z.string().nullish(),
					status: z.string().nullish(),
					messages: z.array(z.string()).nullish(),
					version: z.string().nullish(),
					domains: z.array(z.json()).nullish(),
					life_cycle: z.looseObject({}).nullish(),
				})
				.nullish(),
		})
		.refine(hasResult, 'Missing response fields'),
	'logs.query': z.looseObject({
		data: z.array(
			z.looseObject({
				msg: z.string().optional(),
				created_at: z.string().optional(),
				labels: z.record(z.string(), z.string()).optional(),
			}),
		),
		pagination: z
			.looseObject({
				has_more: z.boolean().optional(),
				next_start: z.string().optional(),
				next_end: z.string().optional(),
			})
			.optional(),
	}),
	'metrics.get': z.looseObject({
		metrics: z.array(
			z.looseObject({
				labels: z.record(z.string(), z.string()).optional(),
				samples: z
					.array(z.looseObject({ timestamp: z.string(), value: numeric }))
					.optional(),
			}),
		),
	}),
	'secrets.list': z.object({
		secrets: z.array(secretInfo),
		limit: numeric.optional(),
		offset: numeric.optional(),
		count: numeric.optional(),
	}),
	'secrets.create': z.object({ secret: secretInfo }),
	'secrets.update': z.object({ secret: secretInfo }),
	'services.setImage': z.looseObject({
		service: z.looseObject({ id: pathId, status: z.string().optional() }),
	}),
	'services.setEnv': z.looseObject({
		service: z.looseObject({ id: pathId, status: z.string().optional() }),
	}),
};
