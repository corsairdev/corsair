// https://docs.confluent.io/cloud/current/openapi.yaml
import { z } from 'zod';

// Schemas follow the published JSON models. Open properties hold vendor extensions and customer-defined maps.
const pathId = z.union([
	z
		.string()
		.min(1)
		.refine((v) => !/^(?:\.|\.\.)$|[\\/\u0000-\u001f\u007f]/.test(v)),
	z.number().int(),
]);
const numeric = z.union([
	z.number(),
	z.string().regex(/^-?\d+(?:\.\d+)?(?:e[+-]?\d+)?$/i),
]);
const identifier = z.union([z.string(), z.number()]);
const stringId = identifier.transform(String);

// Connector plugins supply their own flat configuration keys. Never resubmit Confluent's masked values.
const connectorSettings = z
	.record(z.string(), z.json())
	.refine(
		(v) =>
			!Object.values(v).some(
				(x) => typeof x === 'string' && /^\*{4,}$/.test(x),
			),
		'Replace masked credentials before saving.',
	);
const offsetRows = z.array(
	z.looseObject({
		partition: z.record(z.string(), z.json()),
		offset: z.record(z.string(), z.json()).nullable().optional(),
	}),
);

const quotaRef = z.strictObject({ id: z.string().min(1) });
const byteRate = z.union([
	z.string().regex(/^\d+$/),
	z.number().int().nonnegative().transform(String),
]);
const createQuota = z.strictObject({
	spec: z.strictObject({
		display_name: z.string().min(1),
		description: z.string().optional(),
		throughput: z
			.strictObject({
				ingress_byte_rate: byteRate.optional(),
				egress_byte_rate: byteRate.optional(),
			})
			.refine(
				(v) =>
					v.ingress_byte_rate !== undefined || v.egress_byte_rate !== undefined,
			),
		cluster: quotaRef,
		principals: z.array(quotaRef).min(1),
		environment: quotaRef,
	}),
});
const offsetRequest = z.looseObject({
	id: z.string(),
	name: z.string(),
	type: z.string(),
	requested_at: z.string(),
	offsets: offsetRows.nullish(),
});
export const confluentEndpointInputSchemas = {
	'apiKeys.list': z.lazy(() =>
		z.strictObject({
			'spec.owner': z.string().optional(),
			'spec.resource': z.string().optional(),
			show_expired: z.boolean().optional(),
			page_size: z.number().int().optional(),
			page_token: z.string().optional(),
		}),
	),
	'apiKeys.get': z.lazy(() => z.strictObject({ id: pathId })),
	'apiKeys.update': z.lazy(() =>
		z.strictObject({
			id: pathId,
			body: z.strictObject({
				spec: z
					.strictObject({
						display_name: z.string().min(1).optional(),
						description: z.string().optional(),
					})
					.refine((value) =>
						Object.keys(value).some((k) => k !== 'environment'),
					),
			}),
		}),
	),
	'apiKeys.delete': z.lazy(() => z.strictObject({ id: pathId })),
	'apiKeyOrgSettings.get': z.lazy(() => z.strictObject({})),
	'apiKeyOrgSettings.update': z.lazy(() =>
		z.strictObject({
			body: z.strictObject({
				spec: z
					.strictObject({
						max_expiration_days: z.number().int().optional(),
						retention_days: z.number().int().optional(),
					})
					.optional(),
			}),
		}),
	),
	'environments.list': z.lazy(() =>
		z.strictObject({
			page_size: z.number().int().optional(),
			page_token: z.string().optional(),
		}),
	),
	'environments.get': z.lazy(() => z.strictObject({ id: pathId })),
	'environments.update': z.lazy(() =>
		z.strictObject({
			id: pathId,
			body: z.strictObject({
				display_name: z.string().optional(),
				stream_governance_config: z
					.strictObject({ package: z.string() })
					.optional(),
			}),
		}),
	),
	'environments.delete': z.lazy(() => z.strictObject({ id: pathId })),
	'organizations.list': z.lazy(() =>
		z.strictObject({
			page_size: z.number().int().optional(),
			page_token: z.string().optional(),
		}),
	),
	'organizations.get': z.lazy(() => z.strictObject({ id: pathId })),
	'organizations.update': z.lazy(() =>
		z.strictObject({
			id: pathId,
			body: z.strictObject({
				display_name: z.string().optional(),
				jit_enabled: z.boolean().optional(),
				scim_enabled: z.boolean().optional(),
			}),
		}),
	),
	'users.list': z.lazy(() =>
		z.strictObject({
			page_size: z.number().int().optional(),
			page_token: z.string().optional(),
		}),
	),
	'users.get': z.lazy(() => z.strictObject({ id: pathId })),
	'users.update': z.lazy(() =>
		z.strictObject({
			id: pathId,
			body: z
				.strictObject({ full_name: z.string().min(1).optional() })
				.refine((value) => Object.keys(value).some((k) => k !== 'environment')),
		}),
	),
	'users.delete': z.lazy(() => z.strictObject({ id: pathId })),
	'iamUsers.update': z.lazy(() =>
		z.strictObject({
			id: pathId,
			body: z.strictObject({ auth_type: z.string().optional() }),
		}),
	),
	'serviceAccounts.list': z.lazy(() =>
		z.strictObject({
			display_name: z.array(z.string()).optional(),
			page_size: z.number().int().optional(),
			page_token: z.string().optional(),
		}),
	),
	'serviceAccounts.create': z.lazy(() =>
		z.strictObject({
			assigned_resource_owner: z.string().optional(),
			body: z.strictObject({
				display_name: z.string(),
				description: z.string().optional(),
			}),
		}),
	),
	'serviceAccounts.get': z.lazy(() => z.strictObject({ id: pathId })),
	'serviceAccounts.update': z.lazy(() =>
		z.strictObject({
			id: pathId,
			body: z.strictObject({
				display_name: z.string().optional(),
				description: z.string().optional(),
			}),
		}),
	),
	'serviceAccounts.delete': z.lazy(() => z.strictObject({ id: pathId })),
	'invitations.list': z.lazy(() =>
		z.strictObject({
			email: z.string().optional(),
			status: z.string().optional(),
			user: z.string().optional(),
			creator: z.string().optional(),
			page_size: z.number().int().optional(),
			page_token: z.string().optional(),
		}),
	),
	'invitations.create': z.lazy(() =>
		z.strictObject({
			body: z.strictObject({
				email: z.string(),
				auth_type: z.string().optional(),
			}),
		}),
	),
	'invitations.get': z.lazy(() => z.strictObject({ id: pathId })),
	'invitations.delete': z.lazy(() => z.strictObject({ id: pathId })),
	'ipGroups.list': z.lazy(() =>
		z.strictObject({
			page_size: z.number().int().optional(),
			page_token: z.string().optional(),
		}),
	),
	'ipGroups.create': z.lazy(() =>
		z.strictObject({
			body: z.strictObject({
				group_name: z.string(),
				cidr_blocks: z.array(z.string()),
			}),
		}),
	),
	'ipGroups.get': z.lazy(() => z.strictObject({ id: pathId })),
	'ipGroups.update': z.lazy(() =>
		z.strictObject({
			id: pathId,
			body: z.strictObject({
				group_name: z.string().optional(),
				cidr_blocks: z.array(z.string()).optional(),
			}),
		}),
	),
	'ipGroups.delete': z.lazy(() => z.strictObject({ id: pathId })),
	'ipFilters.list': z.lazy(() =>
		z.strictObject({
			resource_scope: z.string().optional(),
			include_parent_scopes: z.string().optional(),
			page_size: z.number().int().optional(),
			page_token: z.string().optional(),
		}),
	),
	'ipFilters.create': z.lazy(() =>
		z.strictObject({
			body: z.strictObject({
				filter_name: z.string(),
				resource_group: z.string(),
				resource_scope: z.string().optional(),
				operation_groups: z.array(z.string()).optional(),
				ip_groups: z.array(z.strictObject({ id: stringId })),
			}),
		}),
	),
	'ipFilters.get': z.lazy(() => z.strictObject({ id: pathId })),
	'ipFilters.update': z.lazy(() =>
		z.strictObject({
			id: pathId,
			body: z.strictObject({
				filter_name: z.string().optional(),
				resource_group: z.string().optional(),
				resource_scope: z.string().optional(),
				operation_groups: z.array(z.string()).optional(),
				ip_groups: z.array(z.strictObject({ id: stringId })).optional(),
			}),
		}),
	),
	'ipFilters.delete': z.lazy(() => z.strictObject({ id: pathId })),
	'ipFilterSummaries.get': z.lazy(() => z.strictObject({ scope: z.string() })),
	'roleBindings.list': z.lazy(() =>
		z.strictObject({
			principal: z.string().optional(),
			role_name: z.string().optional(),
			crn_pattern: z.string(),
			page_size: z.number().int().optional(),
			page_token: z.string().optional(),
		}),
	),
	'roleBindings.create': z.lazy(() =>
		z.strictObject({
			body: z.strictObject({
				principal: z.string(),
				role_name: z.string(),
				crn_pattern: z.string(),
			}),
		}),
	),
	'roleBindings.get': z.lazy(() => z.strictObject({ id: pathId })),
	'roleBindings.delete': z.lazy(() => z.strictObject({ id: pathId })),
	'subscriptions.list': z.lazy(() =>
		z.strictObject({
			page_size: z.number().int().optional(),
			page_token: z.string().optional(),
		}),
	),
	'subscriptions.create': z.lazy(() =>
		z.strictObject({
			body: z.strictObject({
				current_state: z.string().optional(),
				notification_type: z.strictObject({ id: stringId }),
				integrations: z.array(z.strictObject({ id: stringId })),
			}),
		}),
	),
	'subscriptions.get': z.lazy(() => z.strictObject({ id: pathId })),
	'subscriptions.update': z.lazy(() =>
		z.strictObject({
			id: pathId,
			body: z.strictObject({
				current_state: z.string().optional(),
				notification_type: z.strictObject({ id: stringId }).optional(),
				integrations: z.array(z.strictObject({ id: stringId })).optional(),
			}),
		}),
	),
	'subscriptions.delete': z.lazy(() => z.strictObject({ id: pathId })),
	'integrations.delete': z.lazy(() => z.strictObject({ id: pathId })),
	'notificationTypes.get': z.lazy(() => z.strictObject({ id: pathId })),
	'notificationTypes.list': z.lazy(() =>
		z.strictObject({
			resource_type: z.string().optional(),
			page_size: z.number().int().optional(),
			page_token: z.string().optional(),
		}),
	),
	'resourcePreferences.create': z.lazy(() =>
		z.strictObject({
			body: z.strictObject({
				resource: z.string(),
				resource_type: z.string(),
				current_state: z.string().optional(),
			}),
		}),
	),
	'resourcePreferences.get': z.lazy(() => z.strictObject({ id: pathId })),
	'resourcePreferences.update': z.lazy(() =>
		z.strictObject({
			id: pathId,
			body: z.strictObject({
				resource: z.string().optional(),
				resource_type: z.string().optional(),
				current_state: z.string().optional(),
			}),
		}),
	),
	'resourcePreferences.delete': z.lazy(() => z.strictObject({ id: pathId })),
	'notificationsResourcePreferences.get': z.lazy(() =>
		z.strictObject({
			resource: z.string(),
			resource_type: z.string(),
			page_size: z.number().int().optional(),
			page_token: z.string().optional(),
		}),
	),
	'resourceSubscriptions.create': z.lazy(() =>
		z.strictObject({
			body: z.strictObject({
				resource: z.string(),
				resource_type: z.string(),
				current_state: z.string().optional(),
				notification_type: z.strictObject({ id: stringId }),
				integrations: z.array(z.strictObject({ id: stringId })),
			}),
		}),
	),
	'resourceSubscriptions.get': z.lazy(() => z.strictObject({ id: pathId })),
	'resourceSubscriptions.update': z.lazy(() =>
		z.strictObject({
			id: pathId,
			body: z.strictObject({
				resource: z.string().optional(),
				resource_type: z.string().optional(),
				current_state: z.string().optional(),
				notification_type: z.strictObject({ id: stringId }).optional(),
				integrations: z.array(z.strictObject({ id: stringId })).optional(),
			}),
		}),
	),
	'resourceSubscriptions.delete': z.lazy(() => z.strictObject({ id: pathId })),
	'resourceSubscriptions.list': z.lazy(() =>
		z.strictObject({
			resource: z.string(),
			resource_type: z.string(),
			page_size: z.number().int().optional(),
			page_token: z.string().optional(),
		}),
	),
	'clusters.list': z.lazy(() =>
		z.strictObject({
			environment: z.string(),
			'spec.network': z.array(z.string()).optional(),
			page_size: z.number().int().optional(),
			page_token: z.string().optional(),
		}),
	),
	'clusters.create': z.lazy(() =>
		z.strictObject({
			body: z.strictObject({
				spec: z.strictObject({
					display_name: z.string(),
					availability: z.string(),
					cloud: z.string(),
					region: z.string(),
					config: z.union([
						z.looseObject({
							kind: z.enum(['Basic']),
							max_ecku: z.number().int().optional(),
						}),
						z.looseObject({
							kind: z.enum(['Standard']),
							max_ecku: z.number().int().optional(),
						}),
						z.looseObject({
							kind: z.enum(['Dedicated']),
							cku: z.number().int(),
							encryption_key: z.string().optional(),
							zones: z.array(z.string()).optional(),
							release_priority: z.string().optional(),
						}),
						z.looseObject({
							kind: z.enum(['Enterprise']),
							max_ecku: z.number().int().optional(),
						}),
						z.looseObject({
							kind: z.enum(['Freight']),
							max_ecku: z.number().int().optional(),
						}),
					]),
					deletion_protection: z.boolean().optional(),
					environment: z.strictObject({
						id: stringId,
						environment: z.string().optional(),
					}),
					network: z
						.strictObject({ id: stringId, environment: z.string().optional() })
						.optional(),
					byok: z.strictObject({ id: stringId }).optional(),
				}),
			}),
		}),
	),
	'clusters.get': z.lazy(() =>
		z.strictObject({ id: pathId, environment: z.string() }),
	),
	'clusters.update': z.lazy(() =>
		z.strictObject({
			id: pathId,
			body: z.strictObject({
				spec: z.strictObject({
					display_name: z.string().optional(),
					availability: z.string().optional(),
					cloud: z.string().optional(),
					region: z.string().optional(),
					config: z
						.union([
							z.looseObject({
								kind: z.enum(['Basic']),
								max_ecku: z.number().int().optional(),
							}),
							z.looseObject({
								kind: z.enum(['Standard']),
								max_ecku: z.number().int().optional(),
							}),
							z.looseObject({
								kind: z.enum(['Dedicated']),
								cku: z.number().int(),
								encryption_key: z.string().optional(),
								zones: z.array(z.string()).optional(),
								release_priority: z.string().optional(),
							}),
							z.looseObject({
								kind: z.enum(['Enterprise']),
								max_ecku: z.number().int().optional(),
							}),
							z.looseObject({
								kind: z.enum(['Freight']),
								max_ecku: z.number().int().optional(),
							}),
						])
						.optional(),
					deletion_protection: z.boolean().optional(),
					environment: z.strictObject({
						id: stringId,
						environment: z.string().optional(),
					}),
					network: z
						.strictObject({ id: stringId, environment: z.string().optional() })
						.optional(),
					byok: z.strictObject({ id: stringId }).optional(),
				}),
			}),
		}),
	),
	'clusters.delete': z.lazy(() =>
		z.strictObject({ id: pathId, environment: z.string() }),
	),
	'ksqlClusters.list': z.lazy(() =>
		z.strictObject({
			environment: z.string(),
			page_size: z.number().int().optional(),
			page_token: z.string().optional(),
		}),
	),
	'ksqlClusters.create': z.lazy(() =>
		z.strictObject({
			body: z.strictObject({
				spec: z.strictObject({
					display_name: z.string(),
					use_detailed_processing_log: z.boolean().optional(),
					csu: z.number().int(),
					kafka_cluster: z.strictObject({
						id: stringId,
						environment: z.string().optional(),
					}),
					credential_identity: z.strictObject({ id: stringId }),
					environment: z.strictObject({ id: stringId }),
				}),
			}),
		}),
	),
	'ksqlClusters.get': z.lazy(() =>
		z.strictObject({ id: pathId, environment: z.string() }),
	),
	'ksqlClusters.delete': z.lazy(() =>
		z.strictObject({ id: pathId, environment: z.string() }),
	),
	'connectArtifacts.list': z.lazy(() =>
		z.strictObject({
			'spec.cloud': z.string(),
			environment: z.string(),
			page_size: z.number().int().optional(),
			page_token: z.string().optional(),
		}),
	),
	'connectArtifacts.get': z.lazy(() =>
		z.strictObject({
			id: pathId,
			'spec.cloud': z.string(),
			environment: z.string(),
		}),
	),
	'connectArtifacts.delete': z.lazy(() =>
		z.strictObject({
			id: pathId,
			'spec.cloud': z.string(),
			environment: z.string(),
		}),
	),
	'appliedQuotas.list': z.lazy(() =>
		z.strictObject({
			scope: z.string(),
			environment: z.string().optional(),
			network: z.string().optional(),
			kafka_cluster: z.string().optional(),
			id: stringId.optional(),
			page_size: z.number().int().optional(),
			page_token: z.string().optional(),
		}),
	),
	'appliedQuotas.get': z.lazy(() =>
		z.strictObject({
			id: pathId,
			environment: z.string().optional(),
			network: z.string().optional(),
			kafka_cluster: z.string().optional(),
		}),
	),
	'scopes.list': z.lazy(() =>
		z.strictObject({
			page_size: z.number().int().optional(),
			page_token: z.string().optional(),
		}),
	),
	'scopes.get': z.lazy(() => z.strictObject({ id: pathId })),
	'schemaRegistryClusters.list': z.lazy(() =>
		z.strictObject({
			environment: z.string(),
			page_size: z.number().int().optional(),
			page_token: z.string().optional(),
		}),
	),
	'schemaRegistryClusters.get': z.lazy(() =>
		z.strictObject({ id: pathId, environment: z.string() }),
	),
	'optIns.get': z.lazy(() => z.strictObject({})),
	'optIns.update': z.lazy(() =>
		z.strictObject({
			body: z.strictObject({ stream_share_enabled: z.boolean().optional() }),
		}),
	),
	'networks.list': z.lazy(() =>
		z.strictObject({
			'spec.display_name': z.array(z.string()).optional(),
			'spec.cloud': z.array(z.string()).optional(),
			'spec.region': z.array(z.string()).optional(),
			'spec.connection_types': z.array(z.string()).optional(),
			'spec.cidr': z.array(z.string()).optional(),
			'status.phase': z.array(z.string()).optional(),
			environment: z.string(),
			page_size: z.number().int().optional(),
			page_token: z.string().optional(),
		}),
	),
	'networks.create': z.lazy(() =>
		z.strictObject({
			body: z.strictObject({
				spec: z.strictObject({
					display_name: z.string().optional(),
					cloud: z.string(),
					region: z.string(),
					connection_types: z.array(z.string()),
					cidr: z.string().optional(),
					zones: z.array(z.string()).optional(),
					zones_info: z
						.array(
							z.strictObject({
								zone_id: stringId.optional(),
								cidr: z.string().optional(),
							}),
						)
						.optional(),
					dns_config: z.strictObject({ resolution: z.string() }).optional(),
					reserved_cidr: z.string().optional(),
					environment: z.strictObject({
						id: stringId,
						environment: z.string().optional(),
					}),
				}),
			}),
		}),
	),
	'networks.get': z.lazy(() =>
		z.strictObject({ id: pathId, environment: z.string() }),
	),
	'networks.update': z.lazy(() =>
		z.strictObject({
			id: pathId,
			body: z.strictObject({
				spec: z
					.strictObject({
						display_name: z.string().min(1).optional(),
						environment: z.strictObject({ id: stringId }),
					})
					.refine((value) =>
						Object.keys(value).some((k) => k !== 'environment'),
					),
			}),
		}),
	),
	'networks.delete': z.lazy(() =>
		z.strictObject({ id: pathId, environment: z.string() }),
	),
	'peerings.list': z.lazy(() =>
		z.strictObject({
			'spec.display_name': z.array(z.string()).optional(),
			'status.phase': z.array(z.string()).optional(),
			environment: z.string(),
			'spec.network': z.array(z.string()).optional(),
			page_size: z.number().int().optional(),
			page_token: z.string().optional(),
		}),
	),
	'peerings.create': z.lazy(() =>
		z.strictObject({
			body: z.strictObject({
				spec: z.strictObject({
					display_name: z.string().optional(),
					cloud: z.union([
						z.looseObject({
							kind: z.enum(['AwsPeering']),
							account: z.string(),
							vpc: z.string(),
							routes: z.array(z.string()),
							customer_region: z.string(),
						}),
						z.looseObject({
							kind: z.enum(['GcpPeering']),
							project: z.string(),
							vpc_network: z.string(),
							import_custom_routes: z.boolean().optional(),
						}),
						z.looseObject({
							kind: z.enum(['AzurePeering']),
							tenant: z.string(),
							vnet: z.string(),
							customer_region: z.string(),
						}),
					]),
					environment: z.strictObject({
						id: stringId,
						environment: z.string().optional(),
					}),
					network: z.strictObject({
						id: stringId,
						environment: z.string().optional(),
					}),
				}),
			}),
		}),
	),
	'peerings.get': z.lazy(() =>
		z.strictObject({ id: pathId, environment: z.string() }),
	),
	'peerings.update': z.lazy(() =>
		z.strictObject({
			id: pathId,
			body: z.strictObject({
				spec: z
					.strictObject({
						display_name: z.string().min(1).optional(),
						environment: z.strictObject({ id: stringId }),
					})
					.refine((value) =>
						Object.keys(value).some((k) => k !== 'environment'),
					),
			}),
		}),
	),
	'peerings.delete': z.lazy(() =>
		z.strictObject({ id: pathId, environment: z.string() }),
	),
	'transitGatewayAttachments.list': z.lazy(() =>
		z.strictObject({
			'spec.display_name': z.array(z.string()).optional(),
			'status.phase': z.array(z.string()).optional(),
			environment: z.string(),
			'spec.network': z.array(z.string()).optional(),
			page_size: z.number().int().optional(),
			page_token: z.string().optional(),
		}),
	),
	'transitGatewayAttachments.create': z.lazy(() =>
		z.strictObject({
			body: z.strictObject({
				spec: z.strictObject({
					display_name: z.string().optional(),
					cloud: z.looseObject({
						kind: z.enum(['AwsTransitGatewayAttachment']),
						ram_share_arn: z.string(),
						transit_gateway_id: stringId,
						routes: z.array(z.string()),
					}),
					environment: z.strictObject({
						id: stringId,
						environment: z.string().optional(),
					}),
					network: z.strictObject({
						id: stringId,
						environment: z.string().optional(),
					}),
				}),
			}),
		}),
	),
	'transitGatewayAttachments.get': z.lazy(() =>
		z.strictObject({ id: pathId, environment: z.string() }),
	),
	'transitGatewayAttachments.update': z.lazy(() =>
		z.strictObject({
			id: pathId,
			body: z.strictObject({
				spec: z
					.strictObject({
						display_name: z.string().min(1).optional(),
						environment: z.strictObject({ id: stringId }),
					})
					.refine((value) =>
						Object.keys(value).some((k) => k !== 'environment'),
					),
			}),
		}),
	),
	'transitGatewayAttachments.delete': z.lazy(() =>
		z.strictObject({ id: pathId, environment: z.string() }),
	),
	'privateLinkAccesses.list': z.lazy(() =>
		z.strictObject({
			'spec.display_name': z.array(z.string()).optional(),
			'status.phase': z.array(z.string()).optional(),
			environment: z.string(),
			'spec.network': z.array(z.string()).optional(),
			page_size: z.number().int().optional(),
			page_token: z.string().optional(),
		}),
	),
	'privateLinkAccesses.create': z.lazy(() =>
		z.strictObject({
			body: z.strictObject({
				spec: z.strictObject({
					display_name: z.string().optional(),
					cloud: z.union([
						z.looseObject({
							kind: z.enum(['AwsPrivateLinkAccess']),
							account: z.string(),
						}),
						z.looseObject({
							kind: z.enum(['AzurePrivateLinkAccess']),
							subscription: z.string(),
						}),
						z.looseObject({
							kind: z.enum(['GcpPrivateServiceConnectAccess']),
							project: z.string(),
						}),
					]),
					environment: z.strictObject({
						id: stringId,
						environment: z.string().optional(),
					}),
					network: z.strictObject({
						id: stringId,
						environment: z.string().optional(),
					}),
				}),
			}),
		}),
	),
	'privateLinkAccesses.get': z.lazy(() =>
		z.strictObject({ id: pathId, environment: z.string() }),
	),
	'privateLinkAccesses.update': z.lazy(() =>
		z.strictObject({
			id: pathId,
			body: z.strictObject({
				spec: z
					.strictObject({
						display_name: z.string().min(1).optional(),
						environment: z.strictObject({ id: stringId }),
					})
					.refine((value) =>
						Object.keys(value).some((k) => k !== 'environment'),
					),
			}),
		}),
	),
	'privateLinkAccesses.delete': z.lazy(() =>
		z.strictObject({ id: pathId, environment: z.string() }),
	),
	'networkLinkServices.list': z.lazy(() =>
		z.strictObject({
			'spec.display_name': z.array(z.string()).optional(),
			'status.phase': z.array(z.string()).optional(),
			environment: z.string(),
			'spec.network': z.array(z.string()).optional(),
			page_size: z.number().int().optional(),
			page_token: z.string().optional(),
		}),
	),
	'networkLinkServices.create': z.lazy(() =>
		z.strictObject({
			body: z.strictObject({
				spec: z.strictObject({
					display_name: z.string().optional(),
					description: z.string().optional(),
					accept: z
						.strictObject({
							environments: z.array(z.string()).optional(),
							networks: z.array(z.string()).optional(),
						})
						.optional(),
					environment: z.strictObject({ id: stringId }),
					network: z.strictObject({
						id: stringId,
						environment: z.string().optional(),
					}),
				}),
			}),
		}),
	),
	'networkLinkServices.get': z.lazy(() =>
		z.strictObject({ id: pathId, environment: z.string() }),
	),
	'networkLinkServices.update': z.lazy(() =>
		z.strictObject({
			id: pathId,
			body: z.strictObject({
				spec: z.strictObject({
					display_name: z.string().optional(),
					description: z.string().optional(),
					accept: z
						.strictObject({
							environments: z.array(z.string()).optional(),
							networks: z.array(z.string()).optional(),
						})
						.optional(),
					environment: z.strictObject({ id: stringId }),
					network: z
						.strictObject({ id: stringId, environment: z.string().optional() })
						.optional(),
				}),
			}),
		}),
	),
	'networkLinkServices.delete': z.lazy(() =>
		z.strictObject({ id: pathId, environment: z.string() }),
	),
	'networkLinkEndpoints.list': z.lazy(() =>
		z.strictObject({
			'spec.display_name': z.array(z.string()).optional(),
			'status.phase': z.array(z.string()).optional(),
			environment: z.string(),
			'spec.network': z.array(z.string()).optional(),
			'spec.network_link_service': z.array(z.string()).optional(),
			page_size: z.number().int().optional(),
			page_token: z.string().optional(),
		}),
	),
	'networkLinkEndpoints.create': z.lazy(() =>
		z.strictObject({
			body: z.strictObject({
				spec: z.strictObject({
					display_name: z.string().optional(),
					description: z.string().optional(),
					environment: z.strictObject({ id: stringId }),
					network: z.strictObject({
						id: stringId,
						environment: z.string().optional(),
					}),
					network_link_service: z.strictObject({
						id: stringId,
						environment: z.string().optional(),
					}),
				}),
			}),
		}),
	),
	'networkLinkEndpoints.get': z.lazy(() =>
		z.strictObject({ id: pathId, environment: z.string() }),
	),
	'networkLinkEndpoints.update': z.lazy(() =>
		z.strictObject({
			id: pathId,
			body: z.strictObject({
				spec: z
					.strictObject({
						display_name: z.string().min(1).optional(),
						description: z.string().optional(),
						environment: z.strictObject({ id: stringId }),
					})
					.refine((value) =>
						Object.keys(value).some((k) => k !== 'environment'),
					),
			}),
		}),
	),
	'networkLinkEndpoints.delete': z.lazy(() =>
		z.strictObject({ id: pathId, environment: z.string() }),
	),
	'networkLinkServiceAssociations.list': z.lazy(() =>
		z.strictObject({
			'status.phase': z.array(z.string()).optional(),
			'spec.network_link_service': z.string(),
			environment: z.string(),
			page_size: z.number().int().optional(),
			page_token: z.string().optional(),
		}),
	),
	'networkLinkServiceAssociations.get': z.lazy(() =>
		z.strictObject({
			id: pathId,
			'spec.network_link_service': z.string(),
			environment: z.string(),
		}),
	),
	'ipAddresses.list': z.lazy(() =>
		z.strictObject({
			cloud: z.array(z.string()).optional(),
			region: z.array(z.string()).optional(),
			services: z.array(z.string()).optional(),
			address_type: z.array(z.string()).optional(),
			page_size: z.number().int().optional(),
			page_token: z.string().optional(),
		}),
	),
	'privateLinkAttachments.list': z.lazy(() =>
		z.strictObject({
			'spec.display_name': z.array(z.string()).optional(),
			'spec.cloud': z.array(z.string()).optional(),
			'spec.region': z.array(z.string()).optional(),
			'status.phase': z.array(z.string()).optional(),
			environment: z.string(),
			page_size: z.number().int().optional(),
			page_token: z.string().optional(),
		}),
	),
	'privateLinkAttachments.create': z.lazy(() =>
		z.strictObject({
			body: z.strictObject({
				spec: z.strictObject({
					display_name: z.string().optional(),
					cloud: z.string(),
					region: z.string(),
					environment: z.strictObject({
						id: stringId,
						environment: z.string().optional(),
					}),
				}),
			}),
		}),
	),
	'privateLinkAttachments.get': z.lazy(() =>
		z.strictObject({ id: pathId, environment: z.string() }),
	),
	'privateLinkAttachments.update': z.lazy(() =>
		z.strictObject({
			id: pathId,
			body: z.strictObject({
				spec: z
					.strictObject({
						display_name: z.string().min(1).optional(),
						environment: z.strictObject({ id: stringId }),
					})
					.refine((value) =>
						Object.keys(value).some((k) => k !== 'environment'),
					),
			}),
		}),
	),
	'privateLinkAttachments.delete': z.lazy(() =>
		z.strictObject({ id: pathId, environment: z.string() }),
	),
	'privateLinkAttachmentConnections.list': z.lazy(() =>
		z.strictObject({
			environment: z.string(),
			'spec.private_link_attachment': z.string().optional(),
			page_size: z.number().int().optional(),
			page_token: z.string().optional(),
		}),
	),
	'privateLinkAttachmentConnections.create': z.lazy(() =>
		z.strictObject({
			body: z.strictObject({
				spec: z.strictObject({
					display_name: z.string().optional(),
					cloud: z.union([
						z.looseObject({
							kind: z.enum(['AwsPrivateLinkAttachmentConnection']),
							vpc_endpoint_id: stringId,
						}),
						z.looseObject({
							kind: z.enum(['AzurePrivateLinkAttachmentConnection']),
							private_endpoint_resource_id: stringId,
						}),
						z.looseObject({
							kind: z.enum(['GcpPrivateLinkAttachmentConnection']),
							private_service_connect_connection_id: stringId,
						}),
					]),
					environment: z.strictObject({
						id: stringId,
						environment: z.string().optional(),
					}),
					private_link_attachment: z.strictObject({
						id: stringId,
						environment: z.string().optional(),
					}),
				}),
			}),
		}),
	),
	'privateLinkAttachmentConnections.get': z.lazy(() =>
		z.strictObject({ id: pathId, environment: z.string() }),
	),
	'privateLinkAttachmentConnections.update': z.lazy(() =>
		z.strictObject({
			id: pathId,
			body: z.strictObject({
				spec: z
					.strictObject({
						display_name: z.string().min(1).optional(),
						environment: z.strictObject({ id: stringId }),
					})
					.refine((value) =>
						Object.keys(value).some((k) => k !== 'environment'),
					),
			}),
		}),
	),
	'privateLinkAttachmentConnections.delete': z.lazy(() =>
		z.strictObject({ id: pathId, environment: z.string() }),
	),
	'identityProviders.list': z.lazy(() =>
		z.strictObject({
			page_size: z.number().int().optional(),
			page_token: z.string().optional(),
		}),
	),
	'identityProviders.create': z.lazy(() =>
		z.strictObject({
			body: z.strictObject({
				display_name: z.string(),
				description: z.string(),
				identity_claim: z.string().optional(),
				issuer: z.string(),
				jwks_uri: z.string(),
			}),
		}),
	),
	'identityProviders.get': z.lazy(() => z.strictObject({ id: pathId })),
	'identityProviders.update': z.lazy(() =>
		z.strictObject({
			id: pathId,
			body: z.strictObject({
				display_name: z.string().optional(),
				description: z.string().optional(),
				identity_claim: z.string().optional(),
				issuer: z.string().optional(),
				jwks_uri: z.string().optional(),
			}),
		}),
	),
	'identityProviders.delete': z.lazy(() => z.strictObject({ id: pathId })),
	'jwks.refreshJsonWebKeySet': z.lazy(() =>
		z.strictObject({
			provider_id: pathId,
			body: z.strictObject({
				spec: z.strictObject({ jwks_status: z.string().optional() }).optional(),
			}),
		}),
	),
	'identityPools.list': z.lazy(() =>
		z.strictObject({
			provider_id: pathId,
			page_size: z.number().int().optional(),
			page_token: z.string().optional(),
		}),
	),
	'identityPools.create': z.lazy(() =>
		z.strictObject({
			provider_id: pathId,
			assigned_resource_owner: z.string().optional(),
			body: z.strictObject({
				display_name: z.string(),
				description: z.string(),
				identity_claim: z.string(),
				filter: z.string(),
			}),
		}),
	),
	'identityPools.get': z.lazy(() =>
		z.strictObject({ provider_id: pathId, id: pathId }),
	),
	'identityPools.update': z.lazy(() =>
		z.strictObject({
			provider_id: pathId,
			id: pathId,
			body: z.strictObject({
				display_name: z.string().optional(),
				description: z.string().optional(),
				identity_claim: z.string().optional(),
				filter: z.string().optional(),
			}),
		}),
	),
	'identityPools.delete': z.lazy(() =>
		z.strictObject({ provider_id: pathId, id: pathId }),
	),
	'clientQuotas.list': z.lazy(() =>
		z.strictObject({
			'spec.cluster': z.string(),
			environment: z.string(),
			page_size: z.number().int().optional(),
			page_token: z.string().optional(),
		}),
	),
	'clientQuotas.create': z.lazy(() => z.strictObject({ body: createQuota })),
	'clientQuotas.get': z.lazy(() => z.strictObject({ id: pathId })),
	'clientQuotas.update': z.lazy(() =>
		z.strictObject({
			id: pathId,
			body: z.strictObject({
				spec: z.strictObject({
					display_name: z.string().optional(),
					description: z.string().optional(),
					throughput: z
						.strictObject({
							ingress_byte_rate: z.string(),
							egress_byte_rate: z.string(),
						})
						.optional(),
					cluster: z
						.strictObject({ id: stringId, environment: z.string().optional() })
						.optional(),
					principals: z.array(z.strictObject({ id: stringId })).optional(),
					environment: z.strictObject({ id: stringId }),
				}),
			}),
		}),
	),
	'clientQuotas.delete': z.lazy(() => z.strictObject({ id: pathId })),
	'keys.list': z.lazy(() =>
		z.strictObject({
			display_name: z.string().optional(),
			provider: z.string().optional(),
			state: z.string().optional(),
			validation_phase: z.string().optional(),
			validation_region: z.string().optional(),
			key: z.string().optional(),
			page_size: z.number().int().optional(),
			page_token: z.string().optional(),
		}),
	),
	'keys.create': z.lazy(() =>
		z.strictObject({
			body: z.strictObject({
				key: z.union([
					z.looseObject({ key_arn: z.string(), kind: z.enum(['AwsKey']) }),
					z.looseObject({
						key_id: stringId,
						key_vault_id: stringId,
						kind: z.enum(['AzureKey']),
						tenant_id: stringId,
					}),
					z.looseObject({ key_id: stringId, kind: z.enum(['GcpKey']) }),
				]),
				display_name: z.string().optional(),
			}),
		}),
	),
	'keys.get': z.lazy(() => z.strictObject({ id: pathId })),
	'keys.update': z.lazy(() =>
		z.strictObject({
			id: pathId,
			body: z
				.strictObject({ display_name: z.string().min(1).optional() })
				.refine((value) => Object.keys(value).some((k) => k !== 'environment')),
		}),
	),
	'keys.delete': z.lazy(() => z.strictObject({ id: pathId })),
	'costs.list': z.lazy(() =>
		z.strictObject({
			start_date: z.string(),
			end_date: z.string(),
			page_size: z.number().int().optional(),
			page_token: z.string().optional(),
		}),
	),
	'groupMappings.list': z.lazy(() =>
		z.strictObject({
			page_size: z.number().int().optional(),
			page_token: z.string().optional(),
		}),
	),
	'groupMappings.create': z.lazy(() =>
		z.strictObject({
			body: z.strictObject({
				display_name: z.string(),
				description: z.string(),
				filter: z.string(),
			}),
		}),
	),
	'groupMappings.get': z.lazy(() => z.strictObject({ id: pathId })),
	'groupMappings.update': z.lazy(() =>
		z.strictObject({
			id: pathId,
			body: z.strictObject({
				display_name: z.string().optional(),
				description: z.string().optional(),
				filter: z.string().optional(),
			}),
		}),
	),
	'groupMappings.delete': z.lazy(() => z.strictObject({ id: pathId })),
	'computePools.list': z.lazy(() =>
		z.strictObject({
			'spec.region': z.string().optional(),
			environment: z.string(),
			'spec.network': z.string().optional(),
			page_size: z.number().int().optional(),
			page_token: z.string().optional(),
		}),
	),
	'computePools.create': z.lazy(() =>
		z.strictObject({
			body: z.strictObject({
				spec: z.strictObject({
					display_name: z.string(),
					cloud: z.string(),
					region: z.string(),
					max_cfu: z.number().int(),
					enable_ai: z.boolean().optional(),
					default_pool: z.boolean().optional(),
					environment: z.strictObject({ id: stringId }),
					network: z
						.strictObject({ id: stringId, environment: z.string().optional() })
						.optional(),
					byok: z.strictObject({ id: stringId }).optional(),
				}),
			}),
		}),
	),
	'computePools.get': z.lazy(() =>
		z.strictObject({ id: pathId, environment: z.string() }),
	),
	'computePools.update': z.lazy(() =>
		z.strictObject({
			id: pathId,
			body: z.strictObject({
				spec: z.strictObject({
					display_name: z.string().optional(),
					cloud: z.string().optional(),
					region: z.string().optional(),
					max_cfu: z.number().int().optional(),
					enable_ai: z.boolean().optional(),
					default_pool: z.boolean().optional(),
					environment: z.strictObject({ id: stringId }),
					network: z
						.strictObject({ id: stringId, environment: z.string().optional() })
						.optional(),
					byok: z.strictObject({ id: stringId }).optional(),
				}),
			}),
		}),
	),
	'computePools.delete': z.lazy(() =>
		z.strictObject({ id: pathId, environment: z.string() }),
	),
	'regions.list': z.lazy(() =>
		z.strictObject({
			cloud: z.string().optional(),
			region_name: z.string().optional(),
			page_size: z.number().int().optional(),
			page_token: z.string().optional(),
		}),
	),
	'orgComputePoolConfigs.get': z.lazy(() => z.strictObject({})),
	'orgComputePoolConfigs.update': z.lazy(() =>
		z.strictObject({
			body: z.strictObject({
				spec: z
					.strictObject({
						default_pool_enabled: z.boolean().optional(),
						default_pool_max_cfu: z.number().int().optional(),
					})
					.optional(),
			}),
		}),
	),
	'dnsForwarders.list': z.lazy(() =>
		z.strictObject({
			environment: z.string(),
			page_size: z.number().int().optional(),
			page_token: z.string().optional(),
		}),
	),
	'dnsForwarders.create': z.lazy(() =>
		z.strictObject({
			body: z.strictObject({
				spec: z.strictObject({
					display_name: z.string().optional(),
					domains: z.array(z.string()),
					config: z.looseObject({
						kind: z.enum(['ForwardViaIp']),
						dns_server_ips: z.array(z.string()),
					}),
					environment: z.strictObject({
						id: stringId,
						environment: z.string().optional(),
					}),
					gateway: z.strictObject({
						id: stringId,
						environment: z.string().optional(),
					}),
				}),
			}),
		}),
	),
	'dnsForwarders.get': z.lazy(() =>
		z.strictObject({ id: pathId, environment: z.string() }),
	),
	'dnsForwarders.update': z.lazy(() =>
		z.strictObject({
			id: pathId,
			body: z.strictObject({
				spec: z.strictObject({
					display_name: z.string().optional(),
					domains: z.array(z.string()).optional(),
					config: z
						.looseObject({
							kind: z.enum(['ForwardViaIp']),
							dns_server_ips: z.array(z.string()),
						})
						.optional(),
					environment: z.strictObject({
						id: stringId,
						environment: z.string().optional(),
					}),
					gateway: z
						.strictObject({ id: stringId, environment: z.string().optional() })
						.optional(),
				}),
			}),
		}),
	),
	'dnsForwarders.delete': z.lazy(() =>
		z.strictObject({ id: pathId, environment: z.string() }),
	),
	'accessPoints.list': z.lazy(() =>
		z.strictObject({
			'spec.display_name': z.array(z.string()).optional(),
			environment: z.string(),
			'spec.gateway': z.array(z.string()).optional(),
			id: z.array(stringId).optional(),
			page_size: z.number().int().optional(),
			page_token: z.string().optional(),
		}),
	),
	'accessPoints.create': z.lazy(() =>
		z.strictObject({
			body: z.strictObject({
				spec: z.strictObject({
					display_name: z.string().optional(),
					config: z.union([
						z.looseObject({
							kind: z.enum(['AwsEgressPrivateLinkEndpoint']),
							vpc_endpoint_service_name: z.string(),
							enable_high_availability: z.boolean().optional(),
							target_system: z.string().optional(),
						}),
						z.looseObject({
							kind: z.enum(['AwsIngressPrivateLinkEndpoint']),
							vpc_endpoint_id: stringId,
						}),
						z.looseObject({
							kind: z.enum(['AzureEgressPrivateLinkEndpoint']),
							private_link_service_resource_id: stringId,
							private_link_subresource_name: z.string().optional(),
							target_system: z.string().optional(),
						}),
						z.looseObject({
							kind: z.enum(['AzureIngressPrivateLinkEndpoint']),
							private_endpoint_resource_id: stringId,
						}),
						z.looseObject({
							kind: z.enum(['AwsPrivateNetworkInterface']),
							network_interfaces: z.array(z.string()).optional(),
							account: z.string().optional(),
							egress_routes: z.array(z.string()).optional(),
						}),
						z.looseObject({
							kind: z.enum(['GcpEgressPrivateServiceConnectEndpoint']),
							private_service_connect_endpoint_target: z.string(),
							target_system: z.string().optional(),
						}),
						z.looseObject({
							kind: z.enum(['GcpIngressPrivateServiceConnectEndpoint']),
							private_service_connect_connection_id: stringId,
						}),
					]),
					environment: z.strictObject({
						id: stringId,
						environment: z.string().optional(),
					}),
					gateway: z.strictObject({
						id: stringId,
						environment: z.string().optional(),
					}),
				}),
			}),
		}),
	),
	'accessPoints.get': z.lazy(() =>
		z.strictObject({ id: pathId, environment: z.string() }),
	),
	'accessPoints.update': z.lazy(() =>
		z.strictObject({
			id: pathId,
			body: z.strictObject({
				spec: z.strictObject({
					display_name: z.string().optional(),
					config: z
						.union([
							z.looseObject({
								kind: z.enum(['AwsEgressPrivateLinkEndpoint']),
								vpc_endpoint_service_name: z.string(),
								enable_high_availability: z.boolean().optional(),
								target_system: z.string().optional(),
							}),
							z.looseObject({
								kind: z.enum(['AwsIngressPrivateLinkEndpoint']),
								vpc_endpoint_id: stringId,
							}),
							z.looseObject({
								kind: z.enum(['AzureEgressPrivateLinkEndpoint']),
								private_link_service_resource_id: stringId,
								private_link_subresource_name: z.string().optional(),
								target_system: z.string().optional(),
							}),
							z.looseObject({
								kind: z.enum(['AzureIngressPrivateLinkEndpoint']),
								private_endpoint_resource_id: stringId,
							}),
							z.looseObject({
								kind: z.enum(['AwsPrivateNetworkInterface']),
								network_interfaces: z.array(z.string()).optional(),
								account: z.string().optional(),
								egress_routes: z.array(z.string()).optional(),
							}),
							z.looseObject({
								kind: z.enum(['GcpEgressPrivateServiceConnectEndpoint']),
								private_service_connect_endpoint_target: z.string(),
								target_system: z.string().optional(),
							}),
							z.looseObject({
								kind: z.enum(['GcpIngressPrivateServiceConnectEndpoint']),
								private_service_connect_connection_id: stringId,
							}),
						])
						.optional(),
					environment: z.strictObject({
						id: stringId,
						environment: z.string().optional(),
					}),
					gateway: z
						.strictObject({ id: stringId, environment: z.string().optional() })
						.optional(),
				}),
			}),
		}),
	),
	'accessPoints.delete': z.lazy(() =>
		z.strictObject({ id: pathId, environment: z.string() }),
	),
	'dnsRecords.list': z.lazy(() =>
		z.strictObject({
			'spec.display_name': z.array(z.string()).optional(),
			'spec.domain': z.array(z.string()).optional(),
			environment: z.string(),
			'spec.gateway': z.array(z.string()).optional(),
			resource: z.array(z.string()).optional(),
			page_size: z.number().int().optional(),
			page_token: z.string().optional(),
		}),
	),
	'dnsRecords.create': z.lazy(() =>
		z.strictObject({
			body: z.strictObject({
				spec: z.strictObject({
					display_name: z.string().optional(),
					domain: z.string(),
					config: z.looseObject({
						kind: z.enum(['PrivateLinkAccessPoint']),
						resource_id: stringId,
					}),
					environment: z.strictObject({
						id: stringId,
						environment: z.string().optional(),
					}),
					gateway: z.strictObject({
						id: stringId,
						environment: z.string().optional(),
					}),
				}),
			}),
		}),
	),
	'dnsRecords.get': z.lazy(() =>
		z.strictObject({ id: pathId, environment: z.string() }),
	),
	'dnsRecords.update': z.lazy(() =>
		z.strictObject({
			id: pathId,
			body: z.strictObject({
				spec: z.strictObject({
					display_name: z.string().optional(),
					domain: z.string().optional(),
					config: z
						.looseObject({
							kind: z.enum(['PrivateLinkAccessPoint']),
							resource_id: stringId,
						})
						.optional(),
					environment: z.strictObject({
						id: stringId,
						environment: z.string().optional(),
					}),
					gateway: z
						.strictObject({ id: stringId, environment: z.string().optional() })
						.optional(),
				}),
			}),
		}),
	),
	'dnsRecords.delete': z.lazy(() =>
		z.strictObject({ id: pathId, environment: z.string() }),
	),
	'certificateAuthorities.list': z.lazy(() =>
		z.strictObject({
			page_size: z.number().int().optional(),
			page_token: z.string().optional(),
		}),
	),
	'certificateAuthorities.create': z.lazy(() =>
		z.strictObject({
			body: z.strictObject({
				display_name: z.string().optional(),
				description: z.string().optional(),
				certificate_chain: z.string().optional(),
				certificate_chain_filename: z.string().optional(),
				crl_url: z.string().optional(),
				crl_chain: z.string().optional(),
				require_crl_on_client_certificate: z.boolean().optional(),
			}),
		}),
	),
	'certificateAuthorities.get': z.lazy(() => z.strictObject({ id: pathId })),
	'certificateAuthorities.update': z.lazy(() =>
		z.strictObject({
			id: pathId,
			body: z.strictObject({
				display_name: z.string().optional(),
				description: z.string().optional(),
				certificate_chain: z.string().optional(),
				certificate_chain_filename: z.string().optional(),
				crl_url: z.string().optional(),
				crl_chain: z.string().optional(),
				require_crl_on_client_certificate: z.boolean().optional(),
			}),
		}),
	),
	'certificateAuthorities.delete': z.lazy(() => z.strictObject({ id: pathId })),
	'certificateIdentityPools.list': z.lazy(() =>
		z.strictObject({
			certificate_authority_id: pathId,
			page_size: z.number().int().optional(),
			page_token: z.string().optional(),
		}),
	),
	'certificateIdentityPools.create': z.lazy(() =>
		z.strictObject({
			certificate_authority_id: pathId,
			assigned_resource_owner: z.string().optional(),
			body: z.strictObject({
				display_name: z.string(),
				description: z.string(),
				external_identifier: z.string(),
				filter: z.string(),
			}),
		}),
	),
	'certificateIdentityPools.get': z.lazy(() =>
		z.strictObject({ certificate_authority_id: pathId, id: pathId }),
	),
	'certificateIdentityPools.update': z.lazy(() =>
		z.strictObject({
			certificate_authority_id: pathId,
			id: pathId,
			body: z.strictObject({
				display_name: z.string().optional(),
				description: z.string().optional(),
				external_identifier: z.string().optional(),
				filter: z.string().optional(),
			}),
		}),
	),
	'certificateIdentityPools.delete': z.lazy(() =>
		z.strictObject({ certificate_authority_id: pathId, id: pathId }),
	),
	'flinkArtifacts.list': z.lazy(() =>
		z.strictObject({
			cloud: z.string(),
			region: z.string(),
			environment: z.string(),
			page_size: z.number().int().optional(),
			page_token: z.string().optional(),
		}),
	),
	'flinkArtifacts.get': z.lazy(() =>
		z.strictObject({
			id: pathId,
			cloud: z.string(),
			region: z.string(),
			environment: z.string(),
		}),
	),
	'flinkArtifacts.update': z.lazy(() =>
		z.strictObject({
			id: pathId,
			cloud: z.string(),
			region: z.string(),
			environment: z.string(),
			body: z
				.strictObject({
					display_name: z.string().min(1).optional(),
					description: z.string().optional(),
					documentation_link: z.string().optional(),
				})
				.refine((value) => Object.keys(value).some((k) => k !== 'environment')),
		}),
	),
	'flinkArtifacts.delete': z.lazy(() =>
		z.strictObject({
			id: pathId,
			cloud: z.string(),
			region: z.string(),
			environment: z.string(),
		}),
	),
	'gateways.list': z.lazy(() =>
		z.strictObject({
			environment: z.string(),
			gateway_type: z.array(z.string()).optional(),
			id: z.array(stringId).optional(),
			'spec.config.region': z.array(z.string()).optional(),
			'spec.display_name': z.array(z.string()).optional(),
			'status.phase': z.array(z.string()).optional(),
			page_size: z.number().int().optional(),
			page_token: z.string().optional(),
		}),
	),
	'gateways.create': z.lazy(() =>
		z.strictObject({
			body: z.strictObject({
				spec: z.strictObject({
					display_name: z.string().optional(),
					config: z.union([
						z.looseObject({
							kind: z.enum(['AwsEgressPrivateLinkGatewaySpec']),
							region: z.string(),
						}),
						z.looseObject({
							kind: z.enum(['AwsPrivateNetworkInterfaceGatewaySpec']),
							region: z.string(),
							zones: z.array(z.string()),
						}),
						z.looseObject({
							kind: z.enum(['AwsIngressPrivateLinkGatewaySpec']),
							region: z.string(),
						}),
						z.looseObject({
							kind: z.enum(['AwsPeeringGatewaySpec']),
							region: z.string(),
						}),
						z.looseObject({
							kind: z.enum(['AzurePeeringGatewaySpec']),
							region: z.string(),
						}),
						z.looseObject({
							kind: z.enum(['AzureEgressPrivateLinkGatewaySpec']),
							region: z.string(),
						}),
						z.looseObject({
							kind: z.enum(['AzureIngressPrivateLinkGatewaySpec']),
							region: z.string(),
						}),
						z.looseObject({
							kind: z.enum(['GcpPeeringGatewaySpec']),
							region: z.string(),
						}),
						z.looseObject({
							kind: z.enum(['GcpEgressPrivateServiceConnectGatewaySpec']),
							region: z.string(),
						}),
						z.looseObject({
							kind: z.enum(['GcpIngressPrivateServiceConnectGatewaySpec']),
							region: z.string(),
						}),
					]),
					environment: z.strictObject({
						id: stringId,
						environment: z.string().optional(),
					}),
				}),
			}),
		}),
	),
	'gateways.get': z.lazy(() =>
		z.strictObject({ id: pathId, environment: z.string() }),
	),
	'gateways.update': z.lazy(() =>
		z.strictObject({
			id: pathId,
			body: z.strictObject({
				spec: z
					.strictObject({
						display_name: z.string().min(1).optional(),
						environment: z.strictObject({ id: stringId }),
					})
					.refine((value) =>
						Object.keys(value).some((k) => k !== 'environment'),
					),
			}),
		}),
	),
	'gateways.delete': z.lazy(() =>
		z.strictObject({ id: pathId, environment: z.string() }),
	),
	'customConnectPlugins.list': z.lazy(() =>
		z.strictObject({
			'spec.cloud': z.string().optional(),
			environment: z.string(),
			page_size: z.number().int().optional(),
			page_token: z.string().optional(),
		}),
	),
	'customConnectPlugins.create': z.lazy(() =>
		z.strictObject({
			body: z.strictObject({
				spec: z.strictObject({
					cloud: z.string(),
					display_name: z.string(),
					description: z.string().optional(),
					environment: z.strictObject({
						id: stringId,
						environment: z.string().optional(),
					}),
				}),
			}),
		}),
	),
	'customConnectPlugins.get': z.lazy(() =>
		z.strictObject({ id: pathId, environment: z.string() }),
	),
	'customConnectPlugins.update': z.lazy(() =>
		z.strictObject({
			id: pathId,
			body: z.strictObject({
				spec: z
					.strictObject({
						display_name: z.string().min(1).optional(),
						description: z.string().optional(),
						environment: z.strictObject({ id: stringId }),
					})
					.refine((value) =>
						Object.keys(value).some((k) => k !== 'environment'),
					),
			}),
		}),
	),
	'customConnectPlugins.delete': z.lazy(() =>
		z.strictObject({ id: pathId, environment: z.string() }),
	),
	'customConnectPluginVersions.list': z.lazy(() =>
		z.strictObject({
			plugin_id: pathId,
			environment: z.string(),
			page_token: z.string().optional(),
			page_size: z.number().int().positive().optional(),
		}),
	),
	'customConnectPluginVersions.get': z.lazy(() =>
		z.strictObject({ plugin_id: pathId, id: pathId, environment: z.string() }),
	),
	'customConnectPluginVersions.delete': z.lazy(() =>
		z.strictObject({ plugin_id: pathId, id: pathId, environment: z.string() }),
	),
	'externalKafkaClusters.list': z.lazy(() =>
		z.strictObject({
			environment: z.string(),
			page_size: z.number().int().optional(),
			page_token: z.string().optional(),
		}),
	),
	'externalKafkaClusters.create': z.lazy(() =>
		z.strictObject({
			body: z.strictObject({
				display_name: z.string(),
				confluent_platform_kafka_cluster_id: stringId,
				cloud: z.string(),
				region: z.string(),
				environment: z.strictObject({
					id: stringId,
					environment: z.string().optional(),
				}),
			}),
		}),
	),
	'externalKafkaClusters.get': z.lazy(() =>
		z.strictObject({ id: pathId, environment: z.string() }),
	),
	'externalKafkaClusters.delete': z.lazy(() =>
		z.strictObject({ id: pathId, environment: z.string() }),
	),
	'connectClusters.list': z.lazy(() =>
		z.strictObject({
			environment: z.string(),
			page_size: z.number().int().optional(),
			page_token: z.string().optional(),
		}),
	),
	'connectClusters.create': z.lazy(() =>
		z.strictObject({
			body: z.strictObject({
				confluent_platform_connect_cluster_id: stringId,
				kafka_cluster_id: stringId,
				cloud: z.string().optional(),
				region: z.string().optional(),
				environment: z.strictObject({
					id: stringId,
					environment: z.string().optional(),
				}),
			}),
		}),
	),
	'connectClusters.get': z.lazy(() =>
		z.strictObject({ id: pathId, environment: z.string() }),
	),
	'connectClusters.delete': z.lazy(() =>
		z.strictObject({ id: pathId, environment: z.string() }),
	),
	'connectClusters.readConnectClusterManagementMode': z.lazy(() =>
		z.strictObject({ id: pathId, environment: z.string() }),
	),
	'connectClusters.update': z.lazy(() =>
		z.strictObject({
			id: pathId,
			environment: z.string(),
			body: z.strictObject({ management_mode: z.string() }),
		}),
	),
	'endpoints.list': z.lazy(() =>
		z.strictObject({
			cloud: z.string().optional(),
			region: z.string().optional(),
			service: z.string(),
			is_private: z.boolean().optional(),
			environment: z.string(),
			resource: z.string().optional(),
			page_size: z.number().int().optional(),
			page_token: z.string().optional(),
		}),
	),
	'scimUsers.delete': z.lazy(() =>
		z.strictObject({ connection_name: pathId, id: pathId }),
	),
	'environments.rename': z.lazy(() =>
		z.strictObject({
			id: pathId,
			body: z.strictObject({ display_name: z.string().min(1) }),
		}),
	),
	'environments.createWithGovernance': z.lazy(() =>
		z.strictObject({
			body: z.strictObject({
				display_name: z.string(),
				stream_governance_config: z
					.strictObject({ package: z.string() })
					.optional(),
			}),
		}),
	),
	'environments.create': z.lazy(() =>
		z.strictObject({
			body: z.strictObject({ display_name: z.string().min(1) }),
		}),
	),
	'subscriptions.setState': z.lazy(() =>
		z.strictObject({
			id: pathId,
			body: z.strictObject({ current_state: z.enum(['ENABLED', 'DISABLED']) }),
		}),
	),
	'resourcePreferences.setState': z.lazy(() =>
		z.strictObject({
			id: pathId,
			body: z.strictObject({ current_state: z.enum(['ENABLED', 'DISABLED']) }),
		}),
	),
	'resourceSubscriptions.setState': z.lazy(() =>
		z.strictObject({
			id: pathId,
			body: z.strictObject({ current_state: z.enum(['ENABLED', 'DISABLED']) }),
		}),
	),
	'connectors.list': z.lazy(() =>
		z.strictObject({ environment_id: pathId, kafka_cluster_id: pathId }),
	),
	'connectors.create': z.lazy(() =>
		z.strictObject({
			environment_id: pathId,
			kafka_cluster_id: pathId,
			body: z.strictObject({
				name: z.string().min(1),
				config: connectorSettings,
				offsets: offsetRows.optional(),
			}),
		}),
	),
	'connectors.listExpanded': z.lazy(() =>
		z.strictObject({ environment_id: pathId, kafka_cluster_id: pathId }),
	),
	'connectors.getConfig': z.lazy(() =>
		z.strictObject({
			environment_id: pathId,
			kafka_cluster_id: pathId,
			connector_name: pathId,
		}),
	),
	'connectors.replaceConfig': z.lazy(() =>
		z.strictObject({
			environment_id: pathId,
			kafka_cluster_id: pathId,
			connector_name: pathId,
			body: connectorSettings,
		}),
	),
	'connectors.get': z.lazy(() =>
		z.strictObject({
			environment_id: pathId,
			kafka_cluster_id: pathId,
			connector_name: pathId,
		}),
	),
	'connectors.delete': z.lazy(() =>
		z.strictObject({
			environment_id: pathId,
			kafka_cluster_id: pathId,
			connector_name: pathId,
		}),
	),
	'connectors.pause': z.lazy(() =>
		z.strictObject({
			environment_id: pathId,
			kafka_cluster_id: pathId,
			connector_name: pathId,
		}),
	),
	'connectors.resume': z.lazy(() =>
		z.strictObject({
			environment_id: pathId,
			kafka_cluster_id: pathId,
			connector_name: pathId,
		}),
	),
	'connectors.restart': z.lazy(() =>
		z.strictObject({
			environment_id: pathId,
			kafka_cluster_id: pathId,
			connector_name: pathId,
		}),
	),
	'connectors.status': z.lazy(() =>
		z.strictObject({
			environment_id: pathId,
			kafka_cluster_id: pathId,
			connector_name: pathId,
		}),
	),
	'connectors.tasks': z.lazy(() =>
		z.strictObject({
			environment_id: pathId,
			kafka_cluster_id: pathId,
			connector_name: pathId,
		}),
	),
	'connectors.plugins': z.lazy(() =>
		z.strictObject({ environment_id: pathId, kafka_cluster_id: pathId }),
	),
	'connectors.validate': z.lazy(() =>
		z.strictObject({
			environment_id: pathId,
			kafka_cluster_id: pathId,
			plugin_name: pathId,
			body: connectorSettings,
		}),
	),
	'connectors.translate': z.lazy(() =>
		z.strictObject({
			environment_id: pathId,
			kafka_cluster_id: pathId,
			plugin_name: pathId,
			body: connectorSettings,
		}),
	),
	'connectors.offsets': z.lazy(() =>
		z.strictObject({
			environment_id: pathId,
			kafka_cluster_id: pathId,
			connector_name: pathId,
		}),
	),
	'connectors.changeOffsets': z.lazy(() =>
		z.strictObject({
			environment_id: pathId,
			kafka_cluster_id: pathId,
			connector_name: pathId,
			body: z.discriminatedUnion('type', [
				z.strictObject({
					type: z.literal('PATCH'),
					offsets: offsetRows.min(1),
				}),
				z.strictObject({
					type: z.literal('DELETE'),
					offsets: offsetRows.optional(),
				}),
			]),
		}),
	),
	'connectors.offsetStatus': z.lazy(() =>
		z.strictObject({
			environment_id: pathId,
			kafka_cluster_id: pathId,
			connector_name: pathId,
		}),
	),
	'integrations.list': z.lazy(() =>
		z.strictObject({
			resource: z.string().optional(),
			resource_type: z.string().optional(),
			page_size: z.number().int().positive().optional(),
			page_token: z.string().optional(),
		}),
	),
	'scimUsers.find': z.lazy(() =>
		z.strictObject({ connection_name: pathId, filter: z.string().min(1) }),
	),
	'integrations.get': z.lazy(() => z.strictObject({ id: pathId })),
	'scimUsers.get': z.lazy(() =>
		z.strictObject({ connection_name: pathId, id: pathId }),
	),
};
export const confluentEndpointOutputSchemas = {
	'apiKeys.list': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			metadata: z
				.looseObject({
					first: z.string().nullish(),
					last: z.string().nullish(),
					prev: z.string().nullish(),
					next: z.string().nullish(),
					total_size: numeric.nullish(),
				})
				.nullish(),
			data: z.array(z.looseObject({})),
		}),
	),
	'apiKeys.get': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			spec: z
				.looseObject({
					display_name: z.string().nullish(),
					description: z.string().nullish(),
					expires_at: z.string().nullish(),
					created_by: z.string().nullish(),
					owner: z.looseObject({ id: identifier.nullish() }).nullish(),
					resource: z.looseObject({ id: identifier.nullish() }).nullish(),
				})
				.nullish(),
		}),
	),
	'apiKeys.update': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			spec: z
				.looseObject({
					display_name: z.string().nullish(),
					description: z.string().nullish(),
					expires_at: z.string().nullish(),
					created_by: z.string().nullish(),
					owner: z.looseObject({ id: identifier.nullish() }).nullish(),
					resource: z.looseObject({ id: identifier.nullish() }).nullish(),
				})
				.nullish(),
		}),
	),
	'apiKeys.delete': z.lazy(() => z.null()),
	'apiKeyOrgSettings.get': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			spec: z
				.looseObject({
					max_expiration_days: numeric.nullish(),
					retention_days: numeric.nullish(),
					max_expiration_days_is_default: z.boolean().nullish(),
					retention_days_is_default: z.boolean().nullish(),
				})
				.nullish(),
		}),
	),
	'apiKeyOrgSettings.update': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			spec: z
				.looseObject({
					max_expiration_days: numeric.nullish(),
					retention_days: numeric.nullish(),
					max_expiration_days_is_default: z.boolean().nullish(),
					retention_days_is_default: z.boolean().nullish(),
				})
				.nullish(),
		}),
	),
	'environments.list': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			metadata: z
				.looseObject({
					first: z.string().nullish(),
					last: z.string().nullish(),
					prev: z.string().nullish(),
					next: z.string().nullish(),
					total_size: numeric.nullish(),
				})
				.nullish(),
			data: z.array(
				z.looseObject({
					id: identifier,
					display_name: z.string().nullish(),
					stream_governance_config: z
						.looseObject({ package: z.string().nullish() })
						.nullish(),
				}),
			),
		}),
	),
	'environments.get': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			display_name: z.string().nullish(),
			stream_governance_config: z
				.looseObject({ package: z.string().nullish() })
				.nullish(),
		}),
	),
	'environments.update': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			display_name: z.string().nullish(),
			stream_governance_config: z
				.looseObject({ package: z.string().nullish() })
				.nullish(),
		}),
	),
	'environments.delete': z.lazy(() => z.null()),
	'organizations.list': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			metadata: z
				.looseObject({
					first: z.string().nullish(),
					last: z.string().nullish(),
					prev: z.string().nullish(),
					next: z.string().nullish(),
					total_size: numeric.nullish(),
				})
				.nullish(),
			data: z.array(z.looseObject({ id: identifier.nullish() })),
		}),
	),
	'organizations.get': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			display_name: z.string().nullish(),
			jit_enabled: z.boolean().nullish(),
			scim_enabled: z.boolean().nullish(),
		}),
	),
	'organizations.update': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			display_name: z.string().nullish(),
			jit_enabled: z.boolean().nullish(),
			scim_enabled: z.boolean().nullish(),
		}),
	),
	'users.list': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			metadata: z
				.looseObject({
					first: z.string().nullish(),
					last: z.string().nullish(),
					prev: z.string().nullish(),
					next: z.string().nullish(),
					total_size: numeric.nullish(),
				})
				.nullish(),
			data: z.array(z.looseObject({ id: identifier.nullish() })),
		}),
	),
	'users.get': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			email: z.string().nullish(),
			full_name: z.string().nullish(),
			auth_type: z.string().nullish(),
		}),
	),
	'users.update': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			email: z.string().nullish(),
			full_name: z.string().nullish(),
			auth_type: z.string().nullish(),
		}),
	),
	'users.delete': z.lazy(() => z.null()),
	'iamUsers.update': z.lazy(() => z.null()),
	'serviceAccounts.list': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			metadata: z
				.looseObject({
					first: z.string().nullish(),
					last: z.string().nullish(),
					prev: z.string().nullish(),
					next: z.string().nullish(),
					total_size: numeric.nullish(),
				})
				.nullish(),
			data: z.array(
				z.looseObject({
					id: identifier.nullish(),
					description: z.string().nullish(),
				}),
			),
		}),
	),
	'serviceAccounts.create': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			display_name: z.string().nullish(),
			description: z.string().nullish(),
		}),
	),
	'serviceAccounts.get': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			display_name: z.string().nullish(),
			description: z.string().nullish(),
		}),
	),
	'serviceAccounts.update': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			display_name: z.string().nullish(),
			description: z.string().nullish(),
		}),
	),
	'serviceAccounts.delete': z.lazy(() => z.null()),
	'invitations.list': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			metadata: z
				.looseObject({
					first: z.string().nullish(),
					last: z.string().nullish(),
					prev: z.string().nullish(),
					next: z.string().nullish(),
					total_size: numeric.nullish(),
				})
				.nullish(),
			data: z.array(
				z.looseObject({
					id: identifier.nullish(),
					status: z.string().nullish(),
				}),
			),
		}),
	),
	'invitations.create': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			email: z.string().nullish(),
			auth_type: z.string().nullish(),
			status: z.string().nullish(),
			accepted_at: z.string().nullish(),
			expires_at: z.string().nullish(),
			user: z
				.looseObject({
					id: identifier.nullish(),
					related: z.string().nullish(),
					resource_name: z.string().nullish(),
				})
				.nullish(),
			creator: z
				.looseObject({
					id: identifier.nullish(),
					related: z.string().nullish(),
					resource_name: z.string().nullish(),
				})
				.nullish(),
		}),
	),
	'invitations.get': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			email: z.string().nullish(),
			auth_type: z.string().nullish(),
			status: z.string().nullish(),
			accepted_at: z.string().nullish(),
			expires_at: z.string().nullish(),
			user: z
				.looseObject({
					id: identifier.nullish(),
					related: z.string().nullish(),
					resource_name: z.string().nullish(),
				})
				.nullish(),
			creator: z
				.looseObject({
					id: identifier.nullish(),
					related: z.string().nullish(),
					resource_name: z.string().nullish(),
				})
				.nullish(),
		}),
	),
	'invitations.delete': z.lazy(() => z.null()),
	'ipGroups.list': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			metadata: z
				.looseObject({
					first: z.string().nullish(),
					last: z.string().nullish(),
					prev: z.string().nullish(),
					next: z.string().nullish(),
					total_size: numeric.nullish(),
				})
				.nullish(),
			data: z.array(z.looseObject({ id: identifier.nullish() })),
		}),
	),
	'ipGroups.create': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			group_name: z.string().nullish(),
			cidr_blocks: z.array(z.string()).nullish(),
		}),
	),
	'ipGroups.get': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			group_name: z.string().nullish(),
			cidr_blocks: z.array(z.string()).nullish(),
		}),
	),
	'ipGroups.update': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			group_name: z.string().nullish(),
			cidr_blocks: z.array(z.string()).nullish(),
		}),
	),
	'ipGroups.delete': z.lazy(() => z.null()),
	'ipFilters.list': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			metadata: z
				.looseObject({
					first: z.string().nullish(),
					last: z.string().nullish(),
					prev: z.string().nullish(),
					next: z.string().nullish(),
					total_size: numeric.nullish(),
				})
				.nullish(),
			data: z.array(z.looseObject({ id: identifier.nullish() })),
		}),
	),
	'ipFilters.create': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			filter_name: z.string().nullish(),
			resource_group: z.string().nullish(),
			resource_scope: z.string().nullish(),
			operation_groups: z.array(z.string()).nullish(),
			ip_groups: z.array(z.looseObject({ id: identifier.nullish() })).nullish(),
		}),
	),
	'ipFilters.get': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			filter_name: z.string().nullish(),
			resource_group: z.string().nullish(),
			resource_scope: z.string().nullish(),
			operation_groups: z.array(z.string()).nullish(),
			ip_groups: z.array(z.looseObject({ id: identifier.nullish() })).nullish(),
		}),
	),
	'ipFilters.update': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			filter_name: z.string().nullish(),
			resource_group: z.string().nullish(),
			resource_scope: z.string().nullish(),
			operation_groups: z.array(z.string()).nullish(),
			ip_groups: z.array(z.looseObject({ id: identifier.nullish() })).nullish(),
		}),
	),
	'ipFilters.delete': z.lazy(() => z.null()),
	'ipFilterSummaries.get': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			scope: z.string().nullish(),
			categories: z
				.array(
					z.looseObject({
						name: z.string().nullish(),
						status: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
	),
	'roleBindings.list': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			metadata: z
				.looseObject({
					first: z.string().nullish(),
					last: z.string().nullish(),
					prev: z.string().nullish(),
					next: z.string().nullish(),
					total_size: numeric.nullish(),
				})
				.nullish(),
			data: z.array(z.looseObject({ id: identifier.nullish() })),
		}),
	),
	'roleBindings.create': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			principal: z.string().nullish(),
			role_name: z.string().nullish(),
			crn_pattern: z.string().nullish(),
		}),
	),
	'roleBindings.get': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			principal: z.string().nullish(),
			role_name: z.string().nullish(),
			crn_pattern: z.string().nullish(),
		}),
	),
	'roleBindings.delete': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			principal: z.string().nullish(),
			role_name: z.string().nullish(),
			crn_pattern: z.string().nullish(),
		}),
	),
	'subscriptions.list': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			metadata: z
				.looseObject({
					first: z.string().nullish(),
					last: z.string().nullish(),
					prev: z.string().nullish(),
					next: z.string().nullish(),
					total_size: numeric.nullish(),
				})
				.nullish(),
			data: z.array(z.looseObject({ id: identifier.nullish() })),
		}),
	),
	'subscriptions.create': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			current_state: z.string().nullish(),
			notification_type: z
				.looseObject({
					id: identifier.nullish(),
					related: z.string().nullish(),
					resource_name: z.string().nullish(),
				})
				.nullish(),
			integrations: z
				.array(z.looseObject({ id: identifier.nullish() }))
				.nullish(),
		}),
	),
	'subscriptions.get': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			current_state: z.string().nullish(),
			notification_type: z
				.looseObject({
					id: identifier.nullish(),
					related: z.string().nullish(),
					resource_name: z.string().nullish(),
				})
				.nullish(),
			integrations: z
				.array(z.looseObject({ id: identifier.nullish() }))
				.nullish(),
		}),
	),
	'subscriptions.update': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			current_state: z.string().nullish(),
			notification_type: z
				.looseObject({
					id: identifier.nullish(),
					related: z.string().nullish(),
					resource_name: z.string().nullish(),
				})
				.nullish(),
			integrations: z
				.array(z.looseObject({ id: identifier.nullish() }))
				.nullish(),
		}),
	),
	'subscriptions.delete': z.lazy(() => z.null()),
	'integrations.delete': z.lazy(() => z.null()),
	'notificationTypes.get': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			display_name: z.string().nullish(),
			category: z.string().nullish(),
			description: z.string().nullish(),
			subscription_priority: z.string().nullish(),
			is_included_in_plan: z.boolean().nullish(),
			severity: z.string().nullish(),
			resource_type: z.string().nullish(),
		}),
	),
	'notificationTypes.list': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			metadata: z
				.looseObject({
					first: z.string().nullish(),
					last: z.string().nullish(),
					prev: z.string().nullish(),
					next: z.string().nullish(),
					total_size: numeric.nullish(),
				})
				.nullish(),
			data: z.array(
				z.looseObject({
					id: identifier.nullish(),
					description: z.string().nullish(),
				}),
			),
		}),
	),
	'resourcePreferences.create': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			resource: z.string().nullish(),
			resource_type: z.string().nullish(),
			current_state: z.string().nullish(),
		}),
	),
	'resourcePreferences.get': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			resource: z.string().nullish(),
			resource_type: z.string().nullish(),
			current_state: z.string().nullish(),
		}),
	),
	'resourcePreferences.update': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			resource: z.string().nullish(),
			resource_type: z.string().nullish(),
			current_state: z.string().nullish(),
		}),
	),
	'resourcePreferences.delete': z.lazy(() => z.null()),
	'notificationsResourcePreferences.get': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			resource: z.string().nullish(),
			resource_type: z.string().nullish(),
			current_state: z.string().nullish(),
		}),
	),
	'resourceSubscriptions.create': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			resource: z.string().nullish(),
			resource_type: z.string().nullish(),
			current_state: z.string().nullish(),
			notification_type: z
				.looseObject({
					id: identifier.nullish(),
					related: z.string().nullish(),
					resource_name: z.string().nullish(),
				})
				.nullish(),
			integrations: z
				.array(z.looseObject({ id: identifier.nullish() }))
				.nullish(),
		}),
	),
	'resourceSubscriptions.get': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			resource: z.string().nullish(),
			resource_type: z.string().nullish(),
			current_state: z.string().nullish(),
			notification_type: z
				.looseObject({
					id: identifier.nullish(),
					related: z.string().nullish(),
					resource_name: z.string().nullish(),
				})
				.nullish(),
			integrations: z
				.array(z.looseObject({ id: identifier.nullish() }))
				.nullish(),
		}),
	),
	'resourceSubscriptions.update': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			resource: z.string().nullish(),
			resource_type: z.string().nullish(),
			current_state: z.string().nullish(),
			notification_type: z
				.looseObject({
					id: identifier.nullish(),
					related: z.string().nullish(),
					resource_name: z.string().nullish(),
				})
				.nullish(),
			integrations: z
				.array(z.looseObject({ id: identifier.nullish() }))
				.nullish(),
		}),
	),
	'resourceSubscriptions.delete': z.lazy(() => z.null()),
	'resourceSubscriptions.list': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			metadata: z
				.looseObject({
					first: z.string().nullish(),
					last: z.string().nullish(),
					prev: z.string().nullish(),
					next: z.string().nullish(),
					total_size: numeric.nullish(),
				})
				.nullish(),
			data: z.array(z.looseObject({ id: identifier.nullish() })),
		}),
	),
	'clusters.list': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			metadata: z
				.looseObject({
					first: z.string().nullish(),
					last: z.string().nullish(),
					prev: z.string().nullish(),
					next: z.string().nullish(),
					total_size: numeric.nullish(),
				})
				.nullish(),
			data: z.array(
				z.looseObject({
					id: identifier,
					spec: z.looseObject({
						display_name: z.string(),
						availability: z.string().nullish(),
						cloud: z.string().nullish(),
						region: z.string().nullish(),
						config: z.looseObject({ kind: z.string() }).nullish(),
						environment: z.looseObject({ id: identifier }),
						network: z.looseObject({ id: identifier }).nullish(),
					}),
					status: z
						.looseObject({
							phase: z.string().nullish(),
							cku: numeric.nullish(),
						})
						.nullish(),
				}),
			),
		}),
	),
	'clusters.create': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			spec: z
				.looseObject({
					display_name: z.string().nullish(),
					availability: z.string().nullish(),
					cloud: z.string().nullish(),
					region: z.string().nullish(),
					config: z.json().nullish(),
					kafka_bootstrap_endpoint: z.string().nullish(),
					http_endpoint: z.string().nullish(),
					api_endpoint: z.string().nullish(),
					endpoints: z.record(z.string(), z.json()).nullish(),
					deletion_protection: z.boolean().nullish(),
					environment: z.looseObject({ id: identifier.nullish() }).nullish(),
					network: z.looseObject({ id: identifier.nullish() }).nullish(),
					byok: z.looseObject({ id: identifier.nullish() }).nullish(),
				})
				.nullish(),
			status: z
				.looseObject({ phase: z.string().nullish(), cku: numeric.nullish() })
				.nullish(),
		}),
	),
	'clusters.get': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			spec: z
				.looseObject({
					display_name: z.string().nullish(),
					availability: z.string().nullish(),
					cloud: z.string().nullish(),
					region: z.string().nullish(),
					config: z.json().nullish(),
					kafka_bootstrap_endpoint: z.string().nullish(),
					http_endpoint: z.string().nullish(),
					api_endpoint: z.string().nullish(),
					endpoints: z.record(z.string(), z.json()).nullish(),
					deletion_protection: z.boolean().nullish(),
					environment: z.looseObject({ id: identifier.nullish() }).nullish(),
					network: z.looseObject({ id: identifier.nullish() }).nullish(),
					byok: z.looseObject({ id: identifier.nullish() }).nullish(),
				})
				.nullish(),
			status: z
				.looseObject({ phase: z.string().nullish(), cku: numeric.nullish() })
				.nullish(),
		}),
	),
	'clusters.update': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			spec: z
				.looseObject({
					display_name: z.string().nullish(),
					availability: z.string().nullish(),
					cloud: z.string().nullish(),
					region: z.string().nullish(),
					config: z.json().nullish(),
					kafka_bootstrap_endpoint: z.string().nullish(),
					http_endpoint: z.string().nullish(),
					api_endpoint: z.string().nullish(),
					endpoints: z.record(z.string(), z.json()).nullish(),
					deletion_protection: z.boolean().nullish(),
					environment: z.looseObject({ id: identifier.nullish() }).nullish(),
					network: z.looseObject({ id: identifier.nullish() }).nullish(),
					byok: z.looseObject({ id: identifier.nullish() }).nullish(),
				})
				.nullish(),
			status: z
				.looseObject({ phase: z.string().nullish(), cku: numeric.nullish() })
				.nullish(),
		}),
	),
	'clusters.delete': z.lazy(() => z.null()),
	'ksqlClusters.list': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			metadata: z
				.looseObject({
					first: z.string().nullish(),
					last: z.string().nullish(),
					prev: z.string().nullish(),
					next: z.string().nullish(),
					total_size: numeric.nullish(),
				})
				.nullish(),
			data: z.array(z.looseObject({})),
		}),
	),
	'ksqlClusters.create': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			spec: z
				.looseObject({
					display_name: z.string().nullish(),
					use_detailed_processing_log: z.boolean().nullish(),
					csu: numeric.nullish(),
					kafka_cluster: z.looseObject({ id: identifier.nullish() }).nullish(),
					credential_identity: z
						.looseObject({ id: identifier.nullish() })
						.nullish(),
					environment: z.looseObject({ id: identifier.nullish() }).nullish(),
				})
				.nullish(),
			status: z
				.looseObject({
					http_endpoint: z.string().nullish(),
					phase: z.string().nullish(),
					is_paused: z.boolean().nullish(),
					storage: numeric.nullish(),
					topic_prefix: z.string().nullish(),
				})
				.nullish(),
		}),
	),
	'ksqlClusters.get': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			spec: z
				.looseObject({
					display_name: z.string().nullish(),
					use_detailed_processing_log: z.boolean().nullish(),
					csu: numeric.nullish(),
					kafka_cluster: z.looseObject({ id: identifier.nullish() }).nullish(),
					credential_identity: z
						.looseObject({ id: identifier.nullish() })
						.nullish(),
					environment: z.looseObject({ id: identifier.nullish() }).nullish(),
				})
				.nullish(),
			status: z
				.looseObject({
					http_endpoint: z.string().nullish(),
					phase: z.string().nullish(),
					is_paused: z.boolean().nullish(),
					storage: numeric.nullish(),
					topic_prefix: z.string().nullish(),
				})
				.nullish(),
		}),
	),
	'ksqlClusters.delete': z.lazy(() => z.null()),
	'connectArtifacts.list': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			metadata: z
				.looseObject({
					first: z.string().nullish(),
					last: z.string().nullish(),
					prev: z.string().nullish(),
					next: z.string().nullish(),
					total_size: numeric.nullish(),
				})
				.nullish(),
			data: z.array(
				z.looseObject({ id: identifier.nullish(), status: z.json().nullish() }),
			),
		}),
	),
	'connectArtifacts.get': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			spec: z
				.looseObject({
					cloud: z.string().nullish(),
					environment: z.string().nullish(),
					display_name: z.string().nullish(),
					description: z.string().nullish(),
					content_format: z.string().nullish(),
					upload_source: z.record(z.string(), z.json()).nullish(),
					plugins: z.array(z.json()).nullish(),
					usages: z.array(z.json()).nullish(),
				})
				.nullish(),
			status: z.looseObject({ phase: z.string().nullish() }).nullish(),
		}),
	),
	'connectArtifacts.delete': z.lazy(() => z.null()),
	'appliedQuotas.list': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			metadata: z
				.looseObject({
					first: z.string().nullish(),
					last: z.string().nullish(),
					prev: z.string().nullish(),
					next: z.string().nullish(),
					total_size: numeric.nullish(),
				})
				.nullish(),
			data: z.array(z.looseObject({})),
		}),
	),
	'appliedQuotas.get': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			scope: z.string().nullish(),
			display_name: z.string().nullish(),
			default_limit: numeric.nullish(),
			applied_limit: numeric.nullish(),
			usage: numeric.nullish(),
			user: z
				.looseObject({
					id: identifier.nullish(),
					related: z.string().nullish(),
					resource_name: z.string().nullish(),
				})
				.nullish(),
			organization: z
				.looseObject({
					id: identifier.nullish(),
					related: z.string().nullish(),
					resource_name: z.string().nullish(),
				})
				.nullish(),
			environment: z
				.looseObject({
					id: identifier.nullish(),
					related: z.string().nullish(),
					resource_name: z.string().nullish(),
				})
				.nullish(),
			network: z
				.looseObject({
					id: identifier.nullish(),
					environment: z.string().nullish(),
					related: z.string().nullish(),
					resource_name: z.string().nullish(),
				})
				.nullish(),
			kafka_cluster: z
				.looseObject({
					id: identifier.nullish(),
					environment: z.string().nullish(),
					related: z.string().nullish(),
					resource_name: z.string().nullish(),
				})
				.nullish(),
		}),
	),
	'scopes.list': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			metadata: z
				.looseObject({
					first: z.string().nullish(),
					last: z.string().nullish(),
					prev: z.string().nullish(),
					next: z.string().nullish(),
					total_size: numeric.nullish(),
				})
				.nullish(),
			data: z.array(
				z.looseObject({
					id: identifier.nullish(),
					description: z.string().nullish(),
				}),
			),
		}),
	),
	'scopes.get': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			description: z.string().nullish(),
		}),
	),
	'schemaRegistryClusters.list': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			metadata: z
				.looseObject({
					first: z.string().nullish(),
					last: z.string().nullish(),
					prev: z.string().nullish(),
					next: z.string().nullish(),
					total_size: numeric.nullish(),
				})
				.nullish(),
			data: z.array(z.looseObject({})),
		}),
	),
	'schemaRegistryClusters.get': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			spec: z
				.looseObject({
					display_name: z.string().nullish(),
					package: z.string().nullish(),
					http_endpoint: z.string().nullish(),
					catalog_http_endpoint: z.string().nullish(),
					private_http_endpoint: z.string().nullish(),
					private_networking_config: z.looseObject({}).nullish(),
					cloud: z.string().nullish(),
					region: z.string().nullish(),
					environment: z.looseObject({ id: identifier.nullish() }).nullish(),
				})
				.nullish(),
			status: z.looseObject({ phase: z.string().nullish() }).nullish(),
		}),
	),
	'optIns.get': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			stream_share_enabled: z.boolean().nullish(),
		}),
	),
	'optIns.update': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			stream_share_enabled: z.boolean().nullish(),
		}),
	),
	'networks.list': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			metadata: z
				.looseObject({
					first: z.string().nullish(),
					last: z.string().nullish(),
					prev: z.string().nullish(),
					next: z.string().nullish(),
					total_size: numeric.nullish(),
				})
				.nullish(),
			data: z.array(z.looseObject({})),
		}),
	),
	'networks.create': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			spec: z
				.looseObject({
					display_name: z.string().nullish(),
					cloud: z.string().nullish(),
					region: z.string().nullish(),
					connection_types: z.array(z.string()).nullish(),
					cidr: z.string().nullish(),
					zones: z.array(z.string()).nullish(),
					zones_info: z.array(z.json()).nullish(),
					dns_config: z.looseObject({}).nullish(),
					reserved_cidr: z.string().nullish(),
					environment: z.looseObject({ id: identifier.nullish() }).nullish(),
					gateway: z.looseObject({ id: identifier.nullish() }).nullish(),
				})
				.nullish(),
			status: z
				.looseObject({
					phase: z.string().nullish(),
					supported_connection_types: z.array(z.string()).nullish(),
					active_connection_types: z.array(z.string()).nullish(),
					error_code: z.string().nullish(),
					error_message: z.string().nullish(),
					dns_domain: z.string().nullish(),
					endpoint_suffix: z.string().nullish(),
					zonal_subdomains: z.record(z.string(), z.json()).nullish(),
					cloud: z.record(z.string(), z.json()).nullish(),
					idle_since: z.string().nullish(),
				})
				.nullish(),
		}),
	),
	'networks.get': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			spec: z
				.looseObject({
					display_name: z.string().nullish(),
					cloud: z.string().nullish(),
					region: z.string().nullish(),
					connection_types: z.array(z.string()).nullish(),
					cidr: z.string().nullish(),
					zones: z.array(z.string()).nullish(),
					zones_info: z.array(z.json()).nullish(),
					dns_config: z.looseObject({}).nullish(),
					reserved_cidr: z.string().nullish(),
					environment: z.looseObject({ id: identifier.nullish() }).nullish(),
					gateway: z.looseObject({ id: identifier.nullish() }).nullish(),
				})
				.nullish(),
			status: z
				.looseObject({
					phase: z.string().nullish(),
					supported_connection_types: z.array(z.string()).nullish(),
					active_connection_types: z.array(z.string()).nullish(),
					error_code: z.string().nullish(),
					error_message: z.string().nullish(),
					dns_domain: z.string().nullish(),
					endpoint_suffix: z.string().nullish(),
					zonal_subdomains: z.record(z.string(), z.json()).nullish(),
					cloud: z.record(z.string(), z.json()).nullish(),
					idle_since: z.string().nullish(),
				})
				.nullish(),
		}),
	),
	'networks.update': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			spec: z
				.looseObject({
					display_name: z.string().nullish(),
					cloud: z.string().nullish(),
					region: z.string().nullish(),
					connection_types: z.array(z.string()).nullish(),
					cidr: z.string().nullish(),
					zones: z.array(z.string()).nullish(),
					zones_info: z.array(z.json()).nullish(),
					dns_config: z.looseObject({}).nullish(),
					reserved_cidr: z.string().nullish(),
					environment: z.looseObject({ id: identifier.nullish() }).nullish(),
					gateway: z.looseObject({ id: identifier.nullish() }).nullish(),
				})
				.nullish(),
			status: z
				.looseObject({
					phase: z.string().nullish(),
					supported_connection_types: z.array(z.string()).nullish(),
					active_connection_types: z.array(z.string()).nullish(),
					error_code: z.string().nullish(),
					error_message: z.string().nullish(),
					dns_domain: z.string().nullish(),
					endpoint_suffix: z.string().nullish(),
					zonal_subdomains: z.record(z.string(), z.json()).nullish(),
					cloud: z.record(z.string(), z.json()).nullish(),
					idle_since: z.string().nullish(),
				})
				.nullish(),
		}),
	),
	'networks.delete': z.lazy(() => z.null()),
	'peerings.list': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			metadata: z
				.looseObject({
					first: z.string().nullish(),
					last: z.string().nullish(),
					prev: z.string().nullish(),
					next: z.string().nullish(),
					total_size: numeric.nullish(),
				})
				.nullish(),
			data: z.array(z.looseObject({})),
		}),
	),
	'peerings.create': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			spec: z
				.looseObject({
					display_name: z.string().nullish(),
					cloud: z.record(z.string(), z.json()).nullish(),
					environment: z.looseObject({ id: identifier.nullish() }).nullish(),
					network: z.looseObject({ id: identifier.nullish() }).nullish(),
				})
				.nullish(),
			status: z
				.looseObject({
					phase: z.string().nullish(),
					error_code: z.string().nullish(),
					error_message: z.string().nullish(),
				})
				.nullish(),
		}),
	),
	'peerings.get': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			spec: z
				.looseObject({
					display_name: z.string().nullish(),
					cloud: z.record(z.string(), z.json()).nullish(),
					environment: z.looseObject({ id: identifier.nullish() }).nullish(),
					network: z.looseObject({ id: identifier.nullish() }).nullish(),
				})
				.nullish(),
			status: z
				.looseObject({
					phase: z.string().nullish(),
					error_code: z.string().nullish(),
					error_message: z.string().nullish(),
				})
				.nullish(),
		}),
	),
	'peerings.update': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			spec: z
				.looseObject({
					display_name: z.string().nullish(),
					cloud: z.record(z.string(), z.json()).nullish(),
					environment: z.looseObject({ id: identifier.nullish() }).nullish(),
					network: z.looseObject({ id: identifier.nullish() }).nullish(),
				})
				.nullish(),
			status: z
				.looseObject({
					phase: z.string().nullish(),
					error_code: z.string().nullish(),
					error_message: z.string().nullish(),
				})
				.nullish(),
		}),
	),
	'peerings.delete': z.lazy(() => z.null()),
	'transitGatewayAttachments.list': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			metadata: z
				.looseObject({
					first: z.string().nullish(),
					last: z.string().nullish(),
					prev: z.string().nullish(),
					next: z.string().nullish(),
					total_size: numeric.nullish(),
				})
				.nullish(),
			data: z.array(z.looseObject({})),
		}),
	),
	'transitGatewayAttachments.create': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			spec: z
				.looseObject({
					display_name: z.string().nullish(),
					cloud: z.record(z.string(), z.json()).nullish(),
					environment: z.looseObject({ id: identifier.nullish() }).nullish(),
					network: z.looseObject({ id: identifier.nullish() }).nullish(),
				})
				.nullish(),
			status: z
				.looseObject({
					phase: z.string().nullish(),
					error_code: z.string().nullish(),
					error_message: z.string().nullish(),
					cloud: z.record(z.string(), z.json()).nullish(),
				})
				.nullish(),
		}),
	),
	'transitGatewayAttachments.get': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			spec: z
				.looseObject({
					display_name: z.string().nullish(),
					cloud: z.record(z.string(), z.json()).nullish(),
					environment: z.looseObject({ id: identifier.nullish() }).nullish(),
					network: z.looseObject({ id: identifier.nullish() }).nullish(),
				})
				.nullish(),
			status: z
				.looseObject({
					phase: z.string().nullish(),
					error_code: z.string().nullish(),
					error_message: z.string().nullish(),
					cloud: z.record(z.string(), z.json()).nullish(),
				})
				.nullish(),
		}),
	),
	'transitGatewayAttachments.update': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			spec: z
				.looseObject({
					display_name: z.string().nullish(),
					cloud: z.record(z.string(), z.json()).nullish(),
					environment: z.looseObject({ id: identifier.nullish() }).nullish(),
					network: z.looseObject({ id: identifier.nullish() }).nullish(),
				})
				.nullish(),
			status: z
				.looseObject({
					phase: z.string().nullish(),
					error_code: z.string().nullish(),
					error_message: z.string().nullish(),
					cloud: z.record(z.string(), z.json()).nullish(),
				})
				.nullish(),
		}),
	),
	'transitGatewayAttachments.delete': z.lazy(() => z.null()),
	'privateLinkAccesses.list': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			metadata: z
				.looseObject({
					first: z.string().nullish(),
					last: z.string().nullish(),
					prev: z.string().nullish(),
					next: z.string().nullish(),
					total_size: numeric.nullish(),
				})
				.nullish(),
			data: z.array(z.looseObject({})),
		}),
	),
	'privateLinkAccesses.create': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			spec: z
				.looseObject({
					display_name: z.string().nullish(),
					cloud: z.record(z.string(), z.json()).nullish(),
					environment: z.looseObject({ id: identifier.nullish() }).nullish(),
					network: z.looseObject({ id: identifier.nullish() }).nullish(),
				})
				.nullish(),
			status: z
				.looseObject({
					phase: z.string().nullish(),
					error_code: z.string().nullish(),
					error_message: z.string().nullish(),
				})
				.nullish(),
		}),
	),
	'privateLinkAccesses.get': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			spec: z
				.looseObject({
					display_name: z.string().nullish(),
					cloud: z.record(z.string(), z.json()).nullish(),
					environment: z.looseObject({ id: identifier.nullish() }).nullish(),
					network: z.looseObject({ id: identifier.nullish() }).nullish(),
				})
				.nullish(),
			status: z
				.looseObject({
					phase: z.string().nullish(),
					error_code: z.string().nullish(),
					error_message: z.string().nullish(),
				})
				.nullish(),
		}),
	),
	'privateLinkAccesses.update': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			spec: z
				.looseObject({
					display_name: z.string().nullish(),
					cloud: z.record(z.string(), z.json()).nullish(),
					environment: z.looseObject({ id: identifier.nullish() }).nullish(),
					network: z.looseObject({ id: identifier.nullish() }).nullish(),
				})
				.nullish(),
			status: z
				.looseObject({
					phase: z.string().nullish(),
					error_code: z.string().nullish(),
					error_message: z.string().nullish(),
				})
				.nullish(),
		}),
	),
	'privateLinkAccesses.delete': z.lazy(() => z.null()),
	'networkLinkServices.list': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			metadata: z
				.looseObject({
					first: z.string().nullish(),
					last: z.string().nullish(),
					prev: z.string().nullish(),
					next: z.string().nullish(),
					total_size: numeric.nullish(),
				})
				.nullish(),
			data: z.array(z.looseObject({})),
		}),
	),
	'networkLinkServices.create': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			spec: z
				.looseObject({
					display_name: z.string().nullish(),
					description: z.string().nullish(),
					accept: z.looseObject({}).nullish(),
					environment: z.looseObject({ id: identifier.nullish() }).nullish(),
					network: z.looseObject({ id: identifier.nullish() }).nullish(),
				})
				.nullish(),
			status: z
				.looseObject({
					phase: z.string().nullish(),
					error_code: z.string().nullish(),
					error_message: z.string().nullish(),
				})
				.nullish(),
		}),
	),
	'networkLinkServices.get': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			spec: z
				.looseObject({
					display_name: z.string().nullish(),
					description: z.string().nullish(),
					accept: z.looseObject({}).nullish(),
					environment: z.looseObject({ id: identifier.nullish() }).nullish(),
					network: z.looseObject({ id: identifier.nullish() }).nullish(),
				})
				.nullish(),
			status: z
				.looseObject({
					phase: z.string().nullish(),
					error_code: z.string().nullish(),
					error_message: z.string().nullish(),
				})
				.nullish(),
		}),
	),
	'networkLinkServices.update': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			spec: z
				.looseObject({
					display_name: z.string().nullish(),
					description: z.string().nullish(),
					accept: z.looseObject({}).nullish(),
					environment: z.looseObject({ id: identifier.nullish() }).nullish(),
					network: z.looseObject({ id: identifier.nullish() }).nullish(),
				})
				.nullish(),
			status: z
				.looseObject({
					phase: z.string().nullish(),
					error_code: z.string().nullish(),
					error_message: z.string().nullish(),
				})
				.nullish(),
		}),
	),
	'networkLinkServices.delete': z.lazy(() => z.null()),
	'networkLinkEndpoints.list': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			metadata: z
				.looseObject({
					first: z.string().nullish(),
					last: z.string().nullish(),
					prev: z.string().nullish(),
					next: z.string().nullish(),
					total_size: numeric.nullish(),
				})
				.nullish(),
			data: z.array(z.looseObject({})),
		}),
	),
	'networkLinkEndpoints.create': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			spec: z
				.looseObject({
					display_name: z.string().nullish(),
					description: z.string().nullish(),
					environment: z.looseObject({ id: identifier.nullish() }).nullish(),
					network: z.looseObject({ id: identifier.nullish() }).nullish(),
					network_link_service: z
						.looseObject({ id: identifier.nullish() })
						.nullish(),
				})
				.nullish(),
			status: z
				.looseObject({
					phase: z.string().nullish(),
					error_code: z.string().nullish(),
					error_message: z.string().nullish(),
					expires_at: z.string().nullish(),
				})
				.nullish(),
		}),
	),
	'networkLinkEndpoints.get': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			spec: z
				.looseObject({
					display_name: z.string().nullish(),
					description: z.string().nullish(),
					environment: z.looseObject({ id: identifier.nullish() }).nullish(),
					network: z.looseObject({ id: identifier.nullish() }).nullish(),
					network_link_service: z
						.looseObject({ id: identifier.nullish() })
						.nullish(),
				})
				.nullish(),
			status: z
				.looseObject({
					phase: z.string().nullish(),
					error_code: z.string().nullish(),
					error_message: z.string().nullish(),
					expires_at: z.string().nullish(),
				})
				.nullish(),
		}),
	),
	'networkLinkEndpoints.update': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			spec: z
				.looseObject({
					display_name: z.string().nullish(),
					description: z.string().nullish(),
					environment: z.looseObject({ id: identifier.nullish() }).nullish(),
					network: z.looseObject({ id: identifier.nullish() }).nullish(),
					network_link_service: z
						.looseObject({ id: identifier.nullish() })
						.nullish(),
				})
				.nullish(),
			status: z
				.looseObject({
					phase: z.string().nullish(),
					error_code: z.string().nullish(),
					error_message: z.string().nullish(),
					expires_at: z.string().nullish(),
				})
				.nullish(),
		}),
	),
	'networkLinkEndpoints.delete': z.lazy(() => z.null()),
	'networkLinkServiceAssociations.list': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			metadata: z
				.looseObject({
					first: z.string().nullish(),
					last: z.string().nullish(),
					prev: z.string().nullish(),
					next: z.string().nullish(),
					total_size: numeric.nullish(),
				})
				.nullish(),
			data: z.array(z.looseObject({})),
		}),
	),
	'networkLinkServiceAssociations.get': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			spec: z
				.looseObject({
					display_name: z.string().nullish(),
					description: z.string().nullish(),
					network_link_endpoint: z.string().nullish(),
					network_link_service: z
						.looseObject({ id: identifier.nullish() })
						.nullish(),
					environment: z.looseObject({ id: identifier.nullish() }).nullish(),
				})
				.nullish(),
			status: z
				.looseObject({
					phase: z.string().nullish(),
					error_code: z.string().nullish(),
					error_message: z.string().nullish(),
					expires_at: z.string().nullish(),
				})
				.nullish(),
		}),
	),
	'ipAddresses.list': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			metadata: z
				.looseObject({
					first: z.string().nullish(),
					last: z.string().nullish(),
					prev: z.string().nullish(),
					next: z.string().nullish(),
					total_size: numeric.nullish(),
				})
				.nullish(),
			data: z.array(z.looseObject({})),
		}),
	),
	'privateLinkAttachments.list': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			metadata: z
				.looseObject({
					first: z.string().nullish(),
					last: z.string().nullish(),
					prev: z.string().nullish(),
					next: z.string().nullish(),
					total_size: numeric.nullish(),
				})
				.nullish(),
			data: z.array(z.looseObject({})),
		}),
	),
	'privateLinkAttachments.create': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			spec: z
				.looseObject({
					display_name: z.string().nullish(),
					cloud: z.string().nullish(),
					region: z.string().nullish(),
					environment: z.looseObject({ id: identifier.nullish() }).nullish(),
				})
				.nullish(),
			status: z
				.looseObject({
					phase: z.string().nullish(),
					error_code: z.string().nullish(),
					error_message: z.string().nullish(),
					dns_domain: z.string().nullish(),
					cloud: z.record(z.string(), z.json()).nullish(),
				})
				.nullish(),
		}),
	),
	'privateLinkAttachments.get': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			spec: z
				.looseObject({
					display_name: z.string().nullish(),
					cloud: z.string().nullish(),
					region: z.string().nullish(),
					environment: z.looseObject({ id: identifier.nullish() }).nullish(),
				})
				.nullish(),
			status: z
				.looseObject({
					phase: z.string().nullish(),
					error_code: z.string().nullish(),
					error_message: z.string().nullish(),
					dns_domain: z.string().nullish(),
					cloud: z.record(z.string(), z.json()).nullish(),
				})
				.nullish(),
		}),
	),
	'privateLinkAttachments.update': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			spec: z
				.looseObject({
					display_name: z.string().nullish(),
					cloud: z.string().nullish(),
					region: z.string().nullish(),
					environment: z.looseObject({ id: identifier.nullish() }).nullish(),
				})
				.nullish(),
			status: z
				.looseObject({
					phase: z.string().nullish(),
					error_code: z.string().nullish(),
					error_message: z.string().nullish(),
					dns_domain: z.string().nullish(),
					cloud: z.record(z.string(), z.json()).nullish(),
				})
				.nullish(),
		}),
	),
	'privateLinkAttachments.delete': z.lazy(() => z.null()),
	'privateLinkAttachmentConnections.list': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			metadata: z
				.looseObject({
					first: z.string().nullish(),
					last: z.string().nullish(),
					prev: z.string().nullish(),
					next: z.string().nullish(),
					total_size: numeric.nullish(),
				})
				.nullish(),
			data: z.array(z.looseObject({})),
		}),
	),
	'privateLinkAttachmentConnections.create': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			spec: z
				.looseObject({
					display_name: z.string().nullish(),
					cloud: z.record(z.string(), z.json()).nullish(),
					environment: z.looseObject({ id: identifier.nullish() }).nullish(),
					private_link_attachment: z
						.looseObject({ id: identifier.nullish() })
						.nullish(),
				})
				.nullish(),
			status: z
				.looseObject({
					phase: z.string().nullish(),
					error_code: z.string().nullish(),
					error_message: z.string().nullish(),
					cloud: z.record(z.string(), z.json()).nullish(),
				})
				.nullish(),
		}),
	),
	'privateLinkAttachmentConnections.get': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			spec: z
				.looseObject({
					display_name: z.string().nullish(),
					cloud: z.record(z.string(), z.json()).nullish(),
					environment: z.looseObject({ id: identifier.nullish() }).nullish(),
					private_link_attachment: z
						.looseObject({ id: identifier.nullish() })
						.nullish(),
				})
				.nullish(),
			status: z
				.looseObject({
					phase: z.string().nullish(),
					error_code: z.string().nullish(),
					error_message: z.string().nullish(),
					cloud: z.record(z.string(), z.json()).nullish(),
				})
				.nullish(),
		}),
	),
	'privateLinkAttachmentConnections.update': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			spec: z
				.looseObject({
					display_name: z.string().nullish(),
					cloud: z.record(z.string(), z.json()).nullish(),
					environment: z.looseObject({ id: identifier.nullish() }).nullish(),
					private_link_attachment: z
						.looseObject({ id: identifier.nullish() })
						.nullish(),
				})
				.nullish(),
			status: z
				.looseObject({
					phase: z.string().nullish(),
					error_code: z.string().nullish(),
					error_message: z.string().nullish(),
					cloud: z.record(z.string(), z.json()).nullish(),
				})
				.nullish(),
		}),
	),
	'privateLinkAttachmentConnections.delete': z.lazy(() => z.null()),
	'identityProviders.list': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			metadata: z
				.looseObject({
					first: z.string().nullish(),
					last: z.string().nullish(),
					prev: z.string().nullish(),
					next: z.string().nullish(),
					total_size: numeric.nullish(),
				})
				.nullish(),
			data: z.array(
				z.looseObject({
					id: identifier.nullish(),
					description: z.string().nullish(),
					state: z.string().nullish(),
				}),
			),
		}),
	),
	'identityProviders.create': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			display_name: z.string().nullish(),
			description: z.string().nullish(),
			identity_claim: z.string().nullish(),
			state: z.string().nullish(),
			issuer: z.string().nullish(),
			jwks_uri: z.string().nullish(),
			keys: z.array(z.looseObject({})).nullish(),
		}),
	),
	'identityProviders.get': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			display_name: z.string().nullish(),
			description: z.string().nullish(),
			identity_claim: z.string().nullish(),
			state: z.string().nullish(),
			issuer: z.string().nullish(),
			jwks_uri: z.string().nullish(),
			keys: z.array(z.looseObject({})).nullish(),
		}),
	),
	'identityProviders.update': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			display_name: z.string().nullish(),
			description: z.string().nullish(),
			identity_claim: z.string().nullish(),
			state: z.string().nullish(),
			issuer: z.string().nullish(),
			jwks_uri: z.string().nullish(),
			keys: z.array(z.looseObject({})).nullish(),
		}),
	),
	'identityProviders.delete': z.lazy(() => z.null()),
	'jwks.refreshJsonWebKeySet': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			spec: z.looseObject({ jwks_status: z.string().nullish() }).nullish(),
			status: z
				.looseObject({
					jwks_status: z.string().nullish(),
					jwks_last_refresh_at: z.string().nullish(),
				})
				.nullish(),
		}),
	),
	'identityPools.list': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			metadata: z
				.looseObject({
					first: z.string().nullish(),
					last: z.string().nullish(),
					prev: z.string().nullish(),
					next: z.string().nullish(),
					total_size: numeric.nullish(),
				})
				.nullish(),
			data: z.array(
				z.looseObject({
					id: identifier.nullish(),
					description: z.string().nullish(),
					state: z.string().nullish(),
				}),
			),
		}),
	),
	'identityPools.create': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			display_name: z.string().nullish(),
			description: z.string().nullish(),
			identity_claim: z.string().nullish(),
			filter: z.string().nullish(),
			principal: z.string().nullish(),
			state: z.string().nullish(),
		}),
	),
	'identityPools.get': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			display_name: z.string().nullish(),
			description: z.string().nullish(),
			identity_claim: z.string().nullish(),
			filter: z.string().nullish(),
			principal: z.string().nullish(),
			state: z.string().nullish(),
		}),
	),
	'identityPools.update': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			display_name: z.string().nullish(),
			description: z.string().nullish(),
			identity_claim: z.string().nullish(),
			filter: z.string().nullish(),
			principal: z.string().nullish(),
			state: z.string().nullish(),
		}),
	),
	'identityPools.delete': z.lazy(() => z.null()),
	'clientQuotas.list': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			metadata: z
				.looseObject({
					first: z.string().nullish(),
					last: z.string().nullish(),
					prev: z.string().nullish(),
					next: z.string().nullish(),
					total_size: numeric.nullish(),
				})
				.nullish(),
			data: z.array(z.looseObject({})),
		}),
	),
	'clientQuotas.create': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			spec: z
				.looseObject({
					display_name: z.string().nullish(),
					description: z.string().nullish(),
					throughput: z.looseObject({}).nullish(),
					cluster: z.looseObject({ id: identifier.nullish() }).nullish(),
					principals: z.array(z.json()).nullish(),
					environment: z
						.union([
							z.looseObject({ id: identifier.nullish() }),
							z.array(z.looseObject({ id: identifier.nullish() })),
						])
						.nullish(),
				})
				.nullish(),
		}),
	),
	'clientQuotas.get': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			spec: z
				.looseObject({
					display_name: z.string().nullish(),
					description: z.string().nullish(),
					throughput: z.looseObject({}).nullish(),
					cluster: z.looseObject({ id: identifier.nullish() }).nullish(),
					principals: z.array(z.json()).nullish(),
					environment: z
						.union([
							z.looseObject({ id: identifier.nullish() }),
							z.array(z.looseObject({ id: identifier.nullish() })),
						])
						.nullish(),
				})
				.nullish(),
		}),
	),
	'clientQuotas.update': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			spec: z
				.looseObject({
					display_name: z.string().nullish(),
					description: z.string().nullish(),
					throughput: z.looseObject({}).nullish(),
					cluster: z.looseObject({ id: identifier.nullish() }).nullish(),
					principals: z.array(z.json()).nullish(),
					environment: z
						.union([
							z.looseObject({ id: identifier.nullish() }),
							z.array(z.looseObject({ id: identifier.nullish() })),
						])
						.nullish(),
				})
				.nullish(),
		}),
	),
	'clientQuotas.delete': z.lazy(() => z.null()),
	'keys.list': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			metadata: z
				.looseObject({
					first: z.string().nullish(),
					last: z.string().nullish(),
					prev: z.string().nullish(),
					next: z.string().nullish(),
					total_size: numeric.nullish(),
				})
				.nullish(),
			data: z.array(
				z.looseObject({
					id: identifier.nullish(),
					state: z.string().nullish(),
				}),
			),
		}),
	),
	'keys.create': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			key: z.record(z.string(), z.json()).nullish(),
			display_name: z.string().nullish(),
			provider: z.string().nullish(),
			state: z.string().nullish(),
			validation: z
				.looseObject({
					phase: z.string().nullish(),
					message: z.string().nullish(),
					since: z.string().nullish(),
					region: z.string().nullish(),
				})
				.nullish(),
		}),
	),
	'keys.get': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			key: z.record(z.string(), z.json()).nullish(),
			display_name: z.string().nullish(),
			provider: z.string().nullish(),
			state: z.string().nullish(),
			validation: z
				.looseObject({
					phase: z.string().nullish(),
					message: z.string().nullish(),
					since: z.string().nullish(),
					region: z.string().nullish(),
				})
				.nullish(),
		}),
	),
	'keys.update': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			key: z.record(z.string(), z.json()).nullish(),
			display_name: z.string().nullish(),
			provider: z.string().nullish(),
			state: z.string().nullish(),
			validation: z
				.looseObject({
					phase: z.string().nullish(),
					message: z.string().nullish(),
					since: z.string().nullish(),
					region: z.string().nullish(),
				})
				.nullish(),
		}),
	),
	'keys.delete': z.lazy(() => z.null()),
	'costs.list': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			metadata: z.looseObject({ next: z.string().nullish() }).nullish(),
			data: z.array(
				z.looseObject({
					id: identifier.nullish(),
					description: z.string().nullish(),
				}),
			),
		}),
	),
	'groupMappings.list': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			metadata: z
				.looseObject({
					first: z.string().nullish(),
					last: z.string().nullish(),
					prev: z.string().nullish(),
					next: z.string().nullish(),
					total_size: numeric.nullish(),
				})
				.nullish(),
			data: z.array(
				z.looseObject({
					id: identifier.nullish(),
					description: z.string().nullish(),
					state: z.string().nullish(),
				}),
			),
		}),
	),
	'groupMappings.create': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			display_name: z.string().nullish(),
			description: z.string().nullish(),
			filter: z.string().nullish(),
			principal: z.string().nullish(),
			state: z.string().nullish(),
		}),
	),
	'groupMappings.get': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			display_name: z.string().nullish(),
			description: z.string().nullish(),
			filter: z.string().nullish(),
			principal: z.string().nullish(),
			state: z.string().nullish(),
		}),
	),
	'groupMappings.update': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			display_name: z.string().nullish(),
			description: z.string().nullish(),
			filter: z.string().nullish(),
			principal: z.string().nullish(),
			state: z.string().nullish(),
		}),
	),
	'groupMappings.delete': z.lazy(() => z.null()),
	'computePools.list': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			metadata: z
				.looseObject({
					first: z.string().nullish(),
					last: z.string().nullish(),
					prev: z.string().nullish(),
					next: z.string().nullish(),
					total_size: numeric.nullish(),
				})
				.nullish(),
			data: z.array(z.looseObject({})),
		}),
	),
	'computePools.create': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			spec: z
				.looseObject({
					display_name: z.string().nullish(),
					cloud: z.string().nullish(),
					region: z.string().nullish(),
					max_cfu: numeric.nullish(),
					enable_ai: z.boolean().nullish(),
					default_pool: z.boolean().nullish(),
					environment: z.looseObject({ id: identifier.nullish() }).nullish(),
					network: z.looseObject({ id: identifier.nullish() }).nullish(),
					byok: z.looseObject({ id: identifier.nullish() }).nullish(),
				})
				.nullish(),
			status: z
				.looseObject({
					phase: z.string().nullish(),
					current_cfu: numeric.nullish(),
				})
				.nullish(),
		}),
	),
	'computePools.get': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			spec: z
				.looseObject({
					display_name: z.string().nullish(),
					cloud: z.string().nullish(),
					region: z.string().nullish(),
					max_cfu: numeric.nullish(),
					enable_ai: z.boolean().nullish(),
					default_pool: z.boolean().nullish(),
					environment: z.looseObject({ id: identifier.nullish() }).nullish(),
					network: z.looseObject({ id: identifier.nullish() }).nullish(),
					byok: z.looseObject({ id: identifier.nullish() }).nullish(),
				})
				.nullish(),
			status: z
				.looseObject({
					phase: z.string().nullish(),
					current_cfu: numeric.nullish(),
				})
				.nullish(),
		}),
	),
	'computePools.update': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			spec: z
				.looseObject({
					display_name: z.string().nullish(),
					cloud: z.string().nullish(),
					region: z.string().nullish(),
					max_cfu: numeric.nullish(),
					enable_ai: z.boolean().nullish(),
					default_pool: z.boolean().nullish(),
					environment: z.looseObject({ id: identifier.nullish() }).nullish(),
					network: z.looseObject({ id: identifier.nullish() }).nullish(),
					byok: z.looseObject({ id: identifier.nullish() }).nullish(),
				})
				.nullish(),
			status: z
				.looseObject({
					phase: z.string().nullish(),
					current_cfu: numeric.nullish(),
				})
				.nullish(),
		}),
	),
	'computePools.delete': z.lazy(() => z.null()),
	'regions.list': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			metadata: z
				.looseObject({
					first: z.string().nullish(),
					last: z.string().nullish(),
					prev: z.string().nullish(),
					next: z.string().nullish(),
					total_size: numeric.nullish(),
				})
				.nullish(),
			data: z.array(z.looseObject({ id: identifier.nullish() })),
		}),
	),
	'orgComputePoolConfigs.get': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			organization_id: identifier.nullish(),
			spec: z
				.looseObject({
					default_pool_enabled: z.boolean().nullish(),
					default_pool_max_cfu: numeric.nullish(),
				})
				.nullish(),
		}),
	),
	'orgComputePoolConfigs.update': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			organization_id: identifier.nullish(),
			spec: z
				.looseObject({
					default_pool_enabled: z.boolean().nullish(),
					default_pool_max_cfu: numeric.nullish(),
				})
				.nullish(),
		}),
	),
	'dnsForwarders.list': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			metadata: z
				.looseObject({
					first: z.string().nullish(),
					last: z.string().nullish(),
					prev: z.string().nullish(),
					next: z.string().nullish(),
					total_size: numeric.nullish(),
				})
				.nullish(),
			data: z.array(z.looseObject({})),
		}),
	),
	'dnsForwarders.create': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			spec: z
				.looseObject({
					display_name: z.string().nullish(),
					domains: z.array(z.string()).nullish(),
					config: z.record(z.string(), z.json()).nullish(),
					environment: z.looseObject({ id: identifier.nullish() }).nullish(),
					gateway: z.looseObject({ id: identifier.nullish() }).nullish(),
				})
				.nullish(),
			status: z
				.looseObject({
					phase: z.string().nullish(),
					error_code: z.string().nullish(),
					error_message: z.string().nullish(),
				})
				.nullish(),
		}),
	),
	'dnsForwarders.get': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			spec: z
				.looseObject({
					display_name: z.string().nullish(),
					domains: z.array(z.string()).nullish(),
					config: z.record(z.string(), z.json()).nullish(),
					environment: z.looseObject({ id: identifier.nullish() }).nullish(),
					gateway: z.looseObject({ id: identifier.nullish() }).nullish(),
				})
				.nullish(),
			status: z
				.looseObject({
					phase: z.string().nullish(),
					error_code: z.string().nullish(),
					error_message: z.string().nullish(),
				})
				.nullish(),
		}),
	),
	'dnsForwarders.update': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			spec: z
				.looseObject({
					display_name: z.string().nullish(),
					domains: z.array(z.string()).nullish(),
					config: z.record(z.string(), z.json()).nullish(),
					environment: z.looseObject({ id: identifier.nullish() }).nullish(),
					gateway: z.looseObject({ id: identifier.nullish() }).nullish(),
				})
				.nullish(),
			status: z
				.looseObject({
					phase: z.string().nullish(),
					error_code: z.string().nullish(),
					error_message: z.string().nullish(),
				})
				.nullish(),
		}),
	),
	'dnsForwarders.delete': z.lazy(() => z.null()),
	'accessPoints.list': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			metadata: z
				.looseObject({
					first: z.string().nullish(),
					last: z.string().nullish(),
					prev: z.string().nullish(),
					next: z.string().nullish(),
					total_size: numeric.nullish(),
				})
				.nullish(),
			data: z.array(z.looseObject({})),
		}),
	),
	'accessPoints.create': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			spec: z
				.looseObject({
					display_name: z.string().nullish(),
					config: z.record(z.string(), z.json()).nullish(),
					environment: z.looseObject({ id: identifier.nullish() }).nullish(),
					gateway: z.looseObject({ id: identifier.nullish() }).nullish(),
				})
				.nullish(),
			status: z
				.looseObject({
					phase: z.string().nullish(),
					error_code: z.string().nullish(),
					error_message: z.string().nullish(),
					config: z.record(z.string(), z.json()).nullish(),
				})
				.nullish(),
		}),
	),
	'accessPoints.get': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			spec: z
				.looseObject({
					display_name: z.string().nullish(),
					config: z.record(z.string(), z.json()).nullish(),
					environment: z.looseObject({ id: identifier.nullish() }).nullish(),
					gateway: z.looseObject({ id: identifier.nullish() }).nullish(),
				})
				.nullish(),
			status: z
				.looseObject({
					phase: z.string().nullish(),
					error_code: z.string().nullish(),
					error_message: z.string().nullish(),
					config: z.record(z.string(), z.json()).nullish(),
				})
				.nullish(),
		}),
	),
	'accessPoints.update': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			spec: z
				.looseObject({
					display_name: z.string().nullish(),
					config: z.record(z.string(), z.json()).nullish(),
					environment: z.looseObject({ id: identifier.nullish() }).nullish(),
					gateway: z.looseObject({ id: identifier.nullish() }).nullish(),
				})
				.nullish(),
			status: z
				.looseObject({
					phase: z.string().nullish(),
					error_code: z.string().nullish(),
					error_message: z.string().nullish(),
					config: z.record(z.string(), z.json()).nullish(),
				})
				.nullish(),
		}),
	),
	'accessPoints.delete': z.lazy(() => z.null()),
	'dnsRecords.list': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			metadata: z
				.looseObject({
					first: z.string().nullish(),
					last: z.string().nullish(),
					prev: z.string().nullish(),
					next: z.string().nullish(),
					total_size: numeric.nullish(),
				})
				.nullish(),
			data: z.array(z.looseObject({})),
		}),
	),
	'dnsRecords.create': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			spec: z
				.looseObject({
					display_name: z.string().nullish(),
					domain: z.string().nullish(),
					config: z.record(z.string(), z.json()).nullish(),
					environment: z.looseObject({ id: identifier.nullish() }).nullish(),
					gateway: z.looseObject({ id: identifier.nullish() }).nullish(),
				})
				.nullish(),
			status: z
				.looseObject({
					phase: z.string().nullish(),
					error_code: z.string().nullish(),
					error_message: z.string().nullish(),
				})
				.nullish(),
		}),
	),
	'dnsRecords.get': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			spec: z
				.looseObject({
					display_name: z.string().nullish(),
					domain: z.string().nullish(),
					config: z.record(z.string(), z.json()).nullish(),
					environment: z.looseObject({ id: identifier.nullish() }).nullish(),
					gateway: z.looseObject({ id: identifier.nullish() }).nullish(),
				})
				.nullish(),
			status: z
				.looseObject({
					phase: z.string().nullish(),
					error_code: z.string().nullish(),
					error_message: z.string().nullish(),
				})
				.nullish(),
		}),
	),
	'dnsRecords.update': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			spec: z
				.looseObject({
					display_name: z.string().nullish(),
					domain: z.string().nullish(),
					config: z.record(z.string(), z.json()).nullish(),
					environment: z.looseObject({ id: identifier.nullish() }).nullish(),
					gateway: z.looseObject({ id: identifier.nullish() }).nullish(),
				})
				.nullish(),
			status: z
				.looseObject({
					phase: z.string().nullish(),
					error_code: z.string().nullish(),
					error_message: z.string().nullish(),
				})
				.nullish(),
		}),
	),
	'dnsRecords.delete': z.lazy(() => z.null()),
	'certificateAuthorities.list': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			metadata: z
				.looseObject({
					first: z.string().nullish(),
					last: z.string().nullish(),
					prev: z.string().nullish(),
					next: z.string().nullish(),
					total_size: numeric.nullish(),
				})
				.nullish(),
			data: z.array(
				z.looseObject({
					id: identifier.nullish(),
					description: z.string().nullish(),
					state: z.string().nullish(),
				}),
			),
		}),
	),
	'certificateAuthorities.create': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			display_name: z.string().nullish(),
			description: z.string().nullish(),
			fingerprints: z.array(z.string()).nullish(),
			expiration_dates: z.array(z.string()).nullish(),
			serial_numbers: z.array(z.string()).nullish(),
			certificate_chain_filename: z.string().nullish(),
			crl_source: z.string().nullish(),
			crl_url: z.string().nullish(),
			crl_updated_at: z.string().nullish(),
			state: z.string().nullish(),
			require_crl_on_client_certificate: z.boolean().nullish(),
		}),
	),
	'certificateAuthorities.get': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			display_name: z.string().nullish(),
			description: z.string().nullish(),
			fingerprints: z.array(z.string()).nullish(),
			expiration_dates: z.array(z.string()).nullish(),
			serial_numbers: z.array(z.string()).nullish(),
			certificate_chain_filename: z.string().nullish(),
			crl_source: z.string().nullish(),
			crl_url: z.string().nullish(),
			crl_updated_at: z.string().nullish(),
			state: z.string().nullish(),
			require_crl_on_client_certificate: z.boolean().nullish(),
		}),
	),
	'certificateAuthorities.update': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			display_name: z.string().nullish(),
			description: z.string().nullish(),
			fingerprints: z.array(z.string()).nullish(),
			expiration_dates: z.array(z.string()).nullish(),
			serial_numbers: z.array(z.string()).nullish(),
			certificate_chain_filename: z.string().nullish(),
			crl_source: z.string().nullish(),
			crl_url: z.string().nullish(),
			crl_updated_at: z.string().nullish(),
			state: z.string().nullish(),
			require_crl_on_client_certificate: z.boolean().nullish(),
		}),
	),
	'certificateAuthorities.delete': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			display_name: z.string().nullish(),
			description: z.string().nullish(),
			fingerprints: z.array(z.string()).nullish(),
			expiration_dates: z.array(z.string()).nullish(),
			serial_numbers: z.array(z.string()).nullish(),
			certificate_chain_filename: z.string().nullish(),
			crl_source: z.string().nullish(),
			crl_url: z.string().nullish(),
			crl_updated_at: z.string().nullish(),
			state: z.string().nullish(),
			require_crl_on_client_certificate: z.boolean().nullish(),
		}),
	),
	'certificateIdentityPools.list': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			metadata: z
				.looseObject({
					first: z.string().nullish(),
					last: z.string().nullish(),
					prev: z.string().nullish(),
					next: z.string().nullish(),
					total_size: numeric.nullish(),
				})
				.nullish(),
			data: z.array(
				z.looseObject({
					id: identifier.nullish(),
					description: z.string().nullish(),
					state: z.string().nullish(),
				}),
			),
		}),
	),
	'certificateIdentityPools.create': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			display_name: z.string().nullish(),
			description: z.string().nullish(),
			external_identifier: z.string().nullish(),
			filter: z.string().nullish(),
			principal: z.string().nullish(),
			state: z.string().nullish(),
		}),
	),
	'certificateIdentityPools.get': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			display_name: z.string().nullish(),
			description: z.string().nullish(),
			external_identifier: z.string().nullish(),
			filter: z.string().nullish(),
			principal: z.string().nullish(),
			state: z.string().nullish(),
		}),
	),
	'certificateIdentityPools.update': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			display_name: z.string().nullish(),
			description: z.string().nullish(),
			external_identifier: z.string().nullish(),
			filter: z.string().nullish(),
			principal: z.string().nullish(),
			state: z.string().nullish(),
		}),
	),
	'certificateIdentityPools.delete': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			display_name: z.string().nullish(),
			description: z.string().nullish(),
			external_identifier: z.string().nullish(),
			filter: z.string().nullish(),
			principal: z.string().nullish(),
			state: z.string().nullish(),
		}),
	),
	'flinkArtifacts.list': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			metadata: z
				.looseObject({
					first: z.string().nullish(),
					last: z.string().nullish(),
					prev: z.string().nullish(),
					next: z.string().nullish(),
					total_size: numeric.nullish(),
				})
				.nullish(),
			data: z.array(
				z.looseObject({
					id: identifier.nullish(),
					description: z.string().nullish(),
				}),
			),
		}),
	),
	'flinkArtifacts.get': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			cloud: z.string().nullish(),
			region: z.string().nullish(),
			environment: z.string().nullish(),
			display_name: z.string().nullish(),
			class: z.string().nullish(),
			content_format: z.string().nullish(),
			description: z.string().nullish(),
			documentation_link: z.string().nullish(),
			runtime_language: z.string().nullish(),
			versions: z.array(z.looseObject({})).nullish(),
		}),
	),
	'flinkArtifacts.update': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			cloud: z.string().nullish(),
			region: z.string().nullish(),
			environment: z.string().nullish(),
			display_name: z.string().nullish(),
			class: z.string().nullish(),
			content_format: z.string().nullish(),
			description: z.string().nullish(),
			documentation_link: z.string().nullish(),
			runtime_language: z.string().nullish(),
			versions: z.array(z.looseObject({})).nullish(),
		}),
	),
	'flinkArtifacts.delete': z.lazy(() => z.null()),
	'gateways.list': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			metadata: z
				.looseObject({
					first: z.string().nullish(),
					last: z.string().nullish(),
					prev: z.string().nullish(),
					next: z.string().nullish(),
					total_size: numeric.nullish(),
				})
				.nullish(),
			data: z.array(z.looseObject({})),
		}),
	),
	'gateways.create': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			spec: z
				.looseObject({
					display_name: z.string().nullish(),
					config: z.record(z.string(), z.json()).nullish(),
					environment: z.looseObject({ id: identifier.nullish() }).nullish(),
				})
				.nullish(),
			status: z
				.looseObject({
					phase: z.string().nullish(),
					error_code: z.string().nullish(),
					error_message: z.string().nullish(),
					cloud_gateway: z.record(z.string(), z.json()).nullish(),
				})
				.nullish(),
		}),
	),
	'gateways.get': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			spec: z
				.looseObject({
					display_name: z.string().nullish(),
					config: z.record(z.string(), z.json()).nullish(),
					environment: z.looseObject({ id: identifier.nullish() }).nullish(),
				})
				.nullish(),
			status: z
				.looseObject({
					phase: z.string().nullish(),
					error_code: z.string().nullish(),
					error_message: z.string().nullish(),
					cloud_gateway: z.record(z.string(), z.json()).nullish(),
				})
				.nullish(),
		}),
	),
	'gateways.update': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			spec: z
				.looseObject({
					display_name: z.string().nullish(),
					config: z.record(z.string(), z.json()).nullish(),
					environment: z.looseObject({ id: identifier.nullish() }).nullish(),
				})
				.nullish(),
			status: z
				.looseObject({
					phase: z.string().nullish(),
					error_code: z.string().nullish(),
					error_message: z.string().nullish(),
					cloud_gateway: z.record(z.string(), z.json()).nullish(),
				})
				.nullish(),
		}),
	),
	'gateways.delete': z.lazy(() => z.null()),
	'customConnectPlugins.list': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			metadata: z
				.looseObject({
					first: z.string().nullish(),
					last: z.string().nullish(),
					prev: z.string().nullish(),
					next: z.string().nullish(),
					total_size: numeric.nullish(),
				})
				.nullish(),
			data: z.array(z.looseObject({})),
		}),
	),
	'customConnectPlugins.create': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			spec: z
				.looseObject({
					cloud: z.string().nullish(),
					display_name: z.string().nullish(),
					description: z.string().nullish(),
					runtime_language: z.string().nullish(),
					environment: z.looseObject({ id: identifier.nullish() }).nullish(),
				})
				.nullish(),
		}),
	),
	'customConnectPlugins.get': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			spec: z
				.looseObject({
					cloud: z.string().nullish(),
					display_name: z.string().nullish(),
					description: z.string().nullish(),
					runtime_language: z.string().nullish(),
					environment: z.looseObject({ id: identifier.nullish() }).nullish(),
				})
				.nullish(),
		}),
	),
	'customConnectPlugins.update': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			spec: z
				.looseObject({
					cloud: z.string().nullish(),
					display_name: z.string().nullish(),
					description: z.string().nullish(),
					runtime_language: z.string().nullish(),
					environment: z.looseObject({ id: identifier.nullish() }).nullish(),
				})
				.nullish(),
		}),
	),
	'customConnectPlugins.delete': z.lazy(() => z.null()),
	'customConnectPluginVersions.list': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			metadata: z
				.looseObject({
					first: z.string().nullish(),
					last: z.string().nullish(),
					prev: z.string().nullish(),
					next: z.string().nullish(),
					total_size: numeric.nullish(),
				})
				.nullish(),
			data: z.array(
				z.looseObject({
					id: identifier,
					spec: z
						.looseObject({
							version: z.string().nullish(),
							content_format: z.string().nullish(),
						})
						.nullish(),
					status: z.looseObject({ phase: z.string().nullish() }).nullish(),
				}),
			),
		}),
	),
	'customConnectPluginVersions.get': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			spec: z
				.looseObject({
					version: z.string().nullish(),
					sensitive_config_properties: z.array(z.string()).nullish(),
					documentation_link: z.string().nullish(),
					content_format: z.string().nullish(),
					connector_classes: z.array(z.json()).nullish(),
					upload_source: z.record(z.string(), z.json()).nullish(),
					environment: z.looseObject({ id: identifier.nullish() }).nullish(),
				})
				.nullish(),
			status: z
				.looseObject({
					phase: z.string().nullish(),
					error_message: z.string().nullish(),
				})
				.nullish(),
		}),
	),
	'customConnectPluginVersions.delete': z.lazy(() => z.null()),
	'externalKafkaClusters.list': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			metadata: z
				.looseObject({
					first: z.string().nullish(),
					last: z.string().nullish(),
					prev: z.string().nullish(),
					next: z.string().nullish(),
					total_size: numeric.nullish(),
				})
				.nullish(),
			data: z.array(z.looseObject({})),
		}),
	),
	'externalKafkaClusters.create': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			display_name: z.string().nullish(),
			confluent_platform_kafka_cluster_id: identifier.nullish(),
			cloud: z.string().nullish(),
			region: z.string().nullish(),
			environment: z
				.looseObject({
					id: identifier.nullish(),
					environment: z.string().nullish(),
					related: z.string().nullish(),
					resource_name: z.string().nullish(),
				})
				.nullish(),
		}),
	),
	'externalKafkaClusters.get': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			display_name: z.string().nullish(),
			confluent_platform_kafka_cluster_id: identifier.nullish(),
			cloud: z.string().nullish(),
			region: z.string().nullish(),
			environment: z
				.looseObject({
					id: identifier.nullish(),
					environment: z.string().nullish(),
					related: z.string().nullish(),
					resource_name: z.string().nullish(),
				})
				.nullish(),
		}),
	),
	'externalKafkaClusters.delete': z.lazy(() => z.null()),
	'connectClusters.list': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			metadata: z
				.looseObject({
					first: z.string().nullish(),
					last: z.string().nullish(),
					prev: z.string().nullish(),
					next: z.string().nullish(),
					total_size: numeric.nullish(),
				})
				.nullish(),
			data: z.array(z.looseObject({})),
		}),
	),
	'connectClusters.create': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			confluent_platform_connect_cluster_id: identifier.nullish(),
			kafka_cluster_id: identifier.nullish(),
			usm_kafka_cluster_id: identifier.nullish(),
			cloud: z.string().nullish(),
			region: z.string().nullish(),
			management_mode: z.string().nullish(),
			environment: z
				.looseObject({
					id: identifier.nullish(),
					environment: z.string().nullish(),
					related: z.string().nullish(),
					resource_name: z.string().nullish(),
				})
				.nullish(),
		}),
	),
	'connectClusters.get': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			confluent_platform_connect_cluster_id: identifier.nullish(),
			kafka_cluster_id: identifier.nullish(),
			usm_kafka_cluster_id: identifier.nullish(),
			cloud: z.string().nullish(),
			region: z.string().nullish(),
			management_mode: z.string().nullish(),
			environment: z
				.looseObject({
					id: identifier.nullish(),
					environment: z.string().nullish(),
					related: z.string().nullish(),
					resource_name: z.string().nullish(),
				})
				.nullish(),
		}),
	),
	'connectClusters.delete': z.lazy(() => z.null()),
	'connectClusters.readConnectClusterManagementMode': z.lazy(() =>
		z.looseObject({ management_mode: z.string().nullish() }),
	),
	'connectClusters.update': z.lazy(() =>
		z.looseObject({ management_mode: z.string().nullish() }),
	),
	'endpoints.list': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			metadata: z
				.looseObject({
					first: z.string().nullish(),
					last: z.string().nullish(),
					prev: z.string().nullish(),
					next: z.string().nullish(),
					total_size: numeric.nullish(),
				})
				.nullish(),
			data: z.array(z.looseObject({})),
		}),
	),
	'scimUsers.delete': z.lazy(() => z.null()),
	'environments.rename': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			display_name: z.string().nullish(),
			stream_governance_config: z
				.looseObject({ package: z.string().nullish() })
				.nullish(),
		}),
	),
	'environments.createWithGovernance': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			display_name: z.string().nullish(),
			stream_governance_config: z
				.looseObject({ package: z.string().nullish() })
				.nullish(),
		}),
	),
	'environments.create': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			display_name: z.string().nullish(),
			stream_governance_config: z
				.looseObject({ package: z.string().nullish() })
				.nullish(),
		}),
	),
	'subscriptions.setState': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			current_state: z.string().nullish(),
			notification_type: z
				.looseObject({
					id: identifier.nullish(),
					related: z.string().nullish(),
					resource_name: z.string().nullish(),
				})
				.nullish(),
			integrations: z
				.array(z.looseObject({ id: identifier.nullish() }))
				.nullish(),
		}),
	),
	'resourcePreferences.setState': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			resource: z.string().nullish(),
			resource_type: z.string().nullish(),
			current_state: z.string().nullish(),
		}),
	),
	'resourceSubscriptions.setState': z.lazy(() =>
		z.looseObject({
			api_version: z.string().nullish(),
			kind: z.string().nullish(),
			id: identifier.nullish(),
			metadata: z
				.looseObject({
					self: z.string().nullish(),
					resource_name: z.string().nullish(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					deleted_at: z.string().nullish(),
				})
				.nullish(),
			resource: z.string().nullish(),
			resource_type: z.string().nullish(),
			current_state: z.string().nullish(),
			notification_type: z
				.looseObject({
					id: identifier.nullish(),
					related: z.string().nullish(),
					resource_name: z.string().nullish(),
				})
				.nullish(),
			integrations: z
				.array(z.looseObject({ id: identifier.nullish() }))
				.nullish(),
		}),
	),
	'connectors.list': z.lazy(() => z.array(z.string())),
	'connectors.create': z.lazy(() =>
		z.looseObject({
			name: z.string(),
			config: z.record(z.string(), z.json()).optional(),
			type: z.string().optional(),
		}),
	),
	'connectors.listExpanded': z.lazy(() =>
		z.record(
			z.string(),
			z.looseObject({
				info: z
					.looseObject({
						name: z.string(),
						config: z.record(z.string(), z.json()).optional(),
						type: z.string().optional(),
					})
					.optional(),
				status: z.json().optional(),
				id: z.json().optional(),
			}),
		),
	),
	'connectors.getConfig': z.lazy(() => z.record(z.string(), z.json())),
	'connectors.replaceConfig': z.lazy(() =>
		z.looseObject({
			name: z.string(),
			config: z.record(z.string(), z.json()).optional(),
			type: z.string().optional(),
		}),
	),
	'connectors.get': z.lazy(() =>
		z.looseObject({
			name: z.string(),
			config: z.record(z.string(), z.json()).optional(),
			type: z.string().optional(),
		}),
	),
	'connectors.delete': z.lazy(() =>
		z.looseObject({ error: z.json().nullish() }).nullable(),
	),
	'connectors.pause': z.lazy(() => z.null()),
	'connectors.resume': z.lazy(() => z.null()),
	'connectors.restart': z.lazy(() => z.null()),
	'connectors.status': z.lazy(() =>
		z.looseObject({
			name: z.string(),
			connector: z.looseObject({ state: z.string() }),
			tasks: z.array(z.json()).optional(),
		}),
	),
	'connectors.tasks': z.lazy(() =>
		z.array(z.looseObject({ id: z.json(), config: z.json().optional() })),
	),
	'connectors.plugins': z.lazy(() =>
		z.array(z.looseObject({ class: z.string(), type: z.string() })),
	),
	'connectors.validate': z.lazy(() =>
		z.looseObject({
			error_count: numeric,
			configs: z.array(z.json()).optional(),
		}),
	),
	'connectors.translate': z.lazy(() =>
		z.looseObject({
			config: z.json().optional(),
			errors: z.json().optional(),
			warnings: z.json().optional(),
		}),
	),
	'connectors.offsets': z.lazy(() =>
		z.looseObject({
			name: z.string(),
			id: z.string(),
			offsets: offsetRows.nullish(),
			metadata: z.looseObject({ observed_at: z.string().nullish() }).nullish(),
		}),
	),
	'connectors.changeOffsets': z.lazy(() => offsetRequest),
	'connectors.offsetStatus': z.lazy(() =>
		z.looseObject({
			request: offsetRequest,
			status: z.looseObject({
				phase: z.string(),
				message: z.string().nullish(),
			}),
			previous_offsets: offsetRows.nullish(),
			applied_at: z.string().nullish(),
		}),
	),
	'integrations.list': z.lazy(() =>
		z.looseObject({
			data: z.array(
				z.object({
					id: z.string(),
					display_name: z.string().optional(),
					description: z.string().nullish(),
					kind: z.string().optional(),
					metadata: z.json().optional(),
				}),
			),
			metadata: z.json().optional(),
		}),
	),
	'scimUsers.find': z.lazy(() =>
		z.looseObject({
			Resources: z.array(
				z.looseObject({
					id: z.string(),
					userName: z.string().optional(),
					active: z.boolean().optional(),
				}),
			),
			totalResults: numeric.optional(),
		}),
	),
	'integrations.get': z.lazy(() =>
		z.object({
			id: z.string(),
			display_name: z.string().optional(),
			description: z.string().nullish(),
			kind: z.string().optional(),
			metadata: z.json().optional(),
		}),
	),
	'scimUsers.get': z.lazy(() =>
		z.looseObject({
			id: z.string(),
			userName: z.string().optional(),
			active: z.boolean().optional(),
		}),
	),
};
