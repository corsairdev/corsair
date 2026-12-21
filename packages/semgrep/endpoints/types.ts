// Contracts from https://docs.semgrep.dev/api-reference/v1/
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

export const semgrepEndpointInputSchemas = {
	'deployments.list': z.strictObject({}),
	'projects.getProject': z.strictObject({
		deploymentSlug: pathId,
		projectName: z.string().trim().min(1).max(512),
	}),
	'projects.listProjects': z.strictObject({
		deploymentSlug: pathId,
		page: z.number().optional(),
		page_size: z.number().optional(),
	}),
	'scans.getScan': z.strictObject({ deploymentId: pathId, scanId: pathId }),
	'scans.searchScans': z.strictObject({
		deploymentId: pathId,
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
			repository_id: z.number().int().optional(),
			since: z.string().min(1).optional(),
			statuses: z
				.enum([
					'SCAN_STATUS_RUNNING',
					'SCAN_STATUS_COMPLETED',
					'SCAN_STATUS_PENDING',
					'SCAN_STATUS_CANCELLED',
					'SCAN_STATUS_ERROR',
					'SCAN_STATUS_NEVER_FINISHED',
					'SCAN_STATUS_SKIPPED',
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
		deploymentId: pathId,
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
	'supplyChain.listLockfilesForDependencies': z.strictObject({
		deploymentId: pathId,
		repositoryId: pathId,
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
	'supplyChain.listRepositoriesForDependencies': z.strictObject({
		deploymentId: pathId,
		body: z.strictObject({
			cursor: z.number().optional(),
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
	'teams.checkRbacStatus': z.strictObject({ deploymentId: z.number().int() }),
	'teams.getDeploymentTeam': z.strictObject({
		deploymentId: z.number().int(),
		teamId: z.number().int(),
	}),
	'teams.listTeamUsers': z.strictObject({
		deploymentId: z.number().int(),
		teamId: z.number().int(),
		limit: z.number().int().optional(),
		cursor: z.string().min(1).optional(),
	}),
	'teams.listTeamRepos': z.strictObject({
		deploymentId: z.number().int(),
		teamId: z.number().int(),
		limit: z.number().int().optional(),
		cursor: z.string().min(1).optional(),
	}),
};
export const semgrepEndpointOutputSchemas = {
	'deployments.list': z.looseObject({
		deployments: z.array(
			z.looseObject({
				id: numeric.nullish(),
				slug: z.string().nullish(),
				name: z.string().nullish(),
			}),
		),
	}),
	'projects.getProject': z.looseObject({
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
				tags: z.string(),
				url: z.string().optional().nullable(),
			})
			.optional()
			.nullable(),
	}),
	'projects.listProjects': z.looseObject({
		projects: z.array(
			z.looseObject({ id: numeric, name: z.string(), tags: z.string() }),
		),
	}),
	'scans.getScan': z.looseObject({
		completed_at: z.string().optional().nullable(),
		deployment_id: numeric.optional().nullable(),
		enabled_products: z.array(z.string()).optional().nullable(),
		exit_code: numeric.optional().nullable(),
		has_logs: z.boolean().optional().nullable(),
		id: numeric.optional().nullable(),
		meta: z
			.looseObject({
				true: z.string().optional().nullable(),
				branch: z.string().optional().nullable(),
				commit: z.string().optional().nullable(),
				config: z.string().optional().nullable(),
				repo_url: z.string().optional().nullable(),
				ci_job_url: z.string().optional().nullable(),
				repository: z.string().optional().nullable(),
				commit_title: z.string().optional().nullable(),
				pull_request_id: z.string().optional().nullable(),
				pull_request_title: z.string().optional().nullable(),
				commit_author_name: z.string().optional().nullable(),
				commit_author_image_url: z.string().optional().nullable(),
				commit_author_email: z.string().optional().nullable(),
				commit_author_username: z.string().optional().nullable(),
				pull_request_author_username: z.string().optional().nullable(),
				pull_request_author_image_url: z.string().optional().nullable(),
			})
			.optional()
			.nullable(),
		repository_id: numeric.optional().nullable(),
		started_at: z.string().optional().nullable(),
		stats: z.record(z.string(), z.unknown()).optional().nullable(),
	}),
	'scans.searchScans': z.looseObject({
		cursor: z.string().optional().nullable(),
		scans: z.array(z.record(z.string(), z.unknown())).optional().nullable(),
	}),
	'supplyChain.listDependencies': z.looseObject({
		cursor: z.string().optional().nullable(),
		dependencies: z.array(z.record(z.string(), z.unknown())),
		hasMore: z.boolean().optional().nullable(),
	}),
	'supplyChain.listLockfilesForDependencies': z.looseObject({
		cursor: z.string().optional().nullable(),
		hasMore: z.boolean().optional().nullable(),
		lockfileSummaries: z
			.array(z.record(z.string(), z.unknown()))
			.optional()
			.nullable(),
	}),
	'supplyChain.listRepositoriesForDependencies': z.looseObject({
		cursor: numeric.optional().nullable(),
		hasMore: z.boolean().optional().nullable(),
		repositorySummaries: z
			.array(z.record(z.string(), z.unknown()))
			.optional()
			.nullable(),
	}),
	'teams.checkRbacStatus': z.looseObject({
		deploymentId: z.string().optional().nullable(),
		enabled: z.boolean().optional().nullable(),
		selfServeEnabled: z.boolean().optional().nullable(),
	}),
	'teams.getDeploymentTeam': z.looseObject({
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
	'teams.listTeamUsers': z.looseObject({
		deploymentId: z.string().optional().nullable(),
		teamId: z.string().optional().nullable(),
		users: z.array(z.record(z.string(), z.unknown())).optional().nullable(),
		limit: z.string().optional().nullable(),
		cursor: z.string().optional().nullable(),
	}),
	'teams.listTeamRepos': z.looseObject({
		deploymentId: z.string().optional().nullable(),
		teamId: z.string().optional().nullable(),
		repositoryIds: z.array(z.string()).optional().nullable(),
		limit: z.string().optional().nullable(),
		cursor: z.string().optional().nullable(),
	}),
};
