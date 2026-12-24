export const routes = {
	'workspace.getLatestLocalScanInfo': {
		path: '/localscan/latest',
		method: 'GET',
		riskLevel: 'read',
		description: 'Read the current local scanner version.',
		file: '',
	},
	'zen.getEvent': {
		path: '/firewall/apps/{app_id}/events/{event_id}',
		method: 'GET',
		riskLevel: 'read',
		description:
			'Read a Zen event ID, kind and timestamp. Request data is excluded. Requires firewall:read.',
		file: '',
	},
	'research.listMalwarePackages': {
		path: '/research/malware/packages',
		method: 'GET',
		riskLevel: 'read',
		description:
			'List packages flagged by the malware feed. Requires research:read.',
		file: '',
	},
	'research.listCweDescriptions': {
		path: '/research/cwe',
		method: 'GET',
		riskLevel: 'read',
		description:
			'List weakness classes and descriptions. Requires research:read.',
		file: '',
	},
	'research.getCveDetails': {
		path: '/cve/{cve_id}',
		method: 'GET',
		riskLevel: 'read',
		description:
			'Look up package, severity and patched versions by CVE ID. Requires research:read.',
		file: '',
	},
	'issues.getCveExploitabilityBulk': {
		path: '/issues/cveExploitability/bulk',
		method: 'GET',
		riskLevel: 'read',
		description:
			'Read existing CVE triage decisions and severity changes for up to 100 issues. Requires issues:read.',
		file: '',
	},
	'issues.getCveExploitability': {
		path: '/issues/{issue_id}/cveExploitability',
		method: 'GET',
		riskLevel: 'read',
		description:
			'Read existing CVE triage decisions and severity changes for an issue. Requires issues:read.',
		file: '',
	},
	'issues.getReachability': {
		path: '/issues/{issue_id}/reachability',
		method: 'GET',
		riskLevel: 'read',
		description:
			'Read existing package reachability evidence for an issue. Requires issues:read.',
		file: '',
	},
	'teams.replaceResponsibilities': {
		path: '/teams/{team_id}',
		method: 'PUT',
		riskLevel: 'destructive',
		description:
			'Replace all team responsibilities. An empty list clears the entire set. Requires teams:write.',
		file: '',
	},
	'issues.export': {
		path: '/issues/export',
		method: 'GET',
		riskLevel: 'read',
		description:
			'Returns a list of all issues (open, ignored, snoozed, closed,..) in your account in JSON or CSV format Requires issues:read.',
		file: 'csv',
	},
	'issues.listOpenGroups': {
		path: '/open-issue-groups',
		method: 'GET',
		riskLevel: 'read',
		description:
			'Returns a list of all the open issue groups in your account, as seen in the feed. Follow nextPage even when data contains fewer rows than requested. Requires issues:read.',
		file: '',
	},
	'issues.getIssueGroupDetails': {
		path: '/issues/groups/{issue_group_id}',
		method: 'GET',
		riskLevel: 'read',
		description: 'Returns the details of an issue group Requires issues:read.',
		file: '',
	},
	'issues.get': {
		path: '/issues/{issue_id}',
		method: 'GET',
		riskLevel: 'read',
		description: 'Returns the details of a single issue Requires issues:read.',
		file: '',
	},
	'issues.getMany': {
		path: '/issues/detail/bulk',
		method: 'GET',
		riskLevel: 'read',
		description:
			'Returns the details of multiple issues. This feature needs to be enabled by Aikido support before it can be used. Requires issues:read.',
		file: '',
	},
	'issues.adjustSeverity': {
		path: '/issues/{issue_id}/severity/adjust',
		method: 'POST',
		riskLevel: 'write',
		description:
			"Adjust severity of a single issue to 'critical', 'high', 'medium' or 'low' Requires issues:write.",
		file: '',
	},
	'issues.adjustGroupSeverity': {
		path: '/issues/groups/{issue_group_id}/severity/adjust',
		method: 'POST',
		riskLevel: 'write',
		description:
			"Adjust severity of an issue group to 'critical', 'high', 'medium' or 'low' Requires issues:write.",
		file: '',
	},
	'issues.snoozeIssue': {
		path: '/issues/{issue_id}/snooze',
		method: 'PUT',
		riskLevel: 'write',
		description: 'Snooze an issue for a given period Requires issues:write.',
		file: '',
	},
	'issues.ignoreIssue': {
		path: '/issues/{issue_id}/ignore',
		method: 'PUT',
		riskLevel: 'write',
		description: 'Ignore an issue Requires issues:write.',
		file: '',
	},
	'issues.solveIssue': {
		path: '/issues/{issue_id}/solve',
		method: 'PUT',
		riskLevel: 'write',
		description: 'Solve an issue Requires issues:write.',
		file: '',
	},
	'issues.counts': {
		path: '/issues/counts',
		method: 'GET',
		riskLevel: 'read',
		description:
			'Returns the total number of open issues Requires issues:read.',
		file: '',
	},
	'issues.ignoreIssueGroup': {
		path: '/issues/groups/{issue_group_id}/ignore',
		method: 'PUT',
		riskLevel: 'write',
		description: 'Ignore an issue group Requires issues:write.',
		file: '',
	},
	'issues.snoozeIssueGroup': {
		path: '/issues/groups/{issue_group_id}/snooze',
		method: 'PUT',
		riskLevel: 'write',
		description:
			'Snooze an issue group for a given period Requires issues:write.',
		file: '',
	},
	'issues.unsnoozeIssue': {
		path: '/issues/{issue_id}/unsnooze',
		method: 'PUT',
		riskLevel: 'write',
		description: 'Unsnooze an issue for a given period Requires issues:write.',
		file: '',
	},
	'issues.unignoreIssue': {
		path: '/issues/{issue_id}/unignore',
		method: 'PUT',
		riskLevel: 'write',
		description: 'Unignore an issue Requires issues:write.',
		file: '',
	},
	'issues.unignoreIssueGroup': {
		path: '/issues/groups/{issue_group_id}/unignore',
		method: 'PUT',
		riskLevel: 'write',
		description: 'Unignore an issue group Requires issues:write.',
		file: '',
	},
	'issues.unsnoozeIssueGroup': {
		path: '/issues/groups/{issue_group_id}/unsnooze',
		method: 'PUT',
		riskLevel: 'write',
		description: 'Unsnooze an issue group Requires issues:write.',
		file: '',
	},
	'issues.addNoteToIssueGroup': {
		path: '/issues/groups/{issue_group_id}/notes',
		method: 'POST',
		riskLevel: 'write',
		description: 'Add note to issue group Requires issues:write.',
		file: '',
	},
	'issues.listNotesForIssueGroup': {
		path: '/issues/groups/{issue_group_id}/notes',
		method: 'GET',
		riskLevel: 'read',
		description: 'List notes for an issue group Requires issues:read.',
		file: '',
	},
	'clouds.list': {
		path: '/clouds',
		method: 'GET',
		riskLevel: 'read',
		description:
			'Returns a list of all the active clouds connected in your account Requires clouds:read.',
		file: '',
	},
	'clouds.listAssets': {
		path: '/clouds/assets',
		method: 'GET',
		riskLevel: 'read',
		description:
			'Returns cloud assets for the connected clouds in your account. Supports pagination, filtering and search parameters similar to the cloud inventory UI. Array-valued filters are passed as comma-separated values. AI cloud search through this public endpoint expects prompts to be created in the Aikido app first and reused via prompt_id. Requires clouds:read.',
		file: '',
	},
	'clouds.removeCloud': {
		path: '/clouds/{cloud_id}',
		method: 'DELETE',
		riskLevel: 'destructive',
		description:
			'Removes a cloud with a specified id Disconnects this cloud from coverage. Requires clouds:write.',
		file: '',
	},
	'clouds.updateAzureCloudCredentials': {
		path: '/clouds/azure/{cloud_id}/credentials',
		method: 'PUT',
		riskLevel: 'destructive',
		description:
			'Update the credentials for an Azure cloud Requires clouds:write.',
		file: '',
	},
	'clouds.updateScalewayCloudCredentials': {
		path: '/clouds/scaleway/{cloud_id}/credentials',
		method: 'PUT',
		riskLevel: 'destructive',
		description:
			'Update the credentials for a Scaleway cloud. To request a scan with the new credentials, call POST /clouds/{cloud_id}/scan separately. Requires clouds:write.',
		file: '',
	},
	'repositories.list': {
		path: '/repositories/code',
		method: 'GET',
		riskLevel: 'read',
		description:
			'Returns a list of all the active code repositories in your account Requires repositories:read.',
		file: '',
	},
	'repositories.exportCodeRepoLicenses': {
		path: '/repositories/code/{code_repo_id}/licenses/export',
		method: 'GET',
		riskLevel: 'read',
		description:
			'Returns an overview of all packages & licenses found in a code repository Requires repositories:read.',
		file: 'csv',
	},
	'repositories.exportCodeRepoLicensesForTeam': {
		path: '/repositories/code/team/{team_id}/licenses/export',
		method: 'GET',
		riskLevel: 'read',
		description:
			'Only available for Scale plan workspaces! Returns an overview of all packages & licenses found in code repositories linked to a specified team Requires repositories:read.',
		file: 'csv',
	},
	'repositories.get': {
		path: '/repositories/code/{code_repo_id}',
		method: 'GET',
		riskLevel: 'read',
		description:
			'Returns the details of a code repository Requires repositories:read.',
		file: '',
	},
	'repositories.importNewCodeRepositories': {
		path: '/repositories/import',
		method: 'POST',
		riskLevel: 'destructive',
		description:
			'Triggers a code repositories sync with your Git provider Requires repositories:write.',
		file: '',
	},
	'repositories.activateCodeRepo': {
		path: '/repositories/code/activate',
		method: 'POST',
		riskLevel: 'destructive',
		description: 'Activate code repo Requires repositories:write.',
		file: '',
	},
	'repositories.deactivateCodeRepo': {
		path: '/repositories/code/deactivate',
		method: 'POST',
		riskLevel: 'destructive',
		description: 'Deactivate code repo Requires repositories:write.',
		file: '',
	},
	'repositories.addPrivateRegistry': {
		path: '/repositories/code/private-registries',
		method: 'POST',
		riskLevel: 'destructive',
		description:
			'Add or update your private package registry connection, such as a private NPM or Maven package registry. Requires repositories:write.',
		file: '',
	},
	'repositories.setEnvironmentVariables': {
		path: '/repositories/code/environment-variables',
		method: 'POST',
		riskLevel: 'destructive',
		description:
			'Add or update environment variables, including Gradle private registry variables such as ORG_GRADLE_PROJECT_*. An environment variable that already exists is overwritten. Keys omitted from the request are left unchanged. This endpoint does not delete environment variables. Requires repositories:write.',
		file: '',
	},
	'repositories.updateCodeRepoDevDepScan': {
		path: '/repositories/code/{code_repo_id}/devdep-scan',
		method: 'PUT',
		riskLevel: 'destructive',
		description:
			'Update code repository dev dependency scanning Requires repositories:write.',
		file: '',
	},
	'repositories.updateCodeRepoSensitivity': {
		path: '/repositories/code/{code_repo_id}/sensitivity',
		method: 'PUT',
		riskLevel: 'write',
		description:
			'Update code repository sensitivity Requires repositories:write.',
		file: '',
	},
	'repositories.updateCodeRepoConnectivity': {
		path: '/repositories/code/{code_repo_id}/connectivity',
		method: 'PUT',
		riskLevel: 'write',
		description:
			'Update code repository connectivity Requires repositories:write.',
		file: '',
	},
	'repositories.addCodeRepoExcludePath': {
		path: '/repositories/code/{code_repo_id}/exclude-path',
		method: 'POST',
		riskLevel: 'destructive',
		description:
			'Add an exclude path to a code repo Requires repositories:write.',
		file: '',
	},
	'repositories.removeCodeRepoExcludePath': {
		path: '/repositories/code/{code_repo_id}/exclude-path/remove',
		method: 'POST',
		riskLevel: 'destructive',
		description:
			'Remove an exclude path from a code repo Requires repositories:write.',
		file: '',
	},
	'repositories.addCodeRepoLabel': {
		path: '/repositories/code/{code_repo_id}/labels',
		method: 'POST',
		riskLevel: 'write',
		description:
			'Add a label to a code repository Requires repositories:write.',
		file: '',
	},
	'repositories.updateCodeRepoLabel': {
		path: '/repositories/code/{code_repo_id}/labels/{label_id}',
		method: 'POST',
		riskLevel: 'write',
		description:
			'Update a label for a code repository Requires repositories:write.',
		file: '',
	},
	'repositories.addCodeRepoDeepReviewMemory': {
		path: '/repositories/code/{code_repo_id}/deep-review/memory/add',
		method: 'POST',
		riskLevel: 'destructive',
		description:
			'Add review instructions from another code review tool to the Deep Review memory of a code repository. Deep Review must be enabled for the repository. Aikido AI rewrites the instructions into the memory format and skips instructions that are already in the memory. This happens in the background and can take a few minutes. Requires repositories:write.',
		file: '',
	},
	'repositories.removeCodeRepoLabel': {
		path: '/repositories/code/{code_repo_id}/labels/{label_id}',
		method: 'DELETE',
		riskLevel: 'write',
		description:
			'Remove a label from a code repository Requires repositories:write.',
		file: '',
	},
	'repositories.deleteCodeRepo': {
		path: '/repositories/code/{code_repo_id}',
		method: 'DELETE',
		riskLevel: 'destructive',
		description:
			'Delete code repo. Only supported for selfscanned or cloned repositories. Requires repositories:write.',
		file: '',
	},
	'checks.listCiScans': {
		path: '/report/ciScans',
		method: 'GET',
		riskLevel: 'read',
		description: 'Returns PR checks Requires reports:read.',
		file: '',
	},
	'checks.getCiScanDetail': {
		path: '/report/ciScans/{scan_id}/detail',
		method: 'GET',
		riskLevel: 'read',
		description:
			'Returns the details and results of a PR check. Requires reports:read.',
		file: '',
	},
	'checks.listCiScanIssueActions': {
		path: '/report/ciScans/issueActions',
		method: 'GET',
		riskLevel: 'read',
		description:
			'Returns all manual ignores or snoozes actions taken on issues flagged in PRs Requires reports:read.',
		file: '',
	},
	'checks.listPRChecksConfigurations': {
		path: '/repositories/code/continuous_integration/checks',
		method: 'GET',
		riskLevel: 'read',
		description:
			'Returns a paginated list of all the CI checks configurations in your account Requires repositories:read.',
		file: '',
	},
	'checks.saveDefaultPRChecksConfiguration': {
		path: '/repositories/code/continuous_integration/checks/default',
		method: 'POST',
		riskLevel: 'destructive',
		description:
			'Create or update the workspace default PR Checks configuration. This configuration is applied to newly activated repositories that do not have a repo-specific configuration. It does not update existing repo configurations. Requires repositories:write.',
		file: '',
	},
	'checks.getDefaultPRChecksConfiguration': {
		path: '/repositories/code/continuous_integration/checks/default',
		method: 'GET',
		riskLevel: 'read',
		description:
			'Returns the workspace default PR Checks configuration. This configuration is applied to newly activated repositories that do not have a repo-specific configuration. When no default configuration exists, fallback values are returned. Requires repositories:read.',
		file: '',
	},
	'checks.savePRChecksConfigurationForAllRepos': {
		path: '/repositories/code/continuous_integration/checks/all',
		method: 'POST',
		riskLevel: 'destructive',
		description:
			'Configure PR Checks for all active repositories in the account. Currently only supports GitHub. Replaces check settings across all repositories. Requires repositories:write.',
		file: '',
	},
	'checks.savePRChecksConfiguration': {
		path: '/repositories/code/continuous_integration/checks',
		method: 'POST',
		riskLevel: 'destructive',
		description: 'Configure PR Checks Requires repositories:write.',
		file: '',
	},
	'teams.list': {
		path: '/teams',
		method: 'GET',
		riskLevel: 'read',
		description:
			'Returns a list of all the teams in your account Requires teams:read.',
		file: '',
	},
	'teams.update': {
		path: '/teams/{team_id}',
		method: 'PUT',
		riskLevel: 'write',
		description:
			'Rename a team without changing its responsibilities. Requires teams:write.',
		file: '',
	},
	'teams.linkResourceToTeam': {
		path: '/teams/{team_id}/linkResource',
		method: 'POST',
		riskLevel: 'destructive',
		description: 'Link resource to team Requires teams:write.',
		file: '',
	},
	'teams.unlinkResourceFromTeam': {
		path: '/teams/{team_id}/unlinkResource',
		method: 'POST',
		riskLevel: 'destructive',
		description: 'Unlink resource from team Requires teams:write.',
		file: '',
	},
	'teams.addUserToTeam': {
		path: '/teams/{team_id}/addUser',
		method: 'POST',
		riskLevel: 'destructive',
		description: 'Add user to team Requires teams:write.',
		file: '',
	},
	'teams.removeUserFromTeam': {
		path: '/teams/{team_id}/removeUser',
		method: 'POST',
		riskLevel: 'destructive',
		description: 'Remove user from team Requires teams:write.',
		file: '',
	},
	'teams.create': {
		path: '/teams',
		method: 'POST',
		riskLevel: 'write',
		description: 'Create a new team Requires teams:write.',
		file: '',
	},
	'teams.delete': {
		path: '/teams/{team_id}',
		method: 'DELETE',
		riskLevel: 'destructive',
		description: 'Delete a non-imported team Requires teams:write.',
		file: '',
	},
	'teams.updateTeamRepoPathLimitation': {
		path: '/teams/{team_id}/updateRepoPathLimitation',
		method: 'POST',
		riskLevel: 'destructive',
		description:
			'Update the path limitations for a repository that is already linked to a team. This works for both manually created and imported teams (e.g. GitHub teams), and does not change which resources are linked to the team. Requires teams:write.',
		file: '',
	},
	'teams.createParentTeam': {
		path: '/teams/createParentTeam',
		method: 'POST',
		riskLevel: 'write',
		description:
			'Create a new parent team and link it to the provided child teams. Parent teams aggregate the responsibilities of their child teams. Unknown child team IDs are ignored. Requires teams:write.',
		file: '',
	},
	'teams.updateChildTeamsForParentTeam': {
		path: '/teams/{parent_team_id}/updateChildTeams',
		method: 'POST',
		riskLevel: 'destructive',
		description:
			'Replace the child teams linked to a parent team. The provided list of child team IDs entirely replaces the current set: missing child teams are linked and extra child teams are unlinked. Parent team responsibilities are then recalculated from the linked child teams. Requires teams:write.',
		file: '',
	},
	'containers.list': {
		path: '/containers',
		method: 'GET',
		riskLevel: 'read',
		description:
			'Returns a list of all the active container repositories in your account Requires repositories:read.',
		file: '',
	},
	'containers.get': {
		path: '/containers/{container_repo_id}',
		method: 'GET',
		riskLevel: 'read',
		description:
			'Returns the requested container repository Requires containers:read.',
		file: '',
	},
	'containers.exportContainerRepoLicenses': {
		path: '/containers/{container_repo_id}/licenses/export',
		method: 'GET',
		riskLevel: 'read',
		description:
			'Returns an overview of all packages & licenses found in a container Requires repositories:read.',
		file: 'csv',
	},
	'containers.generateContainerSBOM': {
		path: '/containers/sbom/generate',
		method: 'POST',
		riskLevel: 'read',
		description:
			'Returns an SBOM of all packages & licenses found in specified containers Requires repositories:write.',
		file: 'csv',
	},
	'containers.uploadContainerSBOM': {
		path: '/containers/sbom',
		method: 'POST',
		riskLevel: 'destructive',
		description: 'Upload a self-generated SBOM Requires containers:write.',
		file: '',
	},
	'containers.deleteContainer': {
		path: '/containers/{container_repo_id}',
		method: 'DELETE',
		riskLevel: 'destructive',
		description:
			'Delete public or self-reported SBOM container Requires containers:write.',
		file: '',
	},
	'containers.activateContainer': {
		path: '/containers/activate',
		method: 'POST',
		riskLevel: 'destructive',
		description: 'Activate container Requires containers:write.',
		file: '',
	},
	'containers.deactivateContainer': {
		path: '/containers/deactivate',
		method: 'POST',
		riskLevel: 'destructive',
		description: 'Deactivate container Requires containers:write.',
		file: '',
	},
	'containers.updateTagFilter': {
		path: '/containers/updateTagFilter',
		method: 'POST',
		riskLevel: 'destructive',
		description:
			'Update the tag filter used for the container scanning Requires containers:write.',
		file: '',
	},
	'containers.getContainerRegistry': {
		path: '/containers/registries/{registry_id}',
		method: 'GET',
		riskLevel: 'read',
		description:
			'Returns the requested container registry Requires containers:read.',
		file: '',
	},
	'containers.cloneContainer': {
		path: '/containers/clone',
		method: 'POST',
		riskLevel: 'destructive',
		description:
			'Clone container with a specific tag filter Requires containers:write.',
		file: '',
	},
	'containers.updateContainerSensitivity': {
		path: '/containers/{container_repo_id}/sensitivity',
		method: 'PUT',
		riskLevel: 'write',
		description: 'Update container sensitivity Requires container:write.',
		file: '',
	},
	'containers.updateContainerInternetConnection': {
		path: '/containers/{container_repo_id}/internetConnection',
		method: 'PUT',
		riskLevel: 'write',
		description:
			'Update container connectivity status Requires container:write.',
		file: '',
	},
	'containers.linkCodeRepoToContainer': {
		path: '/containers/linkCodeRepo',
		method: 'POST',
		riskLevel: 'write',
		description: 'Link code repository to container Requires containers:write.',
		file: '',
	},
	'containers.unlinkCodeRepoToContainer': {
		path: '/containers/unlinkCodeRepo',
		method: 'POST',
		riskLevel: 'write',
		description:
			'Unlink code repository from container Requires containers:write.',
		file: '',
	},
	'containers.updateContainerRegistryAccessToken': {
		path: '/containers/registries/{registry_id}/accessToken',
		method: 'PUT',
		riskLevel: 'destructive',
		description:
			'Update the access token for a container registry Requires containers:write.',
		file: '',
	},
	'containers.listContainerRepoRunners': {
		path: '/containers/{container_repo_id}/runners',
		method: 'GET',
		riskLevel: 'read',
		description:
			'Returns a list of places where a container image runs, such as AWS lambdas, AWS ECS, Azure Jobs, Kubernetes pods,.. Requires containers:read.',
		file: '',
	},
	'containers.exportRawContainerSbom': {
		path: '/containers/{container_repo_id}/sbom/exportRaw',
		method: 'GET',
		riskLevel: 'read',
		description:
			'Returns the latest uploaded SBOM of a container with all metadata collected. Requires containers:read.',
		file: '',
	},
	'containers.addContainerLabel': {
		path: '/containers/{container_repo_id}/labels',
		method: 'POST',
		riskLevel: 'write',
		description:
			'Add a label to a container repository Requires containers:write.',
		file: '',
	},
	'containers.updateContainerLabel': {
		path: '/containers/{container_repo_id}/labels/{label_id}',
		method: 'POST',
		riskLevel: 'write',
		description:
			'Update a label for a container repository Requires containers:write.',
		file: '',
	},
	'containers.removeContainerLabel': {
		path: '/containers/{container_repo_id}/labels/{label_id}',
		method: 'DELETE',
		riskLevel: 'write',
		description:
			'Remove a label from a container repository Requires containers:write.',
		file: '',
	},
	'containers.updateContainerBuildArgs': {
		path: '/containers/{container_repo_id}/buildArgs',
		method: 'POST',
		riskLevel: 'destructive',
		description:
			'Adds the given build args to the container to be used during Autofix. If the container already has a build arg with the same name, its value is overwritten. Other build args for the container are left untouched. Requires containers:write.',
		file: '',
	},
	'autofix.createDependencyAutofix': {
		path: '/autofix/dependency',
		method: 'POST',
		riskLevel: 'destructive',
		description:
			'Remediate selected open findings in a single dependency file. Aikido chooses patch/minor versions and remediation strategy, including Aikido Libraries for breaking upstream fixes. PR settings follow normal workspace and repository configuration. Omitting cve_ids attempts all known open vulnerability findings for that package in this file, across affected installed versions. Invalid requests, unresolvable CVE selections and requests with no resolvable findings are rejected without creating a task. Use the task ID to poll GET /autofix/history/{autofix_task_id} and GET /autofix/history/{autofix_task_id}/issues to retrieve the issue IDs actually targeted. Requires an active, SCM-connected repository and Autofix write access. Requires autofix:write.',
		file: '',
	},
	'autofix.listAutofixHistory': {
		path: '/autofix/history',
		method: 'GET',
		riskLevel: 'read',
		description:
			'Returns a paginated list of autofix tasks in your account. Follow nextPage for more data. Requires autofix:read.',
		file: '',
	},
	'autofix.getAutofixHistoryTask': {
		path: '/autofix/history/{autofix_task_id}',
		method: 'GET',
		riskLevel: 'read',
		description:
			'Returns one task using the same schema as the autofix history list. Poll its status to monitor execution and retrieve the resulting pull request. Requires autofix:read.',
		file: '',
	},
	'autofix.listAutofixTaskIssues': {
		path: '/autofix/history/{autofix_task_id}/issues',
		method: 'GET',
		riskLevel: 'read',
		description:
			'Returns the issues that an autofix task was trying to solve. Use the autofix task ID (the id field) from the /autofix/history endpoint. Requires autofix:read.',
		file: '',
	},
	'autofix.getDependencyAutofixSettings': {
		path: '/repositories/autofix/dependency/settings',
		method: 'GET',
		riskLevel: 'read',
		description:
			'Get the workspace dependency AutoFix PR creation settings. Repository selection is returned as repos_scope ("all" or "selected") plus repo_ids (empty when scope is "all"). Inactive or unknown repository IDs are filtered out of the response. Requires autofix:read.',
		file: '',
	},
	'autofix.updateDependencyAutofixSettings': {
		path: '/repositories/autofix/dependency/settings',
		method: 'PUT',
		riskLevel: 'destructive',
		description:
			'Update the workspace dependency AutoFix PR creation settings. PRs are created and re-evaluated every day. Use severity_filter to set which dependency upgrades to autofix. Use repos_scope of "all" or "selected"; when "selected", pass repository IDs in repo_ids. Inactive or unknown repository IDs are filtered out. "all" is paying accounts only. Send enabled: false to turn dependency AutoFix off; the other fields are then ignored. This only affects dependency AutoFix, other AutoFix features keep their own settings. Requires autofix:write.',
		file: '',
	},
	'autofix.getSastAutofixSettings': {
		path: '/repositories/autofix/sast/settings',
		method: 'GET',
		riskLevel: 'read',
		description:
			'Get the workspace SAST & IaC AutoFix PR creation settings. Repository selection is returned as repos_scope ("all" or "selected") plus repo_ids (empty when scope is "all"). Inactive or unknown repository IDs are filtered out of the response. Requires autofix:read.',
		file: '',
	},
	'autofix.updateSastAutofixSettings': {
		path: '/repositories/autofix/sast/settings',
		method: 'PUT',
		riskLevel: 'destructive',
		description:
			'Update the workspace SAST & IaC AutoFix PR creation settings. PRs are created and re-evaluated every day. Use severity_filter to set which severities to autofix. Use repos_scope of "all" or "selected"; when "selected", pass repository IDs in repo_ids. Inactive or unknown repository IDs are filtered out. "all" is paying accounts only. Send enabled: false to turn SAST AutoFix off; the other fields are then ignored. This only affects SAST AutoFix, other AutoFix features keep their own settings. Requires autofix:write.',
		file: '',
	},
	'autofix.getContainerAutofixSettings': {
		path: '/repositories/autofix/container/settings',
		method: 'GET',
		riskLevel: 'read',
		description:
			'Get the workspace container AutoFix PR creation settings. Container selection is returned as containers_scope ("all" or "selected") plus container_ids (empty when scope is "all"). Inactive or unknown container repository IDs are filtered out of the response. Requires autofix:read.',
		file: '',
	},
	'autofix.updateContainerAutofixSettings': {
		path: '/repositories/autofix/container/settings',
		method: 'PUT',
		riskLevel: 'destructive',
		description:
			'Update the workspace container AutoFix PR creation settings. PRs are created and re-evaluated every day. Use containers_scope of "all" or "selected"; when "selected", pass container repository IDs (as returned by GET /containers) in container_ids. Inactive or unknown container repository IDs are ignored when reading the settings and when creating fixes. "all" is paying accounts only. Send enabled: false to turn container AutoFix off; the other fields are then ignored. This only affects container AutoFix, other AutoFix features keep their own settings. Requires autofix:write.',
		file: '',
	},
	'autofix.listAikidoImages': {
		path: '/autofix/aikido-images',
		method: 'GET',
		riskLevel: 'read',
		description:
			'Returns a paginated list of Aikido images in your account. Follow nextPage for more data. Requires autofix:read.',
		file: '',
	},
	'autofix.requestContainerImage': {
		path: '/autofix/aikido-images/request',
		method: 'POST',
		riskLevel: 'destructive',
		description:
			'Request that a specific image tag be secured. The request is recorded and does not trigger an immediate rebuild. Requires autofix:write.',
		file: '',
	},
	'autofix.listImageRequests': {
		path: '/autofix/aikido-images/requests',
		method: 'GET',
		riskLevel: 'read',
		description:
			'Returns the list of hardened image requests that have been submitted for your account, including their current status. Requires autofix:read.',
		file: '',
	},
	'domains.removeDomain': {
		path: '/domains/{domain_id}',
		method: 'DELETE',
		riskLevel: 'destructive',
		description: 'Removes a domain with a specified id Requires domains:write.',
		file: '',
	},
	'domains.listDomains': {
		path: '/domains',
		method: 'GET',
		riskLevel: 'read',
		description:
			'Returns a list of all the active domains connected in your account Requires domains:read.',
		file: '',
	},
	'domains.listSubdomains': {
		path: '/domains/{domain_id}/subdomains',
		method: 'GET',
		riskLevel: 'read',
		description:
			'List all the subdomains for a attack surface domain Requires domains:read.',
		file: '',
	},
	'domains.removeSubdomain': {
		path: '/domains/{domain_id}/subdomains/{subdomain_id}',
		method: 'DELETE',
		riskLevel: 'destructive',
		description:
			'Removes a subdomain from a attack surface domain Requires domains:write.',
		file: '',
	},
	'reports.exportPdf': {
		path: '/report/export/pdf',
		method: 'GET',
		riskLevel: 'read',
		description: 'Returns a report as a pdf Requires reports:read.',
		file: 'pdf',
	},
	'reports.listActivityLog': {
		path: '/report/activityLog',
		method: 'GET',
		riskLevel: 'read',
		description: 'Returns the activity log items Requires reports:read.',
		file: '',
	},
	'reports.listSastRules': {
		path: '/repositories/code/sast/rules',
		method: 'GET',
		riskLevel: 'read',
		description:
			'List SAST rules. Requires scope repositories:read Requires repositories:read.',
		file: '',
	},
	'reports.listIacRules': {
		path: '/repositories/code/iac/rules',
		method: 'GET',
		riskLevel: 'read',
		description:
			'List IaC rules. Requires scope repositories:read Requires repositories:read.',
		file: '',
	},
	'reports.listMobileRules': {
		path: '/repositories/code/mobile/rules',
		method: 'GET',
		riskLevel: 'read',
		description:
			'List Mobile rules. Requires scope repositories:read Requires repositories:read.',
		file: '',
	},
	'reports.listCloudRules': {
		path: '/clouds/rules',
		method: 'GET',
		riskLevel: 'read',
		description:
			'List cloud rules. Requires scope clouds:read Requires clouds:read.',
		file: '',
	},
	'zen.createApp': {
		path: '/firewall/apps',
		method: 'POST',
		riskLevel: 'destructive',
		description:
			'Create a new Zen app Store the issued token now. Requires firewall:write.',
		file: '',
	},
	'zen.updateApp': {
		path: '/firewall/apps/{app_id}',
		method: 'PUT',
		riskLevel: 'destructive',
		description: 'update an existing Zen app Requires firewall:write.',
		file: '',
	},
	'zen.listApps': {
		path: '/firewall/apps',
		method: 'GET',
		riskLevel: 'read',
		description: 'List Zen apps Requires firewall:read.',
		file: '',
	},
	'zen.getApp': {
		path: '/firewall/apps/{app_id}',
		method: 'GET',
		riskLevel: 'read',
		description: 'Get a Zen app Requires firewall:read.',
		file: '',
	},
	'zen.listZenUsers': {
		path: '/firewall/apps/{app_id}/users',
		method: 'GET',
		riskLevel: 'read',
		description: 'List the users for a Zen app Requires firewall:read.',
		file: '',
	},
	'zen.updateUser': {
		path: '/firewall/{app_id}/users/{user_id}',
		method: 'PUT',
		riskLevel: 'destructive',
		description: 'update blocking status of a user Requires firewall:write.',
		file: '',
	},
	'zen.rotateAppToken': {
		path: '/firewall/apps/{app_id}/token',
		method: 'POST',
		riskLevel: 'destructive',
		description:
			'creates a new token and revokes the current token if it exists for a Zen app Store the issued token now. Requires firewall:write.',
		file: '',
	},
	'zen.getCountries': {
		path: '/firewall/apps/{app_id}/countries',
		method: 'GET',
		riskLevel: 'read',
		description:
			'Get the country-based IP blocking configuration for an app Requires firewall:read.',
		file: '',
	},
	'zen.updateCountries': {
		path: '/firewall/apps/{app_id}/countries',
		method: 'PUT',
		riskLevel: 'destructive',
		description:
			'Update the country-based IP blocking configuration for an app Requires firewall:write.',
		file: '',
	},
	'zen.getIpLists': {
		path: '/firewall/apps/{app_id}/ip-lists',
		method: 'GET',
		riskLevel: 'read',
		description:
			'Get the IP lists configuration for an app including known threat actors and Tor settings Requires firewall:read.',
		file: '',
	},
	'zen.updateIpLists': {
		path: '/firewall/apps/{app_id}/ip-lists',
		method: 'PUT',
		riskLevel: 'destructive',
		description:
			'Update the IP lists configuration for an app including known threat actors and Tor settings. This endpoint supports partial updates - only include the properties you want to modify. Omitted properties will remain unchanged. Requires firewall:write.',
		file: '',
	},
	'zen.getBotLists': {
		path: '/firewall/apps/{app_id}/bot-lists',
		method: 'GET',
		riskLevel: 'read',
		description:
			'Get the bot lists configuration for an app Requires firewall:read.',
		file: '',
	},
	'zen.updateBotLists': {
		path: '/firewall/apps/{app_id}/bot-lists',
		method: 'PUT',
		riskLevel: 'destructive',
		description:
			'Update the bot lists configuration for an app Replaces all bot subscriptions. Requires firewall:write.',
		file: '',
	},
	'zen.updateIpBlocklist': {
		path: '/firewall/apps/{app_id}/ip-blocklist',
		method: 'PUT',
		riskLevel: 'destructive',
		description:
			'Set the custom IP blocklist for an app. This will replace the existing blocklist with the new one. Requires firewall:write.',
		file: '',
	},
	'zen.updateBlocking': {
		path: '/firewall/apps/{service_id}/blocking',
		method: 'PUT',
		riskLevel: 'destructive',
		description:
			'Enable or disable blocking mode for a Zen app Requires firewall:write.',
		file: '',
	},
	'zen.deleteApp': {
		path: '/firewall/apps/{app_id}',
		method: 'DELETE',
		riskLevel: 'destructive',
		description: 'Delete a Zen app Requires firewall:write.',
		file: '',
	},
	'users.list': {
		path: '/users',
		method: 'GET',
		riskLevel: 'read',
		description: 'Returns a list of all the users Requires users:read.',
		file: '',
	},
	'users.get': {
		path: '/users/{user_id}',
		method: 'GET',
		riskLevel: 'read',
		description: 'Returns the specified user details Requires users:read.',
		file: '',
	},
	'users.updateUserRights': {
		path: '/users/{user_id}/rights',
		method: 'PUT',
		riskLevel: 'destructive',
		description: 'Update the specified user rights Requires users:write.',
		file: '',
	},
	'users.disableUser': {
		path: '/users/{user_id}/disable',
		method: 'PUT',
		riskLevel: 'destructive',
		description:
			'Disable (remove from the workspace) the specified user Requires users:write.',
		file: '',
	},
	'users.listIdeAdoption': {
		path: '/users/ide/adoption',
		method: 'GET',
		riskLevel: 'read',
		description:
			'Returns a list of all the users that have an active IDE token Requires users:read.',
		file: '',
	},
	'users.listUserLoginHistory': {
		path: '/users/login/history',
		method: 'GET',
		riskLevel: 'read',
		description:
			'Returns a paginated list of user login events in your workspace, newest first. Requires users:read.',
		file: '',
	},
	'users.listPendingInvites': {
		path: '/users/pending-invites',
		method: 'GET',
		riskLevel: 'read',
		description:
			'Returns unused user invites that have not been accepted yet. Includes email invites and shareable link invites. Requires users:read.',
		file: '',
	},
	'compliance.getSoc2ComplianceOverview': {
		path: '/report/soc2/overview',
		method: 'GET',
		riskLevel: 'read',
		description:
			'Returns the SOC2 compliance overview in JSON format. This endpoint is available on all paid plans. Requires reports:read.',
		file: '',
	},
	'compliance.getNis2ComplianceOverview': {
		path: '/report/nis2/overview',
		method: 'GET',
		riskLevel: 'read',
		description:
			'Returns the NIS2 compliance overview in JSON format. This endpoint is available on all paid plans. Requires reports:read.',
		file: '',
	},
	'compliance.getIsoComplianceOverview': {
		path: '/report/iso/overview',
		method: 'GET',
		riskLevel: 'read',
		description:
			'Returns the ISO compliance overview in JSON format. This endpoint is available on all paid plans. Requires reports:read.',
		file: '',
	},
	'compliance.getGdprComplianceOverview': {
		path: '/report/gdpr/overview',
		method: 'GET',
		riskLevel: 'read',
		description:
			'Returns the GDPR compliance overview in JSON format. This endpoint is available on all paid plans. Requires reports:read.',
		file: '',
	},
	'compliance.getCisComplianceOverview': {
		path: '/report/cis/overview',
		method: 'GET',
		riskLevel: 'read',
		description:
			'Returns the CIS compliance overview in JSON format. This endpoint is available on all paid plans. Requires reports:read.',
		file: '',
	},
	'compliance.getCisAwsComplianceOverview': {
		path: '/report/cis_aws/overview',
		method: 'GET',
		riskLevel: 'read',
		description:
			'Returns the CIS AWS compliance overview in JSON format. This endpoint is available on all paid plans. Requires reports:read.',
		file: '',
	},
	'compliance.getDoraComplianceOverview': {
		path: '/report/dora/overview',
		method: 'GET',
		riskLevel: 'read',
		description:
			'Returns the DORA compliance overview in JSON format. This endpoint is available on all paid plans. Requires reports:read.',
		file: '',
	},
	'compliance.getPciComplianceOverview': {
		path: '/report/pci/overview',
		method: 'GET',
		riskLevel: 'read',
		description:
			'Returns the PCI compliance overview in JSON format. This endpoint is available on all paid plans. Requires reports:read.',
		file: '',
	},
	'compliance.getFedrampDastReport': {
		path: '/report/oscal-dast',
		method: 'GET',
		riskLevel: 'read',
		description:
			"Returns the 'Domains & API - FedRAMP report' as an OSCAL v1.1.2 assessment-results (SAR) document, covering all domains and APIs monitored by surface monitoring. This endpoint is available on all paid plans. Requires reports:read.",
		file: '',
	},
	'virtualMachines.listVirtualMachines': {
		path: '/virtual-machines',
		method: 'GET',
		riskLevel: 'read',
		description:
			'Returns a list of all the virtual machines in your account Requires virtual_machines:read.',
		file: '',
	},
	'virtualMachines.exportVirtualMachineSBOM': {
		path: '/virtual-machines/{virtual_machine_id}/export/{format}',
		method: 'GET',
		riskLevel: 'read',
		description:
			'Returns a SBOM of a virtual machine Requires virtual_machines:read.',
		file: 'csv',
	},
	'rules.listCustomRules': {
		path: '/repositories/sast/custom-rules',
		method: 'GET',
		riskLevel: 'read',
		description: 'List custom semgrep rules Requires custom_sast_rules:read.',
		file: '',
	},
	'rules.getCustomRule': {
		path: '/repositories/sast/custom-rules/{rule_id}',
		method: 'GET',
		riskLevel: 'read',
		description: 'Get a custom semgrep rule Requires custom_sast_rules:read.',
		file: '',
	},
	'rules.createCustomRule': {
		path: '/repositories/sast/custom-rules',
		method: 'POST',
		riskLevel: 'destructive',
		description:
			'Create a new custom semgrep rule Requires custom_sast_rules:write.',
		file: '',
	},
	'rules.editCustomRule': {
		path: '/repositories/sast/custom-rules/{rule_id}',
		method: 'PUT',
		riskLevel: 'destructive',
		description: 'Edit a custom semgrep rule Requires custom_sast_rules:write.',
		file: '',
	},
	'rules.removeCustomRule': {
		path: '/repositories/sast/custom-rules/{rule_id}',
		method: 'DELETE',
		riskLevel: 'destructive',
		description:
			'Remove a custom semgrep rule Requires custom_sast_rules:write.',
		file: '',
	},
	'reviews.listCodeAudits': {
		path: '/pentests/code-audits',
		method: 'GET',
		riskLevel: 'read',
		description:
			'Returns all AI scans (code, cloud, DSPM, crypto,..) in your account, newest first. Requires pentests:read.',
		file: '',
	},
	'tasks.listTaskTrackingIntegrations': {
		path: '/task_tracking/integrations',
		method: 'GET',
		riskLevel: 'read',
		description: 'List task tracking integrations Requires task_tracking:read.',
		file: '',
	},
	'tasks.getProjects': {
		path: '/task_tracking/projects',
		method: 'GET',
		riskLevel: 'read',
		description: 'List task tracking projects Requires task_tracking:read.',
		file: '',
	},
	'tasks.getTasks': {
		path: '/task_tracking/projects/{project_id}/tasks',
		method: 'GET',
		riskLevel: 'read',
		description:
			'List tasks live from the integrated task tracker Requires task_tracking:read.',
		file: '',
	},
	'tasks.linkTaskToIssueGroup': {
		path: '/task_tracking/linkTaskToIssueGroup',
		method: 'POST',
		riskLevel: 'write',
		description:
			'Link existing task to issue group Requires task_tracking:write.',
		file: '',
	},
	'tasks.unlinkTaskFromIssueGroup': {
		path: '/task_tracking/unlinkTaskFromIssueGroup',
		method: 'POST',
		riskLevel: 'write',
		description:
			'Removes the link between a task and an issue group. Requires task_tracking:write.',
		file: '',
	},
	'tasks.getIssueGroupTasks': {
		path: '/issues/groups/{issue_group_id}/tasks',
		method: 'GET',
		riskLevel: 'read',
		description:
			'Returns the tasks related to an issue group Requires issues:read.',
		file: '',
	},
	'tasks.getProjectMapping': {
		path: '/task_tracking/projectMapping',
		method: 'GET',
		riskLevel: 'read',
		description: 'Get project mapping Requires task_tracking:read.',
		file: '',
	},
	'tasks.mapReposToProject': {
		path: '/task_tracking/mapCodeReposToProjects',
		method: 'POST',
		riskLevel: 'destructive',
		description:
			"Map code repo to task tracking projects. Make sure the mapping mode is set to 'repos' in the task tracker settings. Requires task_tracking:write.",
		file: '',
	},
	'tasks.mapTeamsToProject': {
		path: '/task_tracking/mapTeamsToProjects',
		method: 'POST',
		riskLevel: 'destructive',
		description:
			"Map teams to task tracking projects. Make sure the mapping mode is set to 'teams' in the task tracker settings. Requires task_tracking:write.",
		file: '',
	},
	'licenses.listLicenses': {
		path: '/licenses',
		method: 'GET',
		riskLevel: 'read',
		description: 'Returns a list of licenses Requires licenses:read.',
		file: '',
	},
	'licenses.overwriteLicenseForPackage': {
		path: '/licenses/overwrite',
		method: 'POST',
		riskLevel: 'destructive',
		description: 'Overwrite License For Package Requires licenses:write.',
		file: '',
	},
	'licenses.markLicenseAsInternalForPackage': {
		path: '/licenses/markInternal',
		method: 'POST',
		riskLevel: 'write',
		description:
			'Mark licenses for a package as internally developed. Aikido will no longer show these licenses as a risk. Requires licenses:write.',
		file: '',
	},
	'research.getPackageDetails': {
		path: '/research/package-details',
		method: 'GET',
		riskLevel: 'read',
		description:
			'Returns the health of the latest available version of a package, plus any malware and known vulnerabilities found across all its versions. Requires research:read.',
		file: '',
	},
	'research.getPackageHealthBulk': {
		path: '/research/package-health/bulk',
		method: 'GET',
		riskLevel: 'read',
		description:
			'Returns a health score and summary for each requested package version that has been scored. Packages must use the name@version format. Maven package names must include the group and artifact IDs, for example org.springframework:spring-core@6.2.3. Packages without a score are not included. A missing result does not mean that the package or version does not exist. Requires research:read.',
		file: '',
	},
	'research.getChangelogSummary': {
		path: '/changelog-summary',
		method: 'GET',
		riskLevel: 'read',
		description: 'Get changelog summary for package Requires research:read.',
		file: '',
	},
	'research.listEolRuntimes': {
		path: '/research/eol/runtimes',
		method: 'GET',
		riskLevel: 'read',
		description:
			"Returns the global end-of-life catalog for runtimes, frameworks, and operating systems. This is reference data, not the runtimes detected in a workspace. Match an end-of-life finding's affected package to runtime_name. A date of 0000-00-00 means the version is end-of-life without a known date. A date of 9999-01-01 means no end-of-life date has been announced. Requires research:read.",
		file: '',
	},
	'protection.listEndpointProtectionDevices': {
		path: '/endpoint-protection/devices',
		method: 'GET',
		riskLevel: 'read',
		description:
			'Returns a list of all the endpoint protection devices Requires endpoint_protection:read.',
		file: '',
	},
	'protection.listEndpointProtectionInstalledPackages': {
		path: '/endpoint-protection/installed-packages',
		method: 'GET',
		riskLevel: 'read',
		description:
			'Returns a list of all the installed packages Requires endpoint_protection:read.',
		file: '',
	},
	'protection.listEndpointProtectionActivityLogs': {
		path: '/endpoint-protection/activityLogs',
		method: 'GET',
		riskLevel: 'read',
		description:
			'Returns a paginated list of endpoint protection activity log items Requires endpoint_protection:read.',
		file: '',
	},
	'protection.listEndpointProtectionExceptions': {
		path: '/endpoint-protection/{ecosystem}/exceptions',
		method: 'GET',
		riskLevel: 'read',
		description:
			'Returns a list of all the endpoint protection exceptions Requires endpoint_protection:read.',
		file: '',
	},
	'protection.listEndpointProtectionPermissionGroups': {
		path: '/endpoint-protection/permission-groups',
		method: 'GET',
		riskLevel: 'read',
		description:
			'Returns a list of all the endpoint protection permission groups Requires endpoint_protection:read.',
		file: '',
	},
	'protection.listEndpointProtectionFirewallHosts': {
		path: '/endpoint-protection/firewall-hosts',
		method: 'GET',
		riskLevel: 'read',
		description:
			'Returns the custom host rules of the Device Protection firewall. A permission group ID of -1 means the rule applies to every permission group. Requires endpoint_protection:read.',
		file: '',
	},
	'protection.removeEndpointProtectionDevice': {
		path: '/endpoint-protection/devices/{device_id}',
		method: 'DELETE',
		riskLevel: 'destructive',
		description:
			'Removes a device from endpoint protection Requires endpoint_protection:write.',
		file: '',
	},
	'quality.listCodeQualityFindingsForPullRequest': {
		path: '/code-quality/findings',
		method: 'GET',
		riskLevel: 'read',
		description:
			'Returns a list of code quality findings for a specific pull request. Only the findings from the latest scan are returned, excluding any suppressed findings. Requires code_quality:read.',
		file: '',
	},
	'quality.listCodeQualityFullRepoFindings': {
		path: '/code-quality/repo-findings',
		method: 'GET',
		riskLevel: 'read',
		description:
			'Returns a paginated list of code quality findings for a repository. Findings represent repository state across full-repository scans rather than a snapshot of one scan. Follow nextPage for more data. Requires code_quality:read.',
		file: '',
	},
	'quality.ignoreCodeQualityRepoFinding': {
		path: '/code-quality/repo-findings/{finding_id}/ignore',
		method: 'PUT',
		riskLevel: 'write',
		description:
			'Ignores an open code quality finding. Use the finding id returned by the repo-findings list endpoint. Requires code_quality:write.',
		file: '',
	},
	'coverage.listAllCodeCoverageRepositories': {
		path: '/code-coverage/repositories',
		method: 'GET',
		riskLevel: 'read',
		description:
			"Returns a paginated list of repositories that have code coverage results. Optionally filter by branch name. When no branch is provided, results for each repository's default branch are returned. Requires a paid plan. Requires code_coverage:read.",
		file: '',
	},
	'coverage.getCodeCoverageForRepository': {
		path: '/code-coverage/repositories/{code_repo_id}',
		method: 'GET',
		riskLevel: 'read',
		description:
			'Returns the latest code coverage summary for a repository. Optionally filter by branch name. When no branch is provided, results for the default branch are returned. Requires a paid plan. Requires code_coverage:read.',
		file: '',
	},
	'requests.listUserRequests': {
		path: '/request-inbox/requests',
		method: 'GET',
		riskLevel: 'read',
		description:
			'Returns a paginated list of user requests in your account. Follow nextPage for more data. Requires request_inbox:read.',
		file: '',
	},
	'requests.reviewUserRequest': {
		path: '/request-inbox/requests/{request_id}/review',
		method: 'POST',
		riskLevel: 'destructive',
		description: 'Reviews a user request Requires request_inbox:write.',
		file: '',
	},
	'subscriptions.list': {
		path: '/webhooks',
		method: 'GET',
		riskLevel: 'read',
		description: 'List webhooks Requires webhooks:read.',
		file: '',
	},
	'subscriptions.create': {
		path: '/webhooks',
		method: 'POST',
		riskLevel: 'destructive',
		description: 'Add webhook Requires webhooks:write.',
		file: '',
	},
	'subscriptions.delete': {
		path: '/webhooks/{webhook_id}',
		method: 'DELETE',
		riskLevel: 'destructive',
		description: 'Remove webhook Requires webhooks:write.',
		file: '',
	},
	'workspace.get': {
		path: '/workspace',
		method: 'GET',
		riskLevel: 'read',
		description:
			'Returns information about the workspace of the client Requires basics:read.',
		file: '',
	},
	'workspace.getWorkspaceConfigurationErrors': {
		path: '/workspace/configurationErrors',
		method: 'GET',
		riskLevel: 'read',
		description:
			'Returns the configuration errors of the workspace Requires basics:read.',
		file: '',
	},
	'workspace.getSlaSettings': {
		path: '/workspace/slaSettings',
		method: 'GET',
		riskLevel: 'read',
		description:
			'Returns the SLA settings for the workspace Requires basics:read.',
		file: '',
	},
	'workspace.getWalletBalance': {
		path: '/workspace/wallet',
		method: 'GET',
		riskLevel: 'read',
		description:
			"Returns the current credit balance of the workspace's wallet Requires basics:read.",
		file: '',
	},
	'brokers.listBrokerApps': {
		path: '/broker/apps',
		method: 'GET',
		riskLevel: 'read',
		description:
			'Returns a list of all broker apps in your account, including their mapped resource URLs. Requires broker:read.',
		file: '',
	},
} as const;
