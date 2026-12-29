// Contracts from https://docs.semgrep.dev/api-reference/v1/
import { z } from 'zod';

const pathId = z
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

const identifier = z.union([pathId, z.number().int().nonnegative()]);
const repositoryPath = z
	.string()
	.trim()
	.max(512)
	.refine((v) => v.split('/').every((part) => pathId.safeParse(part).success));

export const semgrepEndpointInputSchemas = {
	'deployments.list': z.strictObject({}),
	'projects.get': z.strictObject({
		deploymentSlug: pathId,
		projectName: repositoryPath,
	}),
	'projects.list': z.strictObject({
		deploymentSlug: pathId,
		page: z.number().optional(),
		page_size: z.number().optional(),
	}),
	'scans.search': z.strictObject({
		deploymentId: identifier,
		body: z.strictObject({
			branch: z.string().min(1).optional(),
			cursor: z.string().min(1).optional(),
			is_full_scan: z.number().int().optional(),
			is_partial_scan: z.boolean().optional(),
			limit: z.number().int().optional(),
			products: z
				.array(
					z.enum([
						'PRODUCT_SAST',
						'PRODUCT_SCA',
						'PRODUCT_SECRETS',
						'PRODUCT_AI_SAST',
					]),
				)
				.optional(),
			repository_id: identifier.optional(),
			since: z.string().min(1).optional(),
			statuses: z
				.union([
					z.enum([
						'SCAN_STATUS_RUNNING',
						'SCAN_STATUS_COMPLETED',
						'SCAN_STATUS_PENDING',
						'SCAN_STATUS_CANCELLED',
						'SCAN_STATUS_ERROR',
						'SCAN_STATUS_NEVER_FINISHED',
						'SCAN_STATUS_SKIPPED',
					]),
					z.array(
						z.enum([
							'SCAN_STATUS_RUNNING',
							'SCAN_STATUS_COMPLETED',
							'SCAN_STATUS_PENDING',
							'SCAN_STATUS_CANCELLED',
							'SCAN_STATUS_ERROR',
							'SCAN_STATUS_NEVER_FINISHED',
							'SCAN_STATUS_SKIPPED',
						]),
					),
				])
				.optional(),
			total_time: z
				.strictObject({
					max: z.number().optional(),
					min: z.number().optional(),
				})
				.optional(),
		}),
	}),
	'supplyChain.listDependencies': z.strictObject({
		deploymentId: identifier,
		body: z.strictObject({
			cursor: z.string().min(1).optional(),
			dependencyFilter: z
				.strictObject({
					ecosystem: z
						.array(
							z.enum([
								'no_package_manager',
								'npm',
								'pypi',
								'gomod',
								'cargo',
								'maven',
								'gem',
								'composer',
								'nuget',
								'pub',
								'swiftpm',
								'hex',
								'cocoapods',
								'mix',
								'opam',
							]),
						)
						.optional(),
					includeArchived: z.boolean().optional(),
					isPinned: z.boolean().optional(),
					license: z.array(z.string().min(1)).optional(),
					licensePolicySettings: z
						.array(
							z.enum([
								'LICENSE_POLICY_SETTING_ALLOW',
								'LICENSE_POLICY_SETTING_COMMENT',
								'LICENSE_POLICY_SETTING_BLOCK',
							]),
						)
						.optional(),
					lockfilePath: z.string().min(1).optional(),
					name: z.string().min(1).optional(),
					packageFilters: z
						.array(
							z.strictObject({
								exactNameMatch: z.boolean().optional(),
								exactVersion: z.string().min(1).optional(),
								name: z.string().min(1).optional(),
								versionLowerBound: z.string().min(1).optional(),
								versionUpperBound: z.string().min(1).optional(),
							}),
						)
						.optional(),
					repositoryId: z.array(z.number().int()).optional(),
					transitivity: z
						.array(z.enum(['UNKNOWN_TRANSITIVITY', 'TRANSITIVE', 'DIRECT']))
						.optional(),
					version: z.string().min(1).optional(),
				})
				.optional(),
			pageSize: z.number().int().min(1.0).max(10000.0).optional(),
		}),
	}),
	'supplyChain.listLockfiles': z.strictObject({
		deploymentId: identifier,
		repositoryId: identifier,
		body: z.strictObject({
			cursor: z.string().min(1).optional(),
			dependencyFilter: z
				.strictObject({
					ecosystem: z
						.array(
							z.enum([
								'no_package_manager',
								'npm',
								'pypi',
								'gomod',
								'cargo',
								'maven',
								'gem',
								'composer',
								'nuget',
								'pub',
								'swiftpm',
								'hex',
								'cocoapods',
								'mix',
								'opam',
							]),
						)
						.optional(),
					includeArchived: z.boolean().optional(),
					isPinned: z.boolean().optional(),
					license: z.array(z.string().min(1)).optional(),
					licensePolicySettings: z
						.array(
							z.enum([
								'LICENSE_POLICY_SETTING_ALLOW',
								'LICENSE_POLICY_SETTING_COMMENT',
								'LICENSE_POLICY_SETTING_BLOCK',
							]),
						)
						.optional(),
					lockfilePath: z.string().min(1).optional(),
					name: z.string().min(1).optional(),
					packageFilters: z
						.array(
							z.strictObject({
								exactNameMatch: z.boolean().optional(),
								exactVersion: z.string().min(1).optional(),
								name: z.string().min(1).optional(),
								versionLowerBound: z.string().min(1).optional(),
								versionUpperBound: z.string().min(1).optional(),
							}),
						)
						.optional(),
					repositoryId: z.array(z.number().int()).optional(),
					transitivity: z
						.array(z.enum(['UNKNOWN_TRANSITIVITY', 'TRANSITIVE', 'DIRECT']))
						.optional(),
					version: z.string().min(1).optional(),
				})
				.optional(),
			pageSize: z.number().int().min(1.0).max(100.0).optional(),
		}),
	}),
	'supplyChain.listRepositories': z.strictObject({
		deploymentId: identifier,
		body: z.strictObject({
			cursor: z.union([z.string(), z.number()]).optional(),
			dependencyFilter: z
				.strictObject({
					ecosystem: z
						.array(
							z.enum([
								'no_package_manager',
								'npm',
								'pypi',
								'gomod',
								'cargo',
								'maven',
								'gem',
								'composer',
								'nuget',
								'pub',
								'swiftpm',
								'hex',
								'cocoapods',
								'mix',
								'opam',
							]),
						)
						.optional(),
					includeArchived: z.boolean().optional(),
					isPinned: z.boolean().optional(),
					license: z.array(z.string().min(1)).optional(),
					licensePolicySettings: z
						.array(
							z.enum([
								'LICENSE_POLICY_SETTING_ALLOW',
								'LICENSE_POLICY_SETTING_COMMENT',
								'LICENSE_POLICY_SETTING_BLOCK',
							]),
						)
						.optional(),
					lockfilePath: z.string().min(1).optional(),
					name: z.string().min(1).optional(),
					packageFilters: z
						.array(
							z.strictObject({
								exactNameMatch: z.boolean().optional(),
								exactVersion: z.string().min(1).optional(),
								name: z.string().min(1).optional(),
								versionLowerBound: z.string().min(1).optional(),
								versionUpperBound: z.string().min(1).optional(),
							}),
						)
						.optional(),
					repositoryId: z.array(z.number().int()).optional(),
					transitivity: z
						.array(z.enum(['UNKNOWN_TRANSITIVITY', 'TRANSITIVE', 'DIRECT']))
						.optional(),
					version: z.string().min(1).optional(),
				})
				.optional(),
			pageSize: z.number().min(1.0).max(100.0).optional(),
		}),
	}),
	'teams.checkRbacStatus': z.strictObject({ deploymentId: identifier }),
	'teams.get': z.strictObject({ deploymentId: identifier, teamId: identifier }),
	'teams.listUsers': z.strictObject({
		deploymentId: identifier,
		teamId: identifier,
		limit: z.number().int().optional(),
		cursor: z.string().min(1).optional(),
	}),
	'teams.listRepos': z.strictObject({
		deploymentId: identifier,
		teamId: identifier,
		limit: z.number().int().optional(),
		cursor: z.string().min(1).optional(),
	}),
	'findings.list': z.strictObject({
		deploymentSlug: pathId,
		issue_type: z.enum(['sast', 'sca', 'ai_sast']).optional(),
		since: z.number().optional(),
		page: z.number().int().optional(),
		dedup: z.boolean().optional(),
		page_size: z.number().int().min(100.0).max(3000.0).optional(),
		repos: z.array(z.string().min(1)).optional(),
		repository_ids: z.array(z.number().int()).optional(),
		status: z
			.enum([
				'open',
				'fixed',
				'ignored',
				'reviewing',
				'fixing',
				'provisionally_ignored',
			])
			.optional(),
		triage_reasons: z
			.array(
				z.enum([
					'acceptable_risk',
					'false_positive',
					'no_time',
					'no_triage_reason',
					'duplicate',
				]),
			)
			.optional(),
		severities: z
			.array(z.enum(['low', 'medium', 'high', 'critical']))
			.optional(),
		ref: z.string().min(1).optional(),
		policies: z.array(z.string().min(1)).optional(),
		rules: z.array(z.string().min(1)).optional(),
		categories: z.array(z.string().min(1)).optional(),
		confidence: z.enum(['low', 'medium', 'high']).optional(),
		autotriage_verdict: z.enum(['true_positive', 'false_positive']).optional(),
		component_tags: z.array(z.string().min(1)).optional(),
		exposures: z
			.array(
				z.enum([
					'reachable',
					'always_reachable',
					'conditionally_reachable',
					'unpinned_dependency',
					'unreachable',
					'unknown',
				]),
			)
			.optional(),
		transitivities: z
			.array(z.enum(['direct', 'transitive', 'unknown']))
			.optional(),
		is_malicious: z.boolean().optional(),
		click_to_fix_pr_state: z.array(z.enum(['open', 'merged'])).optional(),
	}),
	'projects.addTags': z.strictObject({
		deploymentSlug: pathId,
		projectName: repositoryPath,
		body: z.strictObject({ tags: z.array(z.string().min(1)).optional() }),
	}),
	'projects.deleteTags': z.strictObject({
		deploymentSlug: pathId,
		projectName: repositoryPath,
		tags: z.array(z.string().min(1)).optional(),
	}),
	'projects.delete': z.strictObject({
		deploymentSlug: pathId,
		projectName: repositoryPath,
	}),
	'projects.update': z.strictObject({
		deploymentSlug: pathId,
		projectName: repositoryPath,
		body: z.strictObject({
			primary_branch: z.string().min(1).optional(),
			tags: z.union([z.string().min(1), z.array(z.string().min(1))]).optional(),
		}),
	}),
	'projects.toggleManagedScan': z.strictObject({
		deploymentSlug: pathId,
		projectName: repositoryPath,
		body: z.strictObject({
			diff_scan: z.strictObject({ enabled: z.boolean().optional() }).optional(),
			full_scan: z.strictObject({ enabled: z.boolean().optional() }).optional(),
		}),
	}),
	'secrets.list': z.strictObject({
		deploymentId: identifier,
		cursor: z.string().min(1).optional(),
		limit: z.number().int().optional(),
		since: z.string().min(1).optional(),
		validationState: z
			.array(
				z.enum([
					'VALIDATION_STATE_UNSPECIFIED',
					'VALIDATION_STATE_CONFIRMED_VALID',
					'VALIDATION_STATE_CONFIRMED_INVALID',
					'VALIDATION_STATE_VALIDATION_ERROR',
					'VALIDATION_STATE_NO_VALIDATOR',
				]),
			)
			.optional(),
		status: z
			.enum([
				'FINDING_STATUS_UNSPECIFIED',
				'FINDING_STATUS_OPEN',
				'FINDING_STATUS_IGNORED',
				'FINDING_STATUS_FIXED',
				'FINDING_STATUS_REMOVED',
				'FINDING_STATUS_UNKNOWN',
				'FINDING_STATUS_PROVISIONALLY_IGNORED',
			])
			.optional(),
		severity: z
			.array(
				z.enum([
					'SEVERITY_UNSPECIFIED',
					'SEVERITY_HIGH',
					'SEVERITY_MEDIUM',
					'SEVERITY_LOW',
					'SEVERITY_CRITICAL',
				]),
			)
			.optional(),
		repo: z.array(z.string().min(1)).optional(),
	}),
	'supplyChain.createSbomExport': z.strictObject({
		deploymentId: identifier,
		body: z.strictObject({
			formatVersion: z
				.strictObject({
					cyclonedxVersion: z
						.enum([
							'SBOM_CYCLONE_DX_VERSION_V1_4',
							'SBOM_CYCLONE_DX_VERSION_V1_5',
							'SBOM_CYCLONE_DX_VERSION_V1_6',
							'SBOM_CYCLONE_DX_VERSION_V1_7',
						])
						.optional(),
					format: z
						.enum(['SBOM_FORMAT_CYCLONEDX', 'SBOM_FORMAT_SPDX'])
						.optional(),
					spdxVersion: z.enum(['SBOM_SPDX_VERSION_V2_3']).optional(),
				})
				.optional(),
			metadataComponentType: z
				.enum([
					'SBOM_METADATA_COMPONENT_TYPE_CYCLONE_DX_V15_APPLICATION',
					'SBOM_METADATA_COMPONENT_TYPE_CYCLONE_DX_V15_FRAMEWORK',
					'SBOM_METADATA_COMPONENT_TYPE_CYCLONE_DX_V15_LIBRARY',
					'SBOM_METADATA_COMPONENT_TYPE_CYCLONE_DX_V15_CONTAINER',
					'SBOM_METADATA_COMPONENT_TYPE_CYCLONE_DX_V15_PLATFORM',
					'SBOM_METADATA_COMPONENT_TYPE_CYCLONE_DX_V15_OPERATING_SYSTEM',
					'SBOM_METADATA_COMPONENT_TYPE_CYCLONE_DX_V15_DEVICE',
					'SBOM_METADATA_COMPONENT_TYPE_CYCLONE_DX_V15_DEVICE_DRIVER',
					'SBOM_METADATA_COMPONENT_TYPE_CYCLONE_DX_V15_FIRMWARE',
					'SBOM_METADATA_COMPONENT_TYPE_CYCLONE_DX_V15_FILE',
					'SBOM_METADATA_COMPONENT_TYPE_CYCLONE_DX_V15_MACHINE_LEARNING_MODEL',
					'SBOM_METADATA_COMPONENT_TYPE_CYCLONE_DX_V15_DATA',
				])
				.optional(),
			metadataSupplier: z
				.strictObject({
					contact: z
						.strictObject({
							email: z.string().min(1).optional(),
							name: z.string().min(1).optional(),
							phone: z.string().min(1).optional(),
						})
						.optional(),
					name: z.string().min(1).optional(),
					url: z.string().min(1).optional(),
				})
				.optional(),
			ref: z.string().min(1).optional(),
			repositoryId: identifier.optional(),
			sbomOutputFormat: z
				.enum(['SBOM_OUTPUT_FORMAT_JSON', 'SBOM_OUTPUT_FORMAT_XML'])
				.optional(),
			spdxPrimaryPackagePurpose: z
				.enum([
					'SBOM_SPDX_PACKAGE_PURPOSE_OTHER',
					'SBOM_SPDX_PACKAGE_PURPOSE_INSTALL',
					'SBOM_SPDX_PACKAGE_PURPOSE_ARCHIVE',
					'SBOM_SPDX_PACKAGE_PURPOSE_FIRMWARE',
					'SBOM_SPDX_PACKAGE_PURPOSE_APPLICATION',
					'SBOM_SPDX_PACKAGE_PURPOSE_FRAMEWORK',
					'SBOM_SPDX_PACKAGE_PURPOSE_LIBRARY',
					'SBOM_SPDX_PACKAGE_PURPOSE_CONTAINER',
					'SBOM_SPDX_PACKAGE_PURPOSE_SOURCE',
					'SBOM_SPDX_PACKAGE_PURPOSE_DEVICE',
					'SBOM_SPDX_PACKAGE_PURPOSE_OPERATING_SYSTEM',
					'SBOM_SPDX_PACKAGE_PURPOSE_FILE',
				])
				.optional(),
		}),
	}),
	'supplyChain.getSbomExport': z.strictObject({
		deploymentId: identifier,
		taskToken: pathId,
	}),
	'ticketing.createTicket': z.strictObject({
		deploymentSlug: pathId,
		body: z.strictObject({
			autotriage_verdict: z
				.enum(['true_positive', 'false_positive'])
				.optional(),
			categories: z.array(z.string().min(1)).optional(),
			component_tags: z.array(z.string().min(1)).optional(),
			confidence: z.enum(['low', 'medium', 'high']).optional(),
			dependencies: z.array(z.string().min(1)).optional(),
			epss_probability: z
				.array(z.enum(['low', 'medium', 'high', 'none']))
				.optional(),
			exposures: z
				.array(
					z.enum([
						'reachable',
						'always_reachable',
						'conditionally_reachable',
						'unpinned_dependency',
						'unreachable',
						'unknown',
					]),
				)
				.optional(),
			group_issues: z.boolean().optional(),
			include_historical: z.boolean().optional(),
			issue_ids: z.array(identifier).optional(),
			issue_type: z.enum(['sast', 'sca', 'secrets']),
			jira_project_id: z.string().min(1).optional(),
			limit: z.number().int().optional(),
			policies: z.array(z.string().min(1)).optional(),
			policy_mode: z.array(z.enum(['monitor', 'comment', 'block'])).optional(),
			pro_only: z.boolean().optional(),
			project_tags: z.array(z.string().min(1)).optional(),
			ref: z.string().min(1).optional(),
			repos: z.array(z.string().min(1)).optional(),
			repository_visibility: z
				.array(z.enum(['public', 'private', 'unknown']))
				.optional(),
			rules: z.array(z.string().min(1)).optional(),
			ruleset: z.array(z.string().min(1)).optional(),
			secret_types: z.array(z.string().min(1)).optional(),
			severities: z
				.array(z.enum(['low', 'medium', 'high', 'critical']))
				.optional(),
			since: z.string().min(1).optional(),
			status: z
				.enum([
					'open',
					'fixed',
					'ignored',
					'reviewing',
					'fixing',
					'provisionally_ignored',
				])
				.optional(),
			transitivities: z
				.array(z.enum(['direct', 'transitive', 'unknown']))
				.optional(),
			triage_reasons: z
				.array(
					z.enum([
						'acceptable_risk',
						'false_positive',
						'no_time',
						'no_triage_reason',
						'duplicate',
					]),
				)
				.optional(),
			validation_state: z
				.array(
					z.enum([
						'confirmed_valid',
						'confirmed_invalid',
						'validation_error',
						'no_validator',
					]),
				)
				.optional(),
		}),
	}),
	'ticketing.linkTicket': z.strictObject({
		deploymentId: identifier,
		body: z.strictObject({
			issue_ids: z.array(identifier),
			ticket_url: z.string().min(1),
		}),
	}),
	'ticketing.deleteTicket': z.strictObject({
		deploymentId: identifier,
		externalTicketId: z.union([z.number().int(), z.string().regex(/^\d+$/)]),
	}),
	'ticketing.unlinkTicket': z.strictObject({
		deploymentId: identifier,
		body: z.strictObject({ issue_ids: z.array(identifier) }),
	}),
	'triage.apply': z
		.strictObject({
			deploymentSlug: pathId,
			body: z.strictObject({
				autotriage_verdict: z
					.enum(['true_positive', 'false_positive'])
					.optional(),
				categories: z.array(z.string().min(1)).optional(),
				component_tags: z.array(z.string().min(1)).optional(),
				confidence: z.enum(['low', 'medium', 'high']).optional(),
				dependencies: z.array(z.string().min(1)).optional(),
				epss_probability: z
					.array(z.enum(['low', 'medium', 'high', 'none']))
					.optional(),
				exposures: z
					.array(
						z.enum([
							'reachable',
							'always_reachable',
							'conditionally_reachable',
							'unreachable',
							'unknown',
						]),
					)
					.optional(),
				include_historical: z.boolean().optional(),
				issue_ids: z.array(z.number().int()).optional(),
				issue_type: z.enum(['sast', 'sca', 'secrets']),
				limit: z.number().int().optional(),
				new_note: z.string().min(1).optional(),
				new_triage_reason: z
					.enum([
						'acceptable_risk',
						'false_positive',
						'no_time',
						'no_triage_reason',
						'duplicate',
					])
					.optional(),
				new_triage_state: z
					.enum([
						'ignored',
						'reviewing',
						'fixing',
						'reopened',
						'provisionally_ignored',
					])
					.optional(),
				policies: z.array(z.string().min(1)).optional(),
				policy_mode: z
					.array(z.enum(['monitor', 'comment', 'block']))
					.optional(),
				pro_only: z.boolean().optional(),
				project_tags: z.array(z.string().min(1)).optional(),
				ref: z.string().min(1).optional(),
				repos: z.array(z.string().min(1)).optional(),
				repository_visibility: z
					.array(z.enum(['public', 'private', 'unknown']))
					.optional(),
				rules: z.array(z.string().min(1)).optional(),
				ruleset: z.array(z.string().min(1)).optional(),
				secret_types: z.array(z.string().min(1)).optional(),
				severities: z
					.array(z.enum(['low', 'medium', 'high', 'critical']))
					.optional(),
				since: z.string().min(1).optional(),
				status: z
					.enum([
						'open',
						'fixed',
						'ignored',
						'reviewing',
						'fixing',
						'provisionally_ignored',
					])
					.optional(),
				transitivities: z
					.array(z.enum(['direct', 'transitive', 'unknown']))
					.optional(),
				triage_reasons: z
					.array(
						z.enum([
							'acceptable_risk',
							'false_positive',
							'no_time',
							'no_triage_reason',
							'duplicate',
						]),
					)
					.optional(),
				validation_state: z
					.array(
						z.enum([
							'confirmed_valid',
							'confirmed_invalid',
							'validation_error',
							'no_validator',
						]),
					)
					.optional(),
			}),
		})
		.refine(
			(x) =>
				x.body?.new_triage_state !== undefined ||
				x.body?.new_note !== undefined,
		)
		.refine(
			({ body }) =>
				Object.entries(body).some(
					([key, v]) =>
						![
							'issue_type',
							'limit',
							'include_historical',
							'new_triage_state',
							'new_triage_reason',
							'new_note',
						].includes(key) &&
						(Array.isArray(v)
							? v.length > 0
							: typeof v === 'string'
								? !!v.trim()
								: v != null),
				),
			'Select issues by ID or filter',
		),
	'projects.archiveMany': z.strictObject({
		deploymentId: identifier,
		body: z.strictObject({
			filters: z
				.strictObject({
					search: z.string().min(1).optional(),
					codeAccess: z.boolean().optional(),
					lastScanSince: z.string().min(1).optional(),
					setup: z.boolean().optional(),
					archived: z.boolean().optional(),
					ids: z.array(z.string().min(1)).optional(),
					hasSmsSetup: z.boolean().optional(),
					isScmRepository: z.boolean().optional(),
					invertSearch: z.boolean().optional(),
					isLocalScanProject: z.boolean().optional(),
					scmType: z
						.enum([
							'SCM_TYPE_GITHUB',
							'SCM_TYPE_GITHUB_ENTERPRISE',
							'SCM_TYPE_GITLAB',
							'SCM_TYPE_GITLAB_SELFMANAGED',
							'SCM_TYPE_BITBUCKET',
							'SCM_TYPE_BITBUCKET_DATACENTER',
							'SCM_TYPE_AZURE_DEVOPS',
							'SCM_TYPE_UNKNOWN',
							'SCM_TYPE_HARNESS',
							'SCM_TYPE_CURSOR_ORIGIN',
							'SCM_TYPE_CODE_STORAGE',
						])
						.optional(),
					tagId: z.number().int().optional(),
					latestScanStatus: z
						.enum([
							'LATEST_SCAN_STATUS_BUCKET_SUCCESSFUL',
							'LATEST_SCAN_STATUS_BUCKET_HAD_PROBLEMS',
							'LATEST_SCAN_STATUS_BUCKET_NEVER_SCANNED',
							'LATEST_SCAN_STATUS_BUCKET_SUCCESSFUL_WITH_ISSUES',
							'LATEST_SCAN_STATUS_BUCKET_SUCCESSFUL_WITHOUT_ISSUES',
						])
						.optional(),
					cliUpgradeNeeded: z.boolean().optional(),
				})
				.optional(),
			excludeIds: z.array(z.string().min(1)).optional(),
			isArchived: z.boolean().optional(),
		}),
	}),
	'projects.archive': z.strictObject({
		deploymentId: identifier,
		repoId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({ isArchived: z.boolean().optional() }),
	}),
	'teams.create': z.strictObject({
		deploymentId: identifier,
		body: z.strictObject({
			team: z
				.strictObject({
					name: z.string().min(1).optional(),
					repositoryIds: z.array(z.string().min(1)).optional(),
					users: z
						.array(
							z.strictObject({
								userId: z.string().min(1).optional(),
								role: z
									.enum([
										'TEAM_ROLE_MEMBER',
										'TEAM_ROLE_MANAGER',
										'TEAM_ROLE_READONLY',
									])
									.optional(),
							}),
						)
						.optional(),
					parentTeamId: z.string().min(1).optional(),
				})
				.optional(),
		}),
	}),
	'teams.list': z.strictObject({
		deploymentId: identifier,
		body: z.strictObject({
			limit: z.string().min(1).optional(),
			cursor: z.string().min(1).optional(),
			filter: z.strictObject({ name: z.string().min(1).optional() }).optional(),
		}),
	}),
	'teams.delete': z.strictObject({
		deploymentId: identifier,
		teamId: identifier,
	}),
	'teams.update': z.strictObject({
		deploymentId: identifier,
		teamId: identifier,
		body: z.strictObject({
			team: z
				.strictObject({
					name: z.string().min(1).optional(),
					repositories: z
						.array(
							z.strictObject({
								repositoryId: identifier.optional(),
								action: z
									.enum([
										'UPDATE_ACTION_ADD',
										'UPDATE_ACTION_UPDATE',
										'UPDATE_ACTION_REMOVE',
									])
									.optional(),
							}),
						)
						.optional(),
					users: z
						.array(
							z.strictObject({
								userId: identifier.optional(),
								action: z
									.enum([
										'UPDATE_ACTION_ADD',
										'UPDATE_ACTION_UPDATE',
										'UPDATE_ACTION_REMOVE',
									])
									.optional(),
								role: z
									.enum([
										'TEAM_ROLE_MEMBER',
										'TEAM_ROLE_MANAGER',
										'TEAM_ROLE_READONLY',
									])
									.optional(),
							}),
						)
						.optional(),
				})
				.optional(),
		}),
	}),
	'policies.getDetectionPolicySummary': z.strictObject({
		deploymentId: identifier,
	}),
	'policies.getDetectionPolicy': z.strictObject({
		deploymentId: identifier,
		product: pathId,
	}),
	'policies.applyDetectionPolicy': z.strictObject({
		ifMatch: z.string().regex(/^[!-~]+$/),
		deploymentId: identifier,
		product: pathId,
		body: z.strictObject({
			bundle: z.strictObject({
				deployment_slug: z.string().min(1).optional(),
				product: z.string().min(1).optional(),
				rulesets: z.array(z.string().min(1)).optional(),
				rules: z.array(z.string().min(1)).optional(),
				disabled: z.array(z.string().min(1)).optional(),
				exceptions: z
					.array(
						z.strictObject({
							exception_type: z.string().min(1),
							project: z.string().min(1).optional(),
							project_tag_name: z.string().min(1).optional(),
							rule: z.string().min(1),
							rule_type: z.string().min(1),
						}),
					)
					.optional(),
			}),
		}),
	}),
	'policies.dryRunDetectionPolicy': z.strictObject({
		deploymentId: identifier,
		product: pathId,
		body: z.strictObject({
			bundle: z.strictObject({
				deployment_slug: z.string().min(1).optional(),
				product: z.string().min(1).optional(),
				rulesets: z.array(z.string().min(1)).optional(),
				rules: z.array(z.string().min(1)).optional(),
				disabled: z.array(z.string().min(1)).optional(),
				exceptions: z
					.array(
						z.strictObject({
							exception_type: z.string().min(1),
							project: z.string().min(1).optional(),
							project_tag_name: z.string().min(1).optional(),
							rule: z.string().min(1),
							rule_type: z.string().min(1),
						}),
					)
					.optional(),
			}),
		}),
	}),
	'policies.getRemediationPolicies': z.strictObject({
		deploymentId: identifier,
	}),
	// The provider leaves nested values open, so the schema preserves fields with no documented type.
	'policies.applyRemediationPolicies': z.strictObject({
		ifMatch: z.string().regex(/^[!-~]+$/),
		deploymentId: identifier,
		body: z.strictObject({
			bundle: z.strictObject({
				deployment_slug: z.string().min(1).optional(),
				policies: z
					.array(
						z.strictObject({
							slug: z.string().min(1).optional(),
							name: z.string().min(1),
							description: z.string().min(1).optional(),
							active: z.boolean().optional(),
							filters: z.strictObject({
								mode: z.unknown(),
								conditions: z.unknown().optional(),
							}),
							actions: z.array(
								z.strictObject({
									type: z.unknown(),
									config: z.unknown().optional(),
								}),
							),
						}),
					)
					.optional(),
			}),
		}),
	}),
	'policies.dryRunRemediationPolicies': z.strictObject({
		deploymentId: identifier,
		body: z.strictObject({
			bundle: z.strictObject({
				deployment_slug: z.string().min(1).optional(),
				policies: z
					.array(
						z.strictObject({
							slug: z.string().min(1).optional(),
							name: z.string().min(1),
							description: z.string().min(1).optional(),
							active: z.boolean().optional(),
							filters: z.strictObject({
								mode: z.unknown(),
								conditions: z.unknown().optional(),
							}),
							actions: z.array(
								z.strictObject({
									type: z.unknown(),
									config: z.unknown().optional(),
								}),
							),
						}),
					)
					.optional(),
			}),
		}),
	}),
	'policies.getVocab': z.strictObject({
		deploymentId: identifier,
		product: z.string().min(1).optional(),
	}),
	'reports.getFindings': z.strictObject({
		deploymentId: identifier,
		body: z.strictObject({
			reportType: z
				.enum([
					'REPORT_TYPE_TOTAL_OPEN',
					'REPORT_TYPE_TOTAL_FIXED',
					'REPORT_TYPE_TOTAL_IGNORED',
					'REPORT_TYPE_TOTAL_PROVISIONALLY_IGNORED',
					'REPORT_TYPE_OPEN_BACKLOG',
					'REPORT_TYPE_BACKLOG_ACTIVITY',
					'REPORT_TYPE_PROJECT',
					'REPORT_TYPE_GUARDRAILS_ACTIVITY',
				])
				.optional(),
			filters: z
				.strictObject({
					timePeriod: z
						.strictObject({
							since: z.string().min(1).optional(),
							until: z.string().min(1).optional(),
						})
						.optional(),
					timeBucketSize: z
						.enum([
							'TIME_BUCKET_SIZE_DAY',
							'TIME_BUCKET_SIZE_WEEK',
							'TIME_BUCKET_SIZE_MONTH',
						])
						.optional(),
					findingTypes: z
						.array(
							z.enum([
								'FINDING_TYPE_CODE',
								'FINDING_TYPE_SCA',
								'FINDING_TYPE_SECRETS',
							]),
						)
						.optional(),
					findingSeverities: z
						.array(
							z.enum([
								'FINDING_SEVERITY_LOW',
								'FINDING_SEVERITY_MEDIUM',
								'FINDING_SEVERITY_HIGH',
								'FINDING_SEVERITY_CRITICAL',
							]),
						)
						.optional(),
					projects: z.array(z.string().min(1)).optional(),
					tags: z.array(z.string().min(1)).optional(),
					confidence: z
						.array(
							z.enum([
								'FINDING_CONFIDENCE_LOW',
								'FINDING_CONFIDENCE_MEDIUM',
								'FINDING_CONFIDENCE_HIGH',
							]),
						)
						.optional(),
					reachability: z
						.array(
							z.enum([
								'FINDING_REACHABILITY_REACHABLE',
								'FINDING_REACHABILITY_ALWAYS_REACHABLE',
								'FINDING_REACHABILITY_CONDITIONALLY_REACHABLE',
								'FINDING_REACHABILITY_NO_REACHABILITY_ANALYSIS',
								'FINDING_REACHABILITY_UNREACHABLE',
								'FINDING_REACHABILITY_UNPINNED_DEPENDENCY',
							]),
						)
						.optional(),
					validity: z
						.array(
							z.enum([
								'FINDING_VALIDITY_VALID',
								'FINDING_VALIDITY_INVALID',
								'FINDING_VALIDITY_ERROR',
								'FINDING_VALIDITY_NO_VALIDATOR',
							]),
						)
						.optional(),
					teams: z.array(z.string().min(1)).optional(),
					ruleIds: z.array(z.string().min(1)).optional(),
					aiVerdicts: z
						.array(
							z.enum([
								'VERDICT_TRUE_POSITIVE',
								'VERDICT_FALSE_POSITIVE',
								'VERDICT_NO_VERDICT',
							]),
						)
						.optional(),
					deploymentStatuses: z
						.array(
							z.enum([
								'DEPLOYMENT_STATUS_UNKNOWN',
								'DEPLOYMENT_STATUS_DEPLOYED',
								'DEPLOYMENT_STATUS_NOT_DEPLOYED',
							]),
						)
						.optional(),
					publicExposures: z
						.array(
							z.enum([
								'PUBLIC_EXPOSURE_UNKNOWN',
								'PUBLIC_EXPOSURE_PUBLIC',
								'PUBLIC_EXPOSURE_NOT_PUBLIC',
							]),
						)
						.optional(),
					findingCategories: z.array(z.string().min(1)).optional(),
					projectIds: z.array(z.string().min(1)).optional(),
					detectionTypes: z
						.array(
							z.enum([
								'DETECTION_TYPE_AI_POWERED',
								'DETECTION_TYPE_RULE_BASED',
							]),
						)
						.optional(),
				})
				.optional(),
			cursor: z.string().min(1).optional(),
			limit: z.number().int().optional(),
			bucketStart: z.string().min(1).optional(),
			findingState: z
				.enum([
					'AGGREGATE_ISSUE_STATE_OPEN',
					'AGGREGATE_ISSUE_STATE_FIXED',
					'AGGREGATE_ISSUE_STATE_REMOVED',
					'AGGREGATE_ISSUE_STATE_IGNORED_APP',
					'AGGREGATE_ISSUE_STATE_IGNORED_CODE',
					'AGGREGATE_ISSUE_STATE_UNKNOWN',
					'AGGREGATE_ISSUE_STATE_REVIEWING',
					'AGGREGATE_ISSUE_STATE_FIXING',
					'AGGREGATE_ISSUE_STATE_PROVISIONALLY_IGNORED_APP',
				])
				.optional(),
			guardrailsState: z.string().min(1).optional(),
		}),
	}),
	'reports.getFindingsActivity': z.strictObject({
		deploymentId: identifier,
		body: z.strictObject({
			filters: z
				.strictObject({
					timePeriod: z
						.strictObject({
							since: z.string().min(1).optional(),
							until: z.string().min(1).optional(),
						})
						.optional(),
					timeBucketSize: z
						.enum([
							'TIME_BUCKET_SIZE_DAY',
							'TIME_BUCKET_SIZE_WEEK',
							'TIME_BUCKET_SIZE_MONTH',
						])
						.optional(),
					findingTypes: z
						.array(
							z.enum([
								'FINDING_TYPE_CODE',
								'FINDING_TYPE_SCA',
								'FINDING_TYPE_SECRETS',
							]),
						)
						.optional(),
					findingSeverities: z
						.array(
							z.enum([
								'FINDING_SEVERITY_LOW',
								'FINDING_SEVERITY_MEDIUM',
								'FINDING_SEVERITY_HIGH',
								'FINDING_SEVERITY_CRITICAL',
							]),
						)
						.optional(),
					projects: z.array(z.string().min(1)).optional(),
					tags: z.array(z.string().min(1)).optional(),
					confidence: z
						.array(
							z.enum([
								'FINDING_CONFIDENCE_LOW',
								'FINDING_CONFIDENCE_MEDIUM',
								'FINDING_CONFIDENCE_HIGH',
							]),
						)
						.optional(),
					reachability: z
						.array(
							z.enum([
								'FINDING_REACHABILITY_REACHABLE',
								'FINDING_REACHABILITY_ALWAYS_REACHABLE',
								'FINDING_REACHABILITY_CONDITIONALLY_REACHABLE',
								'FINDING_REACHABILITY_NO_REACHABILITY_ANALYSIS',
								'FINDING_REACHABILITY_UNREACHABLE',
								'FINDING_REACHABILITY_UNPINNED_DEPENDENCY',
							]),
						)
						.optional(),
					validity: z
						.array(
							z.enum([
								'FINDING_VALIDITY_VALID',
								'FINDING_VALIDITY_INVALID',
								'FINDING_VALIDITY_ERROR',
								'FINDING_VALIDITY_NO_VALIDATOR',
							]),
						)
						.optional(),
					teams: z.array(z.string().min(1)).optional(),
					ruleIds: z.array(z.string().min(1)).optional(),
					aiVerdicts: z
						.array(
							z.enum([
								'VERDICT_TRUE_POSITIVE',
								'VERDICT_FALSE_POSITIVE',
								'VERDICT_NO_VERDICT',
							]),
						)
						.optional(),
					deploymentStatuses: z
						.array(
							z.enum([
								'DEPLOYMENT_STATUS_UNKNOWN',
								'DEPLOYMENT_STATUS_DEPLOYED',
								'DEPLOYMENT_STATUS_NOT_DEPLOYED',
							]),
						)
						.optional(),
					publicExposures: z
						.array(
							z.enum([
								'PUBLIC_EXPOSURE_UNKNOWN',
								'PUBLIC_EXPOSURE_PUBLIC',
								'PUBLIC_EXPOSURE_NOT_PUBLIC',
							]),
						)
						.optional(),
					findingCategories: z.array(z.string().min(1)).optional(),
					projectIds: z.array(z.string().min(1)).optional(),
					detectionTypes: z
						.array(
							z.enum([
								'DETECTION_TYPE_AI_POWERED',
								'DETECTION_TYPE_RULE_BASED',
							]),
						)
						.optional(),
				})
				.optional(),
		}),
	}),
	'reports.getBacklogByProduct': z.strictObject({
		deploymentId: identifier,
		body: z.strictObject({
			filters: z
				.strictObject({
					timePeriod: z
						.strictObject({
							since: z.string().min(1).optional(),
							until: z.string().min(1).optional(),
						})
						.optional(),
					timeBucketSize: z
						.enum([
							'TIME_BUCKET_SIZE_DAY',
							'TIME_BUCKET_SIZE_WEEK',
							'TIME_BUCKET_SIZE_MONTH',
						])
						.optional(),
					findingTypes: z
						.array(
							z.enum([
								'FINDING_TYPE_CODE',
								'FINDING_TYPE_SCA',
								'FINDING_TYPE_SECRETS',
							]),
						)
						.optional(),
					findingSeverities: z
						.array(
							z.enum([
								'FINDING_SEVERITY_LOW',
								'FINDING_SEVERITY_MEDIUM',
								'FINDING_SEVERITY_HIGH',
								'FINDING_SEVERITY_CRITICAL',
							]),
						)
						.optional(),
					projects: z.array(z.string().min(1)).optional(),
					tags: z.array(z.string().min(1)).optional(),
					confidence: z
						.array(
							z.enum([
								'FINDING_CONFIDENCE_LOW',
								'FINDING_CONFIDENCE_MEDIUM',
								'FINDING_CONFIDENCE_HIGH',
							]),
						)
						.optional(),
					reachability: z
						.array(
							z.enum([
								'FINDING_REACHABILITY_REACHABLE',
								'FINDING_REACHABILITY_ALWAYS_REACHABLE',
								'FINDING_REACHABILITY_CONDITIONALLY_REACHABLE',
								'FINDING_REACHABILITY_NO_REACHABILITY_ANALYSIS',
								'FINDING_REACHABILITY_UNREACHABLE',
								'FINDING_REACHABILITY_UNPINNED_DEPENDENCY',
							]),
						)
						.optional(),
					validity: z
						.array(
							z.enum([
								'FINDING_VALIDITY_VALID',
								'FINDING_VALIDITY_INVALID',
								'FINDING_VALIDITY_ERROR',
								'FINDING_VALIDITY_NO_VALIDATOR',
							]),
						)
						.optional(),
					teams: z.array(z.string().min(1)).optional(),
					ruleIds: z.array(z.string().min(1)).optional(),
					aiVerdicts: z
						.array(
							z.enum([
								'VERDICT_TRUE_POSITIVE',
								'VERDICT_FALSE_POSITIVE',
								'VERDICT_NO_VERDICT',
							]),
						)
						.optional(),
					deploymentStatuses: z
						.array(
							z.enum([
								'DEPLOYMENT_STATUS_UNKNOWN',
								'DEPLOYMENT_STATUS_DEPLOYED',
								'DEPLOYMENT_STATUS_NOT_DEPLOYED',
							]),
						)
						.optional(),
					publicExposures: z
						.array(
							z.enum([
								'PUBLIC_EXPOSURE_UNKNOWN',
								'PUBLIC_EXPOSURE_PUBLIC',
								'PUBLIC_EXPOSURE_NOT_PUBLIC',
							]),
						)
						.optional(),
					findingCategories: z.array(z.string().min(1)).optional(),
					projectIds: z.array(z.string().min(1)).optional(),
					detectionTypes: z
						.array(
							z.enum([
								'DETECTION_TYPE_AI_POWERED',
								'DETECTION_TYPE_RULE_BASED',
							]),
						)
						.optional(),
				})
				.optional(),
		}),
	}),
	'reports.getBacklogByRule': z.strictObject({
		deploymentId: identifier,
		body: z.strictObject({
			filters: z
				.strictObject({
					timePeriod: z
						.strictObject({
							since: z.string().min(1).optional(),
							until: z.string().min(1).optional(),
						})
						.optional(),
					timeBucketSize: z
						.enum([
							'TIME_BUCKET_SIZE_DAY',
							'TIME_BUCKET_SIZE_WEEK',
							'TIME_BUCKET_SIZE_MONTH',
						])
						.optional(),
					findingTypes: z
						.array(
							z.enum([
								'FINDING_TYPE_CODE',
								'FINDING_TYPE_SCA',
								'FINDING_TYPE_SECRETS',
							]),
						)
						.optional(),
					findingSeverities: z
						.array(
							z.enum([
								'FINDING_SEVERITY_LOW',
								'FINDING_SEVERITY_MEDIUM',
								'FINDING_SEVERITY_HIGH',
								'FINDING_SEVERITY_CRITICAL',
							]),
						)
						.optional(),
					projects: z.array(z.string().min(1)).optional(),
					tags: z.array(z.string().min(1)).optional(),
					confidence: z
						.array(
							z.enum([
								'FINDING_CONFIDENCE_LOW',
								'FINDING_CONFIDENCE_MEDIUM',
								'FINDING_CONFIDENCE_HIGH',
							]),
						)
						.optional(),
					reachability: z
						.array(
							z.enum([
								'FINDING_REACHABILITY_REACHABLE',
								'FINDING_REACHABILITY_ALWAYS_REACHABLE',
								'FINDING_REACHABILITY_CONDITIONALLY_REACHABLE',
								'FINDING_REACHABILITY_NO_REACHABILITY_ANALYSIS',
								'FINDING_REACHABILITY_UNREACHABLE',
								'FINDING_REACHABILITY_UNPINNED_DEPENDENCY',
							]),
						)
						.optional(),
					validity: z
						.array(
							z.enum([
								'FINDING_VALIDITY_VALID',
								'FINDING_VALIDITY_INVALID',
								'FINDING_VALIDITY_ERROR',
								'FINDING_VALIDITY_NO_VALIDATOR',
							]),
						)
						.optional(),
					teams: z.array(z.string().min(1)).optional(),
					ruleIds: z.array(z.string().min(1)).optional(),
					aiVerdicts: z
						.array(
							z.enum([
								'VERDICT_TRUE_POSITIVE',
								'VERDICT_FALSE_POSITIVE',
								'VERDICT_NO_VERDICT',
							]),
						)
						.optional(),
					deploymentStatuses: z
						.array(
							z.enum([
								'DEPLOYMENT_STATUS_UNKNOWN',
								'DEPLOYMENT_STATUS_DEPLOYED',
								'DEPLOYMENT_STATUS_NOT_DEPLOYED',
							]),
						)
						.optional(),
					publicExposures: z
						.array(
							z.enum([
								'PUBLIC_EXPOSURE_UNKNOWN',
								'PUBLIC_EXPOSURE_PUBLIC',
								'PUBLIC_EXPOSURE_NOT_PUBLIC',
							]),
						)
						.optional(),
					findingCategories: z.array(z.string().min(1)).optional(),
					projectIds: z.array(z.string().min(1)).optional(),
					detectionTypes: z
						.array(
							z.enum([
								'DETECTION_TYPE_AI_POWERED',
								'DETECTION_TYPE_RULE_BASED',
							]),
						)
						.optional(),
				})
				.optional(),
		}),
	}),
	'reports.getBacklogBySeverity': z.strictObject({
		deploymentId: identifier,
		body: z.strictObject({
			filters: z
				.strictObject({
					timePeriod: z
						.strictObject({
							since: z.string().min(1).optional(),
							until: z.string().min(1).optional(),
						})
						.optional(),
					timeBucketSize: z
						.enum([
							'TIME_BUCKET_SIZE_DAY',
							'TIME_BUCKET_SIZE_WEEK',
							'TIME_BUCKET_SIZE_MONTH',
						])
						.optional(),
					findingTypes: z
						.array(
							z.enum([
								'FINDING_TYPE_CODE',
								'FINDING_TYPE_SCA',
								'FINDING_TYPE_SECRETS',
							]),
						)
						.optional(),
					findingSeverities: z
						.array(
							z.enum([
								'FINDING_SEVERITY_LOW',
								'FINDING_SEVERITY_MEDIUM',
								'FINDING_SEVERITY_HIGH',
								'FINDING_SEVERITY_CRITICAL',
							]),
						)
						.optional(),
					projects: z.array(z.string().min(1)).optional(),
					tags: z.array(z.string().min(1)).optional(),
					confidence: z
						.array(
							z.enum([
								'FINDING_CONFIDENCE_LOW',
								'FINDING_CONFIDENCE_MEDIUM',
								'FINDING_CONFIDENCE_HIGH',
							]),
						)
						.optional(),
					reachability: z
						.array(
							z.enum([
								'FINDING_REACHABILITY_REACHABLE',
								'FINDING_REACHABILITY_ALWAYS_REACHABLE',
								'FINDING_REACHABILITY_CONDITIONALLY_REACHABLE',
								'FINDING_REACHABILITY_NO_REACHABILITY_ANALYSIS',
								'FINDING_REACHABILITY_UNREACHABLE',
								'FINDING_REACHABILITY_UNPINNED_DEPENDENCY',
							]),
						)
						.optional(),
					validity: z
						.array(
							z.enum([
								'FINDING_VALIDITY_VALID',
								'FINDING_VALIDITY_INVALID',
								'FINDING_VALIDITY_ERROR',
								'FINDING_VALIDITY_NO_VALIDATOR',
							]),
						)
						.optional(),
					teams: z.array(z.string().min(1)).optional(),
					ruleIds: z.array(z.string().min(1)).optional(),
					aiVerdicts: z
						.array(
							z.enum([
								'VERDICT_TRUE_POSITIVE',
								'VERDICT_FALSE_POSITIVE',
								'VERDICT_NO_VERDICT',
							]),
						)
						.optional(),
					deploymentStatuses: z
						.array(
							z.enum([
								'DEPLOYMENT_STATUS_UNKNOWN',
								'DEPLOYMENT_STATUS_DEPLOYED',
								'DEPLOYMENT_STATUS_NOT_DEPLOYED',
							]),
						)
						.optional(),
					publicExposures: z
						.array(
							z.enum([
								'PUBLIC_EXPOSURE_UNKNOWN',
								'PUBLIC_EXPOSURE_PUBLIC',
								'PUBLIC_EXPOSURE_NOT_PUBLIC',
							]),
						)
						.optional(),
					findingCategories: z.array(z.string().min(1)).optional(),
					projectIds: z.array(z.string().min(1)).optional(),
					detectionTypes: z
						.array(
							z.enum([
								'DETECTION_TYPE_AI_POWERED',
								'DETECTION_TYPE_RULE_BASED',
							]),
						)
						.optional(),
				})
				.optional(),
		}),
	}),
	'reports.getFindingsByProjectAndProduct': z.strictObject({
		deploymentId: identifier,
		body: z.strictObject({
			filters: z
				.strictObject({
					timePeriod: z
						.strictObject({
							since: z.string().min(1).optional(),
							until: z.string().min(1).optional(),
						})
						.optional(),
					timeBucketSize: z
						.enum([
							'TIME_BUCKET_SIZE_DAY',
							'TIME_BUCKET_SIZE_WEEK',
							'TIME_BUCKET_SIZE_MONTH',
						])
						.optional(),
					findingTypes: z
						.array(
							z.enum([
								'FINDING_TYPE_CODE',
								'FINDING_TYPE_SCA',
								'FINDING_TYPE_SECRETS',
							]),
						)
						.optional(),
					findingSeverities: z
						.array(
							z.enum([
								'FINDING_SEVERITY_LOW',
								'FINDING_SEVERITY_MEDIUM',
								'FINDING_SEVERITY_HIGH',
								'FINDING_SEVERITY_CRITICAL',
							]),
						)
						.optional(),
					projects: z.array(z.string().min(1)).optional(),
					tags: z.array(z.string().min(1)).optional(),
					confidence: z
						.array(
							z.enum([
								'FINDING_CONFIDENCE_LOW',
								'FINDING_CONFIDENCE_MEDIUM',
								'FINDING_CONFIDENCE_HIGH',
							]),
						)
						.optional(),
					reachability: z
						.array(
							z.enum([
								'FINDING_REACHABILITY_REACHABLE',
								'FINDING_REACHABILITY_ALWAYS_REACHABLE',
								'FINDING_REACHABILITY_CONDITIONALLY_REACHABLE',
								'FINDING_REACHABILITY_NO_REACHABILITY_ANALYSIS',
								'FINDING_REACHABILITY_UNREACHABLE',
								'FINDING_REACHABILITY_UNPINNED_DEPENDENCY',
							]),
						)
						.optional(),
					validity: z
						.array(
							z.enum([
								'FINDING_VALIDITY_VALID',
								'FINDING_VALIDITY_INVALID',
								'FINDING_VALIDITY_ERROR',
								'FINDING_VALIDITY_NO_VALIDATOR',
							]),
						)
						.optional(),
					teams: z.array(z.string().min(1)).optional(),
					ruleIds: z.array(z.string().min(1)).optional(),
					aiVerdicts: z
						.array(
							z.enum([
								'VERDICT_TRUE_POSITIVE',
								'VERDICT_FALSE_POSITIVE',
								'VERDICT_NO_VERDICT',
							]),
						)
						.optional(),
					deploymentStatuses: z
						.array(
							z.enum([
								'DEPLOYMENT_STATUS_UNKNOWN',
								'DEPLOYMENT_STATUS_DEPLOYED',
								'DEPLOYMENT_STATUS_NOT_DEPLOYED',
							]),
						)
						.optional(),
					publicExposures: z
						.array(
							z.enum([
								'PUBLIC_EXPOSURE_UNKNOWN',
								'PUBLIC_EXPOSURE_PUBLIC',
								'PUBLIC_EXPOSURE_NOT_PUBLIC',
							]),
						)
						.optional(),
					findingCategories: z.array(z.string().min(1)).optional(),
					projectIds: z.array(z.string().min(1)).optional(),
					detectionTypes: z
						.array(
							z.enum([
								'DETECTION_TYPE_AI_POWERED',
								'DETECTION_TYPE_RULE_BASED',
							]),
						)
						.optional(),
				})
				.optional(),
		}),
	}),
	'reports.getFindingsByProjectAndSeverity': z.strictObject({
		deploymentId: identifier,
		body: z.strictObject({
			filters: z
				.strictObject({
					timePeriod: z
						.strictObject({
							since: z.string().min(1).optional(),
							until: z.string().min(1).optional(),
						})
						.optional(),
					timeBucketSize: z
						.enum([
							'TIME_BUCKET_SIZE_DAY',
							'TIME_BUCKET_SIZE_WEEK',
							'TIME_BUCKET_SIZE_MONTH',
						])
						.optional(),
					findingTypes: z
						.array(
							z.enum([
								'FINDING_TYPE_CODE',
								'FINDING_TYPE_SCA',
								'FINDING_TYPE_SECRETS',
							]),
						)
						.optional(),
					findingSeverities: z
						.array(
							z.enum([
								'FINDING_SEVERITY_LOW',
								'FINDING_SEVERITY_MEDIUM',
								'FINDING_SEVERITY_HIGH',
								'FINDING_SEVERITY_CRITICAL',
							]),
						)
						.optional(),
					projects: z.array(z.string().min(1)).optional(),
					tags: z.array(z.string().min(1)).optional(),
					confidence: z
						.array(
							z.enum([
								'FINDING_CONFIDENCE_LOW',
								'FINDING_CONFIDENCE_MEDIUM',
								'FINDING_CONFIDENCE_HIGH',
							]),
						)
						.optional(),
					reachability: z
						.array(
							z.enum([
								'FINDING_REACHABILITY_REACHABLE',
								'FINDING_REACHABILITY_ALWAYS_REACHABLE',
								'FINDING_REACHABILITY_CONDITIONALLY_REACHABLE',
								'FINDING_REACHABILITY_NO_REACHABILITY_ANALYSIS',
								'FINDING_REACHABILITY_UNREACHABLE',
								'FINDING_REACHABILITY_UNPINNED_DEPENDENCY',
							]),
						)
						.optional(),
					validity: z
						.array(
							z.enum([
								'FINDING_VALIDITY_VALID',
								'FINDING_VALIDITY_INVALID',
								'FINDING_VALIDITY_ERROR',
								'FINDING_VALIDITY_NO_VALIDATOR',
							]),
						)
						.optional(),
					teams: z.array(z.string().min(1)).optional(),
					ruleIds: z.array(z.string().min(1)).optional(),
					aiVerdicts: z
						.array(
							z.enum([
								'VERDICT_TRUE_POSITIVE',
								'VERDICT_FALSE_POSITIVE',
								'VERDICT_NO_VERDICT',
							]),
						)
						.optional(),
					deploymentStatuses: z
						.array(
							z.enum([
								'DEPLOYMENT_STATUS_UNKNOWN',
								'DEPLOYMENT_STATUS_DEPLOYED',
								'DEPLOYMENT_STATUS_NOT_DEPLOYED',
							]),
						)
						.optional(),
					publicExposures: z
						.array(
							z.enum([
								'PUBLIC_EXPOSURE_UNKNOWN',
								'PUBLIC_EXPOSURE_PUBLIC',
								'PUBLIC_EXPOSURE_NOT_PUBLIC',
							]),
						)
						.optional(),
					findingCategories: z.array(z.string().min(1)).optional(),
					projectIds: z.array(z.string().min(1)).optional(),
					detectionTypes: z
						.array(
							z.enum([
								'DETECTION_TYPE_AI_POWERED',
								'DETECTION_TYPE_RULE_BASED',
							]),
						)
						.optional(),
				})
				.optional(),
		}),
	}),
	'reports.getFindingsFunnel': z.strictObject({
		deploymentId: identifier,
		body: z.strictObject({
			filters: z
				.strictObject({
					timePeriod: z
						.strictObject({
							since: z.string().min(1).optional(),
							until: z.string().min(1).optional(),
						})
						.optional(),
					timeBucketSize: z
						.enum([
							'TIME_BUCKET_SIZE_DAY',
							'TIME_BUCKET_SIZE_WEEK',
							'TIME_BUCKET_SIZE_MONTH',
						])
						.optional(),
					findingTypes: z
						.array(
							z.enum([
								'FINDING_TYPE_CODE',
								'FINDING_TYPE_SCA',
								'FINDING_TYPE_SECRETS',
							]),
						)
						.optional(),
					findingSeverities: z
						.array(
							z.enum([
								'FINDING_SEVERITY_LOW',
								'FINDING_SEVERITY_MEDIUM',
								'FINDING_SEVERITY_HIGH',
								'FINDING_SEVERITY_CRITICAL',
							]),
						)
						.optional(),
					projects: z.array(z.string().min(1)).optional(),
					tags: z.array(z.string().min(1)).optional(),
					confidence: z
						.array(
							z.enum([
								'FINDING_CONFIDENCE_LOW',
								'FINDING_CONFIDENCE_MEDIUM',
								'FINDING_CONFIDENCE_HIGH',
							]),
						)
						.optional(),
					reachability: z
						.array(
							z.enum([
								'FINDING_REACHABILITY_REACHABLE',
								'FINDING_REACHABILITY_ALWAYS_REACHABLE',
								'FINDING_REACHABILITY_CONDITIONALLY_REACHABLE',
								'FINDING_REACHABILITY_NO_REACHABILITY_ANALYSIS',
								'FINDING_REACHABILITY_UNREACHABLE',
								'FINDING_REACHABILITY_UNPINNED_DEPENDENCY',
							]),
						)
						.optional(),
					validity: z
						.array(
							z.enum([
								'FINDING_VALIDITY_VALID',
								'FINDING_VALIDITY_INVALID',
								'FINDING_VALIDITY_ERROR',
								'FINDING_VALIDITY_NO_VALIDATOR',
							]),
						)
						.optional(),
					teams: z.array(z.string().min(1)).optional(),
					ruleIds: z.array(z.string().min(1)).optional(),
					aiVerdicts: z
						.array(
							z.enum([
								'VERDICT_TRUE_POSITIVE',
								'VERDICT_FALSE_POSITIVE',
								'VERDICT_NO_VERDICT',
							]),
						)
						.optional(),
					deploymentStatuses: z
						.array(
							z.enum([
								'DEPLOYMENT_STATUS_UNKNOWN',
								'DEPLOYMENT_STATUS_DEPLOYED',
								'DEPLOYMENT_STATUS_NOT_DEPLOYED',
							]),
						)
						.optional(),
					publicExposures: z
						.array(
							z.enum([
								'PUBLIC_EXPOSURE_UNKNOWN',
								'PUBLIC_EXPOSURE_PUBLIC',
								'PUBLIC_EXPOSURE_NOT_PUBLIC',
							]),
						)
						.optional(),
					findingCategories: z.array(z.string().min(1)).optional(),
					projectIds: z.array(z.string().min(1)).optional(),
					detectionTypes: z
						.array(
							z.enum([
								'DETECTION_TYPE_AI_POWERED',
								'DETECTION_TYPE_RULE_BASED',
							]),
						)
						.optional(),
				})
				.optional(),
		}),
	}),
	'reports.getGuardrailsActivity': z.strictObject({
		deploymentId: identifier,
		body: z.strictObject({
			filters: z
				.strictObject({
					timePeriod: z
						.strictObject({
							since: z.string().min(1).optional(),
							until: z.string().min(1).optional(),
						})
						.optional(),
					timeBucketSize: z
						.enum([
							'TIME_BUCKET_SIZE_DAY',
							'TIME_BUCKET_SIZE_WEEK',
							'TIME_BUCKET_SIZE_MONTH',
						])
						.optional(),
					findingTypes: z
						.array(
							z.enum([
								'FINDING_TYPE_CODE',
								'FINDING_TYPE_SCA',
								'FINDING_TYPE_SECRETS',
							]),
						)
						.optional(),
					findingSeverities: z
						.array(
							z.enum([
								'FINDING_SEVERITY_LOW',
								'FINDING_SEVERITY_MEDIUM',
								'FINDING_SEVERITY_HIGH',
								'FINDING_SEVERITY_CRITICAL',
							]),
						)
						.optional(),
					projects: z.array(z.string().min(1)).optional(),
					tags: z.array(z.string().min(1)).optional(),
					confidence: z
						.array(
							z.enum([
								'FINDING_CONFIDENCE_LOW',
								'FINDING_CONFIDENCE_MEDIUM',
								'FINDING_CONFIDENCE_HIGH',
							]),
						)
						.optional(),
					reachability: z
						.array(
							z.enum([
								'FINDING_REACHABILITY_REACHABLE',
								'FINDING_REACHABILITY_ALWAYS_REACHABLE',
								'FINDING_REACHABILITY_CONDITIONALLY_REACHABLE',
								'FINDING_REACHABILITY_NO_REACHABILITY_ANALYSIS',
								'FINDING_REACHABILITY_UNREACHABLE',
								'FINDING_REACHABILITY_UNPINNED_DEPENDENCY',
							]),
						)
						.optional(),
					validity: z
						.array(
							z.enum([
								'FINDING_VALIDITY_VALID',
								'FINDING_VALIDITY_INVALID',
								'FINDING_VALIDITY_ERROR',
								'FINDING_VALIDITY_NO_VALIDATOR',
							]),
						)
						.optional(),
					teams: z.array(z.string().min(1)).optional(),
					ruleIds: z.array(z.string().min(1)).optional(),
					aiVerdicts: z
						.array(
							z.enum([
								'VERDICT_TRUE_POSITIVE',
								'VERDICT_FALSE_POSITIVE',
								'VERDICT_NO_VERDICT',
							]),
						)
						.optional(),
					deploymentStatuses: z
						.array(
							z.enum([
								'DEPLOYMENT_STATUS_UNKNOWN',
								'DEPLOYMENT_STATUS_DEPLOYED',
								'DEPLOYMENT_STATUS_NOT_DEPLOYED',
							]),
						)
						.optional(),
					publicExposures: z
						.array(
							z.enum([
								'PUBLIC_EXPOSURE_UNKNOWN',
								'PUBLIC_EXPOSURE_PUBLIC',
								'PUBLIC_EXPOSURE_NOT_PUBLIC',
							]),
						)
						.optional(),
					findingCategories: z.array(z.string().min(1)).optional(),
					projectIds: z.array(z.string().min(1)).optional(),
					detectionTypes: z
						.array(
							z.enum([
								'DETECTION_TYPE_AI_POWERED',
								'DETECTION_TYPE_RULE_BASED',
							]),
						)
						.optional(),
				})
				.optional(),
		}),
	}),
	'reports.getGuardrailsAdoption': z.strictObject({
		deploymentId: identifier,
		body: z.strictObject({
			filters: z
				.strictObject({
					timePeriod: z
						.strictObject({
							since: z.string().min(1).optional(),
							until: z.string().min(1).optional(),
						})
						.optional(),
					timeBucketSize: z
						.enum([
							'TIME_BUCKET_SIZE_DAY',
							'TIME_BUCKET_SIZE_WEEK',
							'TIME_BUCKET_SIZE_MONTH',
						])
						.optional(),
					findingTypes: z
						.array(
							z.enum([
								'FINDING_TYPE_CODE',
								'FINDING_TYPE_SCA',
								'FINDING_TYPE_SECRETS',
							]),
						)
						.optional(),
					findingSeverities: z
						.array(
							z.enum([
								'FINDING_SEVERITY_LOW',
								'FINDING_SEVERITY_MEDIUM',
								'FINDING_SEVERITY_HIGH',
								'FINDING_SEVERITY_CRITICAL',
							]),
						)
						.optional(),
					projects: z.array(z.string().min(1)).optional(),
					tags: z.array(z.string().min(1)).optional(),
					confidence: z
						.array(
							z.enum([
								'FINDING_CONFIDENCE_LOW',
								'FINDING_CONFIDENCE_MEDIUM',
								'FINDING_CONFIDENCE_HIGH',
							]),
						)
						.optional(),
					reachability: z
						.array(
							z.enum([
								'FINDING_REACHABILITY_REACHABLE',
								'FINDING_REACHABILITY_ALWAYS_REACHABLE',
								'FINDING_REACHABILITY_CONDITIONALLY_REACHABLE',
								'FINDING_REACHABILITY_NO_REACHABILITY_ANALYSIS',
								'FINDING_REACHABILITY_UNREACHABLE',
								'FINDING_REACHABILITY_UNPINNED_DEPENDENCY',
							]),
						)
						.optional(),
					validity: z
						.array(
							z.enum([
								'FINDING_VALIDITY_VALID',
								'FINDING_VALIDITY_INVALID',
								'FINDING_VALIDITY_ERROR',
								'FINDING_VALIDITY_NO_VALIDATOR',
							]),
						)
						.optional(),
					teams: z.array(z.string().min(1)).optional(),
					ruleIds: z.array(z.string().min(1)).optional(),
					aiVerdicts: z
						.array(
							z.enum([
								'VERDICT_TRUE_POSITIVE',
								'VERDICT_FALSE_POSITIVE',
								'VERDICT_NO_VERDICT',
							]),
						)
						.optional(),
					deploymentStatuses: z
						.array(
							z.enum([
								'DEPLOYMENT_STATUS_UNKNOWN',
								'DEPLOYMENT_STATUS_DEPLOYED',
								'DEPLOYMENT_STATUS_NOT_DEPLOYED',
							]),
						)
						.optional(),
					publicExposures: z
						.array(
							z.enum([
								'PUBLIC_EXPOSURE_UNKNOWN',
								'PUBLIC_EXPOSURE_PUBLIC',
								'PUBLIC_EXPOSURE_NOT_PUBLIC',
							]),
						)
						.optional(),
					findingCategories: z.array(z.string().min(1)).optional(),
					projectIds: z.array(z.string().min(1)).optional(),
					detectionTypes: z
						.array(
							z.enum([
								'DETECTION_TYPE_AI_POWERED',
								'DETECTION_TYPE_RULE_BASED',
							]),
						)
						.optional(),
				})
				.optional(),
		}),
	}),
	'reports.getMalwareFirewallBlockedMalDepsByAdvisory': z.strictObject({
		deploymentId: identifier,
		body: z.strictObject({
			filters: z
				.strictObject({
					timePeriod: z
						.strictObject({
							since: z.string().min(1).optional(),
							until: z.string().min(1).optional(),
						})
						.optional(),
					timeBucketSize: z
						.enum([
							'TIME_BUCKET_SIZE_DAY',
							'TIME_BUCKET_SIZE_WEEK',
							'TIME_BUCKET_SIZE_MONTH',
						])
						.optional(),
				})
				.optional(),
			cursor: z.string().min(1).optional(),
			limit: z.number().int().optional(),
		}),
	}),
	'reports.getMalwareFirewallBlockedMalDepsByDepVersionAndEcosystem':
		z.strictObject({
			deploymentId: identifier,
			body: z.strictObject({
				filters: z
					.strictObject({
						timePeriod: z
							.strictObject({
								since: z.string().min(1).optional(),
								until: z.string().min(1).optional(),
							})
							.optional(),
						timeBucketSize: z
							.enum([
								'TIME_BUCKET_SIZE_DAY',
								'TIME_BUCKET_SIZE_WEEK',
								'TIME_BUCKET_SIZE_MONTH',
							])
							.optional(),
					})
					.optional(),
				cursor: z.string().min(1).optional(),
				limit: z.number().int().optional(),
			}),
		}),
	'reports.getMalwareFirewallBlockedMalDepsByEcosystem': z.strictObject({
		deploymentId: identifier,
		body: z.strictObject({
			filters: z
				.strictObject({
					timePeriod: z
						.strictObject({
							since: z.string().min(1).optional(),
							until: z.string().min(1).optional(),
						})
						.optional(),
					timeBucketSize: z
						.enum([
							'TIME_BUCKET_SIZE_DAY',
							'TIME_BUCKET_SIZE_WEEK',
							'TIME_BUCKET_SIZE_MONTH',
						])
						.optional(),
				})
				.optional(),
			cursor: z.string().min(1).optional(),
			limit: z.number().int().optional(),
		}),
	}),
	'reports.getMalwareFirewallScanActivity': z.strictObject({
		deploymentId: identifier,
		body: z.strictObject({
			filters: z
				.strictObject({
					timePeriod: z
						.strictObject({
							since: z.string().min(1).optional(),
							until: z.string().min(1).optional(),
						})
						.optional(),
					timeBucketSize: z
						.enum([
							'TIME_BUCKET_SIZE_DAY',
							'TIME_BUCKET_SIZE_WEEK',
							'TIME_BUCKET_SIZE_MONTH',
						])
						.optional(),
				})
				.optional(),
		}),
	}),
	'reports.getMalwareFirewallSummary': z.strictObject({
		deploymentId: identifier,
		body: z.strictObject({
			filters: z
				.strictObject({
					timePeriod: z
						.strictObject({
							since: z.string().min(1).optional(),
							until: z.string().min(1).optional(),
						})
						.optional(),
					timeBucketSize: z
						.enum([
							'TIME_BUCKET_SIZE_DAY',
							'TIME_BUCKET_SIZE_WEEK',
							'TIME_BUCKET_SIZE_MONTH',
						])
						.optional(),
				})
				.optional(),
		}),
	}),
	'reports.getMedianOpenAgeByProduct': z.strictObject({
		deploymentId: identifier,
		body: z.strictObject({
			filters: z
				.strictObject({
					timePeriod: z
						.strictObject({
							since: z.string().min(1).optional(),
							until: z.string().min(1).optional(),
						})
						.optional(),
					timeBucketSize: z
						.enum([
							'TIME_BUCKET_SIZE_DAY',
							'TIME_BUCKET_SIZE_WEEK',
							'TIME_BUCKET_SIZE_MONTH',
						])
						.optional(),
					findingTypes: z
						.array(
							z.enum([
								'FINDING_TYPE_CODE',
								'FINDING_TYPE_SCA',
								'FINDING_TYPE_SECRETS',
							]),
						)
						.optional(),
					findingSeverities: z
						.array(
							z.enum([
								'FINDING_SEVERITY_LOW',
								'FINDING_SEVERITY_MEDIUM',
								'FINDING_SEVERITY_HIGH',
								'FINDING_SEVERITY_CRITICAL',
							]),
						)
						.optional(),
					projects: z.array(z.string().min(1)).optional(),
					tags: z.array(z.string().min(1)).optional(),
					confidence: z
						.array(
							z.enum([
								'FINDING_CONFIDENCE_LOW',
								'FINDING_CONFIDENCE_MEDIUM',
								'FINDING_CONFIDENCE_HIGH',
							]),
						)
						.optional(),
					reachability: z
						.array(
							z.enum([
								'FINDING_REACHABILITY_REACHABLE',
								'FINDING_REACHABILITY_ALWAYS_REACHABLE',
								'FINDING_REACHABILITY_CONDITIONALLY_REACHABLE',
								'FINDING_REACHABILITY_NO_REACHABILITY_ANALYSIS',
								'FINDING_REACHABILITY_UNREACHABLE',
								'FINDING_REACHABILITY_UNPINNED_DEPENDENCY',
							]),
						)
						.optional(),
					validity: z
						.array(
							z.enum([
								'FINDING_VALIDITY_VALID',
								'FINDING_VALIDITY_INVALID',
								'FINDING_VALIDITY_ERROR',
								'FINDING_VALIDITY_NO_VALIDATOR',
							]),
						)
						.optional(),
					teams: z.array(z.string().min(1)).optional(),
					ruleIds: z.array(z.string().min(1)).optional(),
					aiVerdicts: z
						.array(
							z.enum([
								'VERDICT_TRUE_POSITIVE',
								'VERDICT_FALSE_POSITIVE',
								'VERDICT_NO_VERDICT',
							]),
						)
						.optional(),
					deploymentStatuses: z
						.array(
							z.enum([
								'DEPLOYMENT_STATUS_UNKNOWN',
								'DEPLOYMENT_STATUS_DEPLOYED',
								'DEPLOYMENT_STATUS_NOT_DEPLOYED',
							]),
						)
						.optional(),
					publicExposures: z
						.array(
							z.enum([
								'PUBLIC_EXPOSURE_UNKNOWN',
								'PUBLIC_EXPOSURE_PUBLIC',
								'PUBLIC_EXPOSURE_NOT_PUBLIC',
							]),
						)
						.optional(),
					findingCategories: z.array(z.string().min(1)).optional(),
					projectIds: z.array(z.string().min(1)).optional(),
					detectionTypes: z
						.array(
							z.enum([
								'DETECTION_TYPE_AI_POWERED',
								'DETECTION_TYPE_RULE_BASED',
							]),
						)
						.optional(),
				})
				.optional(),
		}),
	}),
	'reports.getMedianOpenAgeBySeverity': z.strictObject({
		deploymentId: identifier,
		body: z.strictObject({
			filters: z
				.strictObject({
					timePeriod: z
						.strictObject({
							since: z.string().min(1).optional(),
							until: z.string().min(1).optional(),
						})
						.optional(),
					timeBucketSize: z
						.enum([
							'TIME_BUCKET_SIZE_DAY',
							'TIME_BUCKET_SIZE_WEEK',
							'TIME_BUCKET_SIZE_MONTH',
						])
						.optional(),
					findingTypes: z
						.array(
							z.enum([
								'FINDING_TYPE_CODE',
								'FINDING_TYPE_SCA',
								'FINDING_TYPE_SECRETS',
							]),
						)
						.optional(),
					findingSeverities: z
						.array(
							z.enum([
								'FINDING_SEVERITY_LOW',
								'FINDING_SEVERITY_MEDIUM',
								'FINDING_SEVERITY_HIGH',
								'FINDING_SEVERITY_CRITICAL',
							]),
						)
						.optional(),
					projects: z.array(z.string().min(1)).optional(),
					tags: z.array(z.string().min(1)).optional(),
					confidence: z
						.array(
							z.enum([
								'FINDING_CONFIDENCE_LOW',
								'FINDING_CONFIDENCE_MEDIUM',
								'FINDING_CONFIDENCE_HIGH',
							]),
						)
						.optional(),
					reachability: z
						.array(
							z.enum([
								'FINDING_REACHABILITY_REACHABLE',
								'FINDING_REACHABILITY_ALWAYS_REACHABLE',
								'FINDING_REACHABILITY_CONDITIONALLY_REACHABLE',
								'FINDING_REACHABILITY_NO_REACHABILITY_ANALYSIS',
								'FINDING_REACHABILITY_UNREACHABLE',
								'FINDING_REACHABILITY_UNPINNED_DEPENDENCY',
							]),
						)
						.optional(),
					validity: z
						.array(
							z.enum([
								'FINDING_VALIDITY_VALID',
								'FINDING_VALIDITY_INVALID',
								'FINDING_VALIDITY_ERROR',
								'FINDING_VALIDITY_NO_VALIDATOR',
							]),
						)
						.optional(),
					teams: z.array(z.string().min(1)).optional(),
					ruleIds: z.array(z.string().min(1)).optional(),
					aiVerdicts: z
						.array(
							z.enum([
								'VERDICT_TRUE_POSITIVE',
								'VERDICT_FALSE_POSITIVE',
								'VERDICT_NO_VERDICT',
							]),
						)
						.optional(),
					deploymentStatuses: z
						.array(
							z.enum([
								'DEPLOYMENT_STATUS_UNKNOWN',
								'DEPLOYMENT_STATUS_DEPLOYED',
								'DEPLOYMENT_STATUS_NOT_DEPLOYED',
							]),
						)
						.optional(),
					publicExposures: z
						.array(
							z.enum([
								'PUBLIC_EXPOSURE_UNKNOWN',
								'PUBLIC_EXPOSURE_PUBLIC',
								'PUBLIC_EXPOSURE_NOT_PUBLIC',
							]),
						)
						.optional(),
					findingCategories: z.array(z.string().min(1)).optional(),
					projectIds: z.array(z.string().min(1)).optional(),
					detectionTypes: z
						.array(
							z.enum([
								'DETECTION_TYPE_AI_POWERED',
								'DETECTION_TYPE_RULE_BASED',
							]),
						)
						.optional(),
				})
				.optional(),
		}),
	}),
	'scans.list': z.strictObject({
		deploymentId: identifier,
		projectId: identifier,
		body: z.strictObject({
			cursor: z.string().min(1).optional(),
			limit: z.number().int().optional(),
			filters: z
				.strictObject({
					branch: z.string().min(1).optional(),
					createdSince: z.string().min(1).optional(),
					duration: z
						.strictObject({
							min: z.number().optional(),
							max: z.number().optional(),
						})
						.optional(),
					includeEnabledProducts: z
						.array(
							z.enum([
								'PRODUCT_SAST',
								'PRODUCT_SCA',
								'PRODUCT_SECRETS',
								'PRODUCT_AI_SAST',
							]),
						)
						.optional(),
					statuses: z
						.array(
							z.enum([
								'SCAN_STATUS_RUNNING',
								'SCAN_STATUS_COMPLETED',
								'SCAN_STATUS_PENDING',
								'SCAN_STATUS_CANCELLED',
								'SCAN_STATUS_ERROR',
								'SCAN_STATUS_NEVER_FINISHED',
								'SCAN_STATUS_SKIPPED',
							]),
						)
						.optional(),
					types: z
						.array(z.enum(['SCAN_TYPE_FULL', 'SCAN_TYPE_DIFF']))
						.optional(),
				})
				.optional(),
		}),
	}),
	'scans.retry': z.strictObject({
		deploymentId: identifier,
		body: z.strictObject({ scanIds: z.array(identifier).optional() }),
	}),
	'scans.get': z.strictObject({ deploymentId: identifier, scanId: identifier }),
	'issues.get': z.strictObject({
		deploymentId: identifier,
		issueId: identifier,
		includeGuidance: z.boolean().optional(),
	}),
};
// Semgrep leaves the list out when there is nothing to return. A reply with other
// fields and no list is still refused, so a changed format isn't read as "none".
const listOrEmpty = (field: string) => (value: object) =>
	Object.hasOwn(value, field) || Object.keys(value).length === 0;
export const semgrepEndpointOutputSchemas = {
	'deployments.list': z
		.looseObject({
			deployments: z
				.array(
					z.looseObject({
						id: numeric.nullish(),
						slug: z.string().nullish(),
						name: z.string().nullish(),
					}),
				)
				.optional(),
		})
		.refine(listOrEmpty('deployments'), 'Missing collection'),
	'projects.get': z.looseObject({
		project: z
			.looseObject({
				created_at: z.string().optional().nullable(),
				default_branch: z.string().optional().nullable(),
				id: numeric,
				latest_scan_at: z.string().optional().nullable(),
				managed_scan_config: z
					.record(z.string(), z.unknown())
					.optional()
					.nullable(),
				name: z.string(),
				primary_branch: z.string().optional().nullable(),
				tags: z.union([z.string(), z.array(z.string())]),
				url: z.string().optional().nullable(),
			})
			.optional()
			.nullable(),
	}),
	'projects.list': z
		.looseObject({
			projects: z.array(
				z.looseObject({
					id: numeric,
					name: z.string(),
					tags: z.union([z.string(), z.array(z.string())]),
				}),
			),
		})
		.refine(
			(value) => Object.keys(value ?? {}).length > 0,
			'Missing collection',
		),
	'scans.search': z.looseObject({
		cursor: z.string().optional().nullable(),
		scans: z.array(z.record(z.string(), z.unknown())).optional().nullable(),
	}),
	'supplyChain.listDependencies': z
		.looseObject({
			cursor: z.string().optional().nullable(),
			dependencies: z.array(z.record(z.string(), z.unknown())),
			hasMore: z.boolean().optional().nullable(),
		})
		.refine(
			(value) => Object.keys(value ?? {}).length > 0,
			'Missing collection',
		),
	'supplyChain.listLockfiles': z
		.looseObject({
			cursor: z.string().optional().nullable(),
			hasMore: z.boolean().optional().nullable(),
			lockfileSummaries: z
				.array(z.record(z.string(), z.unknown()))
				.optional()
				.nullable(),
		})
		.refine(
			(value) => Object.keys(value ?? {}).length > 0,
			'Missing collection',
		),
	'supplyChain.listRepositories': z
		.looseObject({
			cursor: z.union([z.string(), z.number()]).optional().nullable(),
			hasMore: z.boolean().optional().nullable(),
			repositorySummaries: z
				.array(z.record(z.string(), z.unknown()))
				.optional()
				.nullable(),
		})
		.refine(
			(value) => Object.keys(value ?? {}).length > 0,
			'Missing collection',
		),
	'teams.checkRbacStatus': z.looseObject({
		deploymentId: z.string().optional().nullable(),
		enabled: z.boolean().optional().nullable(),
		selfServeEnabled: z.boolean().optional().nullable(),
	}),
	'teams.get': z.looseObject({
		team: z
			.looseObject({
				id: z.string().optional().nullable(),
				deploymentId: z.string().optional().nullable(),
				name: z.string().optional().nullable(),
				slug: z.string().optional().nullable(),
				parentTeamId: z.string().optional().nullable(),
				repositoryCount: z.string().optional().nullable(),
				userCount: z.string().optional().nullable(),
				childTeamCount: z.string().optional().nullable(),
				isProjectDefault: z.boolean().optional().nullable(),
				isUserDefault: z.boolean().optional().nullable(),
				scimManaged: z.boolean().optional().nullable(),
				authorizedScopes: z.array(z.string()).optional().nullable(),
			})
			.optional()
			.nullable(),
	}),
	'teams.listUsers': z.looseObject({
		deploymentId: z.string().optional().nullable(),
		teamId: z.string().optional().nullable(),
		users: z.array(z.record(z.string(), z.unknown())).optional().nullable(),
		limit: z.string().optional().nullable(),
		cursor: z.string().optional().nullable(),
	}),
	'teams.listRepos': z.looseObject({
		deploymentId: z.string().optional().nullable(),
		teamId: z.string().optional().nullable(),
		repositoryIds: z
			.array(z.union([z.number(), z.string()]))
			.optional()
			.nullable(),
		limit: z.string().optional().nullable(),
		cursor: z.string().optional().nullable(),
	}),
	'findings.list': z
		.looseObject({
			findings: z
				.array(
					z.looseObject({
						id: z.union([z.string(), numeric]).nullish(),
						severity: z.string().nullish(),
						status: z.string().nullish(),
					}),
				)
				.optional(),
		})
		.refine(listOrEmpty('findings'), 'Missing collection'),
	'projects.addTags': z.looseObject({
		project: z
			.looseObject({
				created_at: z.string().optional().nullable(),
				default_branch: z.string().optional().nullable(),
				id: numeric,
				latest_scan_at: z.string().optional().nullable(),
				managed_scan_config: z
					.record(z.string(), z.unknown())
					.optional()
					.nullable(),
				name: z.string(),
				primary_branch: z.string().optional().nullable(),
				tags: z.union([z.string(), z.array(z.string())]),
				url: z.string().optional().nullable(),
			})
			.optional()
			.nullable(),
	}),
	'projects.deleteTags': z.looseObject({
		project: z
			.looseObject({
				created_at: z.string().optional().nullable(),
				default_branch: z.string().optional().nullable(),
				id: numeric,
				latest_scan_at: z.string().optional().nullable(),
				managed_scan_config: z
					.record(z.string(), z.unknown())
					.optional()
					.nullable(),
				name: z.string(),
				primary_branch: z.string().optional().nullable(),
				tags: z.union([z.string(), z.array(z.string())]),
				url: z.string().optional().nullable(),
			})
			.optional()
			.nullable(),
	}),
	'projects.delete': z.looseObject({
		project_name: z.string().optional().nullable(),
	}),
	'projects.update': z.looseObject({
		project: z
			.looseObject({
				created_at: z.string().optional().nullable(),
				default_branch: z.string().optional().nullable(),
				id: numeric,
				latest_scan_at: z.string().optional().nullable(),
				managed_scan_config: z
					.record(z.string(), z.unknown())
					.optional()
					.nullable(),
				name: z.string(),
				primary_branch: z.string().optional().nullable(),
				tags: z.union([z.string(), z.array(z.string())]),
				url: z.string().optional().nullable(),
			})
			.optional()
			.nullable(),
	}),
	'projects.toggleManagedScan': z.looseObject({
		project: z
			.looseObject({
				created_at: z.string().optional().nullable(),
				default_branch: z.string().optional().nullable(),
				id: numeric,
				latest_scan_at: z.string().optional().nullable(),
				managed_scan_config: z
					.record(z.string(), z.unknown())
					.optional()
					.nullable(),
				name: z.string(),
				primary_branch: z.string().optional().nullable(),
				tags: z.union([z.string(), z.array(z.string())]),
				url: z.string().optional().nullable(),
			})
			.optional()
			.nullable(),
	}),
	'secrets.list': z
		.looseObject({
			findings: z
				.array(
					z.object({
						id: numeric.or(z.string()).nullish(),
						severity: z.string().nullish(),
						status: z.string().nullish(),
						type: z.string().nullish(),
						confidence: z.string().nullish(),
						validationState: z.string().nullish(),
						findingPath: z.string().nullish(),
						createdAt: z.string().nullish(),
						updatedAt: z.string().nullish(),
						ref: z.string().nullish(),
						refUrl: z.string().nullish(),
						mode: z.string().nullish(),
						findingPathUrl: z.string().nullish(),
						reviewComments: z
							.array(z.record(z.string(), z.unknown()))
							.nullish(),
						externalTicket: z.record(z.string(), z.unknown()).nullish(),
						historicalInfo: z.record(z.string(), z.unknown()).nullish(),
						repository: z
							.object({
								name: z.string().nullish(),
								url: z.string().nullish(),
								scmType: z.string().nullish(),
								visibility: z.string().nullish(),
							})
							.nullish(),
					}),
				)
				.optional(),
			cursor: z.string().nullish(),
			previous: z.string().nullish(),
		})
		.refine(listOrEmpty('findings'), 'Missing collection'),
	'supplyChain.createSbomExport': z.looseObject({
		taskToken: z.string().optional().nullable(),
	}),
	'supplyChain.getSbomExport': z.looseObject({
		downloadUrl: z.string().optional().nullable(),
		errorMessage: z.string().optional().nullable(),
		status: z.string(),
	}),
	'ticketing.createTicket': z.looseObject({
		failed: z.array(z.record(z.string(), z.unknown())).optional().nullable(),
		skipped: z.array(z.record(z.string(), z.unknown())).optional().nullable(),
		succeeded: z.array(z.record(z.string(), z.unknown())).optional().nullable(),
	}),
	'ticketing.linkTicket': z.looseObject({
		external_slug: z.string().optional().nullable(),
		linked_issue_ids: z.array(z.string()).optional().nullable(),
		replaced_issue_ids: z.array(z.string()).optional().nullable(),
		ticket_id: numeric.optional().nullable(),
		ticket_url: z.string().optional().nullable(),
	}),
	'ticketing.deleteTicket': z.looseObject({
		issueIds: z.array(z.string()).optional().nullable(),
	}),
	'ticketing.unlinkTicket': z.looseObject({
		unlinked_issue_ids: z.array(z.string()).optional().nullable(),
	}),
	'triage.apply': z.looseObject({
		num_triaged: numeric,
		triaged_issues: z.array(numeric),
	}),
	'projects.archiveMany': z.looseObject({
		updatedRepoIds: z.array(z.string()).optional().nullable(),
		errors: z.array(z.record(z.string(), z.unknown())).optional().nullable(),
	}),
	'projects.archive': z.looseObject({
		repo: z
			.looseObject({
				id: z.string().optional().nullable(),
				name: z.string().optional().nullable(),
				tags: z.array(z.string()).optional().nullable(),
				provisionedAt: z.string().optional().nullable(),
				latestScan: z.record(z.string(), z.unknown()).optional().nullable(),
				deploymentId: z.string().optional().nullable(),
				url: z.string().optional().nullable(),
				ignoredFiles: z.array(z.string()).optional().nullable(),
				productIgnoredFiles: z
					.record(z.string(), z.unknown())
					.optional()
					.nullable(),
				firstScanId: z.string().optional().nullable(),
				isArchived: z.boolean().optional().nullable(),
				isDisconnected: z.boolean().optional().nullable(),
				hasCodeAccess: z.boolean().optional().nullable(),
				managedScans: z.record(z.string(), z.unknown()).optional().nullable(),
				isSetup: z.boolean().optional().nullable(),
				scmLastSyncedAt: numeric.optional().nullable(),
				authorizedScopes: z.array(z.string()).optional().nullable(),
				provider: z.string().optional().nullable(),
				defaultBranch: z.string().optional().nullable(),
				refs: z.array(z.record(z.string(), z.unknown())).optional().nullable(),
				primaryRef: z.record(z.string(), z.unknown()).optional().nullable(),
				defaultRef: z.record(z.string(), z.unknown()).optional().nullable(),
				lastScannedRef: z.record(z.string(), z.unknown()).optional().nullable(),
				latestFullScaScanParserErrors: z
					.record(z.string(), z.unknown())
					.optional()
					.nullable(),
				latestFullScaScanAt: z.string().optional().nullable(),
				scaInfo: z.record(z.string(), z.unknown()).optional().nullable(),
				linkedRepos: z.array(z.string()).optional().nullable(),
				scmType: z.string().optional().nullable(),
				repositoryScmLinkId: z.string().optional().nullable(),
				tokenScopes: z.record(z.string(), z.unknown()).optional().nullable(),
				cloudContext: z.record(z.string(), z.unknown()).optional().nullable(),
				aiScans: z.record(z.string(), z.unknown()).optional().nullable(),
				isScmArchived: z.boolean().optional().nullable(),
				isSemgrepArchived: z.boolean().optional().nullable(),
				archivedAt: z.string().optional().nullable(),
				deletionPending: z.boolean().optional().nullable(),
				latestWorkflow: z.record(z.string(), z.unknown()).optional().nullable(),
				workflowAvailability: z.string().optional().nullable(),
				refsTruncated: z.boolean().optional().nullable(),
				cliVersionNotices: z
					.array(z.record(z.string(), z.unknown()))
					.optional()
					.nullable(),
			})
			.optional()
			.nullable(),
	}),
	'teams.create': z.looseObject({
		team: z.record(z.string(), z.unknown()).optional().nullable(),
	}),
	'teams.list': z.looseObject({
		teams: z.array(z.record(z.string(), z.unknown())).optional().nullable(),
		cursor: z.string().optional().nullable(),
	}),
	'teams.delete': z.record(z.string(), z.unknown()),
	'teams.update': z.looseObject({
		team: z.record(z.string(), z.unknown()).optional().nullable(),
	}),
	'policies.getDetectionPolicySummary': z.looseObject({
		deployment_slug: z.string().optional().nullable(),
		code: z.record(z.string(), z.unknown()).optional().nullable(),
	}),
	'policies.getDetectionPolicy': z.looseObject({
		bundle: z.record(z.string(), z.unknown()).optional().nullable(),
		state_version: z.string().optional().nullable(),
	}),
	'policies.applyDetectionPolicy': z.looseObject({
		bundle: z.record(z.string(), z.unknown()).optional().nullable(),
		state_version: z.string().optional().nullable(),
	}),
	'policies.dryRunDetectionPolicy': z.looseObject({
		creates: z.array(z.record(z.string(), z.unknown())).optional().nullable(),
		updates: z.array(z.record(z.string(), z.unknown())).optional().nullable(),
		deletes: z.array(z.record(z.string(), z.unknown())).optional().nullable(),
		state_version: z.string().optional().nullable(),
		validation_errors: z
			.array(z.record(z.string(), z.unknown()))
			.optional()
			.nullable(),
	}),
	'policies.getRemediationPolicies': z.looseObject({
		bundle: z.record(z.string(), z.unknown()).optional().nullable(),
		state_version: z.string().optional().nullable(),
	}),
	'policies.applyRemediationPolicies': z.looseObject({
		bundle: z.record(z.string(), z.unknown()).optional().nullable(),
		state_version: z.string().optional().nullable(),
	}),
	'policies.dryRunRemediationPolicies': z.looseObject({
		creates: z.array(z.record(z.string(), z.unknown())).optional().nullable(),
		updates: z.array(z.record(z.string(), z.unknown())).optional().nullable(),
		deletes: z.array(z.record(z.string(), z.unknown())).optional().nullable(),
		state_version: z.string().optional().nullable(),
		validation_errors: z
			.array(z.record(z.string(), z.unknown()))
			.optional()
			.nullable(),
	}),
	'policies.getVocab': z.looseObject({
		condition_types: z
			.array(z.record(z.string(), z.unknown()))
			.optional()
			.nullable(),
		action_types: z
			.array(z.record(z.string(), z.unknown()))
			.optional()
			.nullable(),
		value_enums: z
			.array(z.record(z.string(), z.unknown()))
			.optional()
			.nullable(),
		detection_constraints: z
			.record(z.string(), z.unknown())
			.optional()
			.nullable(),
	}),
	'reports.getFindings': z.looseObject({
		findings: z.array(z.record(z.string(), z.unknown())).optional().nullable(),
		cursor: z.string().optional().nullable(),
		total: numeric.optional().nullable(),
		totalCode: numeric.optional().nullable(),
		totalSca: numeric.optional().nullable(),
		brioFindings: z
			.array(z.record(z.string(), z.unknown()))
			.optional()
			.nullable(),
	}),
	'reports.getFindingsActivity': z.looseObject({
		buckets: z.array(z.record(z.string(), z.unknown())).optional().nullable(),
		totalNew: numeric.optional().nullable(),
		totalFixed: numeric.optional().nullable(),
		totalIgnored: numeric.optional().nullable(),
		totalNetNew: numeric.optional().nullable(),
		totalProvisionallyIgnored: numeric.optional().nullable(),
		thisPeriod: z
			.looseObject({
				totalNew: numeric.optional().nullable(),
				totalFixed: numeric.optional().nullable(),
				totalIgnored: numeric.optional().nullable(),
				totalNetNew: numeric.optional().nullable(),
				totalProvisionallyIgnored: numeric.optional().nullable(),
			})
			.optional()
			.nullable(),
		previousPeriod: z
			.looseObject({
				totalNew: numeric.optional().nullable(),
				totalFixed: numeric.optional().nullable(),
				totalIgnored: numeric.optional().nullable(),
				totalNetNew: numeric.optional().nullable(),
				totalProvisionallyIgnored: numeric.optional().nullable(),
			})
			.optional()
			.nullable(),
	}),
	'reports.getBacklogByProduct': z.looseObject({
		buckets: z.array(z.record(z.string(), z.unknown())).optional().nullable(),
	}),
	'reports.getBacklogByRule': z.looseObject({
		buckets: z.array(z.record(z.string(), z.unknown())).optional().nullable(),
	}),
	'reports.getBacklogBySeverity': z.looseObject({
		buckets: z.array(z.record(z.string(), z.unknown())).optional().nullable(),
	}),
	'reports.getFindingsByProjectAndProduct': z.looseObject({
		byProject: z.record(z.string(), z.unknown()).optional().nullable(),
	}),
	'reports.getFindingsByProjectAndSeverity': z.looseObject({
		byProject: z.record(z.string(), z.unknown()).optional().nullable(),
	}),
	'reports.getFindingsFunnel': z.looseObject({
		allFindings: numeric.optional().nullable(),
		possiblyExploitable: numeric.optional().nullable(),
		internetExposed: numeric.optional().nullable(),
		priorityFindings: numeric.optional().nullable(),
		byProduct: z.record(z.string(), z.unknown()).optional().nullable(),
	}),
	'reports.getGuardrailsActivity': z.looseObject({
		buckets: z.array(z.record(z.string(), z.unknown())).optional().nullable(),
		totalFixed: numeric.optional().nullable(),
		totalOpened: numeric.optional().nullable(),
	}),
	'reports.getGuardrailsAdoption': z.looseObject({
		buckets: z.array(z.record(z.string(), z.unknown())).optional().nullable(),
		totalShownToDeveloper: numeric.optional().nullable(),
		totalOpened: numeric.optional().nullable(),
	}),
	'reports.getMalwareFirewallBlockedMalDepsByAdvisory': z.looseObject({
		rows: z.array(z.record(z.string(), z.unknown())).optional().nullable(),
		cursor: z.string().optional().nullable(),
	}),
	'reports.getMalwareFirewallBlockedMalDepsByDepVersionAndEcosystem':
		z.looseObject({
			rows: z.array(z.record(z.string(), z.unknown())).optional().nullable(),
			cursor: z.string().optional().nullable(),
		}),
	'reports.getMalwareFirewallBlockedMalDepsByEcosystem': z.looseObject({
		rows: z.array(z.record(z.string(), z.unknown())).optional().nullable(),
		cursor: z.string().optional().nullable(),
	}),
	'reports.getMalwareFirewallScanActivity': z.looseObject({
		buckets: z.array(z.record(z.string(), z.unknown())).optional().nullable(),
	}),
	'reports.getMalwareFirewallSummary': z.looseObject({
		thisPeriod: z
			.looseObject({
				totalScans: numeric.optional().nullable(),
				totalBlockingScans: numeric.optional().nullable(),
				totalScanningUsers: numeric.optional().nullable(),
			})
			.optional()
			.nullable(),
		previousPeriod: z
			.looseObject({
				totalScans: numeric.optional().nullable(),
				totalBlockingScans: numeric.optional().nullable(),
				totalScanningUsers: numeric.optional().nullable(),
			})
			.optional()
			.nullable(),
	}),
	'reports.getMedianOpenAgeByProduct': z.looseObject({
		buckets: z.array(z.record(z.string(), z.unknown())).optional().nullable(),
	}),
	'reports.getMedianOpenAgeBySeverity': z.looseObject({
		buckets: z.array(z.record(z.string(), z.unknown())).optional().nullable(),
	}),
	'scans.list': z.looseObject({
		scans: z.array(z.record(z.string(), z.unknown())).optional().nullable(),
		cursor: z.string().optional().nullable(),
	}),
	'scans.retry': z.looseObject({
		tasks: z.array(z.record(z.string(), z.unknown())).optional().nullable(),
		errors: z.array(z.record(z.string(), z.unknown())).optional().nullable(),
	}),
	'scans.get': z.looseObject({
		scan: z
			.looseObject({
				id: z.string().optional().nullable(),
				deploymentId: z.string().optional().nullable(),
				projectId: z.string().optional().nullable(),
				branchId: z.string().optional().nullable(),
				commit: z.string().optional().nullable(),
				startTime: z.string().optional().nullable(),
				completeTime: z.string().optional().nullable(),
				exitCode: z.union([z.string(), z.number()]).optional().nullable(),
				isFullScan: z.boolean().optional().nullable(),
				duration: z.union([z.string(), z.number()]).optional().nullable(),
				findingsCounts: z.record(z.string(), z.unknown()).optional().nullable(),
				reportedFindingsCounts: z
					.record(z.string(), z.unknown())
					.optional()
					.nullable(),
				status: z.string().optional().nullable(),
				enabledProducts: z.array(z.string()).optional().nullable(),
			})
			.optional()
			.nullable(),
	}),
	'issues.get': z.looseObject({
		data: z
			.looseObject({
				id: z.string().optional().nullable(),
				deploymentId: z.string().optional().nullable(),
				title: z.string().optional().nullable(),
				description: z.string().optional().nullable(),
				reasoning: z.string().optional().nullable(),
				createdAt: z.string().optional().nullable(),
				lastDetectedAt: z.string().optional().nullable(),
				detectionState: z.string().optional().nullable(),
				severity: z.string().optional().nullable(),
				triageState: z.string().optional().nullable(),
				triageReason: z.string().optional().nullable(),
				triagedAt: z.string().optional().nullable(),
				actions: z.array(z.string()).optional().nullable(),
				workflowIds: z.array(z.string()).optional().nullable(),
				identities: z.array(z.string()).optional().nullable(),
				triggerSources: z.array(z.string()).optional().nullable(),
				projectIds: z.array(z.string()).optional().nullable(),
				refIds: z.array(z.string()).optional().nullable(),
				filePaths: z.array(z.string()).optional().nullable(),
				dependencyPaths: z.array(z.string()).optional().nullable(),
				directDependencies: z.array(z.string()).optional().nullable(),
				domains: z.array(z.string()).optional().nullable(),
				cwes: z.array(z.string()).optional().nullable(),
				owasps: z.array(z.string()).optional().nullable(),
				issueUrl: z.string().optional().nullable(),
				ruleIds: z.array(z.string()).optional().nullable(),
				remediation: z.record(z.string(), z.unknown()).optional().nullable(),
			})
			.optional()
			.nullable(),
	}),
};
