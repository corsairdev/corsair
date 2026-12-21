// https://www.koyeb.com/docs/reference/api
import { z } from 'zod';

const pathId = z
	.string()
	.trim()
	.min(1)
	.max(512)
	.refine((s) => s !== '.' && s !== '..' && !/[\\/?#%\u0000-\u001f]/.test(s));
const numeric = z.union([
	z.number(),
	z.string().regex(/^-?\d+(?:\.\d+)?(?:e[+-]?\d+)?$/i),
]);

export const koyebEndpointInputSchemas = {
	'projects.listProjects': z.strictObject({
		limit: z.string().optional(),
		offset: z.string().optional(),
		name: z.string().optional(),
	}),
	'projects.createProject': z.strictObject({
		body: z.strictObject({
			name: z.string().optional(),
			description: z.string().optional(),
		}),
	}),
	'projects.getProject': z.strictObject({ id: pathId }),
	'projects.deleteProject': z.strictObject({ id: pathId }),
	'projects.updateProject': z.strictObject({
		id: pathId,
		body: z.strictObject({
			id: z.string().optional(),
			name: z.string().optional(),
			description: z.string().optional(),
			organization_id: z.string().optional(),
			updated_at: z.string().optional(),
			created_at: z.string().optional(),
			service_count: z.string().optional(),
		}),
		update_mask: z.string().optional(),
	}),
	'projects.updateProject2': z.strictObject({
		id: pathId,
		body: z.strictObject({
			id: z.string().optional(),
			name: z.string().optional(),
			description: z.string().optional(),
			organization_id: z.string().optional(),
			updated_at: z.string().optional(),
			created_at: z.string().optional(),
			service_count: z.string().optional(),
		}),
		update_mask: z.string().optional(),
	}),
	'catalog.listDatacenters': z.strictObject({}),
	'catalog.listCatalogInstances': z.strictObject({
		limit: z.string().optional(),
		offset: z.string().optional(),
		id: z.string().optional(),
	}),
	'catalog.getCatalogInstance': z.strictObject({ id: pathId }),
	'catalog.listRegions': z.strictObject({
		limit: z.string().optional(),
		offset: z.string().optional(),
		id: z.string().optional(),
	}),
	'catalog.getRegion': z.strictObject({ id: pathId }),
	'catalog.listUsage': z.strictObject({ region: z.string().optional() }),
	'quotas.getOrganizationWorkspaceQuotas': z.strictObject({
		organization_id: pathId,
		workspace_id: pathId,
	}),
	'apps.list': z.strictObject({
		limit: z.string().optional(),
		offset: z.string().optional(),
		name: z.string().optional(),
		ids: z.array(z.string()).optional(),
	}),
	'apps.createApp': z.strictObject({
		body: z.strictObject({
			name: z.string().optional(),
			life_cycle: z
				.strictObject({ delete_when_empty: z.boolean().optional() })
				.optional(),
		}),
	}),
	'apps.getApp': z.strictObject({ id: pathId }),
	'apps.deleteApp': z.strictObject({ id: pathId }),
	'apps.updateApp': z.strictObject({
		id: pathId,
		body: z.strictObject({
			name: z.string().optional(),
			life_cycle: z
				.strictObject({ delete_when_empty: z.boolean().optional() })
				.optional(),
		}),
		update_mask: z.string().optional(),
	}),
	'apps.updateApp2': z.strictObject({
		id: pathId,
		body: z.strictObject({
			name: z.string().optional(),
			life_cycle: z
				.strictObject({ delete_when_empty: z.boolean().optional() })
				.optional(),
		}),
		update_mask: z.string().optional(),
	}),
	'apps.pauseApp': z.strictObject({ id: pathId }),
	'apps.resumeApp': z.strictObject({ id: pathId }),
	'deployments.listDeployments': z.strictObject({
		app_id: z.string().optional(),
		service_id: z.string().optional(),
		limit: z.string().optional(),
		offset: z.string().optional(),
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
	'deployments.getDeployment': z.strictObject({ id: pathId }),
	'deployments.cancelDeployment': z.strictObject({ id: pathId }),
	'domains.listDomains': z.strictObject({
		limit: z.string().optional(),
		offset: z.string().optional(),
		types: z.array(z.enum(['AUTOASSIGNED', 'CUSTOM'])).optional(),
		statuses: z
			.array(z.enum(['PENDING', 'ACTIVE', 'ERROR', 'DELETING', 'DELETED']))
			.optional(),
		app_ids: z.array(z.string()).optional(),
		name: z.string().optional(),
		ids: z.array(z.string()).optional(),
	}),
	'domains.createDomain': z.strictObject({
		body: z.strictObject({
			name: z.string().optional(),
			type: z.enum(['AUTOASSIGNED', 'CUSTOM']).optional(),
			app_id: z.string().optional(),
			cloudflare: z.record(z.string(), z.json()).optional(),
			koyeb: z
				.strictObject({ request_timeout_seconds: z.number().int().optional() })
				.optional(),
		}),
	}),
	'domains.getDomain': z.strictObject({ id: pathId }),
	'domains.deleteDomain': z.strictObject({ id: pathId }),
	'domains.updateDomain': z.strictObject({
		id: pathId,
		body: z.strictObject({
			app_id: z.string().optional(),
			subdomain: z.string().optional(),
		}),
		update_mask: z.string().optional(),
		dry_run: z.boolean().optional(),
	}),
	'domains.refreshDomainStatus': z.strictObject({ id: pathId }),
	'instanceSnapshots.listInstanceSnapshots': z.strictObject({
		limit: z.string().optional(),
		offset: z.string().optional(),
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
	'instanceSnapshots.createInstanceSnapshot': z.strictObject({
		body: z.strictObject({
			instance_id: z.string().optional(),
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
	'instanceSnapshots.getInstanceSnapshot': z.strictObject({ id: pathId }),
	'instanceSnapshots.deleteInstanceSnapshot': z.strictObject({ id: pathId }),
	'instances.listInstances': z.strictObject({
		app_id: z.string().optional(),
		service_id: z.string().optional(),
		deployment_id: z.string().optional(),
		regional_deployment_id: z.string().optional(),
		allocation_id: z.string().optional(),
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
		limit: z.string().optional(),
		offset: z.string().optional(),
		order: z.string().optional(),
		starting_time: z.string().optional(),
		ending_time: z.string().optional(),
		ids: z.array(z.string()).optional(),
	}),
	'instances.getInstance': z.strictObject({ id: pathId }),
	'volumes.listPersistentVolumes': z.strictObject({
		limit: z.string().optional(),
		offset: z.string().optional(),
		service_id: z.string().optional(),
		region: z.string().optional(),
		name: z.string().optional(),
		ids: z.array(z.string()).optional(),
	}),
	'volumes.createPersistentVolume': z.strictObject({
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
			snapshot_id: z.string().optional(),
		}),
	}),
	'volumes.getPersistentVolume': z.strictObject({ id: pathId }),
	'volumes.deletePersistentVolume': z.strictObject({ id: pathId }),
	'volumes.updatePersistentVolume': z.strictObject({
		id: pathId,
		body: z.strictObject({
			name: z.string().optional(),
			max_size: z.number().int().optional(),
		}),
	}),
	'servicePools.listClaim': z.strictObject({
		pool_id: pathId,
		status: z.string().optional(),
		limit: z.string().optional(),
		offset: z.string().optional(),
	}),
	'quotas.reviewOrganizationCapacity': z.strictObject({
		body: z.strictObject({
			plan: z.string().optional(),
			trialing: z.boolean().optional(),
		}),
	}),
	'quotas.getOrganizationQuotasUsage': z.strictObject({
		organization_id: pathId,
	}),
	'regionalDeployments.listRegionalDeployments': z.strictObject({
		deployment_id: z.string().optional(),
		limit: z.string().optional(),
		offset: z.string().optional(),
		ids: z.array(z.string()).optional(),
	}),
	'regionalDeployments.getRegionalDeployment': z.strictObject({ id: pathId }),
	'servicePools.listServicePools': z.strictObject({
		name: z.string().optional(),
		limit: z.string().optional(),
		offset: z.string().optional(),
		status: z.string().optional(),
	}),
	'servicePools.createServicePool': z.strictObject({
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
								restart_limit: z.number().int().optional(),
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
								id: z.string().optional(),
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
							id: z.string().optional(),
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
	'servicePools.getServicePool': z.strictObject({ id: pathId }),
	'servicePools.deleteServicePool': z.strictObject({ id: pathId }),
	'servicePools.updateServicePool': z.strictObject({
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
								restart_limit: z.number().int().optional(),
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
								id: z.string().optional(),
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
							id: z.string().optional(),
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
	'services.listServices': z.strictObject({
		app_id: z.string().optional(),
		limit: z.string().optional(),
		offset: z.string().optional(),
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
	'services.createService': z.strictObject({
		body: z.strictObject({
			app_id: z.string().optional(),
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
								restart_limit: z.number().int().optional(),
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
								id: z.string().optional(),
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
							id: z.string().optional(),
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
			instance_snapshot_id: z.string().optional(),
			name: z.string().optional(),
			service_account_id: z.string().optional(),
		}),
		dry_run: z.boolean().optional(),
	}),
	'services.getService': z.strictObject({ id: pathId }),
	'services.deleteService': z.strictObject({ id: pathId }),
	'services.updateService': z.strictObject({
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
								restart_limit: z.number().int().optional(),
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
								id: z.string().optional(),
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
							id: z.string().optional(),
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
							last_provisioned_deployment_id: z.string().optional(),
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
							last_provisioned_deployment_id: z.string().optional(),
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
			instance_snapshot_id: z.string().optional(),
		}),
		update_mask: z.string().optional(),
		dry_run: z.boolean().optional(),
	}),
	'services.updateService2': z.strictObject({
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
								restart_limit: z.number().int().optional(),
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
								id: z.string().optional(),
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
							id: z.string().optional(),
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
							last_provisioned_deployment_id: z.string().optional(),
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
							last_provisioned_deployment_id: z.string().optional(),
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
			instance_snapshot_id: z.string().optional(),
		}),
		update_mask: z.string().optional(),
		dry_run: z.boolean().optional(),
	}),
	'services.pauseService': z.strictObject({ id: pathId }),
	'services.reDeploy': z.strictObject({
		id: pathId,
		body: z.strictObject({
			deployment_group: z.string().optional(),
			sha: z.string().optional(),
			use_cache: z.boolean().optional(),
			skip_build: z.boolean().optional(),
		}),
	}),
	'services.resumeService': z.strictObject({
		id: pathId,
		skip_build: z.boolean().optional(),
		use_cache: z.boolean().optional(),
	}),
	'services.getServiceScaling': z.strictObject({ id: pathId }),
	'services.deleteServiceScaling': z.strictObject({ id: pathId }),
	'services.updateServiceScaling': z.strictObject({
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
	'snapshots.listSnapshots': z.strictObject({
		limit: z.string().optional(),
		offset: z.string().optional(),
		organization_id: z.string().optional(),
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
	'snapshots.createSnapshot': z.strictObject({
		body: z.strictObject({
			parent_volume_id: z.string().optional(),
			name: z.string().optional(),
		}),
	}),
	'snapshots.getSnapshot': z.strictObject({ id: pathId }),
	'snapshots.deleteSnapshot': z.strictObject({ id: pathId }),
	'snapshots.updateSnapshot': z.strictObject({
		id: pathId,
		body: z.strictObject({ name: z.string().optional() }),
	}),
	'usages.getOrganizationUsage': z.strictObject({
		starting_time: z.string().optional(),
		ending_time: z.string().optional(),
	}),
	'usages.getOrganizationUsageDetails': z.strictObject({
		starting_time: z.string().optional(),
		ending_time: z.string().optional(),
		limit: z.string().optional(),
		offset: z.string().optional(),
		order: z.string().optional(),
	}),
};
export const koyebEndpointOutputSchemas = {
	'projects.listProjects': z.looseObject({
		projects: z
			.array(
				z.looseObject({
					id: z.string().nullish(),
					name: z.string().nullish(),
					created_at: z.string().nullish(),
				}),
			)
			.nullish(),
		limit: numeric.nullish(),
		offset: numeric.nullish(),
	}),
	'projects.createProject': z.looseObject({
		project: z
			.looseObject({
				id: z.string().nullish(),
				name: z.string().nullish(),
				description: z.string().nullish(),
				organization_id: z.string().nullish(),
				updated_at: z.string().nullish(),
				created_at: z.string().nullish(),
				service_count: z.string().nullish(),
			})
			.nullish(),
	}),
	'projects.getProject': z.looseObject({
		project: z
			.looseObject({
				id: z.string().nullish(),
				name: z.string().nullish(),
				description: z.string().nullish(),
				organization_id: z.string().nullish(),
				updated_at: z.string().nullish(),
				created_at: z.string().nullish(),
				service_count: z.string().nullish(),
			})
			.nullish(),
	}),
	'projects.deleteProject': z.record(z.string(), z.json()),
	'projects.updateProject': z.looseObject({
		project: z
			.looseObject({
				id: z.string().nullish(),
				name: z.string().nullish(),
				description: z.string().nullish(),
				organization_id: z.string().nullish(),
				updated_at: z.string().nullish(),
				created_at: z.string().nullish(),
				service_count: z.string().nullish(),
			})
			.nullish(),
	}),
	'projects.updateProject2': z.looseObject({
		project: z
			.looseObject({
				id: z.string().nullish(),
				name: z.string().nullish(),
				description: z.string().nullish(),
				organization_id: z.string().nullish(),
				updated_at: z.string().nullish(),
				created_at: z.string().nullish(),
				service_count: z.string().nullish(),
			})
			.nullish(),
	}),
	'catalog.listDatacenters': z.looseObject({
		datacenters: z.array(z.looseObject({ id: z.string().nullish() })).nullish(),
	}),
	'catalog.listCatalogInstances': z.looseObject({
		instances: z
			.array(
				z.looseObject({
					id: z.string().nullish(),
					status: z.string().nullish(),
					type: z.string().nullish(),
				}),
			)
			.nullish(),
		limit: numeric.nullish(),
		offset: numeric.nullish(),
		count: numeric.nullish(),
	}),
	'catalog.getCatalogInstance': z.looseObject({
		instance: z
			.looseObject({
				id: z.string().nullish(),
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
	}),
	'catalog.listRegions': z.looseObject({
		regions: z
			.array(
				z.looseObject({
					id: z.string().nullish(),
					name: z.string().nullish(),
					status: z.string().nullish(),
				}),
			)
			.nullish(),
		limit: numeric.nullish(),
		offset: numeric.nullish(),
		count: numeric.nullish(),
	}),
	'catalog.getRegion': z.looseObject({
		region: z
			.looseObject({
				id: z.string().nullish(),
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
	}),
	'catalog.listUsage': z.looseObject({
		usage: z
			.looseObject({ instances: z.record(z.string(), z.json()).nullish() })
			.nullish(),
	}),
	'quotas.getOrganizationWorkspaceQuotas': z.looseObject({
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
				persistent_volumes_by_region: z.record(z.string(), z.json()).nullish(),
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
	}),
	'apps.list': z.looseObject({
		apps: z
			.array(
				z.looseObject({
					id: z.string().nullish(),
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
	'apps.createApp': z.looseObject({
		app: z
			.looseObject({
				id: z.string().nullish(),
				name: z.string().nullish(),
				organization_id: z.string().nullish(),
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
	}),
	'apps.getApp': z.looseObject({
		app: z
			.looseObject({
				id: z.string().nullish(),
				name: z.string().nullish(),
				organization_id: z.string().nullish(),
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
	}),
	'apps.deleteApp': z.record(z.string(), z.json()),
	'apps.updateApp': z.looseObject({
		app: z
			.looseObject({
				id: z.string().nullish(),
				name: z.string().nullish(),
				organization_id: z.string().nullish(),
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
	}),
	'apps.updateApp2': z.looseObject({
		app: z
			.looseObject({
				id: z.string().nullish(),
				name: z.string().nullish(),
				organization_id: z.string().nullish(),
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
	}),
	'apps.pauseApp': z.record(z.string(), z.json()),
	'apps.resumeApp': z.record(z.string(), z.json()),
	'deployments.listDeployments': z.looseObject({
		deployments: z
			.array(
				z.looseObject({
					id: z.string().nullish(),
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
	'deployments.getDeployment': z.looseObject({
		deployment: z
			.looseObject({
				id: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				allocated_at: z.string().nullish(),
				started_at: z.string().nullish(),
				succeeded_at: z.string().nullish(),
				terminated_at: z.string().nullish(),
				organization_id: z.string().nullish(),
				project_id: z.string().nullish(),
				app_id: z.string().nullish(),
				service_id: z.string().nullish(),
				parent_id: z.string().nullish(),
				child_id: z.string().nullish(),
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
				instance_snapshot_id: z.string().nullish(),
				created_by: z.string().nullish(),
			})
			.nullish(),
	}),
	'deployments.cancelDeployment': z.record(z.string(), z.json()),
	'domains.listDomains': z.looseObject({
		domains: z
			.array(
				z.looseObject({
					id: z.string().nullish(),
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
	}),
	'domains.createDomain': z.looseObject({
		domain: z
			.looseObject({
				id: z.string().nullish(),
				organization_id: z.string().nullish(),
				name: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				status: z.string().nullish(),
				type: z.string().nullish(),
				app_id: z.string().nullish(),
				deployment_group: z.string().nullish(),
				verified_at: z.string().nullish(),
				intended_cname: z.string().nullish(),
				messages: z.array(z.string()).nullish(),
				version: z.string().nullish(),
				cloudflare: z.record(z.string(), z.json()).nullish(),
				koyeb: z.looseObject({}).nullish(),
				project_id: z.string().nullish(),
			})
			.nullish(),
	}),
	'domains.getDomain': z.looseObject({
		domain: z
			.looseObject({
				id: z.string().nullish(),
				organization_id: z.string().nullish(),
				name: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				status: z.string().nullish(),
				type: z.string().nullish(),
				app_id: z.string().nullish(),
				deployment_group: z.string().nullish(),
				verified_at: z.string().nullish(),
				intended_cname: z.string().nullish(),
				messages: z.array(z.string()).nullish(),
				version: z.string().nullish(),
				cloudflare: z.record(z.string(), z.json()).nullish(),
				koyeb: z.looseObject({}).nullish(),
				project_id: z.string().nullish(),
			})
			.nullish(),
	}),
	'domains.deleteDomain': z.record(z.string(), z.json()),
	'domains.updateDomain': z.looseObject({
		domain: z
			.looseObject({
				id: z.string().nullish(),
				organization_id: z.string().nullish(),
				name: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				status: z.string().nullish(),
				type: z.string().nullish(),
				app_id: z.string().nullish(),
				deployment_group: z.string().nullish(),
				verified_at: z.string().nullish(),
				intended_cname: z.string().nullish(),
				messages: z.array(z.string()).nullish(),
				version: z.string().nullish(),
				cloudflare: z.record(z.string(), z.json()).nullish(),
				koyeb: z.looseObject({}).nullish(),
				project_id: z.string().nullish(),
			})
			.nullish(),
	}),
	'domains.refreshDomainStatus': z.record(z.string(), z.json()),
	'instanceSnapshots.listInstanceSnapshots': z.looseObject({
		instance_snapshots: z
			.array(
				z.looseObject({
					id: z.string().nullish(),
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
	}),
	'instanceSnapshots.createInstanceSnapshot': z.looseObject({
		instance_snapshot: z
			.looseObject({
				id: z.string().nullish(),
				name: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				available_at: z.string().nullish(),
				deleted_at: z.string().nullish(),
				organization_id: z.string().nullish(),
				project_id: z.string().nullish(),
				service_id: z.string().nullish(),
				deployment_id: z.string().nullish(),
				regional_deployment_id: z.string().nullish(),
				instance_id: z.string().nullish(),
				status: z.string().nullish(),
				type: z.string().nullish(),
				version: z.string().nullish(),
				messages: z.array(z.string()).nullish(),
			})
			.nullish(),
	}),
	'instanceSnapshots.getInstanceSnapshot': z.looseObject({
		instance_snapshot: z
			.looseObject({
				id: z.string().nullish(),
				name: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				available_at: z.string().nullish(),
				deleted_at: z.string().nullish(),
				organization_id: z.string().nullish(),
				project_id: z.string().nullish(),
				service_id: z.string().nullish(),
				deployment_id: z.string().nullish(),
				regional_deployment_id: z.string().nullish(),
				instance_id: z.string().nullish(),
				status: z.string().nullish(),
				type: z.string().nullish(),
				version: z.string().nullish(),
				messages: z.array(z.string()).nullish(),
			})
			.nullish(),
	}),
	'instanceSnapshots.deleteInstanceSnapshot': z.looseObject({
		instance_snapshot: z
			.looseObject({
				id: z.string().nullish(),
				name: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				available_at: z.string().nullish(),
				deleted_at: z.string().nullish(),
				organization_id: z.string().nullish(),
				project_id: z.string().nullish(),
				service_id: z.string().nullish(),
				deployment_id: z.string().nullish(),
				regional_deployment_id: z.string().nullish(),
				instance_id: z.string().nullish(),
				status: z.string().nullish(),
				type: z.string().nullish(),
				version: z.string().nullish(),
				messages: z.array(z.string()).nullish(),
			})
			.nullish(),
	}),
	'instances.listInstances': z.looseObject({
		instances: z
			.array(
				z.looseObject({
					id: z.string().nullish(),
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
	}),
	'instances.getInstance': z.looseObject({
		instance: z
			.looseObject({
				id: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				organization_id: z.string().nullish(),
				app_id: z.string().nullish(),
				service_id: z.string().nullish(),
				regional_deployment_id: z.string().nullish(),
				allocation_id: z.string().nullish(),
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
				xyz_deployment_id: z.string().nullish(),
			})
			.nullish(),
	}),
	'volumes.listPersistentVolumes': z.looseObject({
		volumes: z
			.array(
				z.looseObject({
					id: z.string().nullish(),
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
	}),
	'volumes.createPersistentVolume': z.looseObject({
		volume: z
			.looseObject({
				id: z.string().nullish(),
				name: z.string().nullish(),
				snapshot_id: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				deleted_at: z.string().nullish(),
				organization_id: z.string().nullish(),
				service_id: z.string().nullish(),
				region: z.string().nullish(),
				read_only: z.boolean().nullish(),
				max_size: numeric.nullish(),
				cur_size: numeric.nullish(),
				status: z.string().nullish(),
				backing_store: z.string().nullish(),
			})
			.nullish(),
	}),
	'volumes.getPersistentVolume': z.looseObject({
		volume: z
			.looseObject({
				id: z.string().nullish(),
				name: z.string().nullish(),
				snapshot_id: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				deleted_at: z.string().nullish(),
				organization_id: z.string().nullish(),
				service_id: z.string().nullish(),
				region: z.string().nullish(),
				read_only: z.boolean().nullish(),
				max_size: numeric.nullish(),
				cur_size: numeric.nullish(),
				status: z.string().nullish(),
				backing_store: z.string().nullish(),
			})
			.nullish(),
	}),
	'volumes.deletePersistentVolume': z.looseObject({
		volume: z
			.looseObject({
				id: z.string().nullish(),
				name: z.string().nullish(),
				snapshot_id: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				deleted_at: z.string().nullish(),
				organization_id: z.string().nullish(),
				service_id: z.string().nullish(),
				region: z.string().nullish(),
				read_only: z.boolean().nullish(),
				max_size: numeric.nullish(),
				cur_size: numeric.nullish(),
				status: z.string().nullish(),
				backing_store: z.string().nullish(),
			})
			.nullish(),
	}),
	'volumes.updatePersistentVolume': z.looseObject({
		volume: z
			.looseObject({
				id: z.string().nullish(),
				name: z.string().nullish(),
				snapshot_id: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				deleted_at: z.string().nullish(),
				organization_id: z.string().nullish(),
				service_id: z.string().nullish(),
				region: z.string().nullish(),
				read_only: z.boolean().nullish(),
				max_size: numeric.nullish(),
				cur_size: numeric.nullish(),
				status: z.string().nullish(),
				backing_store: z.string().nullish(),
			})
			.nullish(),
	}),
	'servicePools.listClaim': z.looseObject({
		claims: z
			.array(
				z.looseObject({
					id: z.string().nullish(),
					status: z.string().nullish(),
					created_at: z.string().nullish(),
				}),
			)
			.nullish(),
		limit: numeric.nullish(),
		offset: numeric.nullish(),
		count: numeric.nullish(),
		has_next: z.boolean().nullish(),
	}),
	'quotas.reviewOrganizationCapacity': z.looseObject({
		has_capacity: z.boolean().nullish(),
	}),
	'quotas.getOrganizationQuotasUsage': z.looseObject({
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
	}),
	'regionalDeployments.listRegionalDeployments': z.looseObject({
		regional_deployments: z
			.array(
				z.looseObject({
					id: z.string().nullish(),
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
	}),
	'regionalDeployments.getRegionalDeployment': z.looseObject({
		regional_deployment: z
			.looseObject({
				id: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				scheduled_at: z.string().nullish(),
				allocated_at: z.string().nullish(),
				started_at: z.string().nullish(),
				succeeded_at: z.string().nullish(),
				terminated_at: z.string().nullish(),
				organization_id: z.string().nullish(),
				app_id: z.string().nullish(),
				service_id: z.string().nullish(),
				region: z.string().nullish(),
				parent_id: z.string().nullish(),
				child_id: z.string().nullish(),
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
				instance_snapshot_id: z.string().nullish(),
				version: z.string().nullish(),
				deployment_group: z.string().nullish(),
				deployment_id: z.string().nullish(),
			})
			.nullish(),
	}),
	'servicePools.listServicePools': z.looseObject({
		service_pools: z
			.array(
				z.looseObject({
					id: z.string().nullish(),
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
	}),
	'servicePools.createServicePool': z.looseObject({
		service_pool: z
			.looseObject({
				id: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				organization_id: z.string().nullish(),
				workspace_id: z.string().nullish(),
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
	}),
	'servicePools.getServicePool': z.looseObject({
		service_pool: z
			.looseObject({
				id: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				organization_id: z.string().nullish(),
				workspace_id: z.string().nullish(),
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
	}),
	'servicePools.deleteServicePool': z.record(z.string(), z.json()),
	'servicePools.updateServicePool': z.looseObject({
		service_pool: z
			.looseObject({
				id: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				organization_id: z.string().nullish(),
				workspace_id: z.string().nullish(),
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
	}),
	'services.listServices': z.looseObject({
		services: z
			.array(
				z.looseObject({
					id: z.string().nullish(),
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
	}),
	'services.createService': z.looseObject({
		service: z
			.looseObject({
				id: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				started_at: z.string().nullish(),
				succeeded_at: z.string().nullish(),
				paused_at: z.string().nullish(),
				resumed_at: z.string().nullish(),
				terminated_at: z.string().nullish(),
				name: z.string().nullish(),
				type: z.string().nullish(),
				organization_id: z.string().nullish(),
				project_id: z.string().nullish(),
				app_id: z.string().nullish(),
				status: z.string().nullish(),
				messages: z.array(z.string()).nullish(),
				version: z.string().nullish(),
				active_deployment_id: z.string().nullish(),
				latest_deployment_id: z.string().nullish(),
				last_provisioned_deployment_id: z.string().nullish(),
				state: z.looseObject({}).nullish(),
				life_cycle: z.looseObject({}).nullish(),
				service_account_id: z.string().nullish(),
			})
			.nullish(),
	}),
	'services.getService': z.looseObject({
		service: z
			.looseObject({
				id: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				started_at: z.string().nullish(),
				succeeded_at: z.string().nullish(),
				paused_at: z.string().nullish(),
				resumed_at: z.string().nullish(),
				terminated_at: z.string().nullish(),
				name: z.string().nullish(),
				type: z.string().nullish(),
				organization_id: z.string().nullish(),
				project_id: z.string().nullish(),
				app_id: z.string().nullish(),
				status: z.string().nullish(),
				messages: z.array(z.string()).nullish(),
				version: z.string().nullish(),
				active_deployment_id: z.string().nullish(),
				latest_deployment_id: z.string().nullish(),
				last_provisioned_deployment_id: z.string().nullish(),
				state: z.looseObject({}).nullish(),
				life_cycle: z.looseObject({}).nullish(),
				service_account_id: z.string().nullish(),
			})
			.nullish(),
	}),
	'services.deleteService': z.record(z.string(), z.json()),
	'services.updateService': z.looseObject({
		service: z
			.looseObject({
				id: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				started_at: z.string().nullish(),
				succeeded_at: z.string().nullish(),
				paused_at: z.string().nullish(),
				resumed_at: z.string().nullish(),
				terminated_at: z.string().nullish(),
				name: z.string().nullish(),
				type: z.string().nullish(),
				organization_id: z.string().nullish(),
				project_id: z.string().nullish(),
				app_id: z.string().nullish(),
				status: z.string().nullish(),
				messages: z.array(z.string()).nullish(),
				version: z.string().nullish(),
				active_deployment_id: z.string().nullish(),
				latest_deployment_id: z.string().nullish(),
				last_provisioned_deployment_id: z.string().nullish(),
				state: z.looseObject({}).nullish(),
				life_cycle: z.looseObject({}).nullish(),
				service_account_id: z.string().nullish(),
			})
			.nullish(),
	}),
	'services.updateService2': z.looseObject({
		service: z
			.looseObject({
				id: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				started_at: z.string().nullish(),
				succeeded_at: z.string().nullish(),
				paused_at: z.string().nullish(),
				resumed_at: z.string().nullish(),
				terminated_at: z.string().nullish(),
				name: z.string().nullish(),
				type: z.string().nullish(),
				organization_id: z.string().nullish(),
				project_id: z.string().nullish(),
				app_id: z.string().nullish(),
				status: z.string().nullish(),
				messages: z.array(z.string()).nullish(),
				version: z.string().nullish(),
				active_deployment_id: z.string().nullish(),
				latest_deployment_id: z.string().nullish(),
				last_provisioned_deployment_id: z.string().nullish(),
				state: z.looseObject({}).nullish(),
				life_cycle: z.looseObject({}).nullish(),
				service_account_id: z.string().nullish(),
			})
			.nullish(),
	}),
	'services.pauseService': z.record(z.string(), z.json()),
	'services.reDeploy': z.looseObject({
		deployment: z
			.looseObject({
				id: z.string().nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				allocated_at: z.string().nullish(),
				started_at: z.string().nullish(),
				succeeded_at: z.string().nullish(),
				terminated_at: z.string().nullish(),
				organization_id: z.string().nullish(),
				project_id: z.string().nullish(),
				app_id: z.string().nullish(),
				service_id: z.string().nullish(),
				parent_id: z.string().nullish(),
				child_id: z.string().nullish(),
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
				instance_snapshot_id: z.string().nullish(),
				created_by: z.string().nullish(),
			})
			.nullish(),
	}),
	'services.resumeService': z.record(z.string(), z.json()),
	'services.getServiceScaling': z.looseObject({
		scalings: z.array(z.looseObject({})).nullish(),
	}),
	'services.deleteServiceScaling': z.record(z.string(), z.json()),
	'services.updateServiceScaling': z.record(z.string(), z.json()),
	'snapshots.listSnapshots': z.looseObject({
		snapshots: z
			.array(
				z.looseObject({
					id: z.string().nullish(),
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
	}),
	'snapshots.createSnapshot': z.looseObject({
		snapshot: z
			.looseObject({
				id: z.string().nullish(),
				name: z.string().nullish(),
				size: numeric.nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				deleted_at: z.string().nullish(),
				organization_id: z.string().nullish(),
				parent_volume_id: z.string().nullish(),
				region: z.string().nullish(),
				status: z.string().nullish(),
				type: z.string().nullish(),
			})
			.nullish(),
	}),
	'snapshots.getSnapshot': z.looseObject({
		snapshot: z
			.looseObject({
				id: z.string().nullish(),
				name: z.string().nullish(),
				size: numeric.nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				deleted_at: z.string().nullish(),
				organization_id: z.string().nullish(),
				parent_volume_id: z.string().nullish(),
				region: z.string().nullish(),
				status: z.string().nullish(),
				type: z.string().nullish(),
			})
			.nullish(),
	}),
	'snapshots.deleteSnapshot': z.looseObject({
		snapshot: z
			.looseObject({
				id: z.string().nullish(),
				name: z.string().nullish(),
				size: numeric.nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				deleted_at: z.string().nullish(),
				organization_id: z.string().nullish(),
				parent_volume_id: z.string().nullish(),
				region: z.string().nullish(),
				status: z.string().nullish(),
				type: z.string().nullish(),
			})
			.nullish(),
	}),
	'snapshots.updateSnapshot': z.looseObject({
		snapshot: z
			.looseObject({
				id: z.string().nullish(),
				name: z.string().nullish(),
				size: numeric.nullish(),
				created_at: z.string().nullish(),
				updated_at: z.string().nullish(),
				deleted_at: z.string().nullish(),
				organization_id: z.string().nullish(),
				parent_volume_id: z.string().nullish(),
				region: z.string().nullish(),
				status: z.string().nullish(),
				type: z.string().nullish(),
			})
			.nullish(),
	}),
	'usages.getOrganizationUsage': z.looseObject({
		usage: z
			.looseObject({
				organization_id: z.string().nullish(),
				periods: z.record(z.string(), z.json()).nullish(),
			})
			.nullish(),
	}),
	'usages.getOrganizationUsageDetails': z.looseObject({
		usage_details: z
			.array(z.looseObject({ region: z.string().nullish() }))
			.nullish(),
		database_details: z.array(z.looseObject({})).nullish(),
		limit: numeric.nullish(),
		offset: numeric.nullish(),
		count: numeric.nullish(),
		order: z.string().nullish(),
	}),
};
