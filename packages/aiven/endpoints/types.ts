// https://api.aiven.io/doc/openapi.json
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
const integerId = z.union([
	z.number().int(),
	z.string().regex(/^\d+$/).transform(Number).pipe(z.number().int()),
]);
const identifier = z.union([z.string(), z.number()]);
const stringId = identifier.transform(String);
export const aivenEndpointInputSchemas = {
	'accounts.createAuthenticationMethod': z.lazy(() =>
		z.strictObject({
			account_id: pathId,
			body: z.strictObject({
				auth_token_extend_when_used: z.boolean().optional(),
				auth_token_max_age_seconds: z.number().int().optional(),
				authentication_method_name: z.string(),
				authentication_method_type: z.enum(['internal', 'saml']),
				auto_join_team_id: stringId.optional(),
				auto_join_user_group_id: stringId.optional(),
				linked_domains: z
					.array(z.strictObject({ domain_id: stringId }))
					.optional(),
				saml_assertion_signed_enabled: z.boolean().optional(),
				saml_authn_requests_signed_enabled: z.boolean().optional(),
				saml_certificate: z.string().optional(),
				saml_digest_algorithm: z
					.enum(['sha1', 'sha256', 'sha384', 'sha512'])
					.optional(),
				saml_entity_id: stringId.optional(),
				saml_field_mapping: z
					.strictObject({
						email: z.string().optional(),
						first_name: z.string().optional(),
						groups: z.string().optional(),
						identity: z.string().optional(),
						last_name: z.string().optional(),
						real_name: z.string().optional(),
					})
					.optional(),
				saml_idp_login_allowed: z.boolean().optional(),
				saml_idp_url: z.string().optional(),
				saml_join_groups: z.boolean().optional(),
				saml_requested_authn_context_enabled: z.boolean().optional(),
				saml_signature_algorithm: z
					.enum([
						'rsa-sha1',
						'dsa-sha1',
						'rsa-sha256',
						'rsa-sha384',
						'rsa-sha512',
					])
					.optional(),
				saml_variant: z.enum(['adfs']).optional(),
				scim_enabled: z.boolean().optional(),
			}),
		}),
	),
	'accounts.listAuthenticationMethods': z.lazy(() =>
		z.strictObject({ account_id: pathId }),
	),
	'accounts.create': z.lazy(() =>
		z.strictObject({
			body: z.strictObject({
				account_name: z.string(),
				parent_account_id: stringId.optional(),
				primary_billing_group_id: stringId.optional(),
			}),
		}),
	),
	'accounts.list': z.lazy(() => z.strictObject({})),
	'accounts.delete': z.lazy(() => z.strictObject({ account_id: pathId })),
	'accounts.get': z.lazy(() => z.strictObject({ account_id: pathId })),
	'accounts.update': z.lazy(() =>
		z.strictObject({
			account_id: pathId,
			body: z.strictObject({
				account_name: z.string().optional(),
				primary_billing_group_id: stringId.optional(),
			}),
		}),
	),
	'accounts.move': z.lazy(() =>
		z.strictObject({
			account_id: pathId,
			body: z.strictObject({ parent_account_id: stringId }),
		}),
	),
	'accounts.listUserProjects': z.lazy(() =>
		z.strictObject({ account_id: pathId, user_id: pathId }),
	),
	'organizations.listDiscoveredOrganization': z.lazy(() =>
		z.strictObject({ organization_id: pathId }),
	),
	'organizations.getAuthenticationConfig': z.lazy(() =>
		z.strictObject({ organization_id: pathId }),
	),
	'organizations.updateAuthenticationConfig': z.lazy(() =>
		z.strictObject({
			organization_id: pathId,
			body: z.strictObject({
				mcp_enabled: z.boolean().optional(),
				mcp_read_only: z.boolean().optional(),
				oauth_enabled: z.boolean().optional(),
				password_auth_enabled: z.boolean().optional(),
				personal_tokens_enabled: z.boolean().optional(),
				personal_tokens_require_allowed_auth_method: z.boolean().optional(),
				saml_allow_external: z.boolean().optional(),
				saml_enabled: z.boolean().optional(),
				two_factor_required: z.boolean().optional(),
			}),
		}),
	),
	'organizations.getBillingReport': z.lazy(() =>
		z.strictObject({
			organization_id: pathId,
			body: z.strictObject({
				billing_group_name: z.string().optional(),
				ending_date: z.string(),
				service_name: z.string().optional(),
				starting_date: z.string(),
			}),
		}),
	),
	'organizations.delete': z.lazy(() =>
		z.strictObject({ organization_id: pathId, recursive: z.boolean() }),
	),
	'organizations.get': z.lazy(() =>
		z.strictObject({ organization_id: pathId }),
	),
	'organizations.update': z.lazy(() =>
		z.strictObject({
			organization_id: pathId,
			body: z.strictObject({
				name: z.string().optional(),
				tier: z.enum(['business', 'personal']).optional(),
			}),
		}),
	),
	'organizations.getEventLogs': z.lazy(() =>
		z.strictObject({
			organization_id: pathId,
			body: z.strictObject({
				asset_filters: z
					.strictObject({
						'*': z.string().optional(),
						actor: z.string().optional(),
						actor_user_id: stringId.optional(),
						billing_group_id: stringId.optional(),
						project_id: stringId.optional(),
						service_id: stringId.optional(),
						unit_id: stringId.optional(),
					})
					.optional(),
				cursor: z.string().optional(),
				event_types: z.array(z.string()).optional(),
				from_time: z.string().optional(),
				limit: z.number().int().optional(),
				order_by: z.enum(['create_time:asc', 'create_time:desc']).optional(),
				to_time: z.string().optional(),
			}),
		}),
	),
	'organizations.createGovernanceAccess': z.lazy(() =>
		z.strictObject({
			organization_id: pathId,
			body: z.strictObject({
				access_data: z.strictObject({
					acls: z.array(
						z.strictObject({
							host: z.string(),
							operation: z.enum(['Read', 'Write']),
							permission_type: z.enum(['ALLOW']),
							resource_name: z.string(),
							resource_type: z.enum(['Topic']),
						}),
					),
					project_name: z.string(),
					service_name: z.string(),
					username: z.string(),
				}),
				access_name: z.string(),
				access_type: z.enum(['KAFKA']),
				owner_user_group_id: stringId.optional(),
			}),
		}),
	),
	'organizations.listGovernanceAccess': z.lazy(() =>
		z.strictObject({
			organization_id: pathId,
			cursor: z.string().optional(),
			limit: z.number().int().optional(),
			resource_name: z.string().optional(),
			owner_user_group_id: stringId.optional(),
		}),
	),
	'organizations.deleteGovernanceAccess': z.lazy(() =>
		z.strictObject({ organization_id: pathId, access_id: pathId }),
	),
	'organizations.getGovernanceAccess': z.lazy(() =>
		z.strictObject({ organization_id: pathId, access_id: pathId }),
	),
	'organizations.getIpAllowList': z.lazy(() =>
		z.strictObject({ organization_id: pathId }),
	),
	'organizations.setIpAllowList': z.lazy(() =>
		z.strictObject({
			organization_id: pathId,
			body: z.strictObject({
				api_client_ip_allowlist: z.array(z.string()),
				api_client_ip_allowlist_enabled: z.boolean(),
			}),
		}),
	),
	'organizations.createProjects': z.lazy(() =>
		z.strictObject({
			organization_id: pathId,
			body: z.strictObject({
				base_port: z.number().int().optional(),
				billing_group_id: stringId,
				parent_id: stringId.optional(),
				project_id: stringId,
				tags: z.record(z.string(), z.json()),
				tech_emails: z
					.union([
						z.array(z.strictObject({ email: z.string() })),
						z.string().refine((value) => {
							try {
								return z
									.array(z.strictObject({ email: z.string() }))
									.safeParse(JSON.parse(value)).success;
							} catch {
								return false;
							}
						}),
					])
					.optional(),
			}),
		}),
	),
	'organizations.listProjects': z.lazy(() =>
		z.strictObject({
			organization_id: pathId,
			billing_group_id: stringId.optional(),
		}),
	),
	'organizations.deleteProjects': z.lazy(() =>
		z.strictObject({ organization_id: pathId, project_id: pathId }),
	),
	'organizations.getProjects': z.lazy(() =>
		z.strictObject({ organization_id: pathId, project_id: pathId }),
	),
	'organizations.updateProjects': z.lazy(() =>
		z.strictObject({
			organization_id: pathId,
			project_id: pathId,
			body: z.strictObject({
				base_port: z.number().int().optional(),
				billing_group_id: stringId.optional(),
				organization_id: stringId.optional(),
				parent_id: stringId.optional(),
				project_name: z.string().optional(),
				tags: z.record(z.string(), z.json()).optional(),
				tech_emails: z
					.union([
						z.array(z.strictObject({ email: z.string() })),
						z.string().refine((value) => {
							try {
								return z
									.array(z.strictObject({ email: z.string() }))
									.safeParse(JSON.parse(value)).success;
							} catch {
								return false;
							}
						}),
					])
					.optional(),
			}),
		}),
	),
	'organizations.getServiceLogCounts': z.lazy(() =>
		z.strictObject({
			organization_id: pathId,
			project_id: pathId,
			service_id: pathId,
			body: z.strictObject({
				build_id: stringId.optional(),
				component: z.string().optional(),
				from_time: z.string().optional(),
				hostname: z.string().optional(),
				interval_seconds: z.number().int().optional(),
				log_type: z.enum(['application-build', 'application-run']).optional(),
				node_role: z.string().optional(),
				severity: z
					.enum([
						'emergency',
						'alert',
						'critical',
						'error',
						'warning',
						'notice',
						'info',
						'debug',
					])
					.optional(),
				to_time: z.string().optional(),
			}),
		}),
	),
	'organizations.getServiceLogs': z.lazy(() =>
		z.strictObject({
			organization_id: pathId,
			project_id: pathId,
			service_id: pathId,
			body: z.strictObject({
				build_id: stringId.optional(),
				component: z.string().optional(),
				cursor: z.string().optional(),
				from_time: z.string().optional(),
				hostname: z.string().optional(),
				limit: z.number().int().optional(),
				log_type: z.enum(['application-build', 'application-run']).optional(),
				node_role: z.string().optional(),
				order_by: z.enum(['log_time:asc', 'log_time:desc']).optional(),
				severity: z
					.enum([
						'emergency',
						'alert',
						'critical',
						'error',
						'warning',
						'notice',
						'info',
						'debug',
					])
					.optional(),
				to_time: z.string().optional(),
			}),
		}),
	),
	'organizations.acceptInvitation': z.lazy(() =>
		z.strictObject({
			organization_id: pathId,
			user_email: pathId,
			body: z.strictObject({ action: z.enum(['accept']).optional() }),
		}),
	),
	'organizations.deleteUserInvitation': z.lazy(() =>
		z.strictObject({ organization_id: pathId, user_email: pathId }),
	),
	'organizations.listUserInvitations': z.lazy(() =>
		z.strictObject({ organization_id: pathId }),
	),
	'organizations.inviteUser': z.lazy(() =>
		z.strictObject({
			organization_id: pathId,
			body: z.strictObject({ user_email: z.string() }),
		}),
	),
	'organizations.getProjectEventLogs': z.lazy(() =>
		z.strictObject({
			organization_id: pathId,
			project_id: pathId,
			body: z.strictObject({
				asset_filters: z
					.strictObject({
						'*': z.string().optional(),
						actor: z.string().optional(),
						actor_user_id: stringId.optional(),
						service_id: stringId.optional(),
					})
					.optional(),
				cursor: z.string().optional(),
				event_types: z.array(z.string()).optional(),
				from_time: z.string().optional(),
				limit: z.number().int().optional(),
				order_by: z.enum(['create_time:asc', 'create_time:desc']).optional(),
				to_time: z.string().optional(),
			}),
		}),
	),
	'organizations.createUserOrganization': z.lazy(() =>
		z.strictObject({
			body: z.strictObject({
				organization_name: z.string(),
				primary_billing_group_id: stringId.optional(),
				tier: z.enum(['business', 'personal']).optional(),
			}),
		}),
	),
	'organizations.list': z.lazy(() => z.strictObject({})),
	'organizations.listVcsIntegration': z.lazy(() =>
		z.strictObject({ organization_id: pathId }),
	),
	'organizations.listVcsIntegrationRepositoryBranch': z.lazy(() =>
		z.strictObject({
			organization_id: pathId,
			vcs_integration_id: pathId,
			remote_repository_id: pathId,
			cursor: z.string().optional(),
			limit: z.number().int().optional(),
		}),
	),
	'organizations.listVcsIntegrationRepositoryContainerManifestFiles': z.lazy(
		() =>
			z.strictObject({
				organization_id: pathId,
				vcs_integration_id: pathId,
				remote_repository_id: pathId,
				commit_sha: pathId,
			}),
	),
	'organizations.listVcsIntegrationRepository': z.lazy(() =>
		z.strictObject({
			organization_id: pathId,
			vcs_integration_id: pathId,
			cursor: z.string().optional(),
			limit: z.number().int().optional(),
			search: z.string().optional(),
		}),
	),
	'projects.getListProjectVpcPeeringConnectionTypes': z.lazy(() =>
		z.strictObject({ project: pathId }),
	),
	'projects.listAlerts': z.lazy(() => z.strictObject({ project: pathId })),
	'projects.getGenerateSbomDownloadUrl': z.lazy(() =>
		z.strictObject({ project: pathId, file_format: pathId }),
	),
	'projects.listPrivatelinkAvailability': z.lazy(() =>
		z.strictObject({ project: pathId }),
	),
	'projects.listServicePlan': z.lazy(() =>
		z.strictObject({ project: pathId, service_type: pathId }),
	),
	'projects.getServicePlanPrice': z.lazy(() =>
		z.strictObject({
			project: pathId,
			service_type: pathId,
			service_plan: pathId,
			cloud: pathId,
		}),
	),
	'projects.getServicePlanSpecs': z.lazy(() =>
		z.strictObject({
			project: pathId,
			service_type: pathId,
			service_plan: pathId,
		}),
	),
	'projects.getServiceTypes': z.lazy(() =>
		z.strictObject({ project: pathId, service_type: pathId }),
	),
	'projects.listServiceTypes': z.lazy(() =>
		z.strictObject({ project: pathId }),
	),
	'projects.listTags': z.lazy(() => z.strictObject({ project: pathId })),
	'projects.updateTags': z.lazy(() =>
		z.strictObject({
			project: pathId,
			body: z.strictObject({ tags: z.record(z.string(), z.json()) }),
		}),
	),
	'projects.createVpc': z.lazy(() =>
		z.strictObject({
			project: pathId,
			body: z.strictObject({
				cloud_name: z.string(),
				network_cidr: z.string(),
				peering_connections: z.array(
					z.strictObject({
						peer_azure_app_id: stringId.optional(),
						peer_azure_tenant_id: stringId.optional(),
						peer_cloud_account: z.string(),
						peer_region: z.string().optional(),
						peer_resource_group: z.string().optional(),
						peer_vpc: z.string(),
						user_peer_network_cidrs: z.array(z.string()).optional(),
					}),
				),
			}),
		}),
	),
	'projects.listVpc': z.lazy(() => z.strictObject({ project: pathId })),
	'projects.deleteVpc': z.lazy(() =>
		z.strictObject({ project: pathId, project_vpc_id: pathId }),
	),
	'projects.getVpc': z.lazy(() =>
		z.strictObject({ project: pathId, project_vpc_id: pathId }),
	),
	'projects.createVpcPeeringConnection': z.lazy(() =>
		z.strictObject({
			project: pathId,
			project_vpc_id: pathId,
			body: z.strictObject({
				peer_azure_app_id: stringId.optional(),
				peer_azure_tenant_id: stringId.optional(),
				peer_cloud_account: z.string(),
				peer_region: z.string().optional(),
				peer_resource_group: z.string().optional(),
				peer_vpc: z.string(),
				user_peer_network_cidrs: z.array(z.string()).optional(),
			}),
		}),
	),
	'projects.deleteVpcPeeringConnection': z.lazy(() =>
		z.strictObject({
			project: pathId,
			project_vpc_id: pathId,
			peer_cloud_account: pathId,
			peer_vpc: pathId,
		}),
	),
	'projects.updateVpcPeeringConnection': z.lazy(() =>
		z.strictObject({
			project: pathId,
			project_vpc_id: pathId,
			body: z.strictObject({
				add: z
					.array(
						z.strictObject({
							cidr: z.string(),
							peer_cloud_account: z.string(),
							peer_resource_group: z.string().optional(),
							peer_vpc: z.string(),
						}),
					)
					.optional(),
				delete: z.array(z.string()).optional(),
			}),
		}),
	),
	'projects.deleteVpcPeeringConnectionWithRegion': z.lazy(() =>
		z.strictObject({
			project: pathId,
			project_vpc_id: pathId,
			peer_cloud_account: pathId,
			peer_vpc: pathId,
			peer_region: pathId,
		}),
	),
	'projects.deleteVpcPeeringConnectionWithResourceGroup': z.lazy(() =>
		z.strictObject({
			project: pathId,
			project_vpc_id: pathId,
			peer_cloud_account: pathId,
			peer_resource_group: pathId,
			peer_vpc: pathId,
		}),
	),
	'projects.refreshVpcPeeringConnections': z.lazy(() =>
		z.strictObject({ project: pathId, project_vpc_id: pathId }),
	),
	'kafka.addAcl': z.lazy(() =>
		z.strictObject({
			project: pathId,
			service_name: pathId,
			body: z.strictObject({
				permission: z.enum(['admin', 'read', 'readwrite', 'write']),
				topic: z.string(),
				username: z.string(),
			}),
		}),
	),
	'kafka.listAcl': z.lazy(() =>
		z.strictObject({ project: pathId, service_name: pathId }),
	),
	'kafka.deleteAcl': z.lazy(() =>
		z.strictObject({
			project: pathId,
			service_name: pathId,
			kafka_acl_id: pathId,
		}),
	),
	'kafka.addNativeAcl': z.lazy(() =>
		z.strictObject({
			project: pathId,
			service_name: pathId,
			body: z.strictObject({
				host: z.string().optional(),
				operation: z.enum([
					'All',
					'Alter',
					'AlterConfigs',
					'ClusterAction',
					'Create',
					'CreateTokens',
					'Delete',
					'Describe',
					'DescribeConfigs',
					'DescribeTokens',
					'IdempotentWrite',
					'Read',
					'Write',
				]),
				pattern_type: z.enum(['LITERAL', 'PREFIXED']),
				permission_type: z.enum(['ALLOW', 'DENY']),
				principal: z.string(),
				resource_name: z.string(),
				resource_type: z.enum([
					'Topic',
					'Group',
					'Cluster',
					'TransactionalId',
					'DelegationToken',
					'User',
				]),
			}),
		}),
	),
	'kafka.listNativeAcl': z.lazy(() =>
		z.strictObject({ project: pathId, service_name: pathId }),
	),
	'kafka.deleteNativeAcl': z.lazy(() =>
		z.strictObject({
			project: pathId,
			service_name: pathId,
			kafka_acl_id: pathId,
		}),
	),
	'kafka.getNativeAcl': z.lazy(() =>
		z.strictObject({
			project: pathId,
			service_name: pathId,
			kafka_acl_id: pathId,
		}),
	),
	'kafka.createQuota': z.lazy(() =>
		z.strictObject({
			project: pathId,
			service_name: pathId,
			body: z.strictObject({
				'client-id': z.string().optional(),
				consumer_byte_rate: numeric.optional(),
				producer_byte_rate: numeric.optional(),
				request_percentage: numeric.optional(),
				user: z.string().optional(),
			}),
		}),
	),
	'kafka.deleteQuota': z.lazy(() =>
		z.strictObject({
			project: pathId,
			service_name: pathId,
			'client-id': z.string().optional(),
			user: z.string().optional(),
		}),
	),
	'kafka.listQuota': z.lazy(() =>
		z.strictObject({ project: pathId, service_name: pathId }),
	),
	'kafka.getQuotaDescribe': z.lazy(() =>
		z.strictObject({
			project: pathId,
			service_name: pathId,
			'client-id': z.string().optional(),
			user: z.string().optional(),
		}),
	),
	'kafka.getTieredStorageStorageUsageByTopic': z.lazy(() =>
		z.strictObject({ project: pathId, service_name: pathId }),
	),
	'kafka.getTieredStorageStorageUsageTotal': z.lazy(() =>
		z.strictObject({ project: pathId, service_name: pathId }),
	),
	'kafka.getTieredStorageSummary': z.lazy(() =>
		z.strictObject({ project: pathId, service_name: pathId }),
	),
	'kafka.createTopic': z.lazy(() =>
		z.strictObject({
			project: pathId,
			service_name: pathId,
			body: z.strictObject({
				cleanup_policy: z
					.enum(['delete', 'compact', 'compact,delete'])
					.optional(),
				config: z
					.strictObject({
						cleanup_policy: z
							.enum(['delete', 'compact', 'compact,delete'])
							.optional(),
						compression_type: z
							.enum([
								'snappy',
								'gzip',
								'lz4',
								'producer',
								'uncompressed',
								'zstd',
							])
							.optional(),
						delete_retention_ms: z.number().int().optional(),
						diskless_enable: z.boolean().optional(),
						file_delete_delay_ms: z.number().int().optional(),
						flush_messages: z.number().int().optional(),
						flush_ms: z.number().int().optional(),
						index_interval_bytes: z.number().int().optional(),
						local_retention_bytes: z.number().int().optional(),
						local_retention_ms: z.number().int().optional(),
						max_compaction_lag_ms: z.number().int().optional(),
						max_message_bytes: z.number().int().optional(),
						message_downconversion_enable: z.boolean().optional(),
						message_format_version: z
							.enum([
								'0.8.0',
								'0.8.1',
								'0.8.2',
								'0.9.0',
								'0.10.0',
								'0.10.0-IV0',
								'0.10.0-IV1',
								'0.10.1',
								'0.10.1-IV0',
								'0.10.1-IV1',
								'0.10.1-IV2',
								'0.10.2',
								'0.10.2-IV0',
								'0.11.0',
								'0.11.0-IV0',
								'0.11.0-IV1',
								'0.11.0-IV2',
								'1.0',
								'1.0-IV0',
								'1.1',
								'1.1-IV0',
								'2.0',
								'2.0-IV0',
								'2.0-IV1',
								'2.1',
								'2.1-IV0',
								'2.1-IV1',
								'2.1-IV2',
								'2.2',
								'2.2-IV0',
								'2.2-IV1',
								'2.3',
								'2.3-IV0',
								'2.3-IV1',
								'2.4',
								'2.4-IV0',
								'2.4-IV1',
								'2.5',
								'2.5-IV0',
								'2.6',
								'2.6-IV0',
								'2.7',
								'2.7-IV0',
								'2.7-IV1',
								'2.7-IV2',
								'2.8',
								'2.8-IV0',
								'2.8-IV1',
								'3.0',
								'3.0-IV0',
								'3.0-IV1',
								'3.1',
								'3.1-IV0',
								'3.2',
								'3.2-IV0',
								'3.3',
								'3.3-IV0',
								'3.3-IV1',
								'3.3-IV2',
								'3.3-IV3',
								'3.4',
								'3.4-IV0',
								'3.5',
								'3.5-IV0',
								'3.5-IV1',
								'3.5-IV2',
								'3.6',
								'3.6-IV0',
								'3.6-IV1',
								'3.6-IV2',
								'3.7',
								'3.7-IV0',
								'3.7-IV1',
								'3.7-IV2',
								'3.7-IV3',
								'3.7-IV4',
								'3.8',
								'3.8-IV0',
								'3.9',
								'3.9-IV0',
								'3.9-IV1',
								'4.0',
								'4.0-IV0',
								'4.1',
								'4.1-IV0',
								'4.2',
								'4.2-IV0',
								'4.3',
								'4.3-IV0',
								'4.4',
								'4.4-IV0',
								'4.4-IV1',
								'4.4-IV2',
							])
							.optional(),
						message_timestamp_after_max_ms: z.number().int().optional(),
						message_timestamp_before_max_ms: z.number().int().optional(),
						message_timestamp_difference_max_ms: z.number().int().optional(),
						message_timestamp_type: z
							.enum(['CreateTime', 'LogAppendTime'])
							.optional(),
						min_cleanable_dirty_ratio: z.number().optional(),
						min_compaction_lag_ms: z.number().int().optional(),
						min_insync_replicas: z.number().int().optional(),
						preallocate: z.boolean().optional(),
						remote_storage_enable: z.boolean().optional(),
						retention_bytes: z.number().int().optional(),
						retention_ms: z.number().int().optional(),
						segment_bytes: z.number().int().optional(),
						segment_index_bytes: z.number().int().optional(),
						segment_jitter_ms: z.number().int().optional(),
						segment_ms: z.number().int().optional(),
						unclean_leader_election_enable: z.boolean().optional(),
					})
					.optional(),
				min_insync_replicas: z.number().int().optional(),
				owner_user_group_id: stringId.optional(),
				partitions: z.number().int().optional(),
				replication: z.number().int().optional(),
				retention_bytes: z.number().int().optional(),
				retention_hours: z.number().int().optional(),
				tags: z
					.array(z.strictObject({ key: z.string(), value: z.string() }))
					.optional(),
				topic_description: z.string().optional(),
				topic_name: z.string(),
			}),
		}),
	),
	'kafka.listTopic': z.lazy(() =>
		z.strictObject({ project: pathId, service_name: pathId }),
	),
	'kafka.deleteTopic': z.lazy(() =>
		z.strictObject({
			project: pathId,
			service_name: pathId,
			topic_name: pathId,
		}),
	),
	'kafka.getTopic': z.lazy(() =>
		z.strictObject({
			project: pathId,
			service_name: pathId,
			topic_name: pathId,
		}),
	),
	'kafka.updateTopic': z.lazy(() =>
		z.strictObject({
			project: pathId,
			service_name: pathId,
			topic_name: pathId,
			body: z.strictObject({
				config: z
					.strictObject({
						cleanup_policy: z
							.enum(['delete', 'compact', 'compact,delete'])
							.optional(),
						compression_type: z
							.enum([
								'snappy',
								'gzip',
								'lz4',
								'producer',
								'uncompressed',
								'zstd',
							])
							.optional(),
						delete_retention_ms: z.number().int().optional(),
						diskless_enable: z.boolean().optional(),
						file_delete_delay_ms: z.number().int().optional(),
						flush_messages: z.number().int().optional(),
						flush_ms: z.number().int().optional(),
						index_interval_bytes: z.number().int().optional(),
						local_retention_bytes: z.number().int().optional(),
						local_retention_ms: z.number().int().optional(),
						max_compaction_lag_ms: z.number().int().optional(),
						max_message_bytes: z.number().int().optional(),
						message_downconversion_enable: z.boolean().optional(),
						message_format_version: z
							.enum([
								'0.8.0',
								'0.8.1',
								'0.8.2',
								'0.9.0',
								'0.10.0',
								'0.10.0-IV0',
								'0.10.0-IV1',
								'0.10.1',
								'0.10.1-IV0',
								'0.10.1-IV1',
								'0.10.1-IV2',
								'0.10.2',
								'0.10.2-IV0',
								'0.11.0',
								'0.11.0-IV0',
								'0.11.0-IV1',
								'0.11.0-IV2',
								'1.0',
								'1.0-IV0',
								'1.1',
								'1.1-IV0',
								'2.0',
								'2.0-IV0',
								'2.0-IV1',
								'2.1',
								'2.1-IV0',
								'2.1-IV1',
								'2.1-IV2',
								'2.2',
								'2.2-IV0',
								'2.2-IV1',
								'2.3',
								'2.3-IV0',
								'2.3-IV1',
								'2.4',
								'2.4-IV0',
								'2.4-IV1',
								'2.5',
								'2.5-IV0',
								'2.6',
								'2.6-IV0',
								'2.7',
								'2.7-IV0',
								'2.7-IV1',
								'2.7-IV2',
								'2.8',
								'2.8-IV0',
								'2.8-IV1',
								'3.0',
								'3.0-IV0',
								'3.0-IV1',
								'3.1',
								'3.1-IV0',
								'3.2',
								'3.2-IV0',
								'3.3',
								'3.3-IV0',
								'3.3-IV1',
								'3.3-IV2',
								'3.3-IV3',
								'3.4',
								'3.4-IV0',
								'3.5',
								'3.5-IV0',
								'3.5-IV1',
								'3.5-IV2',
								'3.6',
								'3.6-IV0',
								'3.6-IV1',
								'3.6-IV2',
								'3.7',
								'3.7-IV0',
								'3.7-IV1',
								'3.7-IV2',
								'3.7-IV3',
								'3.7-IV4',
								'3.8',
								'3.8-IV0',
								'3.9',
								'3.9-IV0',
								'3.9-IV1',
								'4.0',
								'4.0-IV0',
								'4.1',
								'4.1-IV0',
								'4.2',
								'4.2-IV0',
								'4.3',
								'4.3-IV0',
								'4.4',
								'4.4-IV0',
								'4.4-IV1',
								'4.4-IV2',
							])
							.optional(),
						message_timestamp_after_max_ms: z.number().int().optional(),
						message_timestamp_before_max_ms: z.number().int().optional(),
						message_timestamp_difference_max_ms: z.number().int().optional(),
						message_timestamp_type: z
							.enum(['CreateTime', 'LogAppendTime'])
							.optional(),
						min_cleanable_dirty_ratio: z.number().optional(),
						min_compaction_lag_ms: z.number().int().optional(),
						min_insync_replicas: z.number().int().optional(),
						preallocate: z.boolean().optional(),
						remote_storage_enable: z.boolean().optional(),
						retention_bytes: z.number().int().optional(),
						retention_ms: z.number().int().optional(),
						segment_bytes: z.number().int().optional(),
						segment_index_bytes: z.number().int().optional(),
						segment_jitter_ms: z.number().int().optional(),
						segment_ms: z.number().int().optional(),
						unclean_leader_election_enable: z.boolean().optional(),
					})
					.optional(),
				min_insync_replicas: z.number().int().optional(),
				owner_user_group_id: stringId.optional(),
				partitions: z.number().int().optional(),
				replication: z.number().int().optional(),
				retention_bytes: z.number().int().optional(),
				retention_hours: z.number().int().optional(),
				tags: z
					.array(z.strictObject({ key: z.string(), value: z.string() }))
					.optional(),
				topic_description: z.string().optional(),
			}),
		}),
	),
	'kafka.listTopicMessage': z.lazy(() =>
		z.strictObject({
			project: pathId,
			service_name: pathId,
			topic_name: pathId,
			body: z.strictObject({
				format: z
					.enum(['binary', 'json', 'avro', 'protobuf', 'jsonschema'])
					.optional(),
				max_bytes: z.number().int().optional(),
				partitions: z.record(z.string(), z.json()),
				timeout: z.number().int().optional(),
			}),
		}),
	),
	'kafka.produceMessage': z.lazy(() =>
		z.strictObject({
			project: pathId,
			service_name: pathId,
			topic_name: pathId,
			body: z.strictObject({
				format: z.enum(['binary', 'json', 'avro', 'protobuf', 'jsonschema']),
				key_schema: z.string().optional(),
				key_schema_id: integerId.optional(),
				records: z.array(
					z.strictObject({
						key: z.record(z.string(), z.json()).optional(),
						partition: z.number().int().optional(),
						value: z.record(z.string(), z.json()).optional(),
					}),
				),
				value_schema: z.string().optional(),
				value_schema_id: integerId.optional(),
			}),
		}),
	),
	'kafka.addSchemaRegistryAcl': z.lazy(() =>
		z.strictObject({
			project: pathId,
			service_name: pathId,
			body: z.strictObject({
				permission: z.enum(['schema_registry_read', 'schema_registry_write']),
				resource: z.string(),
				username: z.string(),
			}),
		}),
	),
	'kafka.listSchemaRegistryAcl': z.lazy(() =>
		z.strictObject({ project: pathId, service_name: pathId }),
	),
	'kafka.deleteSchemaRegistryAcl': z.lazy(() =>
		z.strictObject({
			project: pathId,
			service_name: pathId,
			schema_registry_acl_id: pathId,
		}),
	),
	'kafka.checkSchemaCompatibility': z.lazy(() =>
		z.strictObject({
			project: pathId,
			service_name: pathId,
			subject_name: pathId,
			version_id: pathId,
			body: z.strictObject({
				schema: z.string(),
				schemaType: z.enum(['AVRO', 'JSON', 'PROTOBUF']).optional(),
			}),
		}),
	),
	'kafka.getSchemaRegistrySchema': z.lazy(() =>
		z.strictObject({
			project: pathId,
			service_name: pathId,
			schema_id: pathId,
		}),
	),
	'kafka.deleteSchemaRegistrySubject': z.lazy(() =>
		z.strictObject({
			project: pathId,
			service_name: pathId,
			subject_name: pathId,
		}),
	),
	'kafka.deleteSchemaRegistrySubjectVersion': z.lazy(() =>
		z.strictObject({
			project: pathId,
			service_name: pathId,
			subject_name: pathId,
			version_id: pathId,
		}),
	),
	'kafka.getSchemaRegistrySubjectVersion': z.lazy(() =>
		z.strictObject({
			project: pathId,
			service_name: pathId,
			subject_name: pathId,
			version_id: pathId,
		}),
	),
	'kafka.registerSchemaVersion': z.lazy(() =>
		z.strictObject({
			project: pathId,
			service_name: pathId,
			subject_name: pathId,
			body: z.strictObject({
				references: z
					.array(
						z.strictObject({
							name: z.string(),
							subject: z.string(),
							version: z.number().int(),
						}),
					)
					.optional(),
				schema: z.string(),
				schemaType: z.enum(['AVRO', 'JSON', 'PROTOBUF']).optional(),
			}),
		}),
	),
	'kafka.getSchemaRegistrySubjectVersions': z.lazy(() =>
		z.strictObject({
			project: pathId,
			service_name: pathId,
			subject_name: pathId,
		}),
	),
	'kafka.getSchemaRegistrySubjects': z.lazy(() =>
		z.strictObject({ project: pathId, service_name: pathId }),
	),
	'services.getListProjectServiceTypes': z.lazy(() =>
		z.strictObject({ project: pathId }),
	),
	'services.getLogs': z.lazy(() =>
		z.strictObject({
			project: pathId,
			service_name: pathId,
			body: z.strictObject({
				build_id: stringId.optional(),
				limit: z.number().int().optional(),
				log_type: z.enum(['application-build', 'application-run']).optional(),
				offset: z.string().optional(),
				severity: z
					.enum([
						'emerg',
						'alert',
						'crit',
						'err',
						'warning',
						'notice',
						'info',
						'debug',
					])
					.optional(),
				sort_order: z.enum(['desc', 'asc']).optional(),
			}),
		}),
	),
	'services.listProjectServiceTags': z.lazy(() =>
		z.strictObject({ project: pathId, service_name: pathId }),
	),
	'services.updateProjectServiceTags': z.lazy(() =>
		z.strictObject({
			project: pathId,
			service_name: pathId,
			body: z.strictObject({ tags: z.record(z.string(), z.json()) }),
		}),
	),
	'services.listAlerts': z.lazy(() =>
		z.strictObject({ project: pathId, service_name: pathId }),
	),
	'services.getBackupReport': z.lazy(() =>
		z.strictObject({
			project: pathId,
			service_name: pathId,
			body: z.strictObject({
				kafka_topic_name: z.string().optional(),
				period: z.enum(['hour', 'day', 'week', 'month', 'year']).optional(),
			}),
		}),
	),
	'services.getBackups': z.lazy(() =>
		z.strictObject({ project: pathId, service_name: pathId }),
	),
	'services.create': z.lazy(() =>
		z.strictObject({
			project: pathId,
			body: z.strictObject({
				cloud: z.string().optional(),
				cmk_id: stringId.optional(),
				copy_tags: z.boolean().optional(),
				disk_space_mb: z.number().int().optional(),
				group_name: z.string().optional(),
				maintenance: z
					.strictObject({
						dow: z
							.enum([
								'monday',
								'tuesday',
								'wednesday',
								'thursday',
								'friday',
								'saturday',
								'sunday',
							])
							.optional(),
						time: z.string().optional(),
					})
					.optional(),
				plan: z.string(),
				project_vpc_id: stringId.optional(),
				service_integrations: z
					.array(
						z.strictObject({
							dest_endpoint_id: stringId.optional(),
							dest_project: z.string().optional(),
							dest_service: z.string().optional(),
							integration_type: z.enum([
								'alert_triage_kafka',
								'alertmanager',
								'application_service_credential',
								'autoscaler',
								'autoscaler_service',
								'caching',
								'clickhouse_credentials',
								'clickhouse_kafka',
								'clickhouse_postgresql',
								'context_catalog_postgresql',
								'dashboard',
								'datadog',
								'datahub_metadata_ingestion',
								'datasource',
								'disaster_recovery',
								'external_aws_cloudwatch_logs',
								'external_aws_cloudwatch_metrics',
								'external_elasticsearch_logs',
								'external_google_cloud_logging',
								'external_opensearch_logs',
								'flink',
								'flink_external_bigquery',
								'flink_external_kafka',
								'flink_external_postgresql',
								'internal_connectivity',
								'jolokia',
								'kafka_connect',
								'kafka_connect_postgresql',
								'kafka_inkless_postgresql',
								'kafka_logs',
								'kafka_mirrormaker',
								'logs',
								'metrics',
								'opensearch_cross_cluster_replication',
								'opensearch_cross_cluster_search',
								'opentelemetry',
								'pg_for_analytics_credentials',
								'postgresql_clickhouse_cdc',
								'prometheus',
								'read_replica',
								'rsyslog',
								'schema_registry_proxy',
								'service_composition',
								'stresstester',
								'thanos_distributed_query',
								'thanos_migrate',
								'thanos_object_storage',
								'thanoscompactor',
								'thanosquery',
								'thanosruler',
								'thanosstore',
								'vector',
								'vmalert',
							]),
							source_endpoint_id: stringId.optional(),
							source_project: z.string().optional(),
							source_service: z.string().optional(),
							user_config: z.record(z.string(), z.json()).optional(),
						}),
					)
					.optional(),
				service_name: z.string(),
				service_type: z.string(),
				static_ips: z.array(z.string()).optional(),
				tags: z.record(z.string(), z.json()).optional(),
				tech_emails: z.array(z.strictObject({ email: z.string() })).optional(),
				termination_protection: z.boolean().optional(),
				user_config: z.record(z.string(), z.json()).optional(),
			}),
		}),
	),
	'services.list': z.lazy(() =>
		z.strictObject({
			project: pathId,
			view: z.enum(['full', 'basic']).optional(),
		}),
	),
	'services.createDatabase': z.lazy(() =>
		z.strictObject({
			project: pathId,
			service_name: pathId,
			body: z.strictObject({
				database: z.string(),
				lc_collate: z.string().optional(),
				lc_ctype: z.string().optional(),
			}),
		}),
	),
	'services.listDatabase': z.lazy(() =>
		z.strictObject({
			project: pathId,
			service_name: pathId,
			maxItems: z.number().int().optional(),
			after: z.string().optional(),
		}),
	),
	'services.deleteDatabase': z.lazy(() =>
		z.strictObject({ project: pathId, service_name: pathId, dbname: pathId }),
	),
	'services.delete': z.lazy(() =>
		z.strictObject({ project: pathId, service_name: pathId }),
	),
	'services.get': z.lazy(() =>
		z.strictObject({
			project: pathId,
			service_name: pathId,
		}),
	),
	'services.update': z.lazy(() =>
		z.strictObject({
			project: pathId,
			service_name: pathId,
			allow_unclean_poweroff: z.boolean().optional(),
			body: z.strictObject({
				cloud: z.string().optional(),
				cmk_id: stringId.optional(),
				disk_space_mb: z.number().int().optional(),
				group_name: z.string().optional(),
				karapace: z.boolean().optional(),
				maintenance: z
					.strictObject({
						dow: z
							.enum([
								'monday',
								'tuesday',
								'wednesday',
								'thursday',
								'friday',
								'saturday',
								'sunday',
							])
							.optional(),
						time: z.string().optional(),
					})
					.optional(),
				plan: z.string().optional(),
				powered: z.boolean().optional(),
				project_vpc_id: stringId.optional(),
				schema_registry_authz: z.boolean().optional(),
				tech_emails: z.array(z.strictObject({ email: z.string() })).optional(),
				termination_protection: z.boolean().optional(),
				user_config: z.record(z.string(), z.json()).optional(),
			}),
		}),
	),
	'services.enableWrites': z.lazy(() =>
		z.strictObject({ project: pathId, service_name: pathId }),
	),
	'services.getGetMigrationStatus': z.lazy(() =>
		z.strictObject({ project: pathId, service_name: pathId }),
	),
	'services.startMaintenance': z.lazy(() =>
		z.strictObject({ project: pathId, service_name: pathId }),
	),
	'services.listPrivatelinkAwsConnection': z.lazy(() =>
		z.strictObject({ project: pathId, service_name: pathId }),
	),
	'services.createPrivatelinkAws': z.lazy(() =>
		z.strictObject({
			project: pathId,
			service_name: pathId,
			body: z.strictObject({
				principals: z.array(z.string()),
				supported_regions: z.array(z.string()).optional(),
			}),
		}),
	),
	'services.deletePrivatelinkAws': z.lazy(() =>
		z.strictObject({ project: pathId, service_name: pathId }),
	),
	'services.getPrivatelinkAws': z.lazy(() =>
		z.strictObject({ project: pathId, service_name: pathId }),
	),
	'services.updatePrivatelinkAws': z.lazy(() =>
		z.strictObject({
			project: pathId,
			service_name: pathId,
			body: z.strictObject({
				principals: z.array(z.string()).optional(),
				supported_regions: z.array(z.string()).optional(),
			}),
		}),
	),
	'services.approveAzureConnection': z.lazy(() =>
		z.strictObject({
			project: pathId,
			service_name: pathId,
			privatelink_connection_id: pathId,
		}),
	),
	'services.listPrivatelinkAzureConnection': z.lazy(() =>
		z.strictObject({ project: pathId, service_name: pathId }),
	),
	'services.updatePrivatelinkAzureConnection': z.lazy(() =>
		z.strictObject({
			project: pathId,
			service_name: pathId,
			privatelink_connection_id: pathId,
			body: z.strictObject({ user_ip_address: z.string() }),
		}),
	),
	'services.createPrivatelinkAzure': z.lazy(() =>
		z.strictObject({
			project: pathId,
			service_name: pathId,
			body: z.strictObject({ user_subscription_ids: z.array(z.string()) }),
		}),
	),
	'services.deletePrivatelinkAzure': z.lazy(() =>
		z.strictObject({ project: pathId, service_name: pathId }),
	),
	'services.getPrivatelinkAzure': z.lazy(() =>
		z.strictObject({ project: pathId, service_name: pathId }),
	),
	'services.updatePrivatelinkAzure': z.lazy(() =>
		z.strictObject({
			project: pathId,
			service_name: pathId,
			body: z.strictObject({ user_subscription_ids: z.array(z.string()) }),
		}),
	),
	'services.refreshPrivatelinkAzure': z.lazy(() =>
		z.strictObject({ project: pathId, service_name: pathId }),
	),
	'services.createPrivatelinkGoogleConnection': z.lazy(() =>
		z.strictObject({
			project: pathId,
			service_name: pathId,
			privatelink_connection_id: pathId,
			body: z.strictObject({ user_ip_address: z.string() }),
		}),
	),
	'services.listPrivatelinkGoogleConnection': z.lazy(() =>
		z.strictObject({ project: pathId, service_name: pathId }),
	),
	'services.createPrivatelinkGoogle': z.lazy(() =>
		z.strictObject({ project: pathId, service_name: pathId }),
	),
	'services.deletePrivatelinkGoogle': z.lazy(() =>
		z.strictObject({ project: pathId, service_name: pathId }),
	),
	'services.getPrivatelinkGoogle': z.lazy(() =>
		z.strictObject({ project: pathId, service_name: pathId }),
	),
	'services.refreshPrivatelinkGoogle': z.lazy(() =>
		z.strictObject({ project: pathId, service_name: pathId }),
	),
	'services.createTask': z.lazy(() =>
		z.strictObject({
			project: pathId,
			service_name: pathId,
			body: z.strictObject({
				create_user_backup: z
					.strictObject({ backup_name: z.string() })
					.optional(),
				dataset_import: z
					.strictObject({ dataset_name: z.enum(['pagila']) })
					.optional(),
				migration_check: z
					.strictObject({
						ignore_dbs: z.string().optional(),
						ignore_roles: z.string().optional(),
						method: z.enum(['dump', 'replication']).optional(),
						source_project_name: z.string().optional(),
						source_service_name: z.string().optional(),
						source_service_uri: z.string().optional(),
					})
					.optional(),
				target_version: z.string().optional(),
				task_type: z.enum([
					'upgrade_check',
					'migration_check',
					'dataset_import',
					'create_user_backup',
				]),
				upgrade_check: z
					.strictObject({
						async: z.boolean().optional(),
						target_version: z.string(),
					})
					.optional(),
			}),
		}),
	),
	'services.getTask': z.lazy(() =>
		z.strictObject({ project: pathId, service_name: pathId, task_id: pathId }),
	),
	'services.createUser': z.lazy(() =>
		z.strictObject({
			project: pathId,
			service_name: pathId,
			body: z.strictObject({
				access_control: z
					.strictObject({
						pg_allow_replication: z.boolean().optional(),
						redis_acl_categories: z.array(z.string()).optional(),
						redis_acl_channels: z.array(z.string()).optional(),
						redis_acl_commands: z.array(z.string()).optional(),
						redis_acl_keys: z.array(z.string()).optional(),
						valkey_acl_categories: z.array(z.string()).optional(),
						valkey_acl_channels: z.array(z.string()).optional(),
						valkey_acl_commands: z.array(z.string()).optional(),
						valkey_acl_databases: z.array(z.string()).optional(),
						valkey_acl_keys: z.array(z.string()).optional(),
					})
					.optional(),
				authentication: z
					.enum(['null', 'caching_sha2_password', 'mysql_native_password'])
					.optional(),
				mysql_grants: z.array(z.string()).optional(),
				username: z.string(),
			}),
		}),
	),
	'services.deleteUser': z.lazy(() =>
		z.strictObject({
			project: pathId,
			service_name: pathId,
			service_username: pathId,
		}),
	),
	'services.getUser': z.lazy(() =>
		z.strictObject({
			project: pathId,
			service_name: pathId,
			service_username: pathId,
		}),
	),
	'authenticationMethods.linkDomain': z.lazy(() =>
		z.strictObject({
			organization_id: pathId,
			authentication_method_id: pathId,
			body: z.strictObject({ domain_id: stringId }),
		}),
	),
	'authenticationMethods.listOrganizationAuthDomain': z.lazy(() =>
		z.strictObject({
			organization_id: pathId,
			authentication_method_id: pathId,
		}),
	),
	'authenticationMethods.deleteOrganizationAuthDomainUnlink': z.lazy(() =>
		z.strictObject({
			organization_id: pathId,
			authentication_method_id: pathId,
			domain_id: pathId,
		}),
	),
	'billingGroup.claimCredits': z.lazy(() =>
		z.strictObject({
			billing_group_id: pathId,
			body: z.strictObject({ code: z.string() }),
		}),
	),
	'billingGroup.listCredits': z.lazy(() =>
		z.strictObject({ billing_group_id: pathId }),
	),
	'billingGroup.getFeeBreakdownAggregate': z.lazy(() =>
		z.strictObject({
			organization_id: pathId,
			billing_group_id: pathId,
			since: z.string().optional(),
		}),
	),
	'billing.createOrganizationAddress': z.lazy(() =>
		z.strictObject({
			organization_id: pathId,
			body: z.strictObject({
				address_lines: z.array(z.string()),
				city: z.string(),
				country_code: z.string(),
				name: z.string(),
				state: z.string().optional(),
				zip_code: z.string().optional(),
			}),
		}),
	),
	'billing.listOrganizationAddress': z.lazy(() =>
		z.strictObject({ organization_id: pathId }),
	),
	'billing.deleteOrganizationAddress': z.lazy(() =>
		z.strictObject({ organization_id: pathId, address_id: pathId }),
	),
	'billing.getOrganizationAddress': z.lazy(() =>
		z.strictObject({ organization_id: pathId, address_id: pathId }),
	),
	'billing.updateOrganizationAddress': z.lazy(() =>
		z.strictObject({
			organization_id: pathId,
			address_id: pathId,
			body: z.strictObject({
				address_lines: z.array(z.string()).optional(),
				city: z.string().optional(),
				country_code: z.string().optional(),
				name: z.string().optional(),
				state: z.string().optional(),
				zip_code: z.string().optional(),
			}),
		}),
	),
	'cloudPlatforms.getListProjectClouds': z.lazy(() =>
		z.strictObject({
			project: pathId,
			sort_by_proximity: z.boolean().optional(),
		}),
	),
	'customCloud.createEnvironment': z.lazy(() =>
		z.strictObject({
			organization_id: pathId,
			body: z.strictObject({
				cloud_provider: z.enum(['aws', 'azure', 'google', 'oracle']),
				cloud_region: z.string(),
				contact_emails: z
					.array(
						z.strictObject({
							email: z.string(),
							real_name: z.string().optional(),
							role: z.string().optional(),
						}),
					)
					.optional(),
				deployment_model: z.enum([
					'direct_ipsec_ingress',
					'ipsec_ingress',
					'standard',
					'standard_public',
					'pci_dss',
					'hipaa',
				]),
				display_name: z.string(),
				reserved_cidr: z.string(),
				tags: z.record(z.string(), z.json()).optional(),
			}),
		}),
	),
	'customCloud.deleteEnvironment': z.lazy(() =>
		z.strictObject({
			organization_id: pathId,
			custom_cloud_environment_id: pathId,
		}),
	),
	'customCloud.getEnvironment': z.lazy(() =>
		z.strictObject({
			organization_id: pathId,
			custom_cloud_environment_id: pathId,
		}),
	),
	'customCloud.updateEnvironment': z.lazy(() =>
		z.strictObject({
			organization_id: pathId,
			custom_cloud_environment_id: pathId,
			body: z.strictObject({
				aws_iam_role_arn: z.string().optional(),
				azure_subscription_id: stringId.optional(),
				azure_tenant_id: stringId.optional(),
				cloud_provider: z.enum(['aws', 'azure', 'google', 'oracle']).optional(),
				cloud_region: z.string().optional(),
				contact_emails: z
					.array(
						z.strictObject({
							email: z.string(),
							real_name: z.string().optional(),
							role: z.string().optional(),
						}),
					)
					.optional(),
				deployment_model: z
					.enum([
						'direct_ipsec_ingress',
						'ipsec_ingress',
						'standard',
						'standard_public',
						'pci_dss',
						'hipaa',
					])
					.optional(),
				display_name: z.string().optional(),
				google_privilege_bearing_service_account_id: stringId.optional(),
				oracle_compartment_id: stringId.optional(),
				reserved_cidr: z.string().optional(),
				tags: z.record(z.string(), z.json()).optional(),
			}),
		}),
	),
	'customCloud.getEnvironmentPermissions': z.lazy(() =>
		z.strictObject({
			organization_id: pathId,
			custom_cloud_environment_id: pathId,
		}),
	),
	'customCloud.setEnvironmentPermissions': z.lazy(() =>
		z.strictObject({
			organization_id: pathId,
			custom_cloud_environment_id: pathId,
			body: z.strictObject({
				accounts: z.array(z.string()),
				projects: z.array(z.string()),
			}),
		}),
	),
	'customCloud.provisionEnvironment': z.lazy(() =>
		z.strictObject({
			organization_id: pathId,
			custom_cloud_environment_id: pathId,
			body: z.strictObject({
				aws_iam_role_arn: z.string().optional(),
				azure_subscription_id: stringId.optional(),
				azure_tenant_id: stringId.optional(),
				google_privilege_bearing_service_account_id: stringId.optional(),
				oracle_compartment_id: stringId.optional(),
			}),
		}),
	),
	'domains.addOrganizationDomain': z.lazy(() =>
		z.strictObject({
			organization_id: pathId,
			body: z.strictObject({
				domain_name: z.string(),
				verification_type: z.enum(['dns', 'http']).optional(),
			}),
		}),
	),
	'domains.listOrganizationDomains': z.lazy(() =>
		z.strictObject({ organization_id: pathId }),
	),
	'domains.updateOrganizationDomain': z.lazy(() =>
		z.strictObject({
			organization_id: pathId,
			domain_id: pathId,
			body: z.strictObject({
				verification_type: z.enum(['dns', 'http']).optional(),
			}),
		}),
	),
	'domains.removeOrganizationDomains': z.lazy(() =>
		z.strictObject({ organization_id: pathId, domain_id: pathId }),
	),
	'domains.verifyOrganizationDomain': z.lazy(() =>
		z.strictObject({ organization_id: pathId, domain_id: pathId }),
	),
	'groups.createUserGroup': z.lazy(() =>
		z.strictObject({
			organization_id: pathId,
			body: z.strictObject({
				description: z.string(),
				user_group_name: z.string(),
			}),
		}),
	),
	'groups.listUserGroups': z.lazy(() =>
		z.strictObject({ organization_id: pathId }),
	),
	'groups.deleteUserGroup': z.lazy(() =>
		z.strictObject({ organization_id: pathId, user_group_id: pathId }),
	),
	'groups.getUserGroup': z.lazy(() =>
		z.strictObject({ organization_id: pathId, user_group_id: pathId }),
	),
	'groups.updateUserGroup': z.lazy(() =>
		z.strictObject({
			organization_id: pathId,
			user_group_id: pathId,
			body: z.strictObject({
				description: z.string().optional(),
				user_group_name: z.string().optional(),
			}),
		}),
	),
	'groups.listUserGroupMember': z.lazy(() =>
		z.strictObject({ organization_id: pathId, user_group_id: pathId }),
	),
	'groups.updateUserGroupMembers': z.lazy(() =>
		z.strictObject({
			organization_id: pathId,
			user_group_id: pathId,
			body: z.strictObject({
				member_ids: z.array(z.string()),
				operation: z.enum(['add_members', 'remove_members']),
			}),
		}),
	),
	'oAuth2.getUserInfo': z.lazy(() => z.strictObject({})),
	'organizationBillingGroup.create': z.lazy(() =>
		z.strictObject({
			organization_id: pathId,
			body: z.strictObject({
				billing_address_id: stringId,
				billing_contact_emails: z.array(z.strictObject({ email: z.string() })),
				billing_emails: z.array(z.strictObject({ email: z.string() })),
				billing_group_name: z.string(),
				custom_invoice_text: z.string().optional(),
				payment_method: z.strictObject({
					payment_method_id: stringId,
					payment_method_type: z.enum([
						'aws_subscription',
						'azure_subscription',
						'bank_transfer',
						'credit_card',
						'gcp_subscription',
						'custom',
					]),
				}),
				shipping_address_id: stringId,
				vat_id: stringId.optional(),
			}),
		}),
	),
	'organizationBillingGroup.list': z.lazy(() =>
		z.strictObject({
			organization_id: pathId,
			cursor: z.string().optional(),
			limit: z.number().int().optional(),
		}),
	),
	'organizationBillingGroup.delete': z.lazy(() =>
		z.strictObject({ organization_id: pathId, billing_group_id: pathId }),
	),
	'organizationBillingGroup.get': z.lazy(() =>
		z.strictObject({ organization_id: pathId, billing_group_id: pathId }),
	),
	'organizationBillingGroup.update': z.lazy(() =>
		z.strictObject({
			organization_id: pathId,
			billing_group_id: pathId,
			body: z.strictObject({
				billing_address_id: stringId.optional(),
				billing_contact_emails: z
					.array(z.strictObject({ email: z.string() }))
					.optional(),
				billing_emails: z
					.array(z.strictObject({ email: z.string() }))
					.optional(),
				billing_group_name: z.string().optional(),
				custom_invoice_text: z.string().optional(),
				payment_method: z
					.strictObject({
						payment_method_id: stringId,
						payment_method_type: z.enum([
							'aws_subscription',
							'azure_subscription',
							'bank_transfer',
							'credit_card',
							'gcp_subscription',
							'custom',
						]),
					})
					.optional(),
				shipping_address_id: stringId.optional(),
				vat_id: stringId.optional(),
			}),
		}),
	),
	'organizationBillingGroup.getOrganizationBillingInvoice': z.lazy(() =>
		z.strictObject({ organization_id: pathId, invoice_number: pathId }),
	),
	'organizationBillingGroup.listOrganizationBillingInvoiceLines': z.lazy(() =>
		z.strictObject({ organization_id: pathId, invoice_number: pathId }),
	),
	'organizationBillingGroup.listOrganizationBillingInvoice': z.lazy(() =>
		z.strictObject({
			organization_id: pathId,
			billing_group_ids: z.array(z.json()).optional(),
			state: z.array(z.json()).optional(),
			starting_date: z.string().optional(),
			ending_date: z.string().optional(),
		}),
	),
	'organizationEmissions.gets': z.lazy(() =>
		z.strictObject({
			organization_id: pathId,
			project_id: z.array(z.json()).optional(),
			billing_group_id: z.array(z.json()).optional(),
			starting_time: z.string().optional(),
			ending_time: z.string().optional(),
			granularity: z.enum(['day', 'month']).optional(),
			group_by: z.enum(['none', 'project', 'billing_group']).optional(),
		}),
	),
	'organizationVpc.listClouds': z.lazy(() =>
		z.strictObject({ organization_id: pathId }),
	),
	'organizationVpc.create': z.lazy(() =>
		z.strictObject({
			organization_id: pathId,
			body: z.strictObject({
				clouds: z.array(
					z.strictObject({ cloud_name: z.string(), network_cidr: z.string() }),
				),
				display_name: z.string().optional(),
				peering_connections: z.array(
					z.strictObject({
						peer_azure_app_id: stringId.optional(),
						peer_azure_tenant_id: stringId.optional(),
						peer_cloud_account: z.string(),
						peer_region: z.string().optional(),
						peer_resource_group: z.string().optional(),
						peer_vpc: z.string(),
						user_peer_network_cidrs: z.array(z.string()).optional(),
					}),
				),
			}),
		}),
	),
	'organizationVpc.list': z.lazy(() =>
		z.strictObject({ organization_id: pathId }),
	),
	'organizationVpc.delete': z.lazy(() =>
		z.strictObject({ organization_id: pathId, organization_vpc_id: pathId }),
	),
	'organizationVpc.get': z.lazy(() =>
		z.strictObject({ organization_id: pathId, organization_vpc_id: pathId }),
	),
	'organizationVpc.update': z.lazy(() =>
		z.strictObject({
			organization_id: pathId,
			organization_vpc_id: pathId,
			body: z.strictObject({ display_name: z.string().optional() }),
		}),
	),
	'organizationVpc.createPeeringConnection': z.lazy(() =>
		z.strictObject({
			organization_id: pathId,
			organization_vpc_id: pathId,
			body: z.strictObject({
				peer_azure_app_id: stringId.optional(),
				peer_azure_tenant_id: stringId.optional(),
				peer_cloud_account: z.string(),
				peer_region: z.string().optional(),
				peer_resource_group: z.string().optional(),
				peer_vpc: z.string(),
				user_peer_network_cidrs: z.array(z.string()).optional(),
			}),
		}),
	),
	'organizationVpc.deletePeeringConnectionDeleteById': z.lazy(() =>
		z.strictObject({
			organization_id: pathId,
			organization_vpc_id: pathId,
			peering_connection_id: pathId,
		}),
	),
	'organizationVpc.updatePeerNetworkCidrs': z.lazy(() =>
		z.strictObject({
			organization_id: pathId,
			organization_vpc_id: pathId,
			body: z.strictObject({
				add: z
					.array(
						z.strictObject({
							cidr: z.string(),
							peer_cloud_account: z.string(),
							peer_resource_group: z.string().optional(),
							peer_vpc: z.string(),
						}),
					)
					.optional(),
				delete: z.array(z.string()).optional(),
			}),
		}),
	),
	'organizationVpc.listPeeringConnectionTypes': z.lazy(() =>
		z.strictObject({ organization_id: pathId }),
	),
	'organizationVpc.refreshPeeringConnections': z.lazy(() =>
		z.strictObject({ organization_id: pathId, organization_vpc_id: pathId }),
	),
	'permissions.gets': z.lazy(() =>
		z.strictObject({
			organization_id: pathId,
			resource_type: pathId,
			resource_id: pathId,
		}),
	),
	'permissions.sets': z.lazy(() =>
		z.strictObject({
			organization_id: pathId,
			resource_type: pathId,
			resource_id: pathId,
			body: z.strictObject({
				permissions: z.array(
					z.strictObject({
						permissions: z.array(z.string()),
						principal_id: stringId,
						principal_type: z.enum(['user', 'user_group']),
					}),
				),
			}),
		}),
	),
	'permissions.updates': z.lazy(() =>
		z.strictObject({
			organization_id: pathId,
			resource_type: pathId,
			resource_id: pathId,
			body: z.strictObject({
				operation: z.enum(['grant', 'set', 'revoke']).optional(),
				permissions: z.array(
					z.strictObject({
						permissions: z.array(z.string()),
						principal_id: stringId,
						principal_type: z.enum(['user', 'user_group']),
					}),
				),
			}),
		}),
	),
	'projectKeyManagement.getProjectKmsGetCa': z.lazy(() =>
		z.strictObject({ project: pathId }),
	),
	'application.redeploy': z.lazy(() =>
		z.strictObject({ project: pathId, service_name: pathId }),
	),
	'clickHouse.createDatabase': z.lazy(() =>
		z.strictObject({
			project: pathId,
			service_name: pathId,
			body: z.strictObject({ database: z.string() }),
		}),
	),
	'clickHouse.listDatabase': z.lazy(() =>
		z.strictObject({ project: pathId, service_name: pathId }),
	),
	'clickHouse.deleteDatabase': z.lazy(() =>
		z.strictObject({ project: pathId, service_name: pathId, database: pathId }),
	),
	'clickHouse.deleteRole': z.lazy(() =>
		z.strictObject({
			project: pathId,
			service_name: pathId,
			role_uuid: pathId,
		}),
	),
	'clickHouse.listRole': z.lazy(() =>
		z.strictObject({ project: pathId, service_name: pathId }),
	),
	'clickHouse.getTieredStorageSummary': z.lazy(() =>
		z.strictObject({ project: pathId, service_name: pathId }),
	),
	'clickHouse.createUser': z.lazy(() =>
		z.strictObject({
			project: pathId,
			service_name: pathId,
			body: z.strictObject({
				name: z.string(),
				password: z.string().optional(),
				roles: z.array(z.strictObject({ uuid: z.string() })).optional(),
			}),
		}),
	),
	'clickHouse.listUser': z.lazy(() =>
		z.strictObject({ project: pathId, service_name: pathId }),
	),
	'clickHouse.deleteUser': z.lazy(() =>
		z.strictObject({
			project: pathId,
			service_name: pathId,
			user_uuid: pathId,
		}),
	),
	'kafkaMirrorMaker.createReplicationFlow': z.lazy(() =>
		z.strictObject({
			project: pathId,
			service_name: pathId,
			body: z.strictObject({
				config_properties_exclude: z.string().optional(),
				diskless_az_enabled: z
					.union([z.boolean(), z.enum(['true', 'false'])])
					.optional(),
				emit_backward_heartbeats_enabled: z
					.union([z.boolean(), z.enum(['true', 'false'])])
					.optional(),
				emit_heartbeats_enabled: z
					.union([z.boolean(), z.enum(['true', 'false'])])
					.optional(),
				enabled: z.union([z.boolean(), z.enum(['true', 'false'])]),
				exactly_once_delivery_enabled: z
					.union([z.boolean(), z.enum(['true', 'false'])])
					.optional(),
				follower_fetching_enabled: z
					.union([z.boolean(), z.enum(['true', 'false'])])
					.optional(),
				offset_lag_max: numeric.optional(),
				offset_syncs_topic_location: z.enum(['source', 'target']).optional(),
				replication_factor: numeric.optional(),
				replication_policy_class: z
					.enum([
						'org.apache.kafka.connect.mirror.DefaultReplicationPolicy',
						'org.apache.kafka.connect.mirror.IdentityReplicationPolicy',
					])
					.optional(),
				source_cluster: z.string(),
				sync_group_offsets_enabled: z
					.union([z.boolean(), z.enum(['true', 'false'])])
					.optional(),
				sync_group_offsets_interval_seconds: numeric.optional(),
				target_cluster: z.string(),
				topics: z.array(z.string()).optional(),
				'topics.blacklist': z.array(z.string()).optional(),
				'topics.exclude': z.array(z.string()).optional(),
				topics_exclude: z.array(z.string()).optional(),
			}),
		}),
	),
	'kafkaMirrorMaker.getGetReplicationFlows': z.lazy(() =>
		z.strictObject({ project: pathId, service_name: pathId }),
	),
	'kafkaMirrorMaker.deleteDeleteReplicationFlow': z.lazy(() =>
		z.strictObject({
			project: pathId,
			service_name: pathId,
			source_cluster: pathId,
			target_cluster: pathId,
		}),
	),
	'kafkaMirrorMaker.getGetReplicationFlow': z.lazy(() =>
		z.strictObject({
			project: pathId,
			service_name: pathId,
			source_cluster: pathId,
			target_cluster: pathId,
		}),
	),
	'kafkaMirrorMaker.patchReplicationFlow': z.lazy(() =>
		z.strictObject({
			project: pathId,
			service_name: pathId,
			source_cluster: pathId,
			target_cluster: pathId,
			body: z.strictObject({
				config_properties_exclude: z.string().optional(),
				diskless_az_enabled: z
					.union([z.boolean(), z.enum(['true', 'false'])])
					.optional(),
				emit_backward_heartbeats_enabled: z
					.union([z.boolean(), z.enum(['true', 'false'])])
					.optional(),
				emit_heartbeats_enabled: z
					.union([z.boolean(), z.enum(['true', 'false'])])
					.optional(),
				enabled: z.union([z.boolean(), z.enum(['true', 'false'])]).optional(),
				exactly_once_delivery_enabled: z
					.union([z.boolean(), z.enum(['true', 'false'])])
					.optional(),
				follower_fetching_enabled: z
					.union([z.boolean(), z.enum(['true', 'false'])])
					.optional(),
				offset_lag_max: numeric.optional(),
				offset_syncs_topic_location: z.enum(['source', 'target']).optional(),
				replication_factor: numeric.optional(),
				replication_policy_class: z
					.enum([
						'org.apache.kafka.connect.mirror.DefaultReplicationPolicy',
						'org.apache.kafka.connect.mirror.IdentityReplicationPolicy',
					])
					.optional(),
				sync_group_offsets_enabled: z
					.union([z.boolean(), z.enum(['true', 'false'])])
					.optional(),
				sync_group_offsets_interval_seconds: numeric.optional(),
				topics: z.array(z.string()).optional(),
				'topics.blacklist': z.array(z.string()).optional(),
				'topics.exclude': z.array(z.string()).optional(),
				topics_exclude: z.array(z.string()).optional(),
			}),
		}),
	),
	'openSearch.getAcl': z.lazy(() =>
		z.strictObject({ project: pathId, service_name: pathId }),
	),
	'openSearch.setAcl': z.lazy(() =>
		z.strictObject({
			project: pathId,
			service_name: pathId,
			body: z.strictObject({
				opensearch_acl_config: z.strictObject({
					acls: z.array(
						z.strictObject({
							rules: z.array(
								z.strictObject({
									index: z.string(),
									permission: z.enum([
										'deny',
										'admin',
										'read',
										'readwrite',
										'write',
									]),
								}),
							),
							username: z.string(),
						}),
					),
					enabled: z.boolean(),
				}),
			}),
		}),
	),
	'openSearch.updateAcl': z.lazy(() =>
		z.strictObject({
			project: pathId,
			service_name: pathId,
			body: z.strictObject({
				opensearch_acl_config: z.strictObject({
					acls: z
						.array(
							z.strictObject({
								rules: z.array(
									z.strictObject({
										index: z.string(),
										permission: z.enum([
											'deny',
											'admin',
											'read',
											'readwrite',
											'write',
										]),
									}),
								),
								username: z.string(),
							}),
						)
						.optional(),
					enabled: z.boolean().optional(),
				}),
			}),
		}),
	),
	'openSearch.closeIndex': z.lazy(() =>
		z.strictObject({
			project: pathId,
			service_name: pathId,
			index_pattern: pathId,
		}),
	),
	'openSearch.closeIndices': z.lazy(() =>
		z.strictObject({
			project: pathId,
			service_name: pathId,
			body: z.strictObject({ indices: z.array(z.string()) }),
		}),
	),
	'openSearch.deleteIndex': z.lazy(() =>
		z.strictObject({
			project: pathId,
			service_name: pathId,
			index_pattern: pathId,
		}),
	),
	'openSearch.listIndex': z.lazy(() =>
		z.strictObject({ project: pathId, service_name: pathId }),
	),
	'openSearch.openIndex': z.lazy(() =>
		z.strictObject({
			project: pathId,
			service_name: pathId,
			index_pattern: pathId,
		}),
	),
	'openSearch.openIndices': z.lazy(() =>
		z.strictObject({
			project: pathId,
			service_name: pathId,
			body: z.strictObject({ indices: z.array(z.string()) }),
		}),
	),
	'openSearch.getListRestorationsInProgress': z.lazy(() =>
		z.strictObject({ project: pathId, service_name: pathId }),
	),
	'openSearch.getTieredStorageSummary': z.lazy(() =>
		z.strictObject({ project: pathId, service_name: pathId }),
	),
	'postgreSql.getPgServiceAvailableExtensions': z.lazy(() =>
		z.strictObject({ project: pathId, service_name: pathId }),
	),
	'postgreSql.createPgBouncer': z.lazy(() =>
		z.strictObject({
			project: pathId,
			service_name: pathId,
			body: z.strictObject({
				database: z.string(),
				pool_mode: z.enum(['session', 'transaction', 'statement']).optional(),
				pool_name: z.string(),
				pool_size: z.number().int().optional(),
				username: z.string().optional(),
			}),
		}),
	),
	'postgreSql.deletePgBouncer': z.lazy(() =>
		z.strictObject({
			project: pathId,
			service_name: pathId,
			pool_name: pathId,
		}),
	),
	'postgreSql.updatePgBouncer': z.lazy(() =>
		z.strictObject({
			project: pathId,
			service_name: pathId,
			pool_name: pathId,
			body: z.strictObject({
				database: z.string().optional(),
				pool_mode: z.enum(['session', 'transaction', 'statement']).optional(),
				pool_size: z.number().int().optional(),
				username: z.string().optional(),
			}),
		}),
	),
	'thanos.getSStorageSummary': z.lazy(() =>
		z.strictObject({ project: pathId, service_name: pathId }),
	),
	'integrations.create': z.lazy(() =>
		z.strictObject({
			project: pathId,
			body: z.strictObject({
				dest_endpoint_id: stringId.optional(),
				dest_project: z.string().optional(),
				dest_service: z.string().optional(),
				integration_type: z.enum([
					'alert_triage_kafka',
					'alertmanager',
					'application_service_credential',
					'autoscaler',
					'autoscaler_service',
					'caching',
					'clickhouse_credentials',
					'clickhouse_kafka',
					'clickhouse_postgresql',
					'context_catalog_postgresql',
					'dashboard',
					'datadog',
					'datahub_metadata_ingestion',
					'datasource',
					'disaster_recovery',
					'external_aws_cloudwatch_logs',
					'external_aws_cloudwatch_metrics',
					'external_elasticsearch_logs',
					'external_google_cloud_logging',
					'external_opensearch_logs',
					'flink',
					'flink_external_bigquery',
					'flink_external_kafka',
					'flink_external_postgresql',
					'internal_connectivity',
					'jolokia',
					'kafka_connect',
					'kafka_connect_postgresql',
					'kafka_inkless_postgresql',
					'kafka_logs',
					'kafka_mirrormaker',
					'logs',
					'metrics',
					'opensearch_cross_cluster_replication',
					'opensearch_cross_cluster_search',
					'opentelemetry',
					'pg_for_analytics_credentials',
					'postgresql_clickhouse_cdc',
					'prometheus',
					'read_replica',
					'rsyslog',
					'schema_registry_proxy',
					'service_composition',
					'stresstester',
					'thanos_distributed_query',
					'thanos_migrate',
					'thanos_object_storage',
					'thanoscompactor',
					'thanosquery',
					'thanosruler',
					'thanosstore',
					'vector',
					'vmalert',
				]),
				source_endpoint_id: stringId.optional(),
				source_project: z.string().optional(),
				source_service: z.string().optional(),
				user_config: z.record(z.string(), z.json()).optional(),
			}),
		}),
	),
	'integrations.delete': z.lazy(() =>
		z.strictObject({ project: pathId, integration_id: pathId }),
	),
	'integrations.get': z.lazy(() =>
		z.strictObject({ project: pathId, integration_id: pathId }),
	),
	'integrations.update': z.lazy(() =>
		z.strictObject({
			project: pathId,
			integration_id: pathId,
			body: z.strictObject({ user_config: z.record(z.string(), z.json()) }),
		}),
	),
	'integrations.createEndpoint': z.lazy(() =>
		z.strictObject({
			project: pathId,
			body: z.strictObject({
				endpoint_name: z.string(),
				endpoint_type: z.enum([
					'autoscaler',
					'autoscaler_service',
					'datadog',
					'external_aws_cloudwatch_logs',
					'external_aws_cloudwatch_metrics',
					'external_aws_s3',
					'external_azure_blob_storage',
					'external_clickhouse',
					'external_elasticsearch_logs',
					'external_google_cloud_bigquery',
					'external_google_cloud_logging',
					'external_kafka',
					'external_mysql',
					'external_object_storage_config',
					'external_opensearch_logs',
					'external_postgresql',
					'external_prometheus',
					'external_redis',
					'external_schema_registry',
					'external_sumologic_logs',
					'jolokia',
					'opentelemetry',
					'prometheus',
					'rsyslog',
				]),
				user_config: z.record(z.string(), z.json()),
			}),
		}),
	),
	'integrations.listEndpoint': z.lazy(() =>
		z.strictObject({ project: pathId }),
	),
	'integrations.deleteEndpoint': z.lazy(() =>
		z.strictObject({ project: pathId, integration_endpoint_id: pathId }),
	),
	'integrations.getEndpoint': z.lazy(() =>
		z.strictObject({
			project: pathId,
			integration_endpoint_id: pathId,
		}),
	),
	'integrations.updateEndpoint': z.lazy(() =>
		z.strictObject({
			project: pathId,
			integration_endpoint_id: pathId,
			body: z.strictObject({ user_config: z.record(z.string(), z.json()) }),
		}),
	),
	'integrations.getEndpointTypes': z.lazy(() =>
		z.strictObject({ project: pathId }),
	),
	'integrations.list': z.lazy(() =>
		z.strictObject({ project: pathId, service_name: pathId }),
	),
	'integrations.getTypes': z.lazy(() => z.strictObject({ project: pathId })),
	'staticIp.associate': z.lazy(() =>
		z.strictObject({
			project: pathId,
			static_ip_address_id: pathId,
			body: z.strictObject({ service_name: z.string() }),
		}),
	),
	'staticIp.deleteProjectStaticIpDissociate': z.lazy(() =>
		z.strictObject({ project: pathId, static_ip_address_id: pathId }),
	),
	'staticIp.listProjectStaticIpAvailability': z.lazy(() =>
		z.strictObject({ project: pathId }),
	),
	'staticIp.patchProjectStaticIp': z.lazy(() =>
		z.strictObject({
			project: pathId,
			static_ip_address_id: pathId,
			body: z.strictObject({ termination_protection: z.boolean().optional() }),
		}),
	),
	'staticIp.delete': z.lazy(() =>
		z.strictObject({ project: pathId, static_ip_address_id: pathId }),
	),
	'staticIp.create': z.lazy(() =>
		z.strictObject({
			project: pathId,
			body: z.strictObject({
				cloud_name: z.string(),
				termination_protection: z.boolean().optional(),
			}),
		}),
	),
	'staticIp.list': z.lazy(() => z.strictObject({ project: pathId })),
	'projects.setTags': z.lazy(() =>
		z.strictObject({
			project: pathId,
			body: z.strictObject({ tags: z.record(z.string(), z.string()) }),
		}),
	),
	'services.setProjectServiceTags': z.lazy(() =>
		z.strictObject({
			project: pathId,
			service_name: pathId,
			body: z.strictObject({ tags: z.record(z.string(), z.string()) }),
		}),
	),
	'accounts.rename': z.lazy(() =>
		z.strictObject({
			account_id: pathId,
			body: z.strictObject({ account_name: z.string().min(1) }),
		}),
	),
	'organizations.rename': z.lazy(() =>
		z.strictObject({
			organization_id: pathId,
			body: z.strictObject({ name: z.string().min(1) }),
		}),
	),
};
export const aivenEndpointOutputSchemas = {
	'accounts.createAuthenticationMethod': z.lazy(() =>
		z.looseObject({
			authentication_method: z
				.looseObject({
					account_id: identifier.nullish(),
					auth_token_extend_when_used: z.boolean().nullish(),
					auth_token_max_age_seconds: numeric.nullish(),
					authentication_method_enabled: z.boolean().nullish(),
					authentication_method_id: identifier.nullish(),
					authentication_method_name: z.string().nullish(),
					authentication_method_type: z.string().nullish(),
					auto_join_team_id: identifier.nullish(),
					auto_join_user_group_id: identifier.nullish(),
					create_time: z.string().nullish(),
					delete_time: z.string().nullish(),
					internal_mcp_enabled: z.boolean().nullish(),
					internal_mcp_read_only: z.boolean().nullish(),
					organization_id: identifier.nullish(),
					saml_acs_url: z.string().nullish(),
					saml_assertion_signed_enabled: z.boolean().nullish(),
					saml_authn_requests_signed_enabled: z.boolean().nullish(),
					saml_cert: z.string().nullish(),
					saml_certificate: z.string().nullish(),
					saml_certificate_issuer: z.string().nullish(),
					saml_certificate_not_valid_after: z.string().nullish(),
					saml_certificate_not_valid_before: z.string().nullish(),
					saml_certificate_subject: z.string().nullish(),
					saml_digest_algorithm: z.string().nullish(),
					saml_entity_id: identifier.nullish(),
					saml_field_mapping: z.looseObject({}).nullish(),
					saml_idp_login_allowed: z.boolean().nullish(),
					saml_idp_url: z.string().nullish(),
					saml_join_groups: z.boolean().nullish(),
					saml_metadata_url: z.string().nullish(),
					saml_requested_authn_context_enabled: z.boolean().nullish(),
					saml_signature_algorithm: z.string().nullish(),
					saml_sp_certificate: z.string().nullish(),
					saml_variant: z.string().nullish(),
					scim_enabled: z.boolean().nullish(),
					scim_url: z.string().nullish(),
					state: z.string().nullish(),
					update_time: z.string().nullish(),
				})
				.nullish(),
		}),
	),
	'accounts.listAuthenticationMethods': z.lazy(() =>
		z.looseObject({
			authentication_methods: z
				.array(z.looseObject({ state: z.string().nullish() }))
				.nullish(),
		}),
	),
	'accounts.create': z.lazy(() =>
		z.looseObject({
			account: z
				.looseObject({
					access_source: z.string().nullish(),
					account_id: identifier.nullish(),
					account_name: z.string().nullish(),
					account_owner_team_id: identifier.nullish(),
					create_time: z.string().nullish(),
					features: z.record(z.string(), z.json()).nullish(),
					is_account_member: z.boolean().nullish(),
					is_account_owner: z.boolean().nullish(),
					organization_id: identifier.nullish(),
					parent_account_id: identifier.nullish(),
					primary_billing_group_id: identifier.nullish(),
					root_account_id: identifier.nullish(),
					tenant_id: identifier.nullish(),
					update_time: z.string().nullish(),
				})
				.nullish(),
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
		}),
	),
	'accounts.list': z.lazy(() =>
		z.looseObject({
			accounts: z.array(z.looseObject({})),
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
		}),
	),
	'accounts.delete': z.lazy(() =>
		z.looseObject({
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
		}),
	),
	'accounts.get': z.lazy(() =>
		z.looseObject({
			account: z
				.looseObject({
					access_source: z.string().nullish(),
					account_id: identifier.nullish(),
					account_name: z.string().nullish(),
					account_owner_team_id: identifier.nullish(),
					create_time: z.string().nullish(),
					features: z.record(z.string(), z.json()).nullish(),
					is_account_member: z.boolean().nullish(),
					is_account_owner: z.boolean().nullish(),
					organization_id: identifier.nullish(),
					parent_account_id: identifier.nullish(),
					primary_billing_group_id: identifier.nullish(),
					root_account_id: identifier.nullish(),
					tenant_id: identifier.nullish(),
					update_time: z.string().nullish(),
				})
				.nullish(),
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
		}),
	),
	'accounts.update': z.lazy(() =>
		z.looseObject({
			account: z
				.looseObject({
					access_source: z.string().nullish(),
					account_id: identifier.nullish(),
					account_name: z.string().nullish(),
					account_owner_team_id: identifier.nullish(),
					create_time: z.string().nullish(),
					features: z.record(z.string(), z.json()).nullish(),
					is_account_member: z.boolean().nullish(),
					is_account_owner: z.boolean().nullish(),
					organization_id: identifier.nullish(),
					parent_account_id: identifier.nullish(),
					primary_billing_group_id: identifier.nullish(),
					root_account_id: identifier.nullish(),
					tenant_id: identifier.nullish(),
					update_time: z.string().nullish(),
				})
				.nullish(),
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
		}),
	),
	'accounts.move': z.lazy(() =>
		z.looseObject({
			account: z
				.looseObject({
					access_source: z.string().nullish(),
					account_id: identifier.nullish(),
					account_name: z.string().nullish(),
					account_owner_team_id: identifier.nullish(),
					create_time: z.string().nullish(),
					features: z.record(z.string(), z.json()).nullish(),
					is_account_member: z.boolean().nullish(),
					is_account_owner: z.boolean().nullish(),
					organization_id: identifier.nullish(),
					parent_account_id: identifier.nullish(),
					primary_billing_group_id: identifier.nullish(),
					root_account_id: identifier.nullish(),
					tenant_id: identifier.nullish(),
					update_time: z.string().nullish(),
				})
				.nullish(),
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
		}),
	),
	'accounts.listUserProjects': z.lazy(() =>
		z.looseObject({
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
			user_projects: z.array(z.looseObject({})).nullish(),
		}),
	),
	'organizations.listDiscoveredOrganization': z.lazy(() =>
		z.looseObject({
			discovered_organizations: z.array(z.looseObject({})).nullish(),
		}),
	),
	'organizations.getAuthenticationConfig': z.lazy(() =>
		z.looseObject({
			mcp_enabled: z.boolean().nullish(),
			mcp_read_only: z.boolean().nullish(),
			oauth_enabled: z.boolean().nullish(),
			password_auth_enabled: z.boolean().nullish(),
			personal_tokens_enabled: z.boolean().nullish(),
			personal_tokens_require_allowed_auth_method: z.boolean().nullish(),
			saml_allow_external: z.boolean().nullish(),
			saml_enabled: z.boolean().nullish(),
			two_factor_required: z.boolean().nullish(),
		}),
	),
	'organizations.updateAuthenticationConfig': z.lazy(() =>
		z.looseObject({
			mcp_enabled: z.boolean().nullish(),
			mcp_read_only: z.boolean().nullish(),
			oauth_enabled: z.boolean().nullish(),
			password_auth_enabled: z.boolean().nullish(),
			personal_tokens_enabled: z.boolean().nullish(),
			personal_tokens_require_allowed_auth_method: z.boolean().nullish(),
			saml_allow_external: z.boolean().nullish(),
			saml_enabled: z.boolean().nullish(),
			two_factor_required: z.boolean().nullish(),
		}),
	),
	'organizations.getBillingReport': z.lazy(() =>
		z.looseObject({
			line_items: z
				.array(
					z.looseObject({
						name: z.string().nullish(),
						type: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
	),
	'organizations.delete': z.lazy(() => z.null()),
	'organizations.get': z.lazy(() =>
		z.looseObject({
			account_id: identifier.nullish(),
			create_time: z.string().nullish(),
			default_governance_user_group_id: identifier.nullish(),
			organization_id: identifier.nullish(),
			organization_name: z.string().nullish(),
			tier: z.string().nullish(),
			update_time: z.string().nullish(),
		}),
	),
	'organizations.update': z.lazy(() =>
		z.looseObject({
			account_id: identifier.nullish(),
			create_time: z.string().nullish(),
			default_governance_user_group_id: identifier.nullish(),
			organization_id: identifier.nullish(),
			organization_name: z.string().nullish(),
			tier: z.string().nullish(),
			update_time: z.string().nullish(),
		}),
	),
	'organizations.getEventLogs': z.lazy(() =>
		z.looseObject({
			events: z.array(z.looseObject({})),
			next: z.string().nullish(),
			previous: z.string().nullish(),
		}),
	),
	'organizations.createGovernanceAccess': z.lazy(() =>
		z.looseObject({
			access: z
				.looseObject({
					access_data: z.looseObject({}).nullish(),
					access_id: identifier.nullish(),
					access_name: z.string().nullish(),
					access_type: z.string().nullish(),
					create_time: z.string().nullish(),
					created_by: z.string().nullish(),
					credentials_consumed: z.boolean().nullish(),
					credentials_user_id: identifier.nullish(),
					owner_user_group_id: identifier.nullish(),
				})
				.nullish(),
		}),
	),
	'organizations.listGovernanceAccess': z.lazy(() =>
		z.looseObject({
			access: z.array(z.looseObject({})).nullish(),
			first: z.string().nullish(),
			last: z.string().nullish(),
			next: z.string().nullish(),
			prev: z.string().nullish(),
			total_count: numeric.nullish(),
		}),
	),
	'organizations.deleteGovernanceAccess': z.lazy(() =>
		z.looseObject({ access_id: identifier.nullish() }),
	),
	'organizations.getGovernanceAccess': z.lazy(() =>
		z.looseObject({
			access: z
				.looseObject({
					access_data: z.looseObject({}).nullish(),
					access_id: identifier.nullish(),
					access_name: z.string().nullish(),
					access_type: z.string().nullish(),
					create_time: z.string().nullish(),
					created_by: z.string().nullish(),
					credentials_consumed: z.boolean().nullish(),
					credentials_user_id: identifier.nullish(),
					owner_user_group_id: identifier.nullish(),
				})
				.nullish(),
		}),
	),
	'organizations.getIpAllowList': z.lazy(() =>
		z.looseObject({
			api_client_ip_allowlist: z.array(z.string()).nullish(),
			api_client_ip_allowlist_enabled: z.boolean().nullish(),
		}),
	),
	'organizations.setIpAllowList': z.lazy(() => z.null()),
	'organizations.createProjects': z.lazy(() =>
		z.looseObject({
			account_id: identifier.nullish(),
			base_port: numeric.nullish(),
			billing_group_id: identifier.nullish(),
			end_of_life_extension: z.record(z.string(), z.json()).nullish(),
			features: z.record(z.string(), z.json()).nullish(),
			organization_id: identifier.nullish(),
			parent_id: identifier.nullish(),
			project_id: identifier.nullish(),
			tags: z.record(z.string(), z.json()).nullish(),
			tech_emails: z.array(z.looseObject({})).nullish(),
		}),
	),
	'organizations.listProjects': z.lazy(() =>
		z.looseObject({
			projects: z.array(
				z.looseObject({
					project_id: z.string(),
					parent_id: z.string().nullish(),
					account_id: z.string().nullish(),
					billing_group_id: z.string().nullish(),
					base_port: numeric.nullish(),
					tags: z.record(z.string(), z.json()).nullish(),
				}),
			),
			total_project_count: numeric.nullish(),
		}),
	),
	'organizations.deleteProjects': z.lazy(() => z.null()),
	'organizations.getProjects': z.lazy(() =>
		z.looseObject({
			account_id: identifier.nullish(),
			base_port: numeric.nullish(),
			billing_group_id: identifier.nullish(),
			end_of_life_extension: z.record(z.string(), z.json()).nullish(),
			features: z.record(z.string(), z.json()).nullish(),
			organization_id: identifier.nullish(),
			parent_id: identifier.nullish(),
			project_id: identifier.nullish(),
			tags: z.record(z.string(), z.json()).nullish(),
			tech_emails: z.array(z.looseObject({})).nullish(),
		}),
	),
	'organizations.updateProjects': z.lazy(() =>
		z.looseObject({
			account_id: identifier.nullish(),
			base_port: numeric.nullish(),
			billing_group_id: identifier.nullish(),
			end_of_life_extension: z.record(z.string(), z.json()).nullish(),
			features: z.record(z.string(), z.json()).nullish(),
			organization_id: identifier.nullish(),
			parent_id: identifier.nullish(),
			project_id: identifier.nullish(),
			tags: z.record(z.string(), z.json()).nullish(),
			tech_emails: z.array(z.looseObject({})).nullish(),
		}),
	),
	'organizations.getServiceLogCounts': z.lazy(() =>
		z.looseObject({
			buckets: z.array(z.looseObject({})).nullish(),
			from_time: z.string().nullish(),
			interval_seconds: numeric.nullish(),
			to_time: z.string().nullish(),
			totals: z
				.looseObject({
					alert: numeric.nullish(),
					critical: numeric.nullish(),
					debug: numeric.nullish(),
					emergency: numeric.nullish(),
					error: numeric.nullish(),
					info: numeric.nullish(),
					notice: numeric.nullish(),
					warning: numeric.nullish(),
				})
				.nullish(),
		}),
	),
	'organizations.getServiceLogs': z.lazy(() =>
		z.looseObject({
			logs: z.array(z.looseObject({})),
			next: z.string().nullish(),
			previous: z.string().nullish(),
		}),
	),
	'organizations.acceptInvitation': z.lazy(() => z.null()),
	'organizations.deleteUserInvitation': z.lazy(() => z.null()),
	'organizations.listUserInvitations': z.lazy(() =>
		z.looseObject({ invitations: z.array(z.looseObject({})).nullish() }),
	),
	'organizations.inviteUser': z.lazy(() => z.null()),
	'organizations.getProjectEventLogs': z.lazy(() =>
		z.looseObject({
			events: z.array(z.looseObject({})),
			next: z.string().nullish(),
			previous: z.string().nullish(),
		}),
	),
	'organizations.createUserOrganization': z.lazy(() =>
		z.looseObject({
			account_id: identifier.nullish(),
			create_time: z.string().nullish(),
			default_governance_user_group_id: identifier.nullish(),
			organization_id: identifier.nullish(),
			organization_name: z.string().nullish(),
			tier: z.string().nullish(),
			update_time: z.string().nullish(),
		}),
	),
	'organizations.list': z.lazy(() =>
		z.looseObject({
			organizations: z.array(
				z.looseObject({
					organization_id: z.string(),
					organization_name: z.string(),
					account_id: z.string().nullish(),
					tier: z.string().nullish(),
					default_governance_user_group_id: z.string().nullish(),
					create_time: z.string().nullish(),
					update_time: z.string().nullish(),
				}),
			),
		}),
	),
	'organizations.listVcsIntegration': z.lazy(() =>
		z.looseObject({ vcs_integrations: z.array(z.looseObject({})).nullish() }),
	),
	'organizations.listVcsIntegrationRepositoryBranch': z.lazy(() =>
		z.looseObject({
			branches: z
				.array(z.looseObject({ name: z.string().nullish() }))
				.nullish(),
			next: z.string().nullish(),
			previous: z.string().nullish(),
		}),
	),
	'organizations.listVcsIntegrationRepositoryContainerManifestFiles': z.lazy(
		() =>
			z.looseObject({
				container_manifest_files: z.array(z.looseObject({})).nullish(),
			}),
	),
	'organizations.listVcsIntegrationRepository': z.lazy(() =>
		z.looseObject({
			next: z.string().nullish(),
			previous: z.string().nullish(),
			repositories: z
				.array(z.looseObject({ name: z.string().nullish() }))
				.nullish(),
		}),
	),
	'projects.getListProjectVpcPeeringConnectionTypes': z.lazy(() =>
		z.looseObject({
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
			vpc_peering_connection_types: z.array(z.looseObject({})).nullish(),
		}),
	),
	'projects.listAlerts': z.lazy(() =>
		z.looseObject({
			alerts: z.array(z.looseObject({})).nullish(),
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
		}),
	),
	'projects.getGenerateSbomDownloadUrl': z.lazy(() =>
		z.looseObject({
			download_url: z.string().nullish(),
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
		}),
	),
	'projects.listPrivatelinkAvailability': z.lazy(() =>
		z.looseObject({
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
			privatelink_availability: z.array(z.looseObject({})).nullish(),
		}),
	),
	'projects.listServicePlan': z.lazy(() =>
		z.looseObject({
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
			service_plans: z
				.array(z.looseObject({ state: z.string().nullish() }))
				.nullish(),
		}),
	),
	'projects.getServicePlanPrice': z.lazy(() =>
		z.looseObject({
			base_price_usd: z.string().nullish(),
			cloud_name: z.string().nullish(),
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			extra_disk_price_per_gb_usd: z.string().nullish(),
			message: z.string().nullish(),
			object_storage_gb_price_usd: z.string().nullish(),
			service_plan: z.string().nullish(),
			service_type: z.string().nullish(),
			state: z.string().nullish(),
		}),
	),
	'projects.getServicePlanSpecs': z.lazy(() =>
		z.looseObject({
			backup_config: z
				.looseObject({
					frequent_interval_minutes: numeric.nullish(),
					frequent_oldest_age_minutes: numeric.nullish(),
					infrequent_interval_minutes: numeric.nullish(),
					infrequent_oldest_age_minutes: numeric.nullish(),
					interval: numeric.nullish(),
					max_count: numeric.nullish(),
					recovery_mode: z.string().nullish(),
				})
				.nullish(),
			disk_space_cap_mb: numeric.nullish(),
			disk_space_mb: numeric.nullish(),
			disk_space_step_mb: numeric.nullish(),
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			max_memory_percent: numeric.nullish(),
			message: z.string().nullish(),
			node_count: numeric.nullish(),
			primary_count: numeric.nullish(),
			service_plan: z.string().nullish(),
			service_type: z.string().nullish(),
			shard_count: numeric.nullish(),
			state: z.string().nullish(),
		}),
	),
	'projects.getServiceTypes': z.lazy(() =>
		z.looseObject({
			default_version: z.string().nullish(),
			description: z.string().nullish(),
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			latest_available_version: z.string().nullish(),
			message: z.string().nullish(),
			user_config_schema: z.record(z.string(), z.json()).nullish(),
		}),
	),
	'projects.listServiceTypes': z.lazy(() =>
		z.looseObject({
			application: z
				.looseObject({
					default_version: z.string().nullish(),
					description: z.string().nullish(),
					latest_available_version: z.string().nullish(),
					user_config_schema: z.record(z.string(), z.json()).nullish(),
				})
				.nullish(),
			clickhouse: z
				.looseObject({
					default_version: z.string().nullish(),
					description: z.string().nullish(),
					latest_available_version: z.string().nullish(),
					user_config_schema: z.record(z.string(), z.json()).nullish(),
				})
				.nullish(),
			dragonfly: z
				.looseObject({
					default_version: z.string().nullish(),
					description: z.string().nullish(),
					latest_available_version: z.string().nullish(),
					user_config_schema: z.record(z.string(), z.json()).nullish(),
				})
				.nullish(),
			elasticsearch: z
				.looseObject({
					default_version: z.string().nullish(),
					description: z.string().nullish(),
					latest_available_version: z.string().nullish(),
					user_config_schema: z.record(z.string(), z.json()).nullish(),
				})
				.nullish(),
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			flink: z
				.looseObject({
					default_version: z.string().nullish(),
					description: z.string().nullish(),
					latest_available_version: z.string().nullish(),
					user_config_schema: z.record(z.string(), z.json()).nullish(),
				})
				.nullish(),
			grafana: z
				.looseObject({
					default_version: z.string().nullish(),
					description: z.string().nullish(),
					latest_available_version: z.string().nullish(),
					user_config_schema: z.record(z.string(), z.json()).nullish(),
				})
				.nullish(),
			kafka: z
				.looseObject({
					default_version: z.string().nullish(),
					description: z.string().nullish(),
					latest_available_version: z.string().nullish(),
					user_config_schema: z.record(z.string(), z.json()).nullish(),
				})
				.nullish(),
			kafka_connect: z
				.looseObject({
					default_version: z.string().nullish(),
					description: z.string().nullish(),
					latest_available_version: z.string().nullish(),
					user_config_schema: z.record(z.string(), z.json()).nullish(),
				})
				.nullish(),
			kafka_mirrormaker: z
				.looseObject({
					default_version: z.string().nullish(),
					description: z.string().nullish(),
					latest_available_version: z.string().nullish(),
					user_config_schema: z.record(z.string(), z.json()).nullish(),
				})
				.nullish(),
			message: z.string().nullish(),
			mysql: z
				.looseObject({
					default_version: z.string().nullish(),
					description: z.string().nullish(),
					latest_available_version: z.string().nullish(),
					user_config_schema: z.record(z.string(), z.json()).nullish(),
				})
				.nullish(),
			opensearch: z
				.looseObject({
					default_version: z.string().nullish(),
					description: z.string().nullish(),
					latest_available_version: z.string().nullish(),
					user_config_schema: z.record(z.string(), z.json()).nullish(),
				})
				.nullish(),
			pg: z
				.looseObject({
					default_version: z.string().nullish(),
					description: z.string().nullish(),
					latest_available_version: z.string().nullish(),
					user_config_schema: z.record(z.string(), z.json()).nullish(),
				})
				.nullish(),
			redis: z
				.looseObject({
					default_version: z.string().nullish(),
					description: z.string().nullish(),
					latest_available_version: z.string().nullish(),
					user_config_schema: z.record(z.string(), z.json()).nullish(),
				})
				.nullish(),
			thanos: z
				.looseObject({
					default_version: z.string().nullish(),
					description: z.string().nullish(),
					latest_available_version: z.string().nullish(),
					user_config_schema: z.record(z.string(), z.json()).nullish(),
				})
				.nullish(),
			valkey: z
				.looseObject({
					default_version: z.string().nullish(),
					description: z.string().nullish(),
					latest_available_version: z.string().nullish(),
					user_config_schema: z.record(z.string(), z.json()).nullish(),
				})
				.nullish(),
		}),
	),
	'projects.listTags': z.lazy(() =>
		z.looseObject({
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
			tags: z.record(z.string(), z.json()).nullish(),
		}),
	),
	'projects.updateTags': z.lazy(() =>
		z.looseObject({
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
		}),
	),
	'projects.createVpc': z.lazy(() =>
		z.looseObject({
			cloud_name: z.string().nullish(),
			create_time: z.string().nullish(),
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
			network_cidr: z.string().nullish(),
			peering_connections: z
				.array(z.looseObject({ state: z.string().nullish() }))
				.nullish(),
			pending_build_only_peering_connections: z.string().nullish(),
			project_vpc_id: identifier.nullish(),
			state: z.string().nullish(),
			update_time: z.string().nullish(),
		}),
	),
	'projects.listVpc': z.lazy(() =>
		z.looseObject({
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
			vpcs: z.array(z.looseObject({ state: z.string().nullish() })),
		}),
	),
	'projects.deleteVpc': z.lazy(() =>
		z.looseObject({
			cloud_name: z.string().nullish(),
			create_time: z.string().nullish(),
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
			network_cidr: z.string().nullish(),
			peering_connections: z
				.array(z.looseObject({ state: z.string().nullish() }))
				.nullish(),
			pending_build_only_peering_connections: z.string().nullish(),
			project_vpc_id: identifier.nullish(),
			state: z.string().nullish(),
			update_time: z.string().nullish(),
		}),
	),
	'projects.getVpc': z.lazy(() =>
		z.looseObject({
			cloud_name: z.string().nullish(),
			create_time: z.string().nullish(),
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
			network_cidr: z.string().nullish(),
			peering_connections: z
				.array(z.looseObject({ state: z.string().nullish() }))
				.nullish(),
			pending_build_only_peering_connections: z.string().nullish(),
			project_vpc_id: identifier.nullish(),
			state: z.string().nullish(),
			update_time: z.string().nullish(),
		}),
	),
	'projects.createVpcPeeringConnection': z.lazy(() =>
		z.looseObject({
			create_time: z.string().nullish(),
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
			peer_azure_app_id: identifier.nullish(),
			peer_azure_tenant_id: identifier.nullish(),
			peer_cloud_account: z.string().nullish(),
			peer_region: z.string().nullish(),
			peer_resource_group: z.string().nullish(),
			peer_vpc: z.string().nullish(),
			peering_connection_id: identifier.nullish(),
			state: z.string().nullish(),
			state_info: z
				.looseObject({
					message: z.string().nullish(),
					type: z.string().nullish(),
					warnings: z.array(z.json()).nullish(),
				})
				.nullish(),
			update_time: z.string().nullish(),
			user_peer_network_cidrs: z.array(z.string()).nullish(),
			vpc_peering_connection_type: z.string().nullish(),
		}),
	),
	'projects.deleteVpcPeeringConnection': z.lazy(() =>
		z.looseObject({
			create_time: z.string().nullish(),
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
			peer_azure_app_id: identifier.nullish(),
			peer_azure_tenant_id: identifier.nullish(),
			peer_cloud_account: z.string().nullish(),
			peer_region: z.string().nullish(),
			peer_resource_group: z.string().nullish(),
			peer_vpc: z.string().nullish(),
			peering_connection_id: identifier.nullish(),
			state: z.string().nullish(),
			state_info: z
				.looseObject({
					message: z.string().nullish(),
					type: z.string().nullish(),
					warnings: z.array(z.json()).nullish(),
				})
				.nullish(),
			update_time: z.string().nullish(),
			user_peer_network_cidrs: z.array(z.string()).nullish(),
			vpc_peering_connection_type: z.string().nullish(),
		}),
	),
	'projects.updateVpcPeeringConnection': z.lazy(() =>
		z.looseObject({
			cloud_name: z.string().nullish(),
			create_time: z.string().nullish(),
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
			network_cidr: z.string().nullish(),
			peering_connections: z
				.array(z.looseObject({ state: z.string().nullish() }))
				.nullish(),
			pending_build_only_peering_connections: z.string().nullish(),
			project_vpc_id: identifier.nullish(),
			state: z.string().nullish(),
			update_time: z.string().nullish(),
		}),
	),
	'projects.deleteVpcPeeringConnectionWithRegion': z.lazy(() =>
		z.looseObject({
			create_time: z.string().nullish(),
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
			peer_azure_app_id: identifier.nullish(),
			peer_azure_tenant_id: identifier.nullish(),
			peer_cloud_account: z.string().nullish(),
			peer_region: z.string().nullish(),
			peer_resource_group: z.string().nullish(),
			peer_vpc: z.string().nullish(),
			peering_connection_id: identifier.nullish(),
			state: z.string().nullish(),
			state_info: z
				.looseObject({
					message: z.string().nullish(),
					type: z.string().nullish(),
					warnings: z.array(z.json()).nullish(),
				})
				.nullish(),
			update_time: z.string().nullish(),
			user_peer_network_cidrs: z.array(z.string()).nullish(),
			vpc_peering_connection_type: z.string().nullish(),
		}),
	),
	'projects.deleteVpcPeeringConnectionWithResourceGroup': z.lazy(() =>
		z.looseObject({
			create_time: z.string().nullish(),
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
			peer_azure_app_id: identifier.nullish(),
			peer_azure_tenant_id: identifier.nullish(),
			peer_cloud_account: z.string().nullish(),
			peer_region: z.string().nullish(),
			peer_resource_group: z.string().nullish(),
			peer_vpc: z.string().nullish(),
			peering_connection_id: identifier.nullish(),
			state: z.string().nullish(),
			state_info: z
				.looseObject({
					message: z.string().nullish(),
					type: z.string().nullish(),
					warnings: z.array(z.json()).nullish(),
				})
				.nullish(),
			update_time: z.string().nullish(),
			user_peer_network_cidrs: z.array(z.string()).nullish(),
			vpc_peering_connection_type: z.string().nullish(),
		}),
	),
	'projects.refreshVpcPeeringConnections': z.lazy(() =>
		z.looseObject({
			cloud_name: z.string().nullish(),
			create_time: z.string().nullish(),
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
			network_cidr: z.string().nullish(),
			peering_connections: z
				.array(z.looseObject({ state: z.string().nullish() }))
				.nullish(),
			pending_build_only_peering_connections: z.string().nullish(),
			project_vpc_id: identifier.nullish(),
			state: z.string().nullish(),
			update_time: z.string().nullish(),
		}),
	),
	'kafka.addAcl': z.lazy(() =>
		z.looseObject({
			acl: z.array(z.looseObject({ id: identifier.nullish() })).nullish(),
			message: z.string().nullish(),
		}),
	),
	'kafka.listAcl': z.lazy(() =>
		z.looseObject({
			acl: z.array(z.looseObject({ id: identifier.nullish() })).nullish(),
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
		}),
	),
	'kafka.deleteAcl': z.lazy(() =>
		z.looseObject({
			acl: z.array(z.looseObject({ id: identifier.nullish() })).nullish(),
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
		}),
	),
	'kafka.addNativeAcl': z.lazy(() =>
		z.looseObject({
			acl: z
				.looseObject({
					host: z.string().nullish(),
					id: identifier.nullish(),
					operation: z.string().nullish(),
					pattern_type: z.string().nullish(),
					permission_type: z.string().nullish(),
					principal: z.string().nullish(),
					resource_name: z.string().nullish(),
					resource_type: z.string().nullish(),
				})
				.nullish(),
			message: z.string().nullish(),
		}),
	),
	'kafka.listNativeAcl': z.lazy(() =>
		z.looseObject({
			acl: z.array(z.looseObject({ id: identifier.nullish() })).nullish(),
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			kafka_acl: z.array(z.looseObject({ id: identifier.nullish() })).nullish(),
			message: z.string().nullish(),
		}),
	),
	'kafka.deleteNativeAcl': z.lazy(() =>
		z.looseObject({
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
		}),
	),
	'kafka.getNativeAcl': z.lazy(() =>
		z.looseObject({
			acl: z
				.looseObject({
					host: z.string().nullish(),
					id: identifier.nullish(),
					operation: z.string().nullish(),
					pattern_type: z.string().nullish(),
					permission_type: z.string().nullish(),
					principal: z.string().nullish(),
					resource_name: z.string().nullish(),
					resource_type: z.string().nullish(),
				})
				.nullish(),
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
		}),
	),
	'kafka.createQuota': z.lazy(() =>
		z.looseObject({
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
		}),
	),
	'kafka.deleteQuota': z.lazy(() =>
		z.looseObject({
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
		}),
	),
	'kafka.listQuota': z.lazy(() =>
		z.looseObject({
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
			quotas: z.array(z.looseObject({})).nullish(),
		}),
	),
	'kafka.getQuotaDescribe': z.lazy(() =>
		z.looseObject({
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
			quota: z
				.looseObject({
					'client\\-id': z.string().nullish(),
					consumer_byte_rate: numeric.nullish(),
					producer_byte_rate: numeric.nullish(),
					request_percentage: numeric.nullish(),
					user: z.string().nullish(),
				})
				.nullish(),
		}),
	),
	'kafka.getTieredStorageStorageUsageByTopic': z.lazy(() =>
		z.looseObject({
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
			storage_usage: z.record(z.string(), z.json()).nullish(),
		}),
	),
	'kafka.getTieredStorageStorageUsageTotal': z.lazy(() =>
		z.looseObject({
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
			total_storage_usage: numeric.nullish(),
		}),
	),
	'kafka.getTieredStorageSummary': z.lazy(() =>
		z.looseObject({
			current_cost: z.string().nullish(),
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			forecasted_cost: z.string().nullish(),
			forecasted_rate: z.string().nullish(),
			message: z.string().nullish(),
			storage_usage_history: z
				.looseObject({ hourly: z.array(z.json()).nullish() })
				.nullish(),
			total_storage_usage: numeric.nullish(),
		}),
	),
	'kafka.createTopic': z.lazy(() =>
		z.looseObject({
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
		}),
	),
	'kafka.listTopic': z.lazy(() =>
		z.looseObject({
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
			topics: z.array(
				z.looseObject({
					state: z.string().nullish(),
					tags: z.json().nullish(),
				}),
			),
		}),
	),
	'kafka.deleteTopic': z.lazy(() =>
		z.looseObject({
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
		}),
	),
	'kafka.getTopic': z.lazy(() =>
		z.looseObject({
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
			topic: z
				.looseObject({
					cleanup_policy: z.string().nullish(),
					config: z.looseObject({}).nullish(),
					min_insync_replicas: numeric.nullish(),
					owner_user_group_id: identifier.nullish(),
					partitions: z.array(z.json()).nullish(),
					replication: numeric.nullish(),
					retention_bytes: numeric.nullish(),
					retention_hours: numeric.nullish(),
					state: z.string().nullish(),
					tags: z.array(z.json()).nullish(),
					topic_description: z.string().nullish(),
					topic_name: z.string().nullish(),
				})
				.nullish(),
		}),
	),
	'kafka.updateTopic': z.lazy(() =>
		z.looseObject({
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
		}),
	),
	'kafka.listTopicMessage': z.lazy(() =>
		z.looseObject({
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
			messages: z.array(z.looseObject({ value: z.json().nullish() })).nullish(),
		}),
	),
	'kafka.produceMessage': z.lazy(() =>
		z.looseObject({
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			key_schema_id: identifier.nullish(),
			message: z.string().nullish(),
			offsets: z.array(z.looseObject({})).nullish(),
			value_schema_id: identifier.nullish(),
		}),
	),
	'kafka.addSchemaRegistryAcl': z.lazy(() =>
		z.looseObject({
			acl: z.array(z.looseObject({ id: identifier.nullish() })).nullish(),
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
		}),
	),
	'kafka.listSchemaRegistryAcl': z.lazy(() =>
		z.looseObject({
			acl: z.array(z.looseObject({ id: identifier.nullish() })).nullish(),
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
		}),
	),
	'kafka.deleteSchemaRegistryAcl': z.lazy(() =>
		z.looseObject({
			acl: z.array(z.looseObject({ id: identifier.nullish() })).nullish(),
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
		}),
	),
	'kafka.checkSchemaCompatibility': z.lazy(() =>
		z.looseObject({
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			is_compatible: z.boolean().nullish(),
			message: z.string().nullish(),
			messages: z.array(z.string()).nullish(),
		}),
	),
	'kafka.getSchemaRegistrySchema': z.lazy(() =>
		z.looseObject({
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
		}),
	),
	'kafka.deleteSchemaRegistrySubject': z.lazy(() =>
		z.looseObject({
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
		}),
	),
	'kafka.deleteSchemaRegistrySubjectVersion': z.lazy(() =>
		z.looseObject({
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
		}),
	),
	'kafka.getSchemaRegistrySubjectVersion': z.lazy(() =>
		z.looseObject({
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
			version: z
				.looseObject({
					id: identifier.nullish(),
					references: z.array(z.json()).nullish(),
					schema: z.string().nullish(),
					schemaType: z.string().nullish(),
					subject: z.string().nullish(),
					version: numeric.nullish(),
				})
				.nullish(),
		}),
	),
	'kafka.registerSchemaVersion': z.lazy(() =>
		z.looseObject({
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			id: identifier.nullish(),
			message: z.string().nullish(),
		}),
	),
	'kafka.getSchemaRegistrySubjectVersions': z.lazy(() =>
		z.looseObject({
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
			versions: z.array(numeric).nullish(),
		}),
	),
	'kafka.getSchemaRegistrySubjects': z.lazy(() =>
		z.looseObject({
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
			subjects: z.array(z.string()).nullish(),
		}),
	),
	'services.getListProjectServiceTypes': z.lazy(() =>
		z.looseObject({
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
			service_types: z
				.looseObject({
					application: z
						.looseObject({ description: z.string().nullish() })
						.nullish(),
					clickhouse: z
						.looseObject({ description: z.string().nullish() })
						.nullish(),
					dragonfly: z
						.looseObject({ description: z.string().nullish() })
						.nullish(),
					elasticsearch: z
						.looseObject({ description: z.string().nullish() })
						.nullish(),
					flink: z.looseObject({ description: z.string().nullish() }).nullish(),
					grafana: z
						.looseObject({ description: z.string().nullish() })
						.nullish(),
					kafka: z.looseObject({ description: z.string().nullish() }).nullish(),
					kafka_connect: z
						.looseObject({ description: z.string().nullish() })
						.nullish(),
					kafka_mirrormaker: z
						.looseObject({ description: z.string().nullish() })
						.nullish(),
					mysql: z.looseObject({ description: z.string().nullish() }).nullish(),
					opensearch: z
						.looseObject({ description: z.string().nullish() })
						.nullish(),
					pg: z.looseObject({ description: z.string().nullish() }).nullish(),
					redis: z.looseObject({ description: z.string().nullish() }).nullish(),
					thanos: z
						.looseObject({ description: z.string().nullish() })
						.nullish(),
					valkey: z
						.looseObject({ description: z.string().nullish() })
						.nullish(),
				})
				.nullish(),
		}),
	),
	'services.getLogs': z.lazy(() =>
		z.looseObject({
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			first_log_offset: z.string().nullish(),
			logs: z.array(z.looseObject({})),
			message: z.string().nullish(),
			offset: z.string().nullish(),
		}),
	),
	'services.listProjectServiceTags': z.lazy(() =>
		z.looseObject({
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
			tags: z.record(z.string(), z.json()).nullish(),
		}),
	),
	'services.updateProjectServiceTags': z.lazy(() =>
		z.looseObject({
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
		}),
	),
	'services.listAlerts': z.lazy(() =>
		z.looseObject({
			alerts: z.array(z.looseObject({})).nullish(),
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
		}),
	),
	'services.getBackupReport': z.lazy(() =>
		z.looseObject({
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
			metrics: z.record(z.string(), z.json()).nullish(),
		}),
	),
	'services.getBackups': z.lazy(() =>
		z.looseObject({
			backup_progress: z.string().nullish(),
			backups: z.array(z.looseObject({})),
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
			pitr: z
				.looseObject({
					additional_regions: z.array(z.json()).nullish(),
					primary_region: z.looseObject({}).nullish(),
				})
				.nullish(),
			previous_backup_locations: z.array(z.looseObject({})).nullish(),
			scheduled_backup_time: z
				.looseObject({
					backup_hour: numeric.nullish(),
					backup_interval_hours: numeric.nullish(),
					backup_minute: numeric.nullish(),
				})
				.nullish(),
		}),
	),
	'services.create': z.lazy(() =>
		z.looseObject({
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
			service: z
				.looseObject({
					acl: z.array(z.json()).nullish(),
					backups: z.array(z.json()).nullish(),
					cloud_description: z.string().nullish(),
					cloud_name: z.string().nullish(),
					cmk_id: identifier.nullish(),
					components: z.array(z.json()).nullish(),
					connection_pools: z.array(z.json()).nullish(),
					create_time: z.string().nullish(),
					databases: z.array(z.string()).nullish(),
					disk_space_mb: numeric.nullish(),
					features: z.record(z.string(), z.json()).nullish(),
					first_use_time: z.string().nullish(),
					group_list: z.array(z.string()).nullish(),
					is_cluster_plan: z.boolean().nullish(),
					kafka_acl: z.array(z.json()).nullish(),
					maintenance: z.looseObject({}).nullish(),
					metadata: z.record(z.string(), z.json()).nullish(),
					node_count: numeric.nullish(),
					node_cpu_count: numeric.nullish(),
					node_memory_mb: numeric.nullish(),
					node_states: z.array(z.json()).nullish(),
					plan: z.string().nullish(),
					project_vpc_id: identifier.nullish(),
					schema_registry_acl: z.array(z.json()).nullish(),
					server_group: z.looseObject({ type: z.string().nullish() }).nullish(),
					service_integrations: z.array(z.json()).nullish(),
					service_name: z.string().nullish(),
					service_notifications: z.array(z.json()).nullish(),
					service_type: z.string().nullish(),
					service_type_description: z.string().nullish(),
					state: z.string().nullish(),
					tags: z.record(z.string(), z.json()).nullish(),
					tech_emails: z.array(z.json()).nullish(),
					termination_protection: z.boolean().nullish(),
					topics: z.array(z.json()).nullish(),
					update_time: z.string().nullish(),
					users: z.array(z.json()).nullish(),
				})
				.nullish(),
		}),
	),
	'services.list': z.lazy(() =>
		z.looseObject({
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
			services: z.array(
				z.looseObject({
					service_name: z.string(),
					service_type: z.string().nullish(),
					cloud_name: z.string().nullish(),
					plan: z.string().nullish(),
					node_count: numeric.nullish(),
					project_vpc_id: z.string().nullish(),
					user_config: z.record(z.string(), z.json()).nullish(),
					users: z
						.array(z.looseObject({ username: z.string().nullish() }))
						.nullish(),
					state: z.string().nullish(),
					tags: z.json().nullish(),
				}),
			),
		}),
	),
	'services.createDatabase': z.lazy(() =>
		z.looseObject({
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
		}),
	),
	'services.listDatabase': z.lazy(() =>
		z.looseObject({
			databases: z.array(z.looseObject({})),
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
			next: z.string().nullish(),
		}),
	),
	'services.deleteDatabase': z.lazy(() =>
		z.looseObject({
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
		}),
	),
	'services.delete': z.lazy(() =>
		z.looseObject({
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
		}),
	),
	'services.get': z.lazy(() =>
		z.looseObject({
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
			service: z
				.looseObject({
					acl: z.array(z.json()).nullish(),
					backups: z.array(z.json()).nullish(),
					cloud_description: z.string().nullish(),
					cloud_name: z.string().nullish(),
					cmk_id: identifier.nullish(),
					components: z.array(z.json()).nullish(),
					connection_pools: z.array(z.json()).nullish(),
					create_time: z.string().nullish(),
					databases: z.array(z.string()).nullish(),
					disk_space_mb: numeric.nullish(),
					features: z.record(z.string(), z.json()).nullish(),
					first_use_time: z.string().nullish(),
					group_list: z.array(z.string()).nullish(),
					is_cluster_plan: z.boolean().nullish(),
					kafka_acl: z.array(z.json()).nullish(),
					maintenance: z.looseObject({}).nullish(),
					metadata: z.record(z.string(), z.json()).nullish(),
					node_count: numeric.nullish(),
					node_cpu_count: numeric.nullish(),
					node_memory_mb: numeric.nullish(),
					node_states: z.array(z.json()).nullish(),
					plan: z.string().nullish(),
					project_vpc_id: identifier.nullish(),
					schema_registry_acl: z.array(z.json()).nullish(),
					server_group: z.looseObject({ type: z.string().nullish() }).nullish(),
					service_integrations: z.array(z.json()).nullish(),
					service_name: z.string().nullish(),
					service_notifications: z.array(z.json()).nullish(),
					service_type: z.string().nullish(),
					service_type_description: z.string().nullish(),
					state: z.string().nullish(),
					tags: z.record(z.string(), z.json()).nullish(),
					tech_emails: z.array(z.json()).nullish(),
					termination_protection: z.boolean().nullish(),
					topics: z.array(z.json()).nullish(),
					update_time: z.string().nullish(),
					users: z.array(z.json()).nullish(),
				})
				.nullish(),
		}),
	),
	'services.update': z.lazy(() =>
		z.looseObject({
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
			service: z
				.looseObject({
					acl: z.array(z.json()).nullish(),
					backups: z.array(z.json()).nullish(),
					cloud_description: z.string().nullish(),
					cloud_name: z.string().nullish(),
					cmk_id: identifier.nullish(),
					components: z.array(z.json()).nullish(),
					connection_pools: z.array(z.json()).nullish(),
					create_time: z.string().nullish(),
					databases: z.array(z.string()).nullish(),
					disk_space_mb: numeric.nullish(),
					features: z.record(z.string(), z.json()).nullish(),
					first_use_time: z.string().nullish(),
					group_list: z.array(z.string()).nullish(),
					is_cluster_plan: z.boolean().nullish(),
					kafka_acl: z.array(z.json()).nullish(),
					maintenance: z.looseObject({}).nullish(),
					metadata: z.record(z.string(), z.json()).nullish(),
					node_count: numeric.nullish(),
					node_cpu_count: numeric.nullish(),
					node_memory_mb: numeric.nullish(),
					node_states: z.array(z.json()).nullish(),
					plan: z.string().nullish(),
					project_vpc_id: identifier.nullish(),
					schema_registry_acl: z.array(z.json()).nullish(),
					server_group: z.looseObject({ type: z.string().nullish() }).nullish(),
					service_integrations: z.array(z.json()).nullish(),
					service_name: z.string().nullish(),
					service_notifications: z.array(z.json()).nullish(),
					service_type: z.string().nullish(),
					service_type_description: z.string().nullish(),
					state: z.string().nullish(),
					tags: z.record(z.string(), z.json()).nullish(),
					tech_emails: z.array(z.json()).nullish(),
					termination_protection: z.boolean().nullish(),
					topics: z.array(z.json()).nullish(),
					update_time: z.string().nullish(),
					users: z.array(z.json()).nullish(),
				})
				.nullish(),
		}),
	),
	'services.enableWrites': z.lazy(() =>
		z.looseObject({
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
			until: z.string().nullish(),
		}),
	),
	'services.getGetMigrationStatus': z.lazy(() =>
		z.looseObject({
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
			migration: z
				.looseObject({
					error: z.string().nullish(),
					master_last_io_seconds_ago: numeric.nullish(),
					master_link_status: z.string().nullish(),
					method: z.string().nullish(),
					status: z.string().nullish(),
				})
				.nullish(),
			migration_detail: z
				.array(z.looseObject({ status: z.string().nullish() }))
				.nullish(),
		}),
	),
	'services.startMaintenance': z.lazy(() =>
		z.looseObject({
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
		}),
	),
	'services.listPrivatelinkAwsConnection': z.lazy(() =>
		z.looseObject({
			connections: z
				.array(z.looseObject({ state: z.string().nullish() }))
				.nullish(),
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
		}),
	),
	'services.createPrivatelinkAws': z.lazy(() =>
		z.looseObject({
			aws_service_id: identifier.nullish(),
			aws_service_name: z.string().nullish(),
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
			principals: z.array(z.string()).nullish(),
			state: z.string().nullish(),
			supported_regions: z.array(z.string()).nullish(),
		}),
	),
	'services.deletePrivatelinkAws': z.lazy(() =>
		z.looseObject({
			aws_service_id: identifier.nullish(),
			aws_service_name: z.string().nullish(),
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
			principals: z.array(z.string()).nullish(),
			state: z.string().nullish(),
			supported_regions: z.array(z.string()).nullish(),
		}),
	),
	'services.getPrivatelinkAws': z.lazy(() =>
		z.looseObject({
			aws_service_id: identifier.nullish(),
			aws_service_name: z.string().nullish(),
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
			principals: z.array(z.string()).nullish(),
			state: z.string().nullish(),
			supported_regions: z.array(z.string()).nullish(),
		}),
	),
	'services.updatePrivatelinkAws': z.lazy(() =>
		z.looseObject({
			aws_service_id: identifier.nullish(),
			aws_service_name: z.string().nullish(),
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
			principals: z.array(z.string()).nullish(),
			state: z.string().nullish(),
			supported_regions: z.array(z.string()).nullish(),
		}),
	),
	'services.approveAzureConnection': z.lazy(() =>
		z.looseObject({
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
			private_endpoint_id: identifier.nullish(),
			privatelink_connection_id: identifier.nullish(),
			state: z.string().nullish(),
			user_ip_address: z.string().nullish(),
		}),
	),
	'services.listPrivatelinkAzureConnection': z.lazy(() =>
		z.looseObject({
			connections: z
				.array(z.looseObject({ state: z.string().nullish() }))
				.nullish(),
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
		}),
	),
	'services.updatePrivatelinkAzureConnection': z.lazy(() =>
		z.looseObject({
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
			private_endpoint_id: identifier.nullish(),
			privatelink_connection_id: identifier.nullish(),
			state: z.string().nullish(),
			user_ip_address: z.string().nullish(),
		}),
	),
	'services.createPrivatelinkAzure': z.lazy(() =>
		z.looseObject({
			azure_service_alias: z.string().nullish(),
			azure_service_id: identifier.nullish(),
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
			state: z.string().nullish(),
			user_subscription_ids: z.array(z.string()).nullish(),
		}),
	),
	'services.deletePrivatelinkAzure': z.lazy(() =>
		z.looseObject({
			azure_service_alias: z.string().nullish(),
			azure_service_id: identifier.nullish(),
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
			state: z.string().nullish(),
			user_subscription_ids: z.array(z.string()).nullish(),
		}),
	),
	'services.getPrivatelinkAzure': z.lazy(() =>
		z.looseObject({
			azure_service_alias: z.string().nullish(),
			azure_service_id: identifier.nullish(),
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
			state: z.string().nullish(),
			user_subscription_ids: z.array(z.string()).nullish(),
		}),
	),
	'services.updatePrivatelinkAzure': z.lazy(() =>
		z.looseObject({
			azure_service_alias: z.string().nullish(),
			azure_service_id: identifier.nullish(),
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
			state: z.string().nullish(),
			user_subscription_ids: z.array(z.string()).nullish(),
		}),
	),
	'services.refreshPrivatelinkAzure': z.lazy(() =>
		z.looseObject({
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
		}),
	),
	'services.createPrivatelinkGoogleConnection': z.lazy(() =>
		z.looseObject({
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
			privatelink_connection_id: identifier.nullish(),
			psc_connection_id: identifier.nullish(),
			state: z.string().nullish(),
			user_ip_address: z.string().nullish(),
		}),
	),
	'services.listPrivatelinkGoogleConnection': z.lazy(() =>
		z.looseObject({
			connections: z
				.array(z.looseObject({ state: z.string().nullish() }))
				.nullish(),
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
		}),
	),
	'services.createPrivatelinkGoogle': z.lazy(() =>
		z.looseObject({
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			google_service_attachment: z.string().nullish(),
			message: z.string().nullish(),
			state: z.string().nullish(),
		}),
	),
	'services.deletePrivatelinkGoogle': z.lazy(() =>
		z.looseObject({
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			google_service_attachment: z.string().nullish(),
			message: z.string().nullish(),
			state: z.string().nullish(),
		}),
	),
	'services.getPrivatelinkGoogle': z.lazy(() =>
		z.looseObject({
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			google_service_attachment: z.string().nullish(),
			message: z.string().nullish(),
			state: z.string().nullish(),
		}),
	),
	'services.refreshPrivatelinkGoogle': z.lazy(() =>
		z.looseObject({
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
		}),
	),
	'services.createTask': z.lazy(() =>
		z.looseObject({
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
			task: z
				.looseObject({
					create_time: z.string().nullish(),
					result: z.string().nullish(),
					result_codes: z.array(z.json()).nullish(),
					success: z.boolean().nullish(),
					task_id: identifier.nullish(),
					task_type: z.string().nullish(),
				})
				.nullish(),
		}),
	),
	'services.getTask': z.lazy(() =>
		z.looseObject({
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
			task: z
				.looseObject({
					create_time: z.string().nullish(),
					result: z.string().nullish(),
					result_codes: z.array(z.json()).nullish(),
					success: z.boolean().nullish(),
					task_id: identifier.nullish(),
					task_type: z.string().nullish(),
				})
				.nullish(),
		}),
	),
	'services.createUser': z.lazy(() =>
		z.looseObject({
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
			user: z
				.looseObject({
					password: z.string().nullish(),
					access_cert: z.string().nullish(),
					access_cert_not_valid_after_time: z.string().nullish(),
					access_control: z.looseObject({}).nullish(),
					authentication: z.string().nullish(),
					expiring_cert_not_valid_after_time: z.string().nullish(),
					password_encryption_type: z.string().nullish(),
					password_updated_time: z.string().nullish(),
					type: z.string().nullish(),
					username: z.string().nullish(),
				})
				.nullish(),
		}),
	),
	'services.deleteUser': z.lazy(() =>
		z.looseObject({
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
		}),
	),
	'services.getUser': z.lazy(() =>
		z.looseObject({
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
			user: z
				.looseObject({
					access_cert: z.string().nullish(),
					access_cert_not_valid_after_time: z.string().nullish(),
					access_control: z.looseObject({}).nullish(),
					authentication: z.string().nullish(),
					expiring_cert_not_valid_after_time: z.string().nullish(),
					password_encryption_type: z.string().nullish(),
					password_updated_time: z.string().nullish(),
					type: z.string().nullish(),
					username: z.string().nullish(),
				})
				.nullish(),
		}),
	),
	'authenticationMethods.linkDomain': z.lazy(() => z.null()),
	'authenticationMethods.listOrganizationAuthDomain': z.lazy(() =>
		z.looseObject({
			domains: z
				.array(z.looseObject({ state: z.string().nullish() }))
				.nullish(),
		}),
	),
	'authenticationMethods.deleteOrganizationAuthDomainUnlink': z.lazy(() =>
		z.null(),
	),
	'billingGroup.claimCredits': z.lazy(() =>
		z.looseObject({
			credit: z
				.looseObject({
					code: z.string().nullish(),
					expire_time: z.string().nullish(),
					remaining_value: z.string().nullish(),
					start_time: z.string().nullish(),
					type: z.string().nullish(),
					value: z.string().nullish(),
				})
				.nullish(),
		}),
	),
	'billingGroup.listCredits': z.lazy(() =>
		z.looseObject({
			credits: z
				.array(
					z.looseObject({
						type: z.string().nullish(),
						value: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
	),
	'billingGroup.getFeeBreakdownAggregate': z.lazy(() =>
		z.looseObject({
			billing_group_id: identifier.nullish(),
			non_project_charges: z.array(z.looseObject({})).nullish(),
			period_begin: z.string().nullish(),
			period_end: z.string().nullish(),
			project_charges: z.array(z.looseObject({})).nullish(),
			total_charges_usd: z.string().nullish(),
		}),
	),
	'billing.createOrganizationAddress': z.lazy(() =>
		z.looseObject({
			address_id: identifier.nullish(),
			address_lines: z.array(z.string()).nullish(),
			city: z.string().nullish(),
			country_code: z.string().nullish(),
			create_time: z.string().nullish(),
			name: z.string().nullish(),
			organization_id: identifier.nullish(),
			state: z.string().nullish(),
			update_time: z.string().nullish(),
			zip_code: z.string().nullish(),
		}),
	),
	'billing.listOrganizationAddress': z.lazy(() =>
		z.looseObject({
			addresses: z
				.array(
					z.looseObject({
						name: z.string().nullish(),
						state: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
	),
	'billing.deleteOrganizationAddress': z.lazy(() =>
		z.looseObject({
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
		}),
	),
	'billing.getOrganizationAddress': z.lazy(() =>
		z.looseObject({
			address_id: identifier.nullish(),
			address_lines: z.array(z.string()).nullish(),
			city: z.string().nullish(),
			country_code: z.string().nullish(),
			create_time: z.string().nullish(),
			name: z.string().nullish(),
			organization_id: identifier.nullish(),
			state: z.string().nullish(),
			update_time: z.string().nullish(),
			zip_code: z.string().nullish(),
		}),
	),
	'billing.updateOrganizationAddress': z.lazy(() =>
		z.looseObject({
			address_id: identifier.nullish(),
			address_lines: z.array(z.string()).nullish(),
			city: z.string().nullish(),
			country_code: z.string().nullish(),
			create_time: z.string().nullish(),
			name: z.string().nullish(),
			organization_id: identifier.nullish(),
			state: z.string().nullish(),
			update_time: z.string().nullish(),
			zip_code: z.string().nullish(),
		}),
	),
	'cloudPlatforms.getListProjectClouds': z.lazy(() =>
		z.looseObject({
			clouds: z.array(z.looseObject({})),
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
		}),
	),
	'customCloud.createEnvironment': z.lazy(() =>
		z.looseObject({
			custom_cloud_environment: z
				.looseObject({
					aiven_aws_account_principal: z.string().nullish(),
					aiven_aws_assume_role_external_id: identifier.nullish(),
					aiven_aws_object_storage_credentials_creator_arn: z
						.string()
						.nullish(),
					aiven_aws_object_storage_user_arn: z.string().nullish(),
					aiven_azure_cce_client_id: identifier.nullish(),
					aiven_google_account_principal: z.string().nullish(),
					aiven_management_cidr_blocks: z.array(z.string()).nullish(),
					aiven_object_storage_credentials_creator_user: z.string().nullish(),
					aws_iam_role_arn: z.string().nullish(),
					aws_subnets_bastion: z.record(z.string(), z.json()).nullish(),
					aws_subnets_workload: z.record(z.string(), z.json()).nullish(),
					azure_subscription_id: identifier.nullish(),
					azure_tenant_id: identifier.nullish(),
					bucket_names: z.record(z.string(), z.json()).nullish(),
					byoc_resource_tags: z.record(z.string(), z.json()).nullish(),
					byoc_unique_name: z.string().nullish(),
					cloud_provider: z.string().nullish(),
					cloud_region: z.string().nullish(),
					contact_emails: z.array(z.json()).nullish(),
					custom_cloud_environment_id: identifier.nullish(),
					custom_cloud_names: z.array(z.string()).nullish(),
					deployment_model: z.string().nullish(),
					display_name: z.string().nullish(),
					errors: z.array(z.json()).nullish(),
					google_bastion_cidr: z.string().nullish(),
					google_privilege_bearing_service_account_id: identifier.nullish(),
					google_workload_cidr: z.string().nullish(),
					oracle_compartment_id: identifier.nullish(),
					oracle_subnet_bastion: z.string().nullish(),
					oracle_subnet_workload: z.string().nullish(),
					reserved_cidr: z.string().nullish(),
					state: z.string().nullish(),
					tags: z.record(z.string(), z.json()).nullish(),
					update_time: z.string().nullish(),
					use_customer_owned_storage: z.boolean().nullish(),
				})
				.nullish(),
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
		}),
	),
	'customCloud.deleteEnvironment': z.lazy(() =>
		z.looseObject({
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
		}),
	),
	'customCloud.getEnvironment': z.lazy(() =>
		z.looseObject({
			custom_cloud_environment: z
				.looseObject({
					aiven_aws_account_principal: z.string().nullish(),
					aiven_aws_assume_role_external_id: identifier.nullish(),
					aiven_aws_object_storage_credentials_creator_arn: z
						.string()
						.nullish(),
					aiven_aws_object_storage_user_arn: z.string().nullish(),
					aiven_azure_cce_client_id: identifier.nullish(),
					aiven_google_account_principal: z.string().nullish(),
					aiven_management_cidr_blocks: z.array(z.string()).nullish(),
					aiven_object_storage_credentials_creator_user: z.string().nullish(),
					aws_iam_role_arn: z.string().nullish(),
					aws_subnets_bastion: z.record(z.string(), z.json()).nullish(),
					aws_subnets_workload: z.record(z.string(), z.json()).nullish(),
					azure_subscription_id: identifier.nullish(),
					azure_tenant_id: identifier.nullish(),
					bucket_names: z.record(z.string(), z.json()).nullish(),
					byoc_resource_tags: z.record(z.string(), z.json()).nullish(),
					byoc_unique_name: z.string().nullish(),
					cloud_provider: z.string().nullish(),
					cloud_region: z.string().nullish(),
					contact_emails: z.array(z.json()).nullish(),
					custom_cloud_environment_id: identifier.nullish(),
					custom_cloud_names: z.array(z.string()).nullish(),
					deployment_model: z.string().nullish(),
					display_name: z.string().nullish(),
					errors: z.array(z.json()).nullish(),
					google_bastion_cidr: z.string().nullish(),
					google_privilege_bearing_service_account_id: identifier.nullish(),
					google_workload_cidr: z.string().nullish(),
					oracle_compartment_id: identifier.nullish(),
					oracle_subnet_bastion: z.string().nullish(),
					oracle_subnet_workload: z.string().nullish(),
					reserved_cidr: z.string().nullish(),
					state: z.string().nullish(),
					tags: z.record(z.string(), z.json()).nullish(),
					update_time: z.string().nullish(),
					use_customer_owned_storage: z.boolean().nullish(),
				})
				.nullish(),
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
		}),
	),
	'customCloud.updateEnvironment': z.lazy(() =>
		z.looseObject({
			custom_cloud_environment: z
				.looseObject({
					aiven_aws_account_principal: z.string().nullish(),
					aiven_aws_assume_role_external_id: identifier.nullish(),
					aiven_aws_object_storage_credentials_creator_arn: z
						.string()
						.nullish(),
					aiven_aws_object_storage_user_arn: z.string().nullish(),
					aiven_azure_cce_client_id: identifier.nullish(),
					aiven_google_account_principal: z.string().nullish(),
					aiven_management_cidr_blocks: z.array(z.string()).nullish(),
					aiven_object_storage_credentials_creator_user: z.string().nullish(),
					aws_iam_role_arn: z.string().nullish(),
					aws_subnets_bastion: z.record(z.string(), z.json()).nullish(),
					aws_subnets_workload: z.record(z.string(), z.json()).nullish(),
					azure_subscription_id: identifier.nullish(),
					azure_tenant_id: identifier.nullish(),
					bucket_names: z.record(z.string(), z.json()).nullish(),
					byoc_resource_tags: z.record(z.string(), z.json()).nullish(),
					byoc_unique_name: z.string().nullish(),
					cloud_provider: z.string().nullish(),
					cloud_region: z.string().nullish(),
					contact_emails: z.array(z.json()).nullish(),
					custom_cloud_environment_id: identifier.nullish(),
					custom_cloud_names: z.array(z.string()).nullish(),
					deployment_model: z.string().nullish(),
					display_name: z.string().nullish(),
					errors: z.array(z.json()).nullish(),
					google_bastion_cidr: z.string().nullish(),
					google_privilege_bearing_service_account_id: identifier.nullish(),
					google_workload_cidr: z.string().nullish(),
					oracle_compartment_id: identifier.nullish(),
					oracle_subnet_bastion: z.string().nullish(),
					oracle_subnet_workload: z.string().nullish(),
					reserved_cidr: z.string().nullish(),
					state: z.string().nullish(),
					tags: z.record(z.string(), z.json()).nullish(),
					update_time: z.string().nullish(),
					use_customer_owned_storage: z.boolean().nullish(),
				})
				.nullish(),
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
		}),
	),
	'customCloud.getEnvironmentPermissions': z.lazy(() =>
		z.looseObject({
			accounts: z.array(z.string()),
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
			projects: z.array(z.string()),
		}),
	),
	'customCloud.setEnvironmentPermissions': z.lazy(() =>
		z.looseObject({
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
		}),
	),
	'customCloud.provisionEnvironment': z.lazy(() =>
		z.looseObject({
			custom_cloud_environment: z
				.looseObject({
					aiven_aws_account_principal: z.string().nullish(),
					aiven_aws_assume_role_external_id: identifier.nullish(),
					aiven_aws_object_storage_credentials_creator_arn: z
						.string()
						.nullish(),
					aiven_aws_object_storage_user_arn: z.string().nullish(),
					aiven_azure_cce_client_id: identifier.nullish(),
					aiven_google_account_principal: z.string().nullish(),
					aiven_management_cidr_blocks: z.array(z.string()).nullish(),
					aiven_object_storage_credentials_creator_user: z.string().nullish(),
					aws_iam_role_arn: z.string().nullish(),
					aws_subnets_bastion: z.record(z.string(), z.json()).nullish(),
					aws_subnets_workload: z.record(z.string(), z.json()).nullish(),
					azure_subscription_id: identifier.nullish(),
					azure_tenant_id: identifier.nullish(),
					bucket_names: z.record(z.string(), z.json()).nullish(),
					byoc_resource_tags: z.record(z.string(), z.json()).nullish(),
					byoc_unique_name: z.string().nullish(),
					cloud_provider: z.string().nullish(),
					cloud_region: z.string().nullish(),
					contact_emails: z.array(z.json()).nullish(),
					custom_cloud_environment_id: identifier.nullish(),
					custom_cloud_names: z.array(z.string()).nullish(),
					deployment_model: z.string().nullish(),
					display_name: z.string().nullish(),
					errors: z.array(z.json()).nullish(),
					google_bastion_cidr: z.string().nullish(),
					google_privilege_bearing_service_account_id: identifier.nullish(),
					google_workload_cidr: z.string().nullish(),
					oracle_compartment_id: identifier.nullish(),
					oracle_subnet_bastion: z.string().nullish(),
					oracle_subnet_workload: z.string().nullish(),
					reserved_cidr: z.string().nullish(),
					state: z.string().nullish(),
					tags: z.record(z.string(), z.json()).nullish(),
					update_time: z.string().nullish(),
					use_customer_owned_storage: z.boolean().nullish(),
				})
				.nullish(),
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
		}),
	),
	'domains.addOrganizationDomain': z.lazy(() =>
		z.looseObject({
			create_time: z.string().nullish(),
			domain_id: identifier.nullish(),
			domain_name: z.string().nullish(),
			linked_authentication_method_ids: z.array(z.string()).nullish(),
			organization_id: identifier.nullish(),
			state: z.string().nullish(),
			verification_type: z.string().nullish(),
		}),
	),
	'domains.listOrganizationDomains': z.lazy(() =>
		z.looseObject({
			domains: z
				.array(z.looseObject({ state: z.string().nullish() }))
				.nullish(),
		}),
	),
	'domains.updateOrganizationDomain': z.lazy(() =>
		z.looseObject({
			create_time: z.string().nullish(),
			domain_id: identifier.nullish(),
			domain_name: z.string().nullish(),
			linked_authentication_method_ids: z.array(z.string()).nullish(),
			organization_id: identifier.nullish(),
			state: z.string().nullish(),
			verification_type: z.string().nullish(),
		}),
	),
	'domains.removeOrganizationDomains': z.lazy(() => z.null()),
	'domains.verifyOrganizationDomain': z.lazy(() =>
		z.looseObject({
			create_time: z.string().nullish(),
			domain_id: identifier.nullish(),
			domain_name: z.string().nullish(),
			linked_authentication_method_ids: z.array(z.string()).nullish(),
			organization_id: identifier.nullish(),
			state: z.string().nullish(),
			verification_type: z.string().nullish(),
		}),
	),
	'groups.createUserGroup': z.lazy(() =>
		z.looseObject({
			create_time: z.string().nullish(),
			description: z.string().nullish(),
			managed_by_scim: z.boolean().nullish(),
			update_time: z.string().nullish(),
			user_group_id: identifier.nullish(),
			user_group_name: z.string().nullish(),
		}),
	),
	'groups.listUserGroups': z.lazy(() =>
		z.looseObject({
			user_groups: z
				.array(z.looseObject({ description: z.string().nullish() }))
				.nullish(),
		}),
	),
	'groups.deleteUserGroup': z.lazy(() => z.null()),
	'groups.getUserGroup': z.lazy(() =>
		z.looseObject({
			create_time: z.string().nullish(),
			description: z.string().nullish(),
			managed_by_scim: z.boolean().nullish(),
			update_time: z.string().nullish(),
			user_group_id: identifier.nullish(),
			user_group_name: z.string().nullish(),
		}),
	),
	'groups.updateUserGroup': z.lazy(() =>
		z.looseObject({
			create_time: z.string().nullish(),
			description: z.string().nullish(),
			managed_by_scim: z.boolean().nullish(),
			update_time: z.string().nullish(),
			user_group_id: identifier.nullish(),
			user_group_name: z.string().nullish(),
		}),
	),
	'groups.listUserGroupMember': z.lazy(() =>
		z.looseObject({ members: z.array(z.looseObject({})) }),
	),
	'groups.updateUserGroupMembers': z.lazy(() => z.null()),
	'oAuth2.getUserInfo': z.lazy(() =>
		z.looseObject({
			email: z.string().nullish(),
			email_verified: z.boolean().nullish(),
			name: z.string().nullish(),
			preferred_username: z.string().nullish(),
			sub: z.string().nullish(),
		}),
	),
	'organizationBillingGroup.create': z.lazy(() =>
		z.looseObject({
			billing_address_id: identifier.nullish(),
			billing_contact_emails: z.array(z.looseObject({})).nullish(),
			billing_emails: z.array(z.looseObject({})).nullish(),
			billing_group_id: identifier.nullish(),
			billing_group_name: z.string().nullish(),
			create_time: z.string().nullish(),
			custom_invoice_text: z.string().nullish(),
			organization_id: identifier.nullish(),
			payment_method: z
				.looseObject({
					payment_method_id: identifier.nullish(),
					payment_method_type: z.string().nullish(),
				})
				.nullish(),
			shipping_address_id: identifier.nullish(),
			vat_id: identifier.nullish(),
		}),
	),
	'organizationBillingGroup.list': z.lazy(() =>
		z.looseObject({
			billing_groups: z.array(z.looseObject({})).nullish(),
			next: z.string().nullish(),
			prev: z.string().nullish(),
		}),
	),
	'organizationBillingGroup.delete': z.lazy(() => z.null()),
	'organizationBillingGroup.get': z.lazy(() =>
		z.looseObject({
			billing_address_id: identifier.nullish(),
			billing_contact_emails: z.array(z.looseObject({})).nullish(),
			billing_emails: z.array(z.looseObject({})).nullish(),
			billing_group_id: identifier.nullish(),
			billing_group_name: z.string().nullish(),
			create_time: z.string().nullish(),
			custom_invoice_text: z.string().nullish(),
			organization_id: identifier.nullish(),
			payment_method: z
				.looseObject({
					payment_method_id: identifier.nullish(),
					payment_method_type: z.string().nullish(),
				})
				.nullish(),
			shipping_address_id: identifier.nullish(),
			vat_id: identifier.nullish(),
		}),
	),
	'organizationBillingGroup.update': z.lazy(() =>
		z.looseObject({
			billing_address_id: identifier.nullish(),
			billing_contact_emails: z.array(z.looseObject({})).nullish(),
			billing_emails: z.array(z.looseObject({})).nullish(),
			billing_group_id: identifier.nullish(),
			billing_group_name: z.string().nullish(),
			create_time: z.string().nullish(),
			custom_invoice_text: z.string().nullish(),
			organization_id: identifier.nullish(),
			payment_method: z
				.looseObject({
					payment_method_id: identifier.nullish(),
					payment_method_type: z.string().nullish(),
				})
				.nullish(),
			shipping_address_id: identifier.nullish(),
			vat_id: identifier.nullish(),
		}),
	),
	'organizationBillingGroup.getOrganizationBillingInvoice': z.lazy(() =>
		z.looseObject({
			billing_group_id: identifier.nullish(),
			create_time: z.string().nullish(),
			currency: z.string().nullish(),
			download_only: z.boolean().nullish(),
			due_date: z.string().nullish(),
			invoice_number: z.string().nullish(),
			invoice_period: z
				.looseObject({
					begin_time: z.string().nullish(),
					end_time: z.string().nullish(),
				})
				.nullish(),
			issue_date: z.string().nullish(),
			net: z.string().nullish(),
			net_usd: z.string().nullish(),
			organization_id: identifier.nullish(),
			overdue: z.boolean().nullish(),
			state: z.string().nullish(),
			total: z.string().nullish(),
			total_usd: z.string().nullish(),
		}),
	),
	'organizationBillingGroup.listOrganizationBillingInvoiceLines': z.lazy(() =>
		z.looseObject({
			lines: z
				.array(
					z.looseObject({
						description: z.string().nullish(),
						tags: z.json().nullish(),
					}),
				)
				.nullish(),
		}),
	),
	'organizationBillingGroup.listOrganizationBillingInvoice': z.lazy(() =>
		z.looseObject({
			invoices: z
				.array(z.looseObject({ state: z.string().nullish() }))
				.nullish(),
		}),
	),
	'organizationEmissions.gets': z.lazy(() =>
		z.looseObject({
			ending_time: z.string().nullish(),
			granularity: z.string().nullish(),
			groups: z.array(z.looseObject({})),
			starting_time: z.string().nullish(),
		}),
	),
	'organizationVpc.listClouds': z.lazy(() =>
		z.looseObject({
			clouds: z.array(z.looseObject({})),
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
		}),
	),
	'organizationVpc.create': z.lazy(() =>
		z.looseObject({
			clouds: z.array(z.looseObject({})),
			create_time: z.string().nullish(),
			display_name: z.string().nullish(),
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
			organization_id: identifier.nullish(),
			organization_vpc_id: identifier.nullish(),
			peering_connections: z
				.array(z.looseObject({ state: z.string().nullish() }))
				.nullish(),
			pending_build_only_peering_connections: z.string().nullish(),
			state: z.string().nullish(),
			update_time: z.string().nullish(),
		}),
	),
	'organizationVpc.list': z.lazy(() =>
		z.looseObject({
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
			vpcs: z.array(z.looseObject({ state: z.string().nullish() })),
		}),
	),
	'organizationVpc.delete': z.lazy(() =>
		z.looseObject({
			clouds: z.array(z.looseObject({})),
			create_time: z.string().nullish(),
			display_name: z.string().nullish(),
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
			organization_id: identifier.nullish(),
			organization_vpc_id: identifier.nullish(),
			peering_connections: z
				.array(z.looseObject({ state: z.string().nullish() }))
				.nullish(),
			pending_build_only_peering_connections: z.string().nullish(),
			state: z.string().nullish(),
			update_time: z.string().nullish(),
		}),
	),
	'organizationVpc.get': z.lazy(() =>
		z.looseObject({
			clouds: z.array(z.looseObject({})),
			create_time: z.string().nullish(),
			display_name: z.string().nullish(),
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
			organization_id: identifier.nullish(),
			organization_vpc_id: identifier.nullish(),
			peering_connections: z
				.array(z.looseObject({ state: z.string().nullish() }))
				.nullish(),
			pending_build_only_peering_connections: z.string().nullish(),
			state: z.string().nullish(),
			update_time: z.string().nullish(),
		}),
	),
	'organizationVpc.update': z.lazy(() =>
		z.looseObject({
			clouds: z.array(z.looseObject({})),
			create_time: z.string().nullish(),
			display_name: z.string().nullish(),
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
			organization_id: identifier.nullish(),
			organization_vpc_id: identifier.nullish(),
			peering_connections: z
				.array(z.looseObject({ state: z.string().nullish() }))
				.nullish(),
			pending_build_only_peering_connections: z.string().nullish(),
			state: z.string().nullish(),
			update_time: z.string().nullish(),
		}),
	),
	'organizationVpc.createPeeringConnection': z.lazy(() =>
		z.looseObject({
			create_time: z.string().nullish(),
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
			peer_azure_app_id: identifier.nullish(),
			peer_azure_tenant_id: identifier.nullish(),
			peer_cloud_account: z.string().nullish(),
			peer_region: z.string().nullish(),
			peer_resource_group: z.string().nullish(),
			peer_vpc: z.string().nullish(),
			peering_connection_id: identifier.nullish(),
			state: z.string().nullish(),
			state_info: z
				.looseObject({
					message: z.string().nullish(),
					type: z.string().nullish(),
					warnings: z.array(z.json()).nullish(),
				})
				.nullish(),
			update_time: z.string().nullish(),
			user_peer_network_cidrs: z.array(z.string()).nullish(),
			vpc_peering_connection_type: z.string().nullish(),
		}),
	),
	'organizationVpc.deletePeeringConnectionDeleteById': z.lazy(() =>
		z.looseObject({
			create_time: z.string().nullish(),
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
			peer_azure_app_id: identifier.nullish(),
			peer_azure_tenant_id: identifier.nullish(),
			peer_cloud_account: z.string().nullish(),
			peer_region: z.string().nullish(),
			peer_resource_group: z.string().nullish(),
			peer_vpc: z.string().nullish(),
			peering_connection_id: identifier.nullish(),
			state: z.string().nullish(),
			state_info: z
				.looseObject({
					message: z.string().nullish(),
					type: z.string().nullish(),
					warnings: z.array(z.json()).nullish(),
				})
				.nullish(),
			update_time: z.string().nullish(),
			user_peer_network_cidrs: z.array(z.string()).nullish(),
			vpc_peering_connection_type: z.string().nullish(),
		}),
	),
	'organizationVpc.updatePeerNetworkCidrs': z.lazy(() =>
		z.looseObject({
			clouds: z.array(z.looseObject({})),
			create_time: z.string().nullish(),
			display_name: z.string().nullish(),
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
			organization_id: identifier.nullish(),
			organization_vpc_id: identifier.nullish(),
			peering_connections: z
				.array(z.looseObject({ state: z.string().nullish() }))
				.nullish(),
			pending_build_only_peering_connections: z.string().nullish(),
			state: z.string().nullish(),
			update_time: z.string().nullish(),
		}),
	),
	'organizationVpc.listPeeringConnectionTypes': z.lazy(() =>
		z.looseObject({
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
			vpc_peering_connection_types: z.array(z.looseObject({})).nullish(),
		}),
	),
	'organizationVpc.refreshPeeringConnections': z.lazy(() =>
		z.looseObject({
			clouds: z.array(z.looseObject({})),
			create_time: z.string().nullish(),
			display_name: z.string().nullish(),
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
			organization_id: identifier.nullish(),
			organization_vpc_id: identifier.nullish(),
			peering_connections: z
				.array(z.looseObject({ state: z.string().nullish() }))
				.nullish(),
			pending_build_only_peering_connections: z.string().nullish(),
			state: z.string().nullish(),
			update_time: z.string().nullish(),
		}),
	),
	'permissions.gets': z.lazy(() =>
		z.looseObject({ permissions: z.array(z.looseObject({})).nullish() }),
	),
	'permissions.sets': z.lazy(() => z.null()),
	'permissions.updates': z.lazy(() => z.null()),
	'projectKeyManagement.getProjectKmsGetCa': z.lazy(() =>
		z.looseObject({
			certificate: z.string().nullish(),
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
		}),
	),
	'application.redeploy': z.lazy(() => z.null()),
	'clickHouse.createDatabase': z.lazy(() =>
		z.looseObject({
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
		}),
	),
	'clickHouse.listDatabase': z.lazy(() =>
		z.looseObject({
			databases: z.array(
				z.looseObject({
					name: z.string().nullish(),
					state: z.string().nullish(),
				}),
			),
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
		}),
	),
	'clickHouse.deleteDatabase': z.lazy(() =>
		z.looseObject({
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
		}),
	),
	'clickHouse.deleteRole': z.lazy(() =>
		z.looseObject({
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
		}),
	),
	'clickHouse.listRole': z.lazy(() =>
		z.looseObject({
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
			roles: z
				.array(
					z.looseObject({
						name: z.string().nullish(),
						uuid: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
	),
	'clickHouse.getTieredStorageSummary': z.lazy(() =>
		z.looseObject({
			current_cost: z.string().nullish(),
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			forecasted_cost: z.string().nullish(),
			forecasted_rate: z.string().nullish(),
			message: z.string().nullish(),
			storage_usage_history: z
				.looseObject({ hourly: z.array(z.json()).nullish() })
				.nullish(),
			total_storage_usage: numeric.nullish(),
		}),
	),
	'clickHouse.createUser': z.lazy(() =>
		z.looseObject({
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
			user: z
				.looseObject({
					password: z.string().nullish(),
					name: z.string().nullish(),
					privileges: z.array(z.json()).nullish(),
					required: z.boolean().nullish(),
					roles: z.array(z.json()).nullish(),
					uuid: z.string().nullish(),
				})
				.nullish(),
		}),
	),
	'clickHouse.listUser': z.lazy(() =>
		z.looseObject({
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
			users: z.array(
				z.looseObject({
					name: z.string().nullish(),
					uuid: z.string().nullish(),
				}),
			),
		}),
	),
	'clickHouse.deleteUser': z.lazy(() =>
		z.looseObject({
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
		}),
	),
	'kafkaMirrorMaker.createReplicationFlow': z.lazy(() =>
		z.looseObject({
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
		}),
	),
	'kafkaMirrorMaker.getGetReplicationFlows': z.lazy(() =>
		z.looseObject({
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
			replication_flows: z.array(z.looseObject({})).nullish(),
		}),
	),
	'kafkaMirrorMaker.deleteDeleteReplicationFlow': z.lazy(() =>
		z.looseObject({
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
		}),
	),
	'kafkaMirrorMaker.getGetReplicationFlow': z.lazy(() =>
		z.looseObject({
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
			replication_flow: z
				.looseObject({
					config_properties_exclude: z.string().nullish(),
					diskless_az_enabled: z.boolean().nullish(),
					emit_backward_heartbeats_enabled: z.boolean().nullish(),
					emit_heartbeats_enabled: z.boolean().nullish(),
					enabled: z.boolean().nullish(),
					exactly_once_delivery_enabled: z.boolean().nullish(),
					follower_fetching_enabled: z.boolean().nullish(),
					offset_lag_max: numeric.nullish(),
					offset_syncs_topic_location: z.string().nullish(),
					replication_factor: numeric.nullish(),
					replication_policy_class: z.string().nullish(),
					replication_progress: numeric.nullish(),
					source_cluster: z.string().nullish(),
					sync_group_offsets_enabled: z.boolean().nullish(),
					sync_group_offsets_interval_seconds: numeric.nullish(),
					target_cluster: z.string().nullish(),
					topics: z.array(z.string()).nullish(),
					'topics.blacklist': z.array(z.string()).nullish(),
					'topics.exclude': z.array(z.string()).nullish(),
					topics_exclude: z.array(z.string()).nullish(),
				})
				.nullish(),
		}),
	),
	'kafkaMirrorMaker.patchReplicationFlow': z.lazy(() =>
		z.looseObject({
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
			replication_flow: z
				.looseObject({
					config_properties_exclude: z.string().nullish(),
					diskless_az_enabled: z.boolean().nullish(),
					emit_backward_heartbeats_enabled: z.boolean().nullish(),
					emit_heartbeats_enabled: z.boolean().nullish(),
					enabled: z.boolean().nullish(),
					exactly_once_delivery_enabled: z.boolean().nullish(),
					follower_fetching_enabled: z.boolean().nullish(),
					offset_lag_max: numeric.nullish(),
					offset_syncs_topic_location: z.string().nullish(),
					replication_factor: numeric.nullish(),
					replication_policy_class: z.string().nullish(),
					replication_progress: numeric.nullish(),
					source_cluster: z.string().nullish(),
					sync_group_offsets_enabled: z.boolean().nullish(),
					sync_group_offsets_interval_seconds: numeric.nullish(),
					target_cluster: z.string().nullish(),
					topics: z.array(z.string()).nullish(),
					'topics.blacklist': z.array(z.string()).nullish(),
					'topics.exclude': z.array(z.string()).nullish(),
					topics_exclude: z.array(z.string()).nullish(),
				})
				.nullish(),
		}),
	),
	'openSearch.getAcl': z.lazy(() =>
		z.looseObject({
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
			opensearch_acl_config: z
				.looseObject({
					acls: z.array(z.json()).nullish(),
					enabled: z.boolean().nullish(),
				})
				.nullish(),
		}),
	),
	'openSearch.setAcl': z.lazy(() =>
		z.looseObject({
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
			opensearch_acl_config: z
				.looseObject({
					acls: z.array(z.json()).nullish(),
					enabled: z.boolean().nullish(),
				})
				.nullish(),
		}),
	),
	'openSearch.updateAcl': z.lazy(() =>
		z.looseObject({
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
			opensearch_acl_config: z
				.looseObject({
					acls: z.array(z.json()).nullish(),
					enabled: z.boolean().nullish(),
				})
				.nullish(),
		}),
	),
	'openSearch.closeIndex': z.lazy(() =>
		z.looseObject({
			acknowledged: z.boolean().nullish(),
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
		}),
	),
	'openSearch.closeIndices': z.lazy(() =>
		z.looseObject({
			closed_indices: z.array(z.string()).nullish(),
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
		}),
	),
	'openSearch.deleteIndex': z.lazy(() =>
		z.looseObject({
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
		}),
	),
	'openSearch.listIndex': z.lazy(() =>
		z.looseObject({
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			indexes: z
				.array(z.looseObject({ status: z.string().nullish() }))
				.nullish(),
			message: z.string().nullish(),
		}),
	),
	'openSearch.openIndex': z.lazy(() =>
		z.looseObject({
			acknowledged: z.boolean().nullish(),
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
		}),
	),
	'openSearch.openIndices': z.lazy(() =>
		z.looseObject({
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
			opened_indices: z.array(z.string()).nullish(),
		}),
	),
	'openSearch.getListRestorationsInProgress': z.lazy(() =>
		z.looseObject({
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
			snapshots: z.array(z.looseObject({})).nullish(),
		}),
	),
	'openSearch.getTieredStorageSummary': z.lazy(() =>
		z.looseObject({
			current_cost: z.string().nullish(),
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			forecasted_cost: z.string().nullish(),
			forecasted_rate: z.string().nullish(),
			message: z.string().nullish(),
			storage_usage_history: z
				.looseObject({ hourly: z.array(z.json()).nullish() })
				.nullish(),
			total_storage_usage: numeric.nullish(),
		}),
	),
	'postgreSql.getPgServiceAvailableExtensions': z.lazy(() =>
		z.looseObject({
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			extensions: z
				.array(z.looseObject({ name: z.string().nullish() }))
				.nullish(),
			message: z.string().nullish(),
		}),
	),
	'postgreSql.createPgBouncer': z.lazy(() =>
		z.looseObject({
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
		}),
	),
	'postgreSql.deletePgBouncer': z.lazy(() =>
		z.looseObject({
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
		}),
	),
	'postgreSql.updatePgBouncer': z.lazy(() =>
		z.looseObject({
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
		}),
	),
	'thanos.getSStorageSummary': z.lazy(() =>
		z.looseObject({
			current_cost: z.string().nullish(),
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			forecasted_cost: z.string().nullish(),
			forecasted_rate: z.string().nullish(),
			message: z.string().nullish(),
			storage_usage_history: z
				.looseObject({ hourly: z.array(z.json()).nullish() })
				.nullish(),
			total_storage_usage: numeric.nullish(),
		}),
	),
	'integrations.create': z.lazy(() =>
		z.looseObject({
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
			service_integration: z
				.looseObject({
					active: z.boolean().nullish(),
					description: z.string().nullish(),
					dest_endpoint: z.string().nullish(),
					dest_endpoint_id: identifier.nullish(),
					dest_project: z.string().nullish(),
					dest_service: z.string().nullish(),
					dest_service_type: z.string().nullish(),
					enabled: z.boolean().nullish(),
					integration_status: z
						.looseObject({ state: z.json().nullish() })
						.nullish(),
					integration_type: z.string().nullish(),
					service_integration_id: identifier.nullish(),
					source_endpoint: z.string().nullish(),
					source_endpoint_id: identifier.nullish(),
					source_project: z.string().nullish(),
					source_service: z.string().nullish(),
					source_service_type: z.string().nullish(),
				})
				.nullish(),
		}),
	),
	'integrations.delete': z.lazy(() =>
		z.looseObject({
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
		}),
	),
	'integrations.get': z.lazy(() =>
		z.looseObject({
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
			service_integration: z
				.looseObject({
					active: z.boolean().nullish(),
					description: z.string().nullish(),
					dest_endpoint: z.string().nullish(),
					dest_endpoint_id: identifier.nullish(),
					dest_project: z.string().nullish(),
					dest_service: z.string().nullish(),
					dest_service_type: z.string().nullish(),
					enabled: z.boolean().nullish(),
					integration_status: z
						.looseObject({ state: z.json().nullish() })
						.nullish(),
					integration_type: z.string().nullish(),
					service_integration_id: identifier.nullish(),
					source_endpoint: z.string().nullish(),
					source_endpoint_id: identifier.nullish(),
					source_project: z.string().nullish(),
					source_service: z.string().nullish(),
					source_service_type: z.string().nullish(),
				})
				.nullish(),
		}),
	),
	'integrations.update': z.lazy(() =>
		z.looseObject({
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
			service_integration: z
				.looseObject({
					active: z.boolean().nullish(),
					description: z.string().nullish(),
					dest_endpoint: z.string().nullish(),
					dest_endpoint_id: identifier.nullish(),
					dest_project: z.string().nullish(),
					dest_service: z.string().nullish(),
					dest_service_type: z.string().nullish(),
					enabled: z.boolean().nullish(),
					integration_status: z
						.looseObject({ state: z.json().nullish() })
						.nullish(),
					integration_type: z.string().nullish(),
					service_integration_id: identifier.nullish(),
					source_endpoint: z.string().nullish(),
					source_endpoint_id: identifier.nullish(),
					source_project: z.string().nullish(),
					source_service: z.string().nullish(),
					source_service_type: z.string().nullish(),
				})
				.nullish(),
		}),
	),
	'integrations.createEndpoint': z.lazy(() =>
		z.looseObject({
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
			service_integration_endpoint: z
				.looseObject({
					endpoint_id: identifier.nullish(),
					endpoint_name: z.string().nullish(),
					endpoint_type: z.string().nullish(),
				})
				.nullish(),
		}),
	),
	'integrations.listEndpoint': z.lazy(() =>
		z.looseObject({
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
			service_integration_endpoints: z.array(z.looseObject({})).nullish(),
		}),
	),
	'integrations.deleteEndpoint': z.lazy(() =>
		z.looseObject({
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
		}),
	),
	'integrations.getEndpoint': z.lazy(() =>
		z.looseObject({
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
			service_integration_endpoint: z
				.looseObject({
					endpoint_id: identifier.nullish(),
					endpoint_name: z.string().nullish(),
					endpoint_type: z.string().nullish(),
				})
				.nullish(),
		}),
	),
	'integrations.updateEndpoint': z.lazy(() =>
		z.looseObject({
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
			service_integration_endpoint: z
				.looseObject({
					endpoint_id: identifier.nullish(),
					endpoint_name: z.string().nullish(),
					endpoint_type: z.string().nullish(),
				})
				.nullish(),
		}),
	),
	'integrations.getEndpointTypes': z.lazy(() =>
		z.looseObject({
			endpoint_types: z.array(z.looseObject({})).nullish(),
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
		}),
	),
	'integrations.list': z.lazy(() =>
		z.looseObject({
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
			service_integrations: z.array(
				z.looseObject({ description: z.string().nullish() }),
			),
		}),
	),
	'integrations.getTypes': z.lazy(() =>
		z.looseObject({
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			integration_types: z.array(z.looseObject({})).nullish(),
			message: z.string().nullish(),
		}),
	),
	'staticIp.associate': z.lazy(() =>
		z.looseObject({
			cloud_name: z.string().nullish(),
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			ip_address: z.string().nullish(),
			message: z.string().nullish(),
			service_name: z.string().nullish(),
			state: z.string().nullish(),
			static_ip_address_id: identifier.nullish(),
			termination_protection: z.boolean().nullish(),
		}),
	),
	'staticIp.deleteProjectStaticIpDissociate': z.lazy(() =>
		z.looseObject({
			cloud_name: z.string().nullish(),
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			ip_address: z.string().nullish(),
			message: z.string().nullish(),
			service_name: z.string().nullish(),
			state: z.string().nullish(),
			static_ip_address_id: identifier.nullish(),
			termination_protection: z.boolean().nullish(),
		}),
	),
	'staticIp.listProjectStaticIpAvailability': z.lazy(() =>
		z.looseObject({
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
			static_ip_address_availability: z.array(z.looseObject({})).nullish(),
		}),
	),
	'staticIp.patchProjectStaticIp': z.lazy(() =>
		z.looseObject({
			cloud_name: z.string().nullish(),
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			ip_address: z.string().nullish(),
			message: z.string().nullish(),
			service_name: z.string().nullish(),
			state: z.string().nullish(),
			static_ip_address_id: identifier.nullish(),
			termination_protection: z.boolean().nullish(),
		}),
	),
	'staticIp.delete': z.lazy(() =>
		z.looseObject({
			cloud_name: z.string().nullish(),
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			ip_address: z.string().nullish(),
			message: z.string().nullish(),
			service_name: z.string().nullish(),
			state: z.string().nullish(),
			static_ip_address_id: identifier.nullish(),
			termination_protection: z.boolean().nullish(),
		}),
	),
	'staticIp.create': z.lazy(() =>
		z.looseObject({
			cloud_name: z.string().nullish(),
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			ip_address: z.string().nullish(),
			message: z.string().nullish(),
			service_name: z.string().nullish(),
			state: z.string().nullish(),
			static_ip_address_id: identifier.nullish(),
			termination_protection: z.boolean().nullish(),
		}),
	),
	'staticIp.list': z.lazy(() =>
		z.looseObject({
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
			static_ips: z
				.array(z.looseObject({ state: z.string().nullish() }))
				.nullish(),
		}),
	),
	'projects.setTags': z.lazy(() =>
		z.looseObject({
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
		}),
	),
	'services.setProjectServiceTags': z.lazy(() =>
		z.looseObject({
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
		}),
	),
	'accounts.rename': z.lazy(() =>
		z.looseObject({
			account: z
				.looseObject({
					access_source: z.string().nullish(),
					account_id: identifier.nullish(),
					account_name: z.string().nullish(),
					account_owner_team_id: identifier.nullish(),
					create_time: z.string().nullish(),
					features: z.record(z.string(), z.json()).nullish(),
					is_account_member: z.boolean().nullish(),
					is_account_owner: z.boolean().nullish(),
					organization_id: identifier.nullish(),
					parent_account_id: identifier.nullish(),
					primary_billing_group_id: identifier.nullish(),
					root_account_id: identifier.nullish(),
					tenant_id: identifier.nullish(),
					update_time: z.string().nullish(),
				})
				.nullish(),
			errors: z.array(z.looseObject({ status: numeric.nullish() })).nullish(),
			message: z.string().nullish(),
		}),
	),
	'organizations.rename': z.lazy(() =>
		z.looseObject({
			account_id: identifier.nullish(),
			create_time: z.string().nullish(),
			default_governance_user_group_id: identifier.nullish(),
			organization_id: identifier.nullish(),
			organization_name: z.string().nullish(),
			tier: z.string().nullish(),
			update_time: z.string().nullish(),
		}),
	),
};
