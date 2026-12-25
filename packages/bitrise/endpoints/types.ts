import { FileOutputSchema } from 'corsair/http';
// https://api-docs.bitrise.io/docs/swagger.json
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
export const bitriseEndpointInputSchemas = {
	'apps.list': z.lazy(() =>
		z.strictObject({
			sort_by: z.enum(['last_build_at', 'created_at']).optional(),
			next: z.string().optional(),
			limit: z.number().int().optional(),
			title: z.string().optional(),
			project_type: z.string().optional(),
		}),
	),
	'setup.create': z.lazy(() =>
		z.strictObject({
			body: z.strictObject({
				default_branch_name: z.string().optional(),
				git_owner: z.string().optional(),
				git_repo_slug: z.string().optional(),
				is_public: z.boolean(),
				manual_approval_enabled: z.boolean().optional(),
				organization_slug: z.string().optional(),
				provider: z.string().optional(),
				repo_url: z.string(),
				title: z.string().optional(),
				type: z.string().optional(),
			}),
		}),
	),
	'apps.get': z.lazy(() => z.strictObject({ 'app-slug': pathId })),
	'apps.delete': z.lazy(() => z.strictObject({ 'app-slug': pathId })),
	'apps.update': z.lazy(() =>
		z.strictObject({
			'app-slug': pathId,
			body: z.strictObject({
				apple_api_credential_slug: z.string().optional(),
				apple_credential_user_id: integerId.optional(),
				apple_credential_user_slug: z.string().optional(),
				default_branch: z.string().optional(),
				is_public: z.boolean().optional(),
				repository_url: z.string().optional(),
				services_credential_user_id: integerId.optional(),
				title: z.string().optional(),
			}),
		}),
	),
	'addons.listAddonByApp': z.lazy(() => z.strictObject({ 'app-slug': pathId })),
	'keystores.list': z.lazy(() =>
		z.strictObject({
			'app-slug': pathId,
			next: z.string().optional(),
			limit: z.number().int().optional(),
		}),
	),
	'keystores.delete': z.lazy(() =>
		z.strictObject({
			'app-slug': pathId,
			'android-keystore-file-slug': pathId,
		}),
	),
	'builds.listArchivedBuilds': z.lazy(() =>
		z.strictObject({
			'app-slug': pathId,
			after: z.number().int(),
			before: z.number().int(),
			limit: z.number().int().optional(),
		}),
	),
	'setup.createConfig': z.lazy(() =>
		z.strictObject({
			'app-slug': pathId,
			body: z.strictObject({
				app_config_datastore_yaml: z.record(z.string(), z.json()),
			}),
		}),
	),
	'setup.getBitriseYmlConfig': z.lazy(() =>
		z.strictObject({ 'app-slug': pathId }),
	),
	'setup.updateBitriseYmlConfig': z.lazy(() =>
		z.strictObject({
			'app-slug': pathId,
			body: z.strictObject({
				location: z.enum(['bitrise.io', 'repository']).optional(),
			}),
		}),
	),
	'apps.listBranch': z.lazy(() => z.strictObject({ 'app-slug': pathId })),
	'certificates.list': z.lazy(() =>
		z.strictObject({
			'app-slug': pathId,
			next: z.string().optional(),
			limit: z.number().int().optional(),
		}),
	),
	'certificates.delete': z.lazy(() =>
		z.strictObject({ 'app-slug': pathId, 'build-certificate-slug': pathId }),
	),
	'certificates.update': z.lazy(() =>
		z.strictObject({
			'app-slug': pathId,
			'build-certificate-slug': pathId,
			body: z.strictObject({
				certificate_password: z.string().optional(),
				is_expose: z.boolean().optional(),
				is_protected: z.boolean().optional(),
				processed: z.boolean().optional(),
			}),
		}),
	),
	'buildRequests.list': z.lazy(() => z.strictObject({ 'app-slug': pathId })),
	'buildRequests.update': z.lazy(() =>
		z.strictObject({
			'app-slug': pathId,
			'build-request-slug': pathId,
			body: z.strictObject({ is_approved: z.boolean() }),
		}),
	),
	'builds.listWorkflows': z.lazy(() => z.strictObject({ 'app-slug': pathId })),
	'builds.list': z.lazy(() =>
		z.strictObject({
			'app-slug': pathId,
			sort_by: z.enum(['running_first', 'created_at']).optional(),
			branch: z.string().optional(),
			workflow: z.string().optional(),
			commit_message: z.string().optional(),
			trigger_event_type: z.string().optional(),
			pull_request_id: integerId.optional(),
			build_number: z.number().int().optional(),
			after: z.number().int().optional(),
			before: z.number().int().optional(),
			status: z.number().int().optional(),
			is_pipeline_build: z.boolean().optional(),
			next: z.string().optional(),
			limit: z.number().int().optional(),
		}),
	),
	'builds.trigger': z.lazy(() =>
		z.strictObject({
			'app-slug': pathId,
			body: z.strictObject({
				build_params: z
					.strictObject({
						base_repository_url: z.string().optional(),
						branch: z.string().optional(),
						branch_dest: z.string().optional(),
						branch_dest_repo_owner: z.string().optional(),
						branch_repo_owner: z.string().optional(),
						build_request_slug: z.string().optional(),
						commit_hash: z.string().optional(),
						commit_message: z.string().optional(),
						commit_paths: z
							.array(
								z.strictObject({
									added: z.array(z.string()).optional(),
									modified: z.array(z.string()).optional(),
									removed: z.array(z.string()).optional(),
								}),
							)
							.optional(),
						diff_url: z.string().optional(),
						environments: z
							.array(
								z.strictObject({
									is_expand: z.boolean().optional(),
									key: z.string().optional(),
									mapped_to: z.string().optional(),
									value: z.string().optional(),
								}),
							)
							.optional(),
						head_repository_url: z.string().optional(),
						machine_type_id: stringId.optional(),
						pipeline_id: stringId.optional(),
						priority: z.number().int().optional(),
						pull_request_author: z.string().optional(),
						pull_request_head_branch: z.string().optional(),
						pull_request_id: z.json().optional(),
						pull_request_merge_branch: z.string().optional(),
						pull_request_repository_url: z.string().optional(),
						pull_request_unverified_merge_branch: z.string().optional(),
						secrets: z
							.array(
								z.strictObject({
									is_expand: z.boolean().optional(),
									key: z.string().optional(),
									value: z.string().optional(),
								}),
							)
							.optional(),
						skip_git_status_report: z.boolean().optional(),
						stack: z.string().optional(),
						tag: z.string().optional(),
						workflow_id: stringId.optional(),
					})
					.refine((v) =>
						Boolean(
							v.branch ||
								v.tag ||
								v.commit_hash ||
								v.workflow_id ||
								v.pipeline_id ||
								v.build_request_slug,
						),
					),
				hook_info: z.strictObject({ type: z.literal('bitrise') }),
			}),
		}),
	),
	'builds.get': z.lazy(() =>
		z.strictObject({ 'app-slug': pathId, 'build-slug': pathId }),
	),
	'builds.abort': z.lazy(() =>
		z.strictObject({
			'app-slug': pathId,
			'build-slug': pathId,
			body: z.strictObject({
				abort_reason: z.string(),
				abort_with_success: z.boolean(),
				skip_git_status_report: z.boolean(),
				skip_notifications: z.boolean(),
			}),
		}),
	),
	'artifacts.list': z.lazy(() =>
		z.strictObject({
			'app-slug': pathId,
			'build-slug': pathId,
			next: z.string().optional(),
			limit: z.number().int().optional(),
		}),
	),
	'artifacts.get': z.lazy(() =>
		z.strictObject({
			'app-slug': pathId,
			'build-slug': pathId,
			'artifact-slug': pathId,
		}),
	),
	'artifacts.delete': z.lazy(() =>
		z.strictObject({
			'app-slug': pathId,
			'build-slug': pathId,
			'artifact-slug': pathId,
		}),
	),
	'artifacts.update': z.lazy(() =>
		z.strictObject({
			'app-slug': pathId,
			'build-slug': pathId,
			'artifact-slug': pathId,
			body: z.strictObject({ is_public_page_enabled: z.boolean() }),
		}),
	),
	'builds.getLog': z.lazy(() =>
		z.strictObject({ 'app-slug': pathId, 'build-slug': pathId }),
	),
	'builds.getLogSummary': z.lazy(() =>
		z.strictObject({
			'app-slug': pathId,
			'build-slug': pathId,
			status: z
				.array(
					z.enum([
						'not_started',
						'started',
						'success',
						'failed',
						'failed_skippable',
						'preparation_failed',
						'skipped',
						'skipped_with_run_if',
						'aborted',
						'aborted_with_custom_timeout',
						'aborted_with_no_output',
					]),
				)
				.optional(),
			step_id: stringId.optional(),
		}),
	),
	'builds.rebuild': z.lazy(() =>
		z.strictObject({
			'app-slug': pathId,
			'build-slug': pathId,
			body: z.strictObject({ is_remote: z.boolean().optional() }),
		}),
	),
	'builds.getTestCases': z.lazy(() =>
		z.strictObject({
			'app-slug': pathId,
			'build-slug': pathId,
			status: z
				.array(z.enum(['passed', 'failed', 'skipped', 'error']))
				.optional(),
			suite: z.string().optional(),
			class_name: z.string().optional(),
			flaky: z.boolean().optional(),
			sort_by: z.enum(['duration', 'name', 'status']).optional(),
			sort_order: z.enum(['asc', 'desc']).optional(),
			limit: z.number().int().optional(),
		}),
	),
	'builds.getTestResults': z.lazy(() =>
		z.strictObject({
			'app-slug': pathId,
			'build-slug': pathId,
			status: z
				.array(z.enum(['passed', 'failed', 'skipped', 'error']))
				.optional(),
			suite: z.string().optional(),
			class_name: z.string().optional(),
			flaky: z.boolean().optional(),
			sort_by: z.enum(['duration', 'name', 'status']).optional(),
			sort_order: z.enum(['asc', 'desc']).optional(),
			limit: z.number().int().optional(),
		}),
	),
	'cache.list': z.lazy(() =>
		z.strictObject({
			'app-slug': pathId,
			next: z.string().optional(),
			limit: z.number().int().optional(),
		}),
	),
	'cache.deleteItem': z.lazy(() =>
		z.strictObject({ 'app-slug': pathId, 'cache-item-id': pathId }),
	),
	'apps.setChangeConnectionType': z.lazy(() =>
		z.strictObject({
			'app-slug': pathId,
			body: z.strictObject({ connection_type: z.string() }),
		}),
	),
	'setup.finish': z.lazy(() =>
		z.strictObject({
			'app-slug': pathId,
			body: z.strictObject({
				config: z.string().optional(),
				envs: z.record(z.string(), z.json()).optional(),
				is_public: z.boolean().optional(),
				mode: z.string().optional(),
				organization_slug: z.string().optional(),
				project_type: z.string(),
				stack_id: stringId,
			}),
		}),
	),
	'files.list': z.lazy(() =>
		z.strictObject({
			'app-slug': pathId,
			next: z.string().optional(),
			limit: z.number().int().optional(),
		}),
	),
	'files.delete': z.lazy(() =>
		z.strictObject({ 'app-slug': pathId, 'generic-project-file-slug': pathId }),
	),
	'files.update': z.lazy(() =>
		z.strictObject({
			'app-slug': pathId,
			'generic-project-file-slug': pathId,
			body: z.strictObject({
				exposed_meta_datastore: z.record(z.string(), z.json()).optional(),
				is_expose: z.boolean().optional(),
				is_protected: z.boolean().optional(),
				processed: z.boolean().optional(),
				user_env_key: z.string().optional(),
			}),
		}),
	),
	'webhooks.list': z.lazy(() =>
		z.strictObject({
			'app-slug': pathId,
			next: z.string().optional(),
			limit: z.number().int().optional(),
		}),
	),
	'webhooks.create': z.lazy(() =>
		z.strictObject({
			'app-slug': pathId,
			body: z.strictObject({
				events: z.array(z.string()),
				headers: z.record(z.string(), z.json()).optional(),
				secret: z.string(),
				url: z.string(),
			}),
		}),
	),
	'webhooks.update': z.lazy(() =>
		z.strictObject({
			'app-slug': pathId,
			'app-webhook-slug': pathId,
			body: z.strictObject({
				events: z.array(z.string()),
				headers: z.record(z.string(), z.json()).optional(),
				url: z.string(),
			}),
		}),
	),
	'webhooks.delete': z.lazy(() =>
		z.strictObject({ 'app-slug': pathId, 'app-webhook-slug': pathId }),
	),
	'webhooks.redeliver': z.lazy(() =>
		z.strictObject({
			'app-slug': pathId,
			'app-webhook-slug': pathId,
			'webhook-delivery-item-slug': pathId,
		}),
	),
	'pipelines.list': z.lazy(() =>
		z.strictObject({
			'app-slug': pathId,
			after: z.string().optional(),
			before: z.string().optional(),
			branch: z.string().optional(),
			build_number: z.number().int().optional(),
			commit_message: z.string().optional(),
			limit: z.number().int().optional(),
			next: z.string().optional(),
			pipeline: z.string().optional(),
			status: z.string().optional(),
			trigger_event_type: z.string().optional(),
			workflow: z.string().optional(),
		}),
	),
	'pipelines.get': z.lazy(() =>
		z.strictObject({ 'app-slug': pathId, 'pipeline-id': pathId }),
	),
	'pipelines.abort': z.lazy(() =>
		z.strictObject({
			'app-slug': pathId,
			'pipeline-id': pathId,
			body: z.strictObject({
				abort_reason: z.string(),
				abort_with_success: z.boolean(),
				skip_notifications: z.boolean(),
			}),
		}),
	),
	'pipelines.rebuild': z.lazy(() =>
		z.strictObject({
			'app-slug': pathId,
			'pipeline-id': pathId,
			body: z.strictObject({
				partial: z.boolean().optional(),
				triggered_by: z.string().optional(),
			}),
		}),
	),
	'profiles.list': z.lazy(() =>
		z.strictObject({
			'app-slug': pathId,
			next: z.string().optional(),
			limit: z.number().int().optional(),
		}),
	),
	'profiles.delete': z.lazy(() =>
		z.strictObject({ 'app-slug': pathId, 'provisioning-profile-slug': pathId }),
	),
	'profiles.update': z.lazy(() =>
		z.strictObject({
			'app-slug': pathId,
			'provisioning-profile-slug': pathId,
			body: z.strictObject({
				is_expose: z.boolean().optional(),
				is_protected: z.boolean().optional(),
				processed: z.boolean().optional(),
			}),
		}),
	),
	'quarantine.list': z.lazy(() => z.strictObject({ 'app-slug': pathId })),
	'quarantine.create': z.lazy(() =>
		z.strictObject({
			'app-slug': pathId,
			body: z.strictObject({
				build_slug: z.string().optional(),
				class_name: z.string().optional(),
				comment: z.string().optional(),
				filters: z
					.strictObject({
						branches: z.array(z.string()).nullish(),
						targets: z.array(z.string()).nullish(),
					})
					.nullish(),
				test_case_identifier: z.string().optional(),
				test_case_name: z.string(),
				test_suite_name: z.array(z.string()),
			}),
		}),
	),
	'quarantine.get': z.lazy(() =>
		z.strictObject({ 'app-slug': pathId, 'quarantined-test-id': pathId }),
	),
	'quarantine.delete': z.lazy(() =>
		z.strictObject({ 'app-slug': pathId, 'quarantined-test-id': pathId }),
	),
	'quarantine.update': z.lazy(() =>
		z.strictObject({
			'app-slug': pathId,
			'quarantined-test-id': pathId,
			body: z.strictObject({
				comment: z.string().optional(),
				filters: z
					.strictObject({
						branches: z.array(z.string()).nullish(),
						targets: z.array(z.string()).nullish(),
					})
					.nullish(),
			}),
		}),
	),
	'setup.createSshKey': z.lazy(() =>
		z.strictObject({
			'app-slug': pathId,
			body: z.strictObject({
				auth_ssh_private_key: z.string(),
				auth_ssh_public_key: z.string(),
				is_register_key_into_provider_service: z.boolean().optional(),
			}),
		}),
	),
	'setup.createWebhook': z.lazy(() => z.strictObject({ 'app-slug': pathId })),
	'apps.removeRepositoryAuthorization': z.lazy(() =>
		z.strictObject({ 'app-slug': pathId }),
	),
	'apps.queryRoles': z.lazy(() =>
		z.strictObject({ 'app-slug': pathId, 'role-name': pathId }),
	),
	'apps.updateRoles': z.lazy(() =>
		z.strictObject({
			'app-slug': pathId,
			'role-name': pathId,
			body: z.strictObject({ groups: z.array(z.string()).optional() }),
		}),
	),
	'secrets.list': z.lazy(() => z.strictObject({ 'app-slug': pathId })),
	'secrets.create': z.lazy(() =>
		z.strictObject({
			'app-slug': pathId,
			body: z.strictObject({
				expand_in_step_inputs: z.boolean().optional(),
				is_exposed_for_pull_requests: z.boolean().optional(),
				name: z.string(),
				value: z.string(),
			}),
		}),
	),
	'secrets.get': z.lazy(() =>
		z.strictObject({ 'app-slug': pathId, 'secret-name': pathId }),
	),
	'secrets.delete': z.lazy(() =>
		z.strictObject({ 'app-slug': pathId, 'secret-name': pathId }),
	),
	'secrets.update': z.lazy(() =>
		z.strictObject({
			'app-slug': pathId,
			'secret-name': pathId,
			body: z.strictObject({
				expand_in_step_inputs: z.boolean().optional(),
				is_exposed_for_pull_requests: z.boolean().optional(),
				value: z.string(),
			}),
		}),
	),
	'apps.removeServiceCredentialUser': z.lazy(() =>
		z.strictObject({ 'app-slug': pathId }),
	),
	'testDevices.listTestDevice': z.lazy(() =>
		z.strictObject({ 'app-slug': pathId }),
	),
	'apps.updateNotifications': z.lazy(() =>
		z.strictObject({
			'app-slug': pathId,
			body: z.strictObject({
				on_failure: z.string().optional(),
				on_success: z.string().optional(),
			}),
		}),
	),
	'configuration.listAvailableStacks': z.lazy(() => z.strictObject({})),
	'builds.listAll': z.lazy(() =>
		z.strictObject({
			owner_slug: z.string().optional(),
			is_on_hold: z.boolean().optional(),
			status: z.number().int().optional(),
			next: z.string().optional(),
			limit: z.number().int().optional(),
		}),
	),
	'builds.getAiSummary': z.lazy(() => z.strictObject({ 'build-slug': pathId })),
	'groups.addGroupMember': z.lazy(() =>
		z.strictObject({
			'group-slug': pathId,
			body: z.strictObject({ user_id: stringId.optional() }),
		}),
	),
	'users.getProfile': z.lazy(() => z.strictObject({})),
	'activity.listActivity': z.lazy(() =>
		z.strictObject({
			next: z.string().optional(),
			limit: z.number().int().optional(),
		}),
	),
	'organizations.list': z.lazy(() => z.strictObject({})),
	'organizations.get': z.lazy(() => z.strictObject({ 'org-slug': pathId })),
	'appleApiCredentials.listAppleApiCredentials': z.lazy(() =>
		z.strictObject({ 'org-slug': pathId }),
	),
	'appleApiCredentials.createAppleApiCredentials': z.lazy(() =>
		z.strictObject({
			'org-slug': pathId,
			body: z.strictObject({
				is_enterprise_account: z.boolean().optional(),
				issuer_id: stringId.optional(),
				key_id: stringId.optional(),
				name: z.string().optional(),
				private_key: z.string().optional(),
			}),
		}),
	),
	'appleApiCredentials.deleteAppleApiCredentials': z.lazy(() =>
		z.strictObject({ 'org-slug': pathId }),
	),
	'apps.listByOrganization': z.lazy(() =>
		z.strictObject({
			'org-slug': pathId,
			sort_by: z.enum(['last_build_at', 'created_at']).optional(),
			next: z.string().optional(),
			limit: z.number().int().optional(),
			title: z.string().optional(),
			project_type: z.string().optional(),
		}),
	),
	'organizations.updateOrganizationMachineType': z.lazy(() =>
		z.strictObject({
			'org-slug': pathId,
			body: z.strictObject({
				from_machine: z.string().optional(),
				to_machine: z.string().optional(),
			}),
		}),
	),
	'configuration.listOrganizationAvailableStacks': z.lazy(() =>
		z.strictObject({ 'org-slug': pathId }),
	),
	'googleServiceCredentials.listGoogleServiceCredentials': z.lazy(() =>
		z.strictObject({ 'org-slug': pathId }),
	),
	'googleServiceCredentials.createGoogleServiceCredentials': z.lazy(() =>
		z.strictObject({
			'org-slug': pathId,
			body: z.strictObject({
				credentials: z.string().optional(),
				name: z.string().optional(),
			}),
		}),
	),
	'googleServiceCredentials.deleteGoogleServiceCredentials': z.lazy(() =>
		z.strictObject({ 'org-slug': pathId }),
	),
	'organizations.listOrganizationGroup': z.lazy(() =>
		z.strictObject({ 'org-slug': pathId }),
	),
	'organizations.addGroup': z.lazy(() =>
		z.strictObject({
			'org-slug': pathId,
			body: z.strictObject({ name: z.string().optional() }),
		}),
	),
	'organizations.listMember': z.lazy(() =>
		z.strictObject({ 'org-slug': pathId }),
	),
	'organizations.addMember': z.lazy(() =>
		z.strictObject({
			'org-slug': pathId,
			body: z.strictObject({ email: z.string().optional() }),
		}),
	),
	'secrets.listOrganizationSecrets': z.lazy(() =>
		z.strictObject({ 'org-slug': pathId }),
	),
	'secrets.createOrganizationSecret': z.lazy(() =>
		z.strictObject({
			'org-slug': pathId,
			body: z.strictObject({
				expand_in_step_inputs: z.boolean().optional(),
				is_exposed_for_pull_requests: z.boolean().optional(),
				name: z.string(),
				scope: z.string().optional(),
				value: z.string(),
			}),
		}),
	),
	'secrets.deleteOrganizationSecret': z.lazy(() =>
		z.strictObject({ 'org-slug': pathId, 'secret-name': pathId }),
	),
	'secrets.updateOrganizationSecret': z.lazy(() =>
		z.strictObject({
			'org-slug': pathId,
			'secret-name': pathId,
			body: z.strictObject({
				expand_in_step_inputs: z.boolean().optional(),
				is_exposed_for_pull_requests: z.boolean().optional(),
				value: z.string().optional(),
			}),
		}),
	),
	'addons.listAddonByOrganization': z.lazy(() =>
		z.strictObject({ 'organization-slug': pathId }),
	),
	'pipelines.listAll': z.lazy(() =>
		z.strictObject({
			owner_slug: z.string().optional(),
			status: z.string().optional(),
			next: z.string().optional(),
			limit: z.number().int().optional(),
		}),
	),
	'configuration.searchSteps': z.lazy(() =>
		z.strictObject({
			query: z.string(),
			categories: z
				.array(
					z.enum([
						'build',
						'code-sign',
						'test',
						'deploy',
						'notification',
						'access-control',
						'artifact-info',
						'installer',
						'dependency',
						'utility',
					]),
				)
				.optional(),
			maintainers: z
				.array(z.enum(['bitrise', 'verified', 'community']))
				.optional(),
		}),
	),
	'configuration.getStepInputs': z.lazy(() =>
		z.strictObject({ step_ref: z.string() }),
	),
	'users.updateUserMachineType': z.lazy(() =>
		z.strictObject({
			'user-slug': pathId,
			body: z.strictObject({
				from_machine: z.string().optional(),
				to_machine: z.string().optional(),
			}),
		}),
	),
	'users.getUser': z.lazy(() => z.strictObject({ 'user-slug': pathId })),
	'addons.listAddonByUser': z.lazy(() =>
		z.strictObject({ 'user-slug': pathId }),
	),
	'apps.listByUser': z.lazy(() =>
		z.strictObject({
			'user-slug': pathId,
			sort_by: z.enum(['last_build_at', 'created_at']).optional(),
			next: z.string().optional(),
			limit: z.number().int().optional(),
			title: z.string().optional(),
			project_type: z.string().optional(),
		}),
	),
	'configuration.validate': z.lazy(() =>
		z.strictObject({
			app_slug: z.string().optional(),
			body: z.strictObject({ bitrise_yml: z.string() }),
		}),
	),
	'apps.editDetails': z.lazy(() =>
		z.strictObject({
			'app-slug': pathId,
			body: z
				.strictObject({
					title: z.string().optional(),
					default_branch: z.string().optional(),
				})
				.refine((v) => Boolean(v.title || v.default_branch)),
		}),
	),
	'apps.updateGitHubConnection': z.lazy(() =>
		z.strictObject({
			'app-slug': pathId,
			body: z.strictObject({ use_full_permission_set: z.boolean() }),
		}),
	),
	'apps.updateLinkedRepositories': z.lazy(() =>
		z.strictObject({
			'app-slug': pathId,
			body: z.strictObject({
				repositories: z.array(z.string()).optional(),
				unlimited_repo_access: z.boolean().optional(),
			}),
		}),
	),
	'cache.clear': z.lazy(() => z.strictObject({ 'app-slug': pathId })),
	'secrets.getOrganizationSecret': z.lazy(() =>
		z.strictObject({ 'org-slug': pathId, 'secret-name': pathId }),
	),
	'appleApiCredentials.listMine': z.lazy(() =>
		z.strictObject({ 'user-slug': pathId }),
	),
	'configuration.get': z.lazy(() => z.strictObject({ 'app-slug': pathId })),
	'builds.getConfig': z.lazy(() =>
		z.strictObject({ 'app-slug': pathId, 'build-slug': pathId }),
	),
	'artifacts.download': z.lazy(() =>
		z.strictObject({
			'app-slug': pathId,
			'build-slug': pathId,
			'artifact-slug': pathId,
		}),
	),
	'builds.downloadLog': z.lazy(() =>
		z.strictObject({ 'app-slug': pathId, 'build-slug': pathId }),
	),
	'webhooks.listDeliveries': z.lazy(() =>
		z.strictObject({
			'app-slug': pathId,
			'app-webhook-slug': pathId,
			next: z.string().optional(),
			limit: z.number().int().optional(),
		}),
	),
	'webhooks.getDelivery': z.lazy(() =>
		z.strictObject({
			'app-slug': pathId,
			'app-webhook-slug': pathId,
			'webhook-delivery-item-slug': pathId,
		}),
	),
};
const listedApp = z.looseObject({
	slug: z.string(),
	title: z.string().nullish(),
	project_id: identifier.nullish(),
	project_type: z.string().nullish(),
	status: numeric.nullish(),
	is_public: z.boolean().nullish(),
	repo_url: z.string().nullish(),
	repo_slug: z.string().nullish(),
	repo_owner: z.string().nullish(),
	provider: z.string().nullish(),
	owner: z
		.looseObject({
			name: z.string().nullish(),
			slug: z.string().nullish(),
			account_type: z.string().nullish(),
		})
		.nullish(),
});
const listedBuild = z.looseObject({
	slug: z.string(),
	status: numeric.nullish(),
	build_number: numeric.nullish(),
	branch: z.string().nullish(),
	commit_hash: z.string().nullish(),
	triggered_at: z.string().nullish(),
	finished_at: z.string().nullish(),
	triggered_workflow: z.string().nullish(),
	commit_message: z.string().nullish(),
});
export const bitriseEndpointOutputSchemas = {
	'apps.list': z.lazy(() =>
		z.looseObject({
			data: z.array(listedApp),
			paging: z
				.looseObject({
					next: z.string().nullish(),
					page_item_limit: numeric.nullish(),
					total_item_count: numeric.nullish(),
				})
				.nullish(),
		}),
	),
	'setup.create': z.lazy(() =>
		z.looseObject({ slug: z.string().nullish(), status: z.string().nullish() }),
	),
	'apps.get': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({
					avatar_url: z.string().nullish(),
					is_disabled: z.boolean().nullish(),
					is_github_checks_enabled: z.boolean().nullish(),
					is_public: z.boolean().nullish(),
					owner: z.looseObject({ name: z.string().nullish() }).nullish(),
					project_id: identifier.nullish(),
					project_type: z.string().nullish(),
					provider: z.string().nullish(),
					repo_owner: z.string().nullish(),
					repo_slug: z.string().nullish(),
					repo_url: z.string().nullish(),
					slug: z.string().nullish(),
					status: numeric.nullish(),
					title: z.string().nullish(),
				})
				.nullish(),
		}),
	),
	'apps.delete': z.lazy(() => z.looseObject({ msg: z.string().nullish() })),
	'apps.update': z.lazy(() => z.looseObject({ status: z.string().nullish() })),
	'addons.listAddonByApp': z.lazy(() =>
		z.looseObject({
			data: z.array(
				z.looseObject({
					title: z.string().nullish(),
					description: z.string().nullish(),
					id: identifier.nullish(),
				}),
			),
		}),
	),
	'keystores.list': z.lazy(() =>
		z.looseObject({
			data: z.array(
				z.looseObject({
					slug: z.string(),
					upload_file_name: z.string().nullish(),
					user_env_key: z.string().nullish(),
				}),
			),
			paging: z
				.looseObject({
					next: z.string().nullish(),
					page_item_limit: numeric.nullish(),
					total_item_count: numeric.nullish(),
				})
				.nullish(),
		}),
	),
	'keystores.delete': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({
					exposed_meta_datastore: z.record(z.string(), z.json()).nullish(),
					is_expose: z.boolean().nullish(),
					is_protected: z.boolean().nullish(),
					processed: z.boolean().nullish(),
					slug: z.string().nullish(),
					upload_file_name: z.string().nullish(),
					upload_file_size: numeric.nullish(),
					user_env_key: z.string().nullish(),
				})
				.nullish(),
		}),
	),
	'builds.listArchivedBuilds': z.lazy(() =>
		z.looseObject({
			data: z.array(listedBuild),
			paging: z
				.looseObject({
					next: z.string().nullish(),
					page_item_limit: numeric.nullish(),
					total_item_count: numeric.nullish(),
				})
				.nullish(),
		}),
	),
	'setup.createConfig': z.lazy(() => z.record(z.string(), z.json())),
	'setup.getBitriseYmlConfig': z.lazy(() =>
		z.looseObject({ location: z.string().nullish() }),
	),
	'setup.updateBitriseYmlConfig': z.lazy(() => z.null()),
	'apps.listBranch': z.lazy(() => z.looseObject({ data: z.array(z.string()) })),
	'certificates.list': z.lazy(() =>
		z.looseObject({
			data: z.array(
				z.looseObject({
					slug: z.string(),
					upload_file_name: z.string().nullish(),
					user_env_key: z.string().nullish(),
				}),
			),
			paging: z
				.looseObject({
					next: z.string().nullish(),
					page_item_limit: numeric.nullish(),
					total_item_count: numeric.nullish(),
				})
				.nullish(),
		}),
	),
	'certificates.delete': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({
					certificates: z.array(z.json()).nullish(),
					file_sha256: z.string().nullish(),
					is_expose: z.boolean().nullish(),
					is_protected: z.boolean().nullish(),
					processed: z.boolean().nullish(),
					slug: z.string().nullish(),
					upload_file_name: z.string().nullish(),
					upload_file_size: numeric.nullish(),
				})
				.nullish(),
		}),
	),
	'certificates.update': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({
					certificates: z.array(z.json()).nullish(),
					file_sha256: z.string().nullish(),
					is_expose: z.boolean().nullish(),
					is_protected: z.boolean().nullish(),
					processed: z.boolean().nullish(),
					slug: z.string().nullish(),
					upload_file_name: z.string().nullish(),
					upload_file_size: numeric.nullish(),
				})
				.nullish(),
		}),
	),
	'buildRequests.list': z.lazy(() =>
		z.looseObject({
			data: z.array(
				z.looseObject({
					slug: z.string().nullish(),
					created_at: z.string().nullish(),
				}),
			),
		}),
	),
	'buildRequests.update': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({
					build_params: z.record(z.string(), z.json()).nullish(),
					created_at: z.string().nullish(),
					pull_request_url: z.string().nullish(),
					slug: z.string().nullish(),
				})
				.nullish(),
		}),
	),
	'builds.listWorkflows': z.lazy(() =>
		z.looseObject({ data: z.array(z.string()) }),
	),
	'builds.list': z.lazy(() =>
		z.looseObject({
			data: z.array(listedBuild),
			paging: z
				.looseObject({
					next: z.string().nullish(),
					page_item_limit: numeric.nullish(),
					total_item_count: numeric.nullish(),
				})
				.nullish(),
		}),
	),
	'builds.trigger': z.lazy(() =>
		z
			.looseObject({
				build_number: numeric.nullish(),
				build_slug: z.string().nullish(),
				build_url: z.string().nullish(),
				message: z.string().nullish(),
				results: z
					.array(z.looseObject({ status: z.string().nullish() }))
					.nullish(),
				service: z.string().nullish(),
				slug: z.string().nullish(),
				status: z.string().nullish(),
				triggered_workflow: z.string().nullish(),
			})
			.refine((v) =>
				Boolean(
					v.build_slug ||
						v.slug ||
						v.results?.length ||
						v.status === 'ok' ||
						v.status === 'pending',
				),
			),
	),
	'builds.get': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({
					abort_reason: z.string().nullish(),
					branch: z.string().nullish(),
					build_number: numeric.nullish(),
					commit_hash: z.string().nullish(),
					commit_message: z.string().nullish(),
					commit_view_url: z.string().nullish(),
					credit_cost: numeric.nullish(),
					environment_prepare_finished_at: z.string().nullish(),
					finished_at: z.string().nullish(),
					is_on_hold: z.boolean().nullish(),
					is_processed: z.boolean().nullish(),
					is_status_sent: z.boolean().nullish(),
					log_format: z.string().nullish(),
					machine_type_id: identifier.nullish(),
					original_build_params: z.record(z.string(), z.json()).nullish(),
					pipeline_workflow_id: identifier.nullish(),
					pull_request_id: identifier.nullish(),
					pull_request_target_branch: z.string().nullish(),
					pull_request_view_url: z.string().nullish(),
					rebuildable: z.boolean().nullish(),
					slug: z.string().nullish(),
					stack_identifier: z.string().nullish(),
					started_on_worker_at: z.string().nullish(),
					status: numeric.nullish(),
					status_text: z.string().nullish(),
					tag: z.string().nullish(),
					triggered_at: z.string().nullish(),
					triggered_by: z.string().nullish(),
					triggered_workflow: z.string().nullish(),
					utility: z.boolean().nullish(),
				})
				.nullish(),
		}),
	),
	'builds.abort': z.lazy(() => z.looseObject({ status: z.string().nullish() })),
	'artifacts.list': z.lazy(() =>
		z.looseObject({
			data: z.array(
				z.looseObject({
					slug: z.string(),
					artifact_type: z.string().nullish(),
					title: z.string().nullish(),
					file_size_bytes: numeric.nullish(),
				}),
			),
			paging: z
				.looseObject({
					next: z.string().nullish(),
					page_item_limit: numeric.nullish(),
					total_item_count: numeric.nullish(),
				})
				.nullish(),
		}),
	),
	'artifacts.get': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({
					artifact_meta: z.record(z.string(), z.json()).nullish(),
					artifact_type: z.string().nullish(),
					file_size_bytes: numeric.nullish(),
					intermediate_file_info: z.record(z.string(), z.json()).nullish(),
					is_public_page_enabled: z.boolean().nullish(),
					public_install_page_url: z.string().nullish(),
					slug: z.string().nullish(),
					title: z.string().nullish(),
				})
				.nullish(),
		}),
	),
	'artifacts.delete': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({
					artifact_meta: z.record(z.string(), z.json()).nullish(),
					artifact_type: z.string().nullish(),
					file_size_bytes: numeric.nullish(),
					intermediate_file_info: z.record(z.string(), z.json()).nullish(),
					is_public_page_enabled: z.boolean().nullish(),
					public_install_page_url: z.string().nullish(),
					slug: z.string().nullish(),
					title: z.string().nullish(),
				})
				.nullish(),
		}),
	),
	'artifacts.update': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({
					artifact_meta: z.record(z.string(), z.json()).nullish(),
					artifact_type: z.string().nullish(),
					file_size_bytes: numeric.nullish(),
					intermediate_file_info: z.record(z.string(), z.json()).nullish(),
					is_public_page_enabled: z.boolean().nullish(),
					public_install_page_url: z.string().nullish(),
					slug: z.string().nullish(),
					title: z.string().nullish(),
				})
				.nullish(),
		}),
	),
	'builds.getLog': z.lazy(() =>
		z.looseObject({
			log_chunks: z.array(z.json()),
			is_archived: z.boolean().nullish(),
		}),
	),
	'builds.getLogSummary': z.lazy(() =>
		z.looseObject({
			agent_info: z.record(z.string(), z.json()).nullish(),
			cli_info: z
				.looseObject({
					bitrise_cli_version: z.string().nullish(),
					ci_mode: z.boolean().nullish(),
					debug_mode: z.boolean().nullish(),
					log_format_version: z.string().nullish(),
					no_output_timeout_mode: z.boolean().nullish(),
					pr_mode: z.boolean().nullish(),
					secret_envs_filtering_mode: z.boolean().nullish(),
					secret_filtering_mode: z.boolean().nullish(),
				})
				.nullish(),
			execution: z
				.looseObject({
					build_environment_setup: z
						.looseObject({ status: z.string().nullish() })
						.nullish(),
					step_bundles: z.record(z.string(), z.json()).nullish(),
					with_groups: z.record(z.string(), z.json()).nullish(),
					workflows: z.array(z.json()).nullish(),
				})
				.nullish(),
			has_build_environment_setup_logs: z.boolean().nullish(),
			is_log_archived: z.boolean().nullish(),
		}),
	),
	'builds.rebuild': z.lazy(() =>
		z
			.looseObject({
				build_number: numeric.nullish(),
				build_slug: z.string().nullish(),
				build_url: z.string().nullish(),
				message: z.string().nullish(),
				results: z
					.array(z.looseObject({ status: z.string().nullish() }))
					.nullish(),
				service: z.string().nullish(),
				slug: z.string().nullish(),
				status: z.string().nullish(),
				triggered_workflow: z.string().nullish(),
			})
			.refine((v) =>
				Boolean(
					v.build_slug ||
						v.slug ||
						v.results?.length ||
						v.status === 'ok' ||
						v.status === 'pending',
				),
			),
	),
	'builds.getTestCases': z.lazy(() =>
		z.looseObject({
			test_cases: z
				.array(
					z.looseObject({
						name: z.string().nullish(),
						status: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
	),
	'builds.getTestResults': z.lazy(() =>
		z.looseObject({
			test_suites: z
				.array(z.looseObject({ name: z.string().nullish() }))
				.nullish(),
		}),
	),
	'cache.list': z.lazy(() =>
		z.looseObject({
			data: z.array(
				z.looseObject({
					cache_key: z.string().nullish(),
					created_at: z.string().nullish(),
					id: identifier.nullish(),
				}),
			),
			paging: z
				.looseObject({
					next: z.string().nullish(),
					page_item_limit: numeric.nullish(),
					total_item_count: numeric.nullish(),
				})
				.nullish(),
		}),
	),
	'cache.deleteItem': z.lazy(() => z.null()),
	'apps.setChangeConnectionType': z.lazy(() => z.null()),
	'setup.finish': z.lazy(() =>
		z.looseObject({
			branch_name: z.string().nullish(),
			is_webhook_auto_reg_supported: z.boolean().nullish(),
			status: z.string().nullish(),
		}),
	),
	'files.list': z.lazy(() =>
		z.looseObject({
			data: z.array(
				z.looseObject({
					slug: z.string(),
					upload_file_name: z.string().nullish(),
					user_env_key: z.string().nullish(),
				}),
			),
			paging: z
				.looseObject({
					next: z.string().nullish(),
					page_item_limit: numeric.nullish(),
					total_item_count: numeric.nullish(),
				})
				.nullish(),
		}),
	),
	'files.delete': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({
					exposed_meta_datastore: z.record(z.string(), z.json()).nullish(),
					is_expose: z.boolean().nullish(),
					is_protected: z.boolean().nullish(),
					processed: z.boolean().nullish(),
					slug: z.string().nullish(),
					upload_file_name: z.string().nullish(),
					upload_file_size: numeric.nullish(),
					user_env_key: z.string().nullish(),
				})
				.nullish(),
		}),
	),
	'files.update': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({
					exposed_meta_datastore: z.record(z.string(), z.json()).nullish(),
					is_expose: z.boolean().nullish(),
					is_protected: z.boolean().nullish(),
					processed: z.boolean().nullish(),
					slug: z.string().nullish(),
					upload_file_name: z.string().nullish(),
					upload_file_size: numeric.nullish(),
					user_env_key: z.string().nullish(),
				})
				.nullish(),
		}),
	),
	'webhooks.list': z.lazy(() =>
		z.looseObject({
			data: z.array(
				z.looseObject({
					slug: z.string().nullish(),
					destinationHost: z.string().optional(),
					created_at: z.string().nullish(),
					updated_at: z.string().nullish(),
					url: z.string().nullish(),
				}),
			),
			paging: z
				.looseObject({
					next: z.string().nullish(),
					page_item_limit: numeric.nullish(),
					total_item_count: numeric.nullish(),
				})
				.nullish(),
		}),
	),
	'webhooks.create': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({
					created_at: z.string().nullish(),
					events: z.array(z.string()).nullish(),
					registered_by_addon: z.boolean().nullish(),
					slug: z.string().nullish(),
					updated_at: z.string().nullish(),
					url: z.string().nullish(),
				})
				.nullish(),
		}),
	),
	'webhooks.update': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({
					created_at: z.string().nullish(),
					events: z.array(z.string()).nullish(),
					registered_by_addon: z.boolean().nullish(),
					slug: z.string().nullish(),
					updated_at: z.string().nullish(),
					url: z.string().nullish(),
				})
				.nullish(),
		}),
	),
	'webhooks.delete': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({
					created_at: z.string().nullish(),
					events: z.array(z.string()).nullish(),
					registered_by_addon: z.boolean().nullish(),
					slug: z.string().nullish(),
					updated_at: z.string().nullish(),
					url: z.string().nullish(),
				})
				.nullish(),
		}),
	),
	'webhooks.redeliver': z.lazy(() =>
		z.looseObject({ message: z.string().nullish() }),
	),
	'pipelines.list': z.lazy(() =>
		z.looseObject({
			data: z.array(listedBuild),
			paging: z
				.looseObject({
					next: z.string().nullish(),
					page_item_limit: numeric.nullish(),
					total_item_count: numeric.nullish(),
				})
				.nullish(),
		}),
	),
	'pipelines.get': z.lazy(() =>
		z.looseObject({
			abort_reason: z.string().nullish(),
			app: z.looseObject({ slug: z.string().nullish() }).nullish(),
			attempts: z
				.array(
					z.looseObject({
						id: identifier.nullish(),
						status: z.string().nullish(),
					}),
				)
				.nullish(),
			credit_cost: z.json().nullish(),
			current_attempt_id: identifier.nullish(),
			finished_at: z.string().nullish(),
			id: identifier.nullish(),
			name: z.string().nullish(),
			number_in_app_scope: numeric.nullish(),
			put_on_hold_at: z.json().nullish(),
			rebuildable: z.boolean().nullish(),
			stages: z
				.array(
					z.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
					}),
				)
				.nullish(),
			started_at: z.string().nullish(),
			status: z.string().nullish(),
			trigger_params: z
				.looseObject({
					branch: z.string().nullish(),
					branch_dest: z.string().nullish(),
					branch_dest_repo_owner: z.string().nullish(),
					branch_repo_owner: z.string().nullish(),
					commit_hash: z.string().nullish(),
					commit_message: z.string().nullish(),
					commit_messages: z.array(z.string()).nullish(),
					commit_paths: z.array(z.json()).nullish(),
					environments: z.array(z.json()).nullish(),
					pull_request_author: z.string().nullish(),
					pull_request_head_branch: z.string().nullish(),
					pull_request_id: identifier.nullish(),
					pull_request_merge_branch: z.string().nullish(),
					pull_request_repository_url: z.string().nullish(),
					pull_request_unverified_merge_branch: z.string().nullish(),
					tag: z.string().nullish(),
				})
				.nullish(),
			triggered_at: z.string().nullish(),
			triggered_by: z.string().nullish(),
			type: z.string().nullish(),
			workflows: z
				.array(
					z.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
						status: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
	),
	'pipelines.abort': z.lazy(() => z.null()),
	'pipelines.rebuild': z.lazy(() => z.null()),
	'profiles.list': z.lazy(() =>
		z.looseObject({
			data: z.array(
				z.looseObject({
					slug: z.string(),
					upload_file_name: z.string().nullish(),
					user_env_key: z.string().nullish(),
					uuid: z.string().nullish(),
				}),
			),
			paging: z
				.looseObject({
					next: z.string().nullish(),
					page_item_limit: numeric.nullish(),
					total_item_count: numeric.nullish(),
				})
				.nullish(),
		}),
	),
	'profiles.delete': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({
					expiry_date: z.string().nullish(),
					file_sha256: z.string().nullish(),
					is_expose: z.boolean().nullish(),
					is_protected: z.boolean().nullish(),
					processed: z.boolean().nullish(),
					slug: z.string().nullish(),
					upload_file_name: z.string().nullish(),
					upload_file_size: numeric.nullish(),
					uuid: z.string().nullish(),
				})
				.nullish(),
		}),
	),
	'profiles.update': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({
					expiry_date: z.string().nullish(),
					file_sha256: z.string().nullish(),
					is_expose: z.boolean().nullish(),
					is_protected: z.boolean().nullish(),
					processed: z.boolean().nullish(),
					slug: z.string().nullish(),
					upload_file_name: z.string().nullish(),
					upload_file_size: numeric.nullish(),
					uuid: z.string().nullish(),
				})
				.nullish(),
		}),
	),
	'quarantine.list': z.lazy(() =>
		z.looseObject({
			quarantined_tests: z
				.array(z.looseObject({ id: identifier.nullish() }))
				.nullish(),
		}),
	),
	'quarantine.create': z.lazy(() =>
		z.looseObject({
			class_name: z.string().nullish(),
			comment: z.string().nullish(),
			filters: z
				.looseObject({
					branches: z.array(z.string()).nullish(),
					targets: z.array(z.string()).nullish(),
				})
				.nullish(),
			id: identifier.nullish(),
			quarantined_at: z.string().nullish(),
			quarantined_by: z.string().nullish(),
			quarantined_from: z
				.looseObject({
					number: numeric.nullish(),
					slug: z.string().nullish(),
					source: z.string().nullish(),
				})
				.nullish(),
			test_case_identifier: z.string().nullish(),
			test_case_name: z.string().nullish(),
			test_suite_name: z.array(z.string()).nullish(),
		}),
	),
	'quarantine.get': z.lazy(() =>
		z.looseObject({
			class_name: z.string().nullish(),
			comment: z.string().nullish(),
			filters: z
				.looseObject({
					branches: z.array(z.string()).nullish(),
					targets: z.array(z.string()).nullish(),
				})
				.nullish(),
			id: identifier.nullish(),
			quarantined_at: z.string().nullish(),
			quarantined_by: z.string().nullish(),
			quarantined_from: z
				.looseObject({
					number: numeric.nullish(),
					slug: z.string().nullish(),
					source: z.string().nullish(),
				})
				.nullish(),
			test_case_identifier: z.string().nullish(),
			test_case_name: z.string().nullish(),
			test_suite_name: z.array(z.string()).nullish(),
		}),
	),
	'quarantine.delete': z.lazy(() => z.null()),
	'quarantine.update': z.lazy(() =>
		z.looseObject({
			class_name: z.string().nullish(),
			comment: z.string().nullish(),
			filters: z
				.looseObject({
					branches: z.array(z.string()).nullish(),
					targets: z.array(z.string()).nullish(),
				})
				.nullish(),
			id: identifier.nullish(),
			quarantined_at: z.string().nullish(),
			quarantined_by: z.string().nullish(),
			quarantined_from: z
				.looseObject({
					number: numeric.nullish(),
					slug: z.string().nullish(),
					source: z.string().nullish(),
				})
				.nullish(),
			test_case_identifier: z.string().nullish(),
			test_case_name: z.string().nullish(),
			test_suite_name: z.array(z.string()).nullish(),
		}),
	),
	'setup.createSshKey': z.lazy(() =>
		z.looseObject({ status: z.string().nullish() }),
	),
	'setup.createWebhook': z.lazy(() =>
		z.looseObject({ status: z.string().nullish() }),
	),
	'apps.removeRepositoryAuthorization': z.lazy(() => z.null()),
	'apps.queryRoles': z.lazy(() =>
		z.looseObject({ groups: z.array(z.string()).nullish() }),
	),
	'apps.updateRoles': z.lazy(() =>
		z.looseObject({ groups: z.array(z.string()).nullish() }),
	),
	'secrets.list': z.lazy(() =>
		z.looseObject({
			secrets: z.array(
				z.looseObject({ id: identifier.nullish(), name: z.string().nullish() }),
			),
		}),
	),
	'secrets.create': z.lazy(() =>
		z.looseObject({
			expand_in_step_inputs: z.boolean().nullish(),
			id: identifier.nullish(),
			is_exposed_for_pull_requests: z.boolean().nullish(),
			is_protected: z.boolean().nullish(),
			name: z.string().nullish(),
			scope: z.string().nullish(),
		}),
	),
	'secrets.get': z.lazy(() =>
		z.looseObject({
			expand_in_step_inputs: z.boolean().nullish(),
			id: identifier.nullish(),
			is_exposed_for_pull_requests: z.boolean().nullish(),
			is_protected: z.boolean().nullish(),
			name: z.string().nullish(),
			scope: z.string().nullish(),
		}),
	),
	'secrets.delete': z.lazy(() => z.null()),
	'secrets.update': z.lazy(() =>
		z.looseObject({
			expand_in_step_inputs: z.boolean().nullish(),
			id: identifier.nullish(),
			is_exposed_for_pull_requests: z.boolean().nullish(),
			is_protected: z.boolean().nullish(),
			name: z.string().nullish(),
			scope: z.string().nullish(),
		}),
	),
	'apps.removeServiceCredentialUser': z.lazy(() => z.null()),
	'testDevices.listTestDevice': z.lazy(() =>
		z.looseObject({ data: z.array(z.looseObject({})) }),
	),
	'apps.updateNotifications': z.lazy(() =>
		z.looseObject({ msg: z.string().nullish() }),
	),
	'configuration.listAvailableStacks': z.lazy(() =>
		z.record(z.string(), z.json()),
	),
	'builds.listAll': z.lazy(() =>
		z.looseObject({
			data: z.array(listedBuild),
			paging: z
				.looseObject({
					next: z.string().nullish(),
					page_item_limit: numeric.nullish(),
					total_item_count: numeric.nullish(),
				})
				.nullish(),
		}),
	),
	// Swagger specifies JSON but leaves the fields of the failed-build analysis open.
	'builds.getAiSummary': z.lazy(() =>
		z.union([
			z.string().min(1),
			z.looseObject({
				summary: z.string().nullish(),
				data: z.json().optional(),
			}),
		]),
	),
	'groups.addGroupMember': z.lazy(() => z.null()),
	'users.getProfile': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({
					avatar_url: z.string().nullish(),
					created_at: z.string().nullish(),
					data_id: identifier.nullish(),
					email: z.string().nullish(),
					has_used_organization_trial: z.boolean().nullish(),
					payment_processor: z.string().nullish(),
					slug: z.string().nullish(),
					unconfirmed_email: z.string().nullish(),
					username: z.string().nullish(),
				})
				.nullish(),
		}),
	),
	'activity.listActivity': z.lazy(() =>
		z.looseObject({
			data: z.array(
				z.looseObject({
					slug: z.string().nullish(),
					title: z.string().nullish(),
					created_at: z.string().nullish(),
					description: z.string().nullish(),
				}),
			),
			paging: z
				.looseObject({
					next: z.string().nullish(),
					page_item_limit: numeric.nullish(),
					total_item_count: numeric.nullish(),
				})
				.nullish(),
		}),
	),
	'organizations.list': z.lazy(() =>
		z.looseObject({
			data: z.array(
				z.looseObject({ slug: z.string(), name: z.string().nullish() }),
			),
		}),
	),
	'organizations.get': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({
					avatar_icon_url: z.string().nullish(),
					concurrency_count: numeric.nullish(),
					name: z.string().nullish(),
					owners: z.array(z.json()).nullish(),
					slug: z.string().nullish(),
				})
				.nullish(),
		}),
	),
	'appleApiCredentials.listAppleApiCredentials': z.lazy(() =>
		z.looseObject({
			data: z.array(
				z.looseObject({
					slug: z.string().nullish(),
					created_at: z.string().nullish(),
					name: z.string().nullish(),
					updated_at: z.string().nullish(),
				}),
			),
		}),
	),
	'appleApiCredentials.createAppleApiCredentials': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({
					created_at: z.string().nullish(),
					is_enterprise_account: z.boolean().nullish(),
					issuer_id: identifier.nullish(),
					key_id: identifier.nullish(),
					name: z.string().nullish(),
					slug: z.string().nullish(),
				})
				.nullish(),
		}),
	),
	'appleApiCredentials.deleteAppleApiCredentials': z.lazy(() => z.null()),
	'apps.listByOrganization': z.lazy(() =>
		z.looseObject({
			data: z.array(listedApp),
			paging: z
				.looseObject({
					next: z.string().nullish(),
					page_item_limit: numeric.nullish(),
					total_item_count: numeric.nullish(),
				})
				.nullish(),
		}),
	),
	'organizations.updateOrganizationMachineType': z.lazy(() =>
		z.looseObject({
			errors: z.array(z.looseObject({})).nullish(),
			message: z.string().nullish(),
			migrated_apps: z.array(z.string()).nullish(),
		}),
	),
	'configuration.listOrganizationAvailableStacks': z.lazy(() =>
		z.record(z.string(), z.json()),
	),
	'googleServiceCredentials.listGoogleServiceCredentials': z.lazy(() =>
		z.looseObject({
			data: z.array(
				z.looseObject({
					slug: z.string().nullish(),
					created_at: z.string().nullish(),
					name: z.string().nullish(),
					updated_at: z.string().nullish(),
				}),
			),
		}),
	),
	'googleServiceCredentials.createGoogleServiceCredentials': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({
					created_at: z.string().nullish(),
					id: identifier.nullish(),
					name: z.string().nullish(),
				})
				.nullish(),
		}),
	),
	'googleServiceCredentials.deleteGoogleServiceCredentials': z.lazy(() =>
		z.null(),
	),
	'organizations.listOrganizationGroup': z.lazy(() =>
		z.array(
			z.looseObject({ name: z.string().nullish(), slug: z.string().nullish() }),
		),
	),
	'organizations.addGroup': z.lazy(() =>
		z.looseObject({ name: z.string().nullish(), slug: z.string().nullish() }),
	),
	'organizations.listMember': z.lazy(() =>
		z.array(
			z.looseObject({
				email: z.string().nullish(),
				slug: z.string().nullish(),
				username: z.string().nullish(),
			}),
		),
	),
	'organizations.addMember': z.lazy(() =>
		z.looseObject({
			email: z.string().nullish(),
			slug: z.string().nullish(),
			username: z.string().nullish(),
		}),
	),
	'secrets.listOrganizationSecrets': z.lazy(() =>
		z.looseObject({
			secrets: z.array(
				z.looseObject({ id: identifier.nullish(), name: z.string().nullish() }),
			),
		}),
	),
	'secrets.createOrganizationSecret': z.lazy(() =>
		z.looseObject({
			expand_in_step_inputs: z.boolean().nullish(),
			id: identifier.nullish(),
			is_exposed_for_pull_requests: z.boolean().nullish(),
			is_protected: z.boolean().nullish(),
			name: z.string().nullish(),
			scope: z.string().nullish(),
		}),
	),
	'secrets.deleteOrganizationSecret': z.lazy(() => z.null()),
	'secrets.updateOrganizationSecret': z.lazy(() =>
		z.looseObject({
			expand_in_step_inputs: z.boolean().nullish(),
			id: identifier.nullish(),
			is_exposed_for_pull_requests: z.boolean().nullish(),
			is_protected: z.boolean().nullish(),
			name: z.string().nullish(),
			scope: z.string().nullish(),
		}),
	),
	'addons.listAddonByOrganization': z.lazy(() =>
		z.looseObject({
			data: z.array(
				z.looseObject({
					title: z.string().nullish(),
					id: identifier.nullish(),
				}),
			),
		}),
	),
	'pipelines.listAll': z.lazy(() =>
		z.looseObject({
			data: z.array(listedBuild),
			paging: z
				.looseObject({
					next: z.string().nullish(),
					page_item_limit: numeric.nullish(),
					total_item_count: numeric.nullish(),
				})
				.nullish(),
		}),
	),
	'configuration.searchSteps': z.lazy(() =>
		z.array(
			z.looseObject({
				description: z.string().nullish(),
				id: identifier.nullish(),
				inputs: z.array(z.json()).nullish(),
				is_deprecated: z.boolean().nullish(),
				is_latest: z.boolean().nullish(),
				latest_version_number: z.string().nullish(),
				maintainer: z.string().nullish(),
				outputs: z.array(z.json()).nullish(),
				step_ref: z.string().nullish(),
				summary: z.string().nullish(),
				title: z.string().nullish(),
				version: z.string().nullish(),
			}),
		),
	),
	'configuration.getStepInputs': z.lazy(() =>
		z.array(
			z.looseObject({
				default_value: z.string().nullish(),
				description: z.string().nullish(),
				is_required: z.boolean().nullish(),
				is_sensitive: z.boolean().nullish(),
				name: z.string().nullish(),
				summary: z.string().nullish(),
				title: z.string().nullish(),
				value_options: z.array(z.string()).nullish(),
			}),
		),
	),
	'users.updateUserMachineType': z.lazy(() =>
		z.looseObject({
			errors: z.array(z.looseObject({})).nullish(),
			message: z.string().nullish(),
			migrated_apps: z.array(z.string()).nullish(),
		}),
	),
	'users.getUser': z.lazy(() =>
		z.looseObject({
			data: z
				.looseObject({
					avatar_url: z.string().nullish(),
					created_at: z.string().nullish(),
					data_id: identifier.nullish(),
					email: z.string().nullish(),
					has_used_organization_trial: z.boolean().nullish(),
					payment_processor: z.string().nullish(),
					slug: z.string().nullish(),
					unconfirmed_email: z.string().nullish(),
					username: z.string().nullish(),
				})
				.nullish(),
		}),
	),
	'addons.listAddonByUser': z.lazy(() =>
		z.looseObject({
			data: z.array(
				z.looseObject({
					title: z.string().nullish(),
					id: identifier.nullish(),
				}),
			),
		}),
	),
	'apps.listByUser': z.lazy(() =>
		z.looseObject({
			data: z.array(listedApp),
			paging: z
				.looseObject({
					next: z.string().nullish(),
					page_item_limit: numeric.nullish(),
					total_item_count: numeric.nullish(),
				})
				.nullish(),
		}),
	),
	'configuration.validate': z.lazy(() =>
		z.looseObject({
			errors: z.array(z.string()).nullish(),
			warnings: z.array(z.string()).nullish(),
			message: z.string().optional(),
		}),
	),
	'apps.editDetails': z.lazy(() =>
		z.looseObject({ status: z.string().nullish() }),
	),
	'apps.updateGitHubConnection': z.lazy(() => z.null()),
	'apps.updateLinkedRepositories': z.lazy(() => z.null()),
	'cache.clear': z.lazy(() => z.null()),
	'secrets.getOrganizationSecret': z.lazy(() =>
		z.looseObject({
			expand_in_step_inputs: z.boolean().nullish(),
			id: identifier.nullish(),
			is_exposed_for_pull_requests: z.boolean().nullish(),
			is_protected: z.boolean().nullish(),
			name: z.string().nullish(),
			scope: z.string().nullish(),
		}),
	),
	'appleApiCredentials.listMine': z.lazy(() =>
		z.looseObject({
			data: z.array(
				z.looseObject({
					slug: z.string().nullish(),
					created_at: z.string().nullish(),
					name: z.string().nullish(),
					updated_at: z.string().nullish(),
				}),
			),
		}),
	),
	'configuration.get': z.lazy(() => z.string()),
	'builds.getConfig': z.lazy(() => z.string()),
	'artifacts.download': z.lazy(() => FileOutputSchema),
	'builds.downloadLog': z.lazy(() => FileOutputSchema),
	'webhooks.listDeliveries': z.lazy(() =>
		z.looseObject({
			data: z.union([
				z.looseObject({
					slug: z.string().nullish(),
					response_http_status: numeric.nullish(),
					created_at: z.string().nullish(),
				}),
				z.array(
					z.looseObject({
						slug: z.string().nullish(),
						response_http_status: numeric.nullish(),
						created_at: z.string().nullish(),
					}),
				),
			]),
			paging: z.looseObject({ next: z.string().nullish() }).optional(),
		}),
	),
	'webhooks.getDelivery': z.lazy(() =>
		z.looseObject({
			slug: z.string().nullish(),
			response_http_status: numeric.nullish(),
			created_at: z.string().nullish(),
		}),
	),
};
