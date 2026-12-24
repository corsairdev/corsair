import { FileOutputSchema } from 'corsair/http';
import { z } from 'zod';
import { events } from '../webhooks/events';

const identifier = z.union([z.int(), z.string().trim().min(1)]);
const segment = identifier.refine(
	(v) => !/^(?:\.|\.\.)$|[\\/\x00-\x1f\x7f]/.test(String(v)),
);
// Issue metadata, provider-specific reports and SBOMs have open JSON fields.
const object = z.record(z.string(), z.json());
const details = object.refine((x) => Object.keys(x).length > 0);
const structured = z.union([details, z.array(z.json())]);
const receipt = z.union([
	z.looseObject({
		id: identifier.nullish(),
		success: z.union([z.boolean(), z.number()]).nullish(),
		webhook_id: identifier.nullish(),
		app_id: identifier.nullish(),
		token: z.string().nullish(),
	}),
	z.array(z.json()),
	z.null(),
]);
const item = z.looseObject({ id: identifier, name: z.string().nullish() });
const issue = z.looseObject({
	id: identifier,
	group_id: identifier.nullish(),
	status: z.string().nullish(),
	severity: z.string().nullish(),
	severity_score: z.number().nullish(),
	type: z.string().nullish(),
});
const hook = z.looseObject({
	id: identifier,
	event_type: z.string(),
	target_url: z.string(),
	health_status: z.string().nullish(),
});
export const aikidoEndpointInputSchemas = {
	'workspace.getLatestLocalScanInfo': z.strictObject({}),
	'zen.getEvent': z.strictObject({ app_id: segment, event_id: segment }),
	'research.listMalwarePackages': z.strictObject({
		page: z.int().min(0).optional(),
		per_page: z.int().min(10).max(20).optional(),
		search: z.string().optional(),
		filter_ecosystem: z.string().optional(),
	}),
	'research.listCweDescriptions': z.strictObject({}),
	'research.getCveDetails': z.strictObject({ cve_id: segment }),
	'issues.getCveExploitabilityBulk': z.strictObject({
		issue_ids: z.array(z.int().positive()).min(1).max(100),
	}),
	'issues.getCveExploitability': z.strictObject({ issue_id: segment }),
	'issues.getReachability': z.strictObject({
		issue_id: segment,
		include_dev_deps: z.boolean().optional(),
	}),
	'teams.replaceResponsibilities': z.strictObject({
		team_id: segment,
		body: z.strictObject({
			responsibilities: z.array(
				z.strictObject({ id: identifier, type: z.string().min(1) }),
			),
		}),
	}),
	'issues.export': z.strictObject({
		format: z.enum(['json', 'csv']).optional(),
		filter_status: z.string().optional(),
		filter_team_id: identifier.optional(),
		filter_issue_group_id: identifier.optional(),
		filter_code_repo_id: identifier.optional(),
		filter_code_repo_name: z.string().optional(),
		filter_container_repo_id: identifier.optional(),
		filter_container_repo_name: z.string().optional(),
		filter_container_repo_ids: z.string().optional(),
		filter_domain_id: identifier.optional(),
		filter_virtual_machine_id: identifier.optional(),
		filter_issue_type: z.string().optional(),
		filter_assessment_id: identifier.optional(),
		filter_cve_id: identifier.optional(),
		filter_severities: z.string().optional(),
		sla_remediate_by_after: z.int().optional(),
		sla_remediate_by_before: z.int().optional(),
		filter_language: z.string().optional(),
		page: z.int().min(0).optional(),
		per_page: z.int().min(10).max(5000).optional(),
	}),
	'issues.listOpenGroups': z.strictObject({
		page: z.int().min(0).optional(),
		per_page: z.int().min(10).max(100).optional(),
		filter_code_repo_id: identifier.optional(),
		filter_external_code_repo_id: identifier.optional(),
		filter_code_repo_name: z.string().optional(),
		filter_container_repo_id: identifier.optional(),
		filter_team_id: identifier.optional(),
		filter_issue_type: z.string().optional(),
		filter_status: z.string().optional(),
	}),
	'issues.getIssueGroupDetails': z.strictObject({ issue_group_id: segment }),
	'issues.get': z.strictObject({
		issue_id: segment,
		include_epss_score: z.boolean().optional(),
	}),
	'issues.getMany': z.strictObject({
		issue_ids: z.union([
			z.string().min(1),
			z.array(identifier).min(1).max(100),
		]),
		include_epss_score: z.boolean().optional(),
	}),
	'issues.adjustSeverity': z.strictObject({
		issue_id: segment,
		body: z.strictObject({ adjusted_severity: z.string(), reason: z.string() }),
	}),
	'issues.adjustGroupSeverity': z.strictObject({
		issue_group_id: segment,
		body: z.strictObject({ adjusted_severity: z.string(), reason: z.string() }),
	}),
	'issues.snoozeIssue': z.strictObject({
		issue_id: segment,
		body: z.strictObject({
			snooze_until: z.int(),
			reason: z.string().optional(),
			apply_for_all_tags: z.boolean().optional(),
		}),
	}),
	'issues.ignoreIssue': z.strictObject({
		issue_id: segment,
		body: z.strictObject({
			reason: z.string().optional(),
			apply_for_all_tags: z.boolean().optional(),
		}),
	}),
	'issues.solveIssue': z.strictObject({ issue_id: segment }),
	'issues.counts': z.strictObject({
		filter_code_repo_id: identifier.optional(),
		filter_external_code_repo_id: identifier.optional(),
		filter_code_repo_name: z.string().optional(),
		filter_container_repo_id: identifier.optional(),
		filter_team_id: identifier.optional(),
		since_timestamp: z.int().optional(),
	}),
	'issues.ignoreIssueGroup': z.strictObject({
		issue_group_id: segment,
		body: z.strictObject({ reason: z.string().optional() }),
	}),
	'issues.snoozeIssueGroup': z.strictObject({
		issue_group_id: segment,
		body: z.strictObject({
			snooze_until: z.int(),
			reason: z.string().optional(),
		}),
	}),
	'issues.unsnoozeIssue': z.strictObject({
		issue_id: segment,
		body: z.strictObject({ apply_for_all_tags: z.boolean().optional() }),
	}),
	'issues.unignoreIssue': z.strictObject({
		issue_id: segment,
		body: z.strictObject({
			reason: z.string().optional(),
			apply_for_all_tags: z.boolean().optional(),
		}),
	}),
	'issues.unignoreIssueGroup': z.strictObject({
		issue_group_id: segment,
		body: z.strictObject({ reason: z.string().optional() }),
	}),
	'issues.unsnoozeIssueGroup': z.strictObject({ issue_group_id: segment }),
	'issues.addNoteToIssueGroup': z.strictObject({
		issue_group_id: segment,
		body: z.strictObject({ note: z.string(), cve_id: identifier.optional() }),
	}),
	'issues.listNotesForIssueGroup': z.strictObject({
		issue_group_id: segment,
		include_personal_notes: z.boolean().optional(),
	}),
	'clouds.list': z.strictObject({
		page: z.int().min(0).optional(),
		per_page: z.int().min(10).max(100).optional(),
	}),
	'clouds.listAssets': z.strictObject({
		page: z.int().min(0).optional(),
		limit: z.int().min(1).optional(),
		search: z.string().optional(),
		sort: z.string().optional(),
		prompt_id: identifier.optional(),
		include_metadata: z.boolean().optional(),
		metadata_fields: z.array(z.string()).optional(),
		asset_type: z.array(z.string()).optional(),
		region: z.array(z.string()).optional(),
		cloud_id: z.array(z.int()).optional(),
		provider: z.array(z.string()).optional(),
		source_id: z.array(z.string()).optional(),
	}),
	'clouds.removeCloud': z.strictObject({ cloud_id: segment }),
	'clouds.updateAzureCloudCredentials': z.strictObject({
		cloud_id: segment,
		body: z.strictObject({ client_secret: z.string() }),
	}),
	'clouds.updateScalewayCloudCredentials': z.strictObject({
		cloud_id: segment,
		body: z.strictObject({ secret_key: z.string(), access_key: z.string() }),
	}),
	'repositories.list': z.strictObject({
		page: z.int().min(0).optional(),
		per_page: z.int().min(10).max(200).optional(),
		include_inactive: z.boolean().optional(),
		filter_name: z.string().optional(),
		filter_branch: z.string().optional(),
		filter_label: z.string().optional(),
		include_labels: z.boolean().optional(),
		include_config_issues_info: z.boolean().optional(),
	}),
	'repositories.exportCodeRepoLicenses': z.strictObject({
		code_repo_id: segment,
		format: z.enum(['csv', 'sbom', 'sbom_spdx']).optional(),
		location: z.string().optional(),
		language: z.string().optional(),
		include_risk_reason: z.int().optional(),
		include_vex: z.int().optional(),
		scope: z.string().optional(),
	}),
	'repositories.exportCodeRepoLicensesForTeam': z.strictObject({
		team_id: segment,
		format: z.enum(['csv', 'sbom', 'sbom_spdx']).optional(),
		location: z.string().optional(),
		language: z.string().optional(),
		include_risk_reason: z.int().optional(),
		scope: z.string().optional(),
	}),
	'repositories.get': z.strictObject({ code_repo_id: segment }),
	'repositories.importNewCodeRepositories': z.strictObject({}),
	'repositories.activateCodeRepo': z.strictObject({
		body: z.strictObject({ code_repo_id: identifier }),
	}),
	'repositories.deactivateCodeRepo': z.strictObject({
		body: z.strictObject({ code_repo_id: identifier }),
	}),
	'repositories.addPrivateRegistry': z.strictObject({
		body: z.strictObject({ type: z.string(), payload: z.string() }),
	}),
	'repositories.setEnvironmentVariables': z.strictObject({
		body: z.strictObject({
			env_vars: z.array(z.looseObject({ key: z.string(), value: z.string() })),
		}),
	}),
	'repositories.updateCodeRepoDevDepScan': z.strictObject({
		code_repo_id: segment,
		body: z.strictObject({ dev_dep_scanning_enabled: z.boolean() }),
	}),
	'repositories.updateCodeRepoSensitivity': z.strictObject({
		code_repo_id: segment,
		body: z.strictObject({ sensitivity: z.string() }),
	}),
	'repositories.updateCodeRepoConnectivity': z.strictObject({
		code_repo_id: segment,
		body: z.strictObject({ connectivity: z.string() }),
	}),
	'repositories.addCodeRepoExcludePath': z.strictObject({
		code_repo_id: segment,
		body: z.strictObject({ path: z.string(), reason: z.string().optional() }),
	}),
	'repositories.removeCodeRepoExcludePath': z.strictObject({
		code_repo_id: segment,
		body: z.strictObject({ path: z.string() }),
	}),
	'repositories.addCodeRepoLabel': z.strictObject({
		code_repo_id: segment,
		body: z.strictObject({ name: z.string() }),
	}),
	'repositories.updateCodeRepoLabel': z.strictObject({
		code_repo_id: segment,
		label_id: segment,
		body: z.strictObject({ name: z.string() }),
	}),
	'repositories.addCodeRepoDeepReviewMemory': z.strictObject({
		code_repo_id: segment,
		body: z.strictObject({ instructions: z.string() }),
	}),
	'repositories.removeCodeRepoLabel': z.strictObject({
		code_repo_id: segment,
		label_id: segment,
	}),
	'repositories.deleteCodeRepo': z.strictObject({ code_repo_id: segment }),
	'checks.listCiScans': z.strictObject({
		page: z.int().min(0).optional(),
		per_page: z.int().min(1).max(200).optional(),
		filter_code_repo_id: identifier.optional(),
		filter_gate_status: z.string().optional(),
		search: z.string().optional(),
	}),
	'checks.getCiScanDetail': z.strictObject({ scan_id: segment }),
	'checks.listCiScanIssueActions': z.strictObject({
		page: z.int().min(0).optional(),
		per_page: z.int().min(1).max(100).optional(),
	}),
	'checks.listPRChecksConfigurations': z.strictObject({
		page: z.int().min(0).optional(),
		per_page: z.int().min(10).max(100).optional(),
		filter_code_repo_id: identifier.optional(),
	}),
	'checks.saveDefaultPRChecksConfiguration': z.strictObject({
		body: z.strictObject({
			minimum_severity: z.string(),
			fail_on_dependency_scan: z.boolean(),
			fail_on_sast_scan: z.boolean(),
			fail_on_iac_scan: z.boolean(),
			fail_on_secrets_scan: z.boolean(),
			fail_on_malware_scan: z.boolean(),
			post_inline_comments_min_severity: z.string().optional(),
			minimum_license_severity: z.string().optional(),
			enable_code_quality_scan: z.boolean(),
			fail_on_code_quality_scan: z.boolean(),
			post_code_quality_inline_comments_min_severity: z.string().optional(),
			run_deep_audit_pr_scan: z.boolean().optional(),
		}),
	}),
	'checks.getDefaultPRChecksConfiguration': z.strictObject({}),
	'checks.savePRChecksConfigurationForAllRepos': z.strictObject({
		body: z.strictObject({
			minimum_severity: z.string(),
			fail_on_dependency_scan: z.boolean(),
			fail_on_sast_scan: z.boolean(),
			fail_on_iac_scan: z.boolean(),
			fail_on_secrets_scan: z.boolean(),
			fail_on_malware_scan: z.boolean(),
			post_inline_comments_min_severity: z.string().optional(),
			minimum_license_severity: z.string(),
			fail_on_code_quality_scan: z.boolean(),
			enable_code_quality_scan: z.boolean(),
			post_code_quality_inline_comments_min_severity: z.string(),
			run_deep_audit_pr_scan: z.boolean().optional(),
			excluded_repos: z.array(z.int()).optional(),
		}),
	}),
	'checks.savePRChecksConfiguration': z.strictObject({
		body: z.strictObject({
			code_repo_id: identifier,
			minimum_severity: z.string(),
			fail_on_dependency_scan: z.boolean(),
			fail_on_sast_scan: z.boolean(),
			fail_on_iac_scan: z.boolean(),
			fail_on_secrets_scan: z.boolean(),
			fail_on_malware_scan: z.boolean(),
			post_inline_comments_min_severity: z.string().optional(),
			minimum_license_severity: z.string(),
			fail_on_code_quality_scan: z.boolean(),
			enable_code_quality_scan: z.boolean(),
			post_code_quality_inline_comments_min_severity: z.string(),
			run_deep_audit_pr_scan: z.boolean().optional(),
		}),
	}),
	'teams.list': z.strictObject({
		page: z.int().min(0).optional(),
		per_page: z.int().min(10).max(100).optional(),
	}),
	'teams.update': z.strictObject({
		team_id: segment,
		body: z.strictObject({ name: z.string().trim().min(1) }),
	}),
	'teams.linkResourceToTeam': z.strictObject({
		team_id: segment,
		body: z.strictObject({
			repo_id: identifier.optional(),
			cloud_id: identifier.optional(),
			image_id: identifier.optional(),
			domain_id: identifier.optional(),
			zen_app_id: identifier.optional(),
			repo_path_limitation: z
				.looseObject({
					limitation_type: z.string(),
					paths: z.array(z.string()),
				})
				.optional(),
		}),
	}),
	'teams.unlinkResourceFromTeam': z.strictObject({
		team_id: segment,
		body: z.strictObject({
			repo_id: identifier.optional(),
			cloud_id: identifier.optional(),
			image_id: identifier.optional(),
			domain_id: identifier.optional(),
			zen_app_id: identifier.optional(),
		}),
	}),
	'teams.addUserToTeam': z.strictObject({
		team_id: segment,
		body: z.strictObject({ user_id: identifier }),
	}),
	'teams.removeUserFromTeam': z.strictObject({
		team_id: segment,
		body: z.strictObject({ user_id: identifier }),
	}),
	'teams.create': z.strictObject({
		body: z.strictObject({ name: z.string() }),
	}),
	'teams.delete': z.strictObject({ team_id: segment }),
	'teams.updateTeamRepoPathLimitation': z.strictObject({
		team_id: segment,
		body: z.strictObject({
			repo_id: identifier,
			repo_path_limitation: z.looseObject({
				limitation_type: z.string(),
				paths: z.array(z.string()),
			}),
		}),
	}),
	'teams.createParentTeam': z.strictObject({
		body: z.strictObject({
			name: z.string(),
			child_team_ids: z.array(identifier),
		}),
	}),
	'teams.updateChildTeamsForParentTeam': z.strictObject({
		parent_team_id: segment,
		body: z.strictObject({ child_team_ids: z.array(identifier) }),
	}),
	'containers.list': z.strictObject({
		page: z.int().min(0).optional(),
		per_page: z.int().min(10).max(100).optional(),
		filter_name: z.string().optional(),
		filter_tag: z.string().optional(),
		filter_team_id: identifier.optional(),
		filter_status: z.string().optional(),
		filter_reachability: z.string().optional(),
		include_is_running: z.boolean().optional(),
		include_sensitivity: z.boolean().optional(),
		include_connectivity: z.boolean().optional(),
		include_labels: z.boolean().optional(),
	}),
	'containers.get': z.strictObject({
		container_repo_id: segment,
		include_teams: z.boolean().optional(),
	}),
	'containers.exportContainerRepoLicenses': z.strictObject({
		container_repo_id: segment,
		format: z.enum(['csv', 'sbom', 'sbom_spdx']).optional(),
		include_risk_reason: z.int().optional(),
		include_vex: z.int().optional(),
	}),
	'containers.generateContainerSBOM': z.strictObject({
		body: z.strictObject({
			format: z.enum(['csv', 'sbom', 'sbom_spdx']).optional(),
			include_risk_reason: z.int().optional(),
			containers: z.array(
				z.looseObject({ name: z.string(), tag: z.string().optional() }),
			),
		}),
	}),
	'containers.uploadContainerSBOM': z.strictObject({
		body: z.strictObject({
			container_image_name: z.string(),
			sbom: object,
			tag: z.string().optional(),
			digest: z.string().optional(),
			allow_multiple_tags: z.boolean().optional(),
		}),
	}),
	'containers.deleteContainer': z.strictObject({ container_repo_id: segment }),
	'containers.activateContainer': z.strictObject({
		body: z.strictObject({ container_repo_id: identifier }),
	}),
	'containers.deactivateContainer': z.strictObject({
		body: z.strictObject({ container_repo_id: identifier }),
	}),
	'containers.updateTagFilter': z.strictObject({
		body: z.strictObject({
			container_repo_id: identifier,
			tag_filter: z.union([z.string().min(1), z.int()]).optional(),
		}),
	}),
	'containers.getContainerRegistry': z.strictObject({ registry_id: segment }),
	'containers.cloneContainer': z.strictObject({
		body: z.strictObject({
			container_repo_id: identifier,
			tag_filter: z.union([z.string().min(1), z.int()]),
		}),
	}),
	'containers.updateContainerSensitivity': z.strictObject({
		container_repo_id: segment,
		body: z.strictObject({ sensitivity: z.string() }),
	}),
	'containers.updateContainerInternetConnection': z.strictObject({
		container_repo_id: segment,
		body: z.strictObject({ internet_exposed: z.string() }),
	}),
	'containers.linkCodeRepoToContainer': z.strictObject({
		body: z.strictObject({
			container_repo_id: identifier,
			code_repo_id: identifier,
		}),
	}),
	'containers.unlinkCodeRepoToContainer': z.strictObject({
		body: z.strictObject({ container_repo_id: identifier }),
	}),
	'containers.updateContainerRegistryAccessToken': z.strictObject({
		registry_id: segment,
		body: z.strictObject({ access_token: z.string() }),
	}),
	'containers.listContainerRepoRunners': z.strictObject({
		container_repo_id: segment,
	}),
	'containers.exportRawContainerSbom': z.strictObject({
		container_repo_id: segment,
	}),
	'containers.addContainerLabel': z.strictObject({
		container_repo_id: segment,
		body: z.strictObject({ name: z.string() }),
	}),
	'containers.updateContainerLabel': z.strictObject({
		container_repo_id: segment,
		label_id: segment,
		body: z.strictObject({ name: z.string() }),
	}),
	'containers.removeContainerLabel': z.strictObject({
		container_repo_id: segment,
		label_id: segment,
	}),
	'containers.updateContainerBuildArgs': z.strictObject({
		container_repo_id: segment,
		body: z.strictObject({
			build_args: z.array(
				z.looseObject({ key: z.string(), value: z.string() }),
			),
		}),
	}),
	'autofix.createDependencyAutofix': z.strictObject({
		body: z.strictObject({
			code_repo_id: identifier,
			target_path: z.string(),
			packages: z.array(
				z.looseObject({
					name: z.string(),
					cve_ids: z.array(z.json()).optional(),
				}),
			),
		}),
	}),
	'autofix.listAutofixHistory': z.strictObject({
		page: z.int().min(0).optional(),
		per_page: z.int().min(1).max(20).optional(),
	}),
	'autofix.getAutofixHistoryTask': z.strictObject({ autofix_task_id: segment }),
	'autofix.listAutofixTaskIssues': z.strictObject({ autofix_task_id: segment }),
	'autofix.getDependencyAutofixSettings': z.strictObject({}),
	'autofix.updateDependencyAutofixSettings': z.strictObject({
		body: z.union([
			z.strictObject({
				enabled: z.literal(true),
				severity_filter: z.enum([
					'upgrade_all_packages',
					'critical_and_high_only',
					'critical_issues_only',
					'minor_and_patch_versions_only',
				]),
				repos_scope: z.enum(['all', 'selected']),
				repo_ids: z.array(z.int()),
				use_aikido_library_for_major: z.boolean(),
			}),
			z.strictObject({ enabled: z.literal(false) }),
		]),
	}),
	'autofix.getSastAutofixSettings': z.strictObject({}),
	'autofix.updateSastAutofixSettings': z.strictObject({
		body: z.union([
			z.strictObject({
				enabled: z.literal(true),
				severity_filter: z.enum([
					'critical_issues_only',
					'critical_and_high_only',
					'all',
				]),
				repos_scope: z.enum(['all', 'selected']),
				repo_ids: z.array(z.int()),
			}),
			z.strictObject({ enabled: z.literal(false) }),
		]),
	}),
	'autofix.getContainerAutofixSettings': z.strictObject({}),
	'autofix.updateContainerAutofixSettings': z.strictObject({
		body: z.union([
			z.strictObject({
				enabled: z.literal(true),
				containers_scope: z.enum(['all', 'selected']),
				container_ids: z.array(z.int()),
				update_os_packages: z.boolean().optional(),
			}),
			z.strictObject({ enabled: z.literal(false) }),
		]),
	}),
	'autofix.listAikidoImages': z.strictObject({
		page: z.int().min(0).optional(),
		per_page: z.int().min(1).max(50).optional(),
		filter_image_name: z.string().optional(),
		filter_image_tag: z.string().optional(),
		filter_public_image: z.boolean().optional(),
	}),
	'autofix.requestContainerImage': z.strictObject({
		body: z.strictObject({
			image_name: z.string(),
			image_tag: z.string(),
			urgency: z.string(),
		}),
	}),
	'autofix.listImageRequests': z.strictObject({}),
	'domains.removeDomain': z.strictObject({ domain_id: segment }),
	'domains.listDomains': z.strictObject({
		page: z.int().min(0).optional(),
		per_page: z.int().min(10).max(100).optional(),
	}),
	'domains.listSubdomains': z.strictObject({
		domain_id: segment,
		page: z.int().min(0).optional(),
		per_page: z.int().min(10).max(100).optional(),
	}),
	'domains.removeSubdomain': z.strictObject({
		domain_id: segment,
		subdomain_id: segment,
	}),
	'reports.exportPdf': z.strictObject({
		included_sections: z.union([
			z.string().min(1),
			z.array(identifier).min(1).max(100),
		]),
		team_id: identifier.optional(),
		repo_id: identifier.optional(),
	}),
	'reports.listActivityLog': z.strictObject({
		page: z.int().min(0).optional(),
		per_page: z.int().min(1).optional(),
		end: z.int().optional(),
		start: z.int().optional(),
		repository_id: identifier.optional(),
		cloud_id: identifier.optional(),
		user_type_filter: z.string().optional(),
		search: z.string().optional(),
		action_filter: z.string().optional(),
	}),
	'reports.listSastRules': z.strictObject({ repo_id: identifier.optional() }),
	'reports.listIacRules': z.strictObject({ repo_id: identifier.optional() }),
	'reports.listMobileRules': z.strictObject({ repo_id: identifier.optional() }),
	'reports.listCloudRules': z.strictObject({ cloud_id: identifier.optional() }),
	'zen.createApp': z.strictObject({
		body: z.strictObject({
			name: z.string(),
			environment: z.string(),
			repo_id: identifier.optional(),
		}),
	}),
	'zen.updateApp': z.strictObject({
		app_id: segment,
		body: z.strictObject({ name: z.string(), environment: z.string() }),
	}),
	'zen.listApps': z.strictObject({}),
	'zen.getApp': z.strictObject({ app_id: segment }),
	'zen.listZenUsers': z.strictObject({
		app_id: segment,
		page: z.int().min(0).optional(),
		per_page: z.int().min(1).max(50).optional(),
	}),
	'zen.updateUser': z.strictObject({
		app_id: segment,
		user_id: segment,
		body: z.strictObject({ block: z.boolean() }),
	}),
	'zen.rotateAppToken': z.strictObject({ app_id: segment }),
	'zen.getCountries': z.strictObject({ app_id: segment }),
	'zen.updateCountries': z.strictObject({
		app_id: segment,
		body: z.strictObject({ mode: z.string(), list: z.array(z.string()) }),
	}),
	'zen.getIpLists': z.strictObject({ app_id: segment }),
	'zen.updateIpLists': z.strictObject({
		app_id: segment,
		body: z.strictObject({
			known_threat_actors: z
				.array(
					z.looseObject({
						code: z.string().optional(),
						mode: z.string().optional(),
					}),
				)
				.optional(),
			tor: z.looseObject({ mode: z.string().optional() }).optional(),
		}),
	}),
	'zen.getBotLists': z.strictObject({ app_id: segment }),
	'zen.updateBotLists': z.strictObject({
		app_id: segment,
		body: z.array(
			z.looseObject({
				code: z.string().optional(),
				mode: z.string().optional(),
			}),
		),
	}),
	'zen.updateIpBlocklist': z.strictObject({
		app_id: segment,
		body: z.strictObject({ ip_addresses: z.array(z.json()) }),
	}),
	'zen.updateBlocking': z.strictObject({
		service_id: segment,
		body: z.strictObject({
			block: z.boolean(),
			disable_minimum_wait_check: z.boolean().optional(),
		}),
	}),
	'zen.deleteApp': z.strictObject({ app_id: segment }),
	'users.list': z.strictObject({
		filter_team_id: identifier.optional(),
		include_inactive: z.int().optional(),
	}),
	'users.get': z.strictObject({ user_id: segment }),
	'users.updateUserRights': z.strictObject({
		user_id: segment,
		body: z.strictObject({
			role: z.string(),
			read_only: z.int().optional(),
			permissions: z
				.looseObject({
					can_ignore_issues: z.int().optional(),
					can_snooze_issues: z.int().optional(),
					can_change_issue_severity: z.int().optional(),
					can_manage_teams: z.int().optional(),
					can_manage_clouds: z.int().optional(),
					can_manage_containers: z.int().optional(),
					can_manage_domains: z.int().optional(),
					can_manage_repos: z.int().optional(),
					can_manage_pentests: z.int().optional(),
					can_manage_code_quality: z.int().optional(),
					can_export_data: z.int().optional(),
					can_manage_endpoint_protection: z.int().optional(),
				})
				.optional(),
		}),
	}),
	'users.disableUser': z.strictObject({ user_id: segment }),
	'users.listIdeAdoption': z.strictObject({ ide: z.string().optional() }),
	'users.listUserLoginHistory': z.strictObject({
		page: z.int().min(0).optional(),
		per_page: z.int().min(1).max(100).optional(),
		filter_user_id: identifier.optional(),
	}),
	'users.listPendingInvites': z.strictObject({}),
	'compliance.getSoc2ComplianceOverview': z.strictObject({}),
	'compliance.getNis2ComplianceOverview': z.strictObject({}),
	'compliance.getIsoComplianceOverview': z.strictObject({}),
	'compliance.getGdprComplianceOverview': z.strictObject({}),
	'compliance.getCisComplianceOverview': z.strictObject({}),
	'compliance.getCisAwsComplianceOverview': z.strictObject({}),
	'compliance.getDoraComplianceOverview': z.strictObject({}),
	'compliance.getPciComplianceOverview': z.strictObject({}),
	'compliance.getFedrampDastReport': z.strictObject({}),
	'virtualMachines.listVirtualMachines': z.strictObject({
		cloud_id: identifier.optional(),
		search: z.string().optional(),
		filter_os: z.string().optional(),
		filter_os_version: z.string().optional(),
		filter_reachability: z.string().optional(),
		include_os_info: z.int().optional(),
		page: z.int().min(0).optional(),
		per_page: z.int().min(1).optional(),
	}),
	'virtualMachines.exportVirtualMachineSBOM': z.strictObject({
		virtual_machine_id: segment,
		format: z.enum(['csv', 'sbom', 'sbom_spdx']),
	}),
	'rules.listCustomRules': z.strictObject({}),
	'rules.getCustomRule': z.strictObject({ rule_id: segment }),
	'rules.createCustomRule': z.strictObject({
		body: z.strictObject({
			semgrep_rule: z.string(),
			issue_title: z.string(),
			tldr: z.string(),
			how_to_fix: z.string(),
			priority: z.int(),
			language: z.string(),
		}),
	}),
	'rules.editCustomRule': z.strictObject({
		rule_id: segment,
		body: z.strictObject({
			semgrep_rule: z.string(),
			issue_title: z.string(),
			tldr: z.string(),
			how_to_fix: z.string(),
			priority: z.int(),
			language: z.string(),
		}),
	}),
	'rules.removeCustomRule': z.strictObject({ rule_id: segment }),
	'reviews.listCodeAudits': z.strictObject({
		page: z.int().min(0).optional(),
		per_page: z.int().min(10).max(100).optional(),
	}),
	'tasks.listTaskTrackingIntegrations': z.strictObject({}),
	'tasks.getProjects': z.strictObject({
		integration_id: identifier.optional(),
	}),
	'tasks.getTasks': z.strictObject({
		project_id: segment,
		search: z.string().optional(),
		integration_id: identifier.optional(),
	}),
	'tasks.linkTaskToIssueGroup': z.strictObject({
		body: z.strictObject({
			issue_group_id: identifier,
			task_id: identifier,
			project_id: identifier,
			scope: z.string().optional(),
			scope_id: identifier.optional(),
			integration_id: identifier.optional(),
		}),
	}),
	'tasks.unlinkTaskFromIssueGroup': z.strictObject({
		body: z.strictObject({ issue_group_id: identifier, task_id: identifier }),
	}),
	'tasks.getIssueGroupTasks': z.strictObject({ issue_group_id: segment }),
	'tasks.getProjectMapping': z.strictObject({
		integration_id: identifier.optional(),
	}),
	'tasks.mapReposToProject': z.strictObject({
		body: z.strictObject({
			project_repos_map: z.record(z.string().min(1), z.array(identifier)),
			integration_id: identifier.optional(),
		}),
	}),
	'tasks.mapTeamsToProject': z.strictObject({
		body: z.strictObject({
			project_teams_map: z.record(z.string().min(1), z.array(identifier)),
			integration_id: identifier.optional(),
		}),
	}),
	'licenses.listLicenses': z.strictObject({
		page: z.int().min(0).optional(),
		per_page: z.int().min(10).max(300).optional(),
		search: z.string().optional(),
		scope: z.string().optional(),
	}),
	'licenses.overwriteLicenseForPackage': z.strictObject({
		body: z.strictObject({
			package_name: z.string(),
			language: z.string(),
			org_name: z.string().optional(),
			license_type: z.string(),
			risk: z.string(),
			reason: z.string().optional(),
		}),
	}),
	'licenses.markLicenseAsInternalForPackage': z.strictObject({
		body: z.strictObject({
			package_name: z.string(),
			language: z.string(),
			org_name: z.string().optional(),
		}),
	}),
	'research.getPackageDetails': z.strictObject({
		ecosystem: z.string(),
		package_name: z.string(),
	}),
	'research.getPackageHealthBulk': z.strictObject({
		ecosystem: z.string(),
		packages: z.string(),
	}),
	'research.getChangelogSummary': z.strictObject({
		package_name: z.string(),
		from_version: z.string(),
		to_version: z.string(),
		language: z.string(),
	}),
	'research.listEolRuntimes': z.strictObject({
		page: z.int().min(0).optional(),
		per_page: z.int().min(10).max(100).optional(),
		package_name: z.string().optional(),
	}),
	'protection.listEndpointProtectionDevices': z.strictObject({
		include_archived: z.boolean().optional(),
	}),
	'protection.listEndpointProtectionInstalledPackages': z.strictObject({
		page: z.int().min(0).optional(),
		per_page: z.int().min(10).max(100).optional(),
		filter_ecosystem: z.string().optional(),
		filter_device: z.int().optional(),
		filter_package_name: z.string().optional(),
	}),
	'protection.listEndpointProtectionActivityLogs': z.strictObject({
		page: z.int().min(0).optional(),
		per_page: z.int().min(1).optional(),
		after_timestamp: z.int().optional(),
	}),
	'protection.listEndpointProtectionExceptions': z.strictObject({
		ecosystem: z.enum([
			'npm',
			'pypi',
			'vscode',
			'open_vsx',
			'maven',
			'nuget',
			'chrome',
			'edge',
			'firefox',
			'golang',
			'skills_sh',
			'ruby',
			'cargo',
			'packagist',
			'jetbrains',
			'homebrew',
		]),
	}),
	'protection.listEndpointProtectionPermissionGroups': z.strictObject({}),
	'protection.listEndpointProtectionFirewallHosts': z.strictObject({}),
	'protection.removeEndpointProtectionDevice': z.strictObject({
		device_id: segment,
	}),
	'quality.listCodeQualityFindingsForPullRequest': z.strictObject({
		code_repo_id: identifier,
		pr_number: z.string(),
	}),
	'quality.listCodeQualityFullRepoFindings': z.strictObject({
		code_repo_id: identifier,
		filter_state: z.string().optional(),
		page: z.int().min(0).optional(),
		per_page: z.int().min(10).max(100).optional(),
	}),
	'quality.ignoreCodeQualityRepoFinding': z.strictObject({
		finding_id: segment,
		body: z.strictObject({ reason: z.string().optional() }),
	}),
	'coverage.listAllCodeCoverageRepositories': z.strictObject({
		page: z.int().min(0).optional(),
		per_page: z.int().min(10).max(100).optional(),
		branch_name: z.string().optional(),
	}),
	'coverage.getCodeCoverageForRepository': z.strictObject({
		code_repo_id: segment,
		branch_name: z.string().optional(),
	}),
	'requests.listUserRequests': z.strictObject({
		page: z.int().min(0).optional(),
		per_page: z.int().min(10).max(100).optional(),
		filter_status: z.string().optional(),
	}),
	'requests.reviewUserRequest': z.strictObject({
		request_id: segment,
		body: z.strictObject({ status: z.string() }),
	}),
	'subscriptions.list': z.strictObject({}),
	'subscriptions.create': z.strictObject({
		body: z.strictObject({
			target_url: z.url({ protocol: /^https$/ }),
			event_type: z.enum(Object.keys(events) as (keyof typeof events)[]),
		}),
	}),
	'subscriptions.delete': z.strictObject({ webhook_id: segment }),
	'workspace.get': z.strictObject({}),
	'workspace.getWorkspaceConfigurationErrors': z.strictObject({}),
	'workspace.getSlaSettings': z.strictObject({}),
	'workspace.getWalletBalance': z.strictObject({}),
	'brokers.listBrokerApps': z.strictObject({}),
};
const page = <T extends z.ZodType>(data: T) =>
	z.object({
		data,
		hasNextPage: z.boolean().optional(),
		nextPage: z.int().optional(),
	});
const analysis = z.object({
	cve_exploitability_results: z.array(
		z.object({
			issue_id: identifier,
			cve_id: z.string().nullish(),
			proposed_action: z.string().nullish(),
			action_executed: z.boolean().optional(),
			target_severity: z.string().nullish(),
			from_severity: z.string().nullish(),
			created_at: z.int().nullish(),
		}),
	),
});
const autofixTask = z.looseObject({
	id: z.int(),
	type: z.string(),
	status: z.string(),
	triggered_at: z.int(),
	finished_at: z.int().nullable(),
	triggered_by: z.looseObject({ type: z.string(), user_id: z.int() }),
	autofix_target: z.looseObject({
		code_repo_id: identifier,
		location: z.string(),
		title: z.string(),
	}),
	pull_request: z
		.looseObject({ url: z.string(), close_reason: z.string() })
		.nullable(),
});
export const aikidoEndpointOutputSchemas = {
	'workspace.getLatestLocalScanInfo': z.object({ version: z.string() }),
	'zen.getEvent': z.object({
		eventId: identifier,
		type: z.string(),
		received_at: z.int(),
	}),
	'research.listMalwarePackages': z.array(
		z.looseObject({
			id: identifier,
			ecosystem: z.string(),
			package_name: z.string(),
			version: z.string().nullish(),
			status: z.string(),
		}),
	),
	'research.listCweDescriptions': z.array(
		z.object({ cwe_class: z.string(), description: z.string() }),
	),
	'research.getCveDetails': z.object({
		cve: z.string(),
		related_cve_id: z.string().nullish(),
		package_name: z.string().nullish(),
		language: z.string().nullish(),
		severity: z.string().nullish(),
		severity_score: z.union([z.number(), z.string()]).nullish(),
		patch_versions: z.array(z.string()).nullish(),
		published: z.string().nullish(),
	}),
	'issues.getCveExploitabilityBulk': analysis,
	'issues.getCveExploitability': analysis,
	'issues.getReachability': z.array(
		z.array(
			z.looseObject({
				package_name: z.string().nullish(),
				package_version: z.string().nullish(),
				files: z
					.array(
						z.looseObject({
							file_path: z.string(),
							line_numbers: z.array(z.int()),
						}),
					)
					.nullish(),
			}),
		),
	),
	'teams.replaceResponsibilities': receipt,
	'issues.export': z.union([z.array(issue), FileOutputSchema]),
	'issues.listOpenGroups': page(
		z.array(
			z.looseObject({
				id: identifier,
				title: z.string().nullish(),
				severity: z.string().nullish(),
			}),
		),
	),
	'issues.getIssueGroupDetails': z.looseObject({
		locations: z.array(z.json()),
	}),
	'issues.get': issue,
	'issues.getMany': z.array(issue),
	'issues.adjustSeverity': receipt,
	'issues.adjustGroupSeverity': receipt,
	'issues.snoozeIssue': receipt,
	'issues.ignoreIssue': receipt,
	'issues.solveIssue': receipt,
	'issues.counts': z.looseObject({ issues: object, issue_groups: object }),
	'issues.ignoreIssueGroup': receipt,
	'issues.snoozeIssueGroup': receipt,
	'issues.unsnoozeIssue': receipt,
	'issues.unignoreIssue': receipt,
	'issues.unignoreIssueGroup': receipt,
	'issues.unsnoozeIssueGroup': receipt,
	'issues.addNoteToIssueGroup': receipt,
	'issues.listNotesForIssueGroup': z.union([z.array(item), item]),
	'clouds.list': z.array(z.json()),
	'clouds.listAssets': z.looseObject({
		assets: z.array(object),
		totalCount: identifier.nullish(),
		hasMore: z.boolean().nullish(),
		promptId: identifier.nullish(),
	}),
	'clouds.removeCloud': receipt,
	'clouds.updateAzureCloudCredentials': receipt,
	'clouds.updateScalewayCloudCredentials': receipt,
	'repositories.list': z.union([z.array(item), item]),
	'repositories.exportCodeRepoLicenses': z.union([
		structured,
		FileOutputSchema,
	]),
	'repositories.exportCodeRepoLicensesForTeam': z.union([
		structured,
		FileOutputSchema,
	]),
	'repositories.get': item,
	'repositories.importNewCodeRepositories': receipt,
	'repositories.activateCodeRepo': receipt,
	'repositories.deactivateCodeRepo': receipt,
	'repositories.addPrivateRegistry': receipt,
	'repositories.setEnvironmentVariables': receipt,
	'repositories.updateCodeRepoDevDepScan': receipt,
	'repositories.updateCodeRepoSensitivity': receipt,
	'repositories.updateCodeRepoConnectivity': receipt,
	'repositories.addCodeRepoExcludePath': receipt,
	'repositories.removeCodeRepoExcludePath': receipt,
	'repositories.addCodeRepoLabel': receipt,
	'repositories.updateCodeRepoLabel': receipt,
	'repositories.addCodeRepoDeepReviewMemory': receipt,
	'repositories.removeCodeRepoLabel': receipt,
	'repositories.deleteCodeRepo': receipt,
	'checks.listCiScans': z.array(z.json()),
	'checks.getCiScanDetail': structured,
	'checks.listCiScanIssueActions': z.array(z.json()),
	'checks.listPRChecksConfigurations': z.union([z.array(item), item]),
	'checks.saveDefaultPRChecksConfiguration': receipt,
	'checks.getDefaultPRChecksConfiguration': structured,
	'checks.savePRChecksConfigurationForAllRepos': receipt,
	'checks.savePRChecksConfiguration': receipt,
	'teams.list': z.array(z.looseObject({ id: identifier, name: z.string() })),
	'teams.update': receipt,
	'teams.linkResourceToTeam': receipt,
	'teams.unlinkResourceFromTeam': receipt,
	'teams.addUserToTeam': receipt,
	'teams.removeUserFromTeam': receipt,
	'teams.create': receipt,
	'teams.delete': receipt,
	'teams.updateTeamRepoPathLimitation': receipt,
	'teams.createParentTeam': receipt,
	'teams.updateChildTeamsForParentTeam': receipt,
	'containers.list': z.union([z.array(item), item]),
	'containers.get': item,
	'containers.exportContainerRepoLicenses': z.union([
		structured,
		FileOutputSchema,
	]),
	'containers.generateContainerSBOM': z.union([structured, FileOutputSchema]),
	'containers.uploadContainerSBOM': receipt,
	'containers.deleteContainer': receipt,
	'containers.activateContainer': receipt,
	'containers.deactivateContainer': receipt,
	'containers.updateTagFilter': receipt,
	'containers.getContainerRegistry': structured,
	'containers.cloneContainer': receipt,
	'containers.updateContainerSensitivity': receipt,
	'containers.updateContainerInternetConnection': receipt,
	'containers.linkCodeRepoToContainer': receipt,
	'containers.unlinkCodeRepoToContainer': receipt,
	'containers.updateContainerRegistryAccessToken': receipt,
	'containers.listContainerRepoRunners': z.array(z.json()),
	'containers.exportRawContainerSbom': structured,
	'containers.addContainerLabel': receipt,
	'containers.updateContainerLabel': receipt,
	'containers.removeContainerLabel': receipt,
	'containers.updateContainerBuildArgs': receipt,
	'autofix.createDependencyAutofix': z
		.looseObject({ task_id: z.int(), status: z.string() })
		.nullable(),
	'autofix.listAutofixHistory': page(z.array(autofixTask)),
	'autofix.getAutofixHistoryTask': autofixTask,
	'autofix.listAutofixTaskIssues': z.looseObject({
		targeted_issues: z.array(z.json()),
	}),
	'autofix.getDependencyAutofixSettings': structured,
	'autofix.updateDependencyAutofixSettings': receipt,
	'autofix.getSastAutofixSettings': structured,
	'autofix.updateSastAutofixSettings': receipt,
	'autofix.getContainerAutofixSettings': structured,
	'autofix.updateContainerAutofixSettings': receipt,
	'autofix.listAikidoImages': page(z.array(z.json())),
	'autofix.requestContainerImage': receipt,
	'autofix.listImageRequests': z.array(z.json()),
	'domains.removeDomain': receipt,
	'domains.listDomains': z.array(z.json()),
	'domains.listSubdomains': z.array(z.json()),
	'domains.removeSubdomain': receipt,
	'reports.exportPdf': FileOutputSchema,
	'reports.listActivityLog': z.array(z.json()),
	'reports.listSastRules': z.array(z.json()),
	'reports.listIacRules': z.array(z.json()),
	'reports.listMobileRules': z.array(z.json()),
	'reports.listCloudRules': z.array(z.json()),
	'zen.createApp': receipt,
	'zen.updateApp': receipt,
	'zen.listApps': z.array(z.json()),
	'zen.getApp': structured,
	'zen.listZenUsers': z.looseObject({ users: z.array(z.json()) }),
	'zen.updateUser': receipt,
	'zen.rotateAppToken': receipt,
	'zen.getCountries': structured,
	'zen.updateCountries': receipt,
	'zen.getIpLists': structured,
	'zen.updateIpLists': receipt,
	'zen.getBotLists': z.array(z.json()),
	'zen.updateBotLists': receipt,
	'zen.updateIpBlocklist': receipt,
	'zen.updateBlocking': receipt,
	'zen.deleteApp': receipt,
	'users.list': z.array(z.json()),
	'users.get': structured,
	'users.updateUserRights': receipt,
	'users.disableUser': receipt,
	'users.listIdeAdoption': z.array(z.json()),
	'users.listUserLoginHistory': z.array(z.json()),
	'users.listPendingInvites': z.array(z.json()),
	'compliance.getSoc2ComplianceOverview': z.array(z.json()),
	'compliance.getNis2ComplianceOverview': z.array(z.json()),
	'compliance.getIsoComplianceOverview': z.array(z.json()),
	'compliance.getGdprComplianceOverview': z.union([
		z.array(z.json()),
		z.looseObject({ overview: object }),
	]),
	'compliance.getCisComplianceOverview': z.union([
		z.array(z.json()),
		z.looseObject({ overview: object }),
	]),
	'compliance.getCisAwsComplianceOverview': z.union([
		z.array(z.json()),
		z.looseObject({ overview: object }),
	]),
	'compliance.getDoraComplianceOverview': z.array(z.json()),
	'compliance.getPciComplianceOverview': z.union([
		z.array(z.json()),
		z.looseObject({ overview: object }),
	]),
	'compliance.getFedrampDastReport': structured,
	'virtualMachines.listVirtualMachines': z.array(z.json()),
	'virtualMachines.exportVirtualMachineSBOM': z.union([
		structured,
		FileOutputSchema,
	]),
	'rules.listCustomRules': z.looseObject({ custom_rules: z.array(z.json()) }),
	'rules.getCustomRule': structured,
	'rules.createCustomRule': receipt,
	'rules.editCustomRule': receipt,
	'rules.removeCustomRule': receipt,
	'reviews.listCodeAudits': z.array(z.json()),
	'tasks.listTaskTrackingIntegrations': z.array(z.json()),
	'tasks.getProjects': z.array(z.json()),
	'tasks.getTasks': z.array(z.json()),
	'tasks.linkTaskToIssueGroup': receipt,
	'tasks.unlinkTaskFromIssueGroup': receipt,
	'tasks.getIssueGroupTasks': z.array(z.json()),
	'tasks.getProjectMapping': structured,
	'tasks.mapReposToProject': receipt,
	'tasks.mapTeamsToProject': receipt,
	'licenses.listLicenses': z.array(z.json()),
	'licenses.overwriteLicenseForPackage': receipt,
	'licenses.markLicenseAsInternalForPackage': receipt,
	'research.getPackageDetails': z.looseObject({
		malware: z.array(z.json()),
		cves: z.array(z.json()),
	}),
	'research.getPackageHealthBulk': z.array(z.json()),
	'research.getChangelogSummary': structured,
	'research.listEolRuntimes': z.array(z.json()),
	'protection.listEndpointProtectionDevices': z.array(z.json()),
	'protection.listEndpointProtectionInstalledPackages': z.array(z.json()),
	'protection.listEndpointProtectionActivityLogs': z.array(z.json()),
	'protection.listEndpointProtectionExceptions': z.array(z.json()),
	'protection.listEndpointProtectionPermissionGroups': z.array(z.json()),
	'protection.listEndpointProtectionFirewallHosts': z.array(z.json()),
	'protection.removeEndpointProtectionDevice': receipt,
	'quality.listCodeQualityFindingsForPullRequest': z.looseObject({
		findings: z.array(z.json()),
	}),
	'quality.listCodeQualityFullRepoFindings': page(
		z.looseObject({
			findings: z.array(z.json()),
		}),
	),
	'quality.ignoreCodeQualityRepoFinding': receipt,
	'coverage.listAllCodeCoverageRepositories': z.looseObject({
		code_coverage_repositories: z.array(z.json()),
	}),
	'coverage.getCodeCoverageForRepository': structured,
	'requests.listUserRequests': page(z.array(z.json())),
	'requests.reviewUserRequest': receipt,
	'subscriptions.list': z.array(hook),
	'subscriptions.create': receipt,
	'subscriptions.delete': receipt,
	'workspace.get': z.looseObject({ id: identifier, name: z.string() }),
	'workspace.getWorkspaceConfigurationErrors': z.array(z.json()),
	'workspace.getSlaSettings': structured,
	'workspace.getWalletBalance': structured,
	'brokers.listBrokerApps': z.array(z.json()),
};
