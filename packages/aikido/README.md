# @corsair-dev/aikido

Manage defensive issues, software inventory and teams in Aikido Security.

## Install

```bash
pnpm add @corsair-dev/aikido
```

## Setup

Have a workspace admin create a client in [REST API settings](https://app.aikido.dev/settings/integrations/api/aikido/rest). Use its client ID and secret. Match the workspace region (eu by default, us, au or me). A wrong region can look like a wrong secret. The plugin uses that region for both client credentials and API requests. Connect checks workspace.get with basics:read. Add issues:read for issue triage and teams:read to find team IDs. Grant only the additional scopes listed on the operations you use. Keep credentials in your server's key store.

For a user grant, register a Public app with the exact callback URL. User sign-in is documented for EU workspaces only. Configure basics:read and the workflow scopes in the app settings. The plugin requests no extra scopes by default. Aikido must verify the app before it can connect other customers. See [Authorization](https://apidocs.aikido.dev/reference/authorization).

Start with issues.listOpenGroups and use the group ID in issues.getIssueGroupDetails. Lists with page and per_page start at page 0. Increment page with the same filters. On lists with the X-Has-Next-Page header, read data and follow nextPage even after a short page. An absent hasNextPage means the server omitted the header. Allow for 20 calls per minute per workspace and respect Retry-After. Check the workspace before repeating any interrupted change. Store newly issued application tokens immediately. Treat issue details and exported reports as confidential.

An admin must choose Add secret in [Webhooks](https://app.aikido.dev/settings/integrations/api/webhooks). Store that workspace signing secret as webhook_signature. Grant webhooks:read and webhooks:write to register one event per HTTPS callback subscription. For example, use issues.openCreated for issue.open.created. Preserve the original body and keep clocks synchronized. Verification requires a valid SHA-256 HMAC and a dispatch time within 30 seconds. Deduplicate repeated deliveries before acting on them.

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `autofix.createDependencyAutofix` | `aikido.api.autofix.createDependencyAutofix` | `destructive` | Remediate selected open findings in a single dependency file. Aikido chooses patch/minor versions and remediation strategy, including Aikido Libraries for breaking upstream fixes. PR settings follow normal workspace and repository configuration. Omitting cve_ids attempts all known open vulnerability findings for that package in this file, across affected installed versions. Invalid requests, unresolvable CVE selections and requests with no resolvable findings are rejected without creating a task. Use the task ID to poll GET /autofix/history/{autofix_task_id} and GET /autofix/history/{autofix_task_id}/issues to retrieve the issue IDs actually targeted. Requires an active, SCM-connected repository and Autofix write access. Requires autofix:write. |
| `autofix.getAutofixHistoryTask` | `aikido.api.autofix.getAutofixHistoryTask` | `read` | Returns one task using the same schema as the autofix history list. Poll its status to monitor execution and retrieve the resulting pull request. Requires autofix:read. |
| `autofix.getContainerAutofixSettings` | `aikido.api.autofix.getContainerAutofixSettings` | `read` | Get the workspace container AutoFix PR creation settings. Container selection is returned as containers_scope ("all" or "selected") plus container_ids (empty when scope is "all"). Inactive or unknown container repository IDs are filtered out of the response. Requires autofix:read. |
| `autofix.getDependencyAutofixSettings` | `aikido.api.autofix.getDependencyAutofixSettings` | `read` | Get the workspace dependency AutoFix PR creation settings. Repository selection is returned as repos_scope ("all" or "selected") plus repo_ids (empty when scope is "all"). Inactive or unknown repository IDs are filtered out of the response. Requires autofix:read. |
| `autofix.getSastAutofixSettings` | `aikido.api.autofix.getSastAutofixSettings` | `read` | Get the workspace SAST & IaC AutoFix PR creation settings. Repository selection is returned as repos_scope ("all" or "selected") plus repo_ids (empty when scope is "all"). Inactive or unknown repository IDs are filtered out of the response. Requires autofix:read. |
| `autofix.listAikidoImages` | `aikido.api.autofix.listAikidoImages` | `read` | Returns a paginated list of Aikido images in your account. Use the header X-Has-Next-Page for pagination. Requires autofix:read. |
| `autofix.listAutofixHistory` | `aikido.api.autofix.listAutofixHistory` | `read` | Returns a paginated list of autofix tasks in your account. Use the header X-Has-Next-Page for pagination. Requires autofix:read. |
| `autofix.listAutofixTaskIssues` | `aikido.api.autofix.listAutofixTaskIssues` | `read` | Returns the issues that an autofix task was trying to solve. Use the autofix task ID (the id field) from the /autofix/history endpoint. Requires autofix:read. |
| `autofix.listImageRequests` | `aikido.api.autofix.listImageRequests` | `read` | Returns the list of hardened image requests that have been submitted for your account, including their current status. Requires autofix:read. |
| `autofix.requestContainerImage` | `aikido.api.autofix.requestContainerImage` | `destructive` | Request that a specific image tag be secured. The request is recorded and does not trigger an immediate rebuild. Requires autofix:write. |
| `autofix.updateContainerAutofixSettings` | `aikido.api.autofix.updateContainerAutofixSettings` | `destructive` | Update the workspace container AutoFix PR creation settings. PRs are created and re-evaluated every day. Use containers_scope of "all" or "selected"; when "selected", pass container repository IDs (as returned by GET /containers) in container_ids. Inactive or unknown container repository IDs are ignored when reading the settings and when creating fixes. "all" is paying accounts only. Send enabled: false to turn container AutoFix off; the other fields are then ignored. This only affects container AutoFix, other AutoFix features keep their own settings. Requires autofix:write. |
| `autofix.updateDependencyAutofixSettings` | `aikido.api.autofix.updateDependencyAutofixSettings` | `destructive` | Update the workspace dependency AutoFix PR creation settings. PRs are created and re-evaluated every day. Use severity_filter to set which dependency upgrades to autofix. Use repos_scope of "all" or "selected"; when "selected", pass repository IDs in repo_ids. Inactive or unknown repository IDs are filtered out. "all" is paying accounts only. Send enabled: false to turn dependency AutoFix off; the other fields are then ignored. This only affects dependency AutoFix, other AutoFix features keep their own settings. Requires autofix:write. |
| `autofix.updateSastAutofixSettings` | `aikido.api.autofix.updateSastAutofixSettings` | `destructive` | Update the workspace SAST & IaC AutoFix PR creation settings. PRs are created and re-evaluated every day. Use severity_filter to set which severities to autofix. Use repos_scope of "all" or "selected"; when "selected", pass repository IDs in repo_ids. Inactive or unknown repository IDs are filtered out. "all" is paying accounts only. Send enabled: false to turn SAST AutoFix off; the other fields are then ignored. This only affects SAST AutoFix, other AutoFix features keep their own settings. Requires autofix:write. |
| `brokers.listBrokerApps` | `aikido.api.brokers.listBrokerApps` | `read` | Returns a list of all broker apps in your account, including their mapped resource URLs. Requires broker:read. |
| `checks.getCiScanDetail` | `aikido.api.checks.getCiScanDetail` | `read` | Returns the details and results of a PR check. Requires reports:read. |
| `checks.getDefaultPRChecksConfiguration` | `aikido.api.checks.getDefaultPRChecksConfiguration` | `read` | Returns the workspace default PR Checks configuration. This configuration is applied to newly activated repositories that do not have a repo-specific configuration. When no default configuration exists, fallback values are returned. Requires repositories:read. |
| `checks.listCiScanIssueActions` | `aikido.api.checks.listCiScanIssueActions` | `read` | Returns all manual ignores or snoozes actions taken on issues flagged in PRs Requires reports:read. |
| `checks.listCiScans` | `aikido.api.checks.listCiScans` | `read` | Returns PR checks Requires reports:read. |
| `checks.listPRChecksConfigurations` | `aikido.api.checks.listPRChecksConfigurations` | `read` | Returns a paginated list of all the CI checks configurations in your account Requires repositories:read. |
| `checks.saveDefaultPRChecksConfiguration` | `aikido.api.checks.saveDefaultPRChecksConfiguration` | `destructive` | Create or update the workspace default PR Checks configuration. This configuration is applied to newly activated repositories that do not have a repo-specific configuration. It does not update existing repo configurations. Requires repositories:write. |
| `checks.savePRChecksConfiguration` | `aikido.api.checks.savePRChecksConfiguration` | `destructive` | Configure PR Checks Requires repositories:write. |
| `checks.savePRChecksConfigurationForAllRepos` | `aikido.api.checks.savePRChecksConfigurationForAllRepos` | `destructive` | Configure PR Checks for all active repositories in the account. Currently only supports GitHub. Replaces check settings across all repositories. Requires repositories:write. |
| `clouds.list` | `aikido.api.clouds.list` | `read` | Returns a list of all the active clouds connected in your account Requires clouds:read. |
| `clouds.listAssets` | `aikido.api.clouds.listAssets` | `read` | Returns cloud assets for the connected clouds in your account. Supports pagination, filtering and search parameters similar to the cloud inventory UI. Array-valued filters are passed as comma-separated values. AI cloud search through this public endpoint expects prompts to be created in the Aikido app first and reused via prompt_id. Requires clouds:read. |
| `clouds.removeCloud` | `aikido.api.clouds.removeCloud` | `destructive` | Removes a cloud with a specified id Disconnects this cloud from coverage. Requires clouds:write. |
| `clouds.updateAzureCloudCredentials` | `aikido.api.clouds.updateAzureCloudCredentials` | `destructive` | Update the credentials for an Azure cloud Requires clouds:write. |
| `clouds.updateScalewayCloudCredentials` | `aikido.api.clouds.updateScalewayCloudCredentials` | `destructive` | Update the credentials for a Scaleway cloud. To request a scan with the new credentials, call POST /clouds/{cloud_id}/scan separately. Requires clouds:write. |
| `compliance.getCisAwsComplianceOverview` | `aikido.api.compliance.getCisAwsComplianceOverview` | `read` | Returns the CIS AWS compliance overview in JSON format. This endpoint is available on all paid plans. Requires reports:read. |
| `compliance.getCisComplianceOverview` | `aikido.api.compliance.getCisComplianceOverview` | `read` | Returns the CIS compliance overview in JSON format. This endpoint is available on all paid plans. Requires reports:read. |
| `compliance.getDoraComplianceOverview` | `aikido.api.compliance.getDoraComplianceOverview` | `read` | Returns the DORA compliance overview in JSON format. This endpoint is available on all paid plans. Requires reports:read. |
| `compliance.getFedrampDastReport` | `aikido.api.compliance.getFedrampDastReport` | `read` | Returns the 'Domains & API - FedRAMP report' as an OSCAL v1.1.2 assessment-results (SAR) document, covering all domains and APIs monitored by surface monitoring. This endpoint is available on all paid plans. Requires reports:read. |
| `compliance.getGdprComplianceOverview` | `aikido.api.compliance.getGdprComplianceOverview` | `read` | Returns the GDPR compliance overview in JSON format. This endpoint is available on all paid plans. Requires reports:read. |
| `compliance.getIsoComplianceOverview` | `aikido.api.compliance.getIsoComplianceOverview` | `read` | Returns the ISO compliance overview in JSON format. This endpoint is available on all paid plans. Requires reports:read. |
| `compliance.getNis2ComplianceOverview` | `aikido.api.compliance.getNis2ComplianceOverview` | `read` | Returns the NIS2 compliance overview in JSON format. This endpoint is available on all paid plans. Requires reports:read. |
| `compliance.getPciComplianceOverview` | `aikido.api.compliance.getPciComplianceOverview` | `read` | Returns the PCI compliance overview in JSON format. This endpoint is available on all paid plans. Requires reports:read. |
| `compliance.getSoc2ComplianceOverview` | `aikido.api.compliance.getSoc2ComplianceOverview` | `read` | Returns the SOC2 compliance overview in JSON format. This endpoint is available on all paid plans. Requires reports:read. |
| `containers.activateContainer` | `aikido.api.containers.activateContainer` | `destructive` | Activate container Requires containers:write. |
| `containers.addContainerLabel` | `aikido.api.containers.addContainerLabel` | `write` | Add a label to a container repository Requires containers:write. |
| `containers.cloneContainer` | `aikido.api.containers.cloneContainer` | `destructive` | Clone container with a specific tag filter Requires containers:write. |
| `containers.deactivateContainer` | `aikido.api.containers.deactivateContainer` | `destructive` | Deactivate container Requires containers:write. |
| `containers.deleteContainer` | `aikido.api.containers.deleteContainer` | `destructive` | Delete public or self-reported SBOM container Requires containers:write. |
| `containers.exportContainerRepoLicenses` | `aikido.api.containers.exportContainerRepoLicenses` | `read` | Returns an overview of all packages & licenses found in a container Requires repositories:read. |
| `containers.exportRawContainerSbom` | `aikido.api.containers.exportRawContainerSbom` | `read` | Returns the latest uploaded SBOM of a container with all metadata collected. Requires containers:read. |
| `containers.generateContainerSBOM` | `aikido.api.containers.generateContainerSBOM` | `read` | Returns an SBOM of all packages & licenses found in specified containers Requires repositories:write. |
| `containers.get` | `aikido.api.containers.get` | `read` | Returns the requested container repository Requires containers:read. |
| `containers.getContainerRegistry` | `aikido.api.containers.getContainerRegistry` | `read` | Returns the requested container registry Requires containers:read. |
| `containers.linkCodeRepoToContainer` | `aikido.api.containers.linkCodeRepoToContainer` | `write` | Link code repository to container Requires containers:write. |
| `containers.list` | `aikido.api.containers.list` | `read` | Returns a list of all the active container repositories in your account Requires repositories:read. |
| `containers.listContainerRepoRunners` | `aikido.api.containers.listContainerRepoRunners` | `read` | Returns a list of places where a container image runs, such as AWS lambdas, AWS ECS, Azure Jobs, Kubernetes pods,.. Requires containers:read. |
| `containers.removeContainerLabel` | `aikido.api.containers.removeContainerLabel` | `write` | Remove a label from a container repository Requires containers:write. |
| `containers.unlinkCodeRepoToContainer` | `aikido.api.containers.unlinkCodeRepoToContainer` | `write` | Unlink code repository from container Requires containers:write. |
| `containers.updateContainerBuildArgs` | `aikido.api.containers.updateContainerBuildArgs` | `destructive` | Adds the given build args to the container to be used during Autofix. If the container already has a build arg with the same name, its value is overwritten. Other build args for the container are left untouched. Requires containers:write. |
| `containers.updateContainerInternetConnection` | `aikido.api.containers.updateContainerInternetConnection` | `write` | Update container connectivity status Requires container:write. |
| `containers.updateContainerLabel` | `aikido.api.containers.updateContainerLabel` | `write` | Update a label for a container repository Requires containers:write. |
| `containers.updateContainerRegistryAccessToken` | `aikido.api.containers.updateContainerRegistryAccessToken` | `destructive` | Update the access token for a container registry Requires containers:write. |
| `containers.updateContainerSensitivity` | `aikido.api.containers.updateContainerSensitivity` | `write` | Update container sensitivity Requires container:write. |
| `containers.updateTagFilter` | `aikido.api.containers.updateTagFilter` | `destructive` | Update the tag filter used for the container scanning Requires containers:write. |
| `containers.uploadContainerSBOM` | `aikido.api.containers.uploadContainerSBOM` | `destructive` | Upload a self-generated SBOM Requires containers:write. |
| `coverage.getCodeCoverageForRepository` | `aikido.api.coverage.getCodeCoverageForRepository` | `read` | Returns the latest code coverage summary for a repository. Optionally filter by branch name. When no branch is provided, results for the default branch are returned. Requires a paid plan. Requires code_coverage:read. |
| `coverage.listAllCodeCoverageRepositories` | `aikido.api.coverage.listAllCodeCoverageRepositories` | `read` | Returns a paginated list of repositories that have code coverage results. Optionally filter by branch name. When no branch is provided, results for each repository's default branch are returned. Requires a paid plan. Requires code_coverage:read. |
| `domains.listDomains` | `aikido.api.domains.listDomains` | `read` | Returns a list of all the active domains connected in your account Requires domains:read. |
| `domains.listSubdomains` | `aikido.api.domains.listSubdomains` | `read` | List all the subdomains for a attack surface domain Requires domains:read. |
| `domains.removeDomain` | `aikido.api.domains.removeDomain` | `destructive` | Removes a domain with a specified id Requires domains:write. |
| `domains.removeSubdomain` | `aikido.api.domains.removeSubdomain` | `destructive` | Removes a subdomain from a attack surface domain Requires domains:write. |
| `issues.getCveExploitabilityBulk` | `aikido.api.issues.getCveExploitabilityBulk` | `read` | Read existing CVE triage decisions and severity changes for up to 100 issues. Requires issues:read. |
| `issues.getCveExploitability` | `aikido.api.issues.getCveExploitability` | `read` | Read existing CVE triage decisions and severity changes for an issue. Requires issues:read. |
| `issues.getReachability` | `aikido.api.issues.getReachability` | `read` | Read existing package reachability evidence for an issue. Requires issues:read. |
| `issues.addNoteToIssueGroup` | `aikido.api.issues.addNoteToIssueGroup` | `write` | Add note to issue group Requires issues:write. |
| `issues.adjustGroupSeverity` | `aikido.api.issues.adjustGroupSeverity` | `write` | Adjust severity of an issue group to 'critical', 'high', 'medium' or 'low' Requires issues:write. |
| `issues.adjustSeverity` | `aikido.api.issues.adjustSeverity` | `write` | Adjust severity of a single issue to 'critical', 'high', 'medium' or 'low' Requires issues:write. |
| `issues.counts` | `aikido.api.issues.counts` | `read` | Returns the total number of open issues Requires issues:read. |
| `issues.export` | `aikido.api.issues.export` | `read` | Returns a list of all issues (open, ignored, snoozed, closed,..) in your account in JSON or CSV format Requires issues:read. |
| `issues.get` | `aikido.api.issues.get` | `read` | Returns the details of a single issue Requires issues:read. |
| `issues.getIssueGroupDetails` | `aikido.api.issues.getIssueGroupDetails` | `read` | Returns the details of an issue group Requires issues:read. |
| `issues.getMany` | `aikido.api.issues.getMany` | `read` | Returns the details of multiple issues. This feature needs to be enabled by Aikido support before it can be used. Requires issues:read. |
| `issues.ignoreIssue` | `aikido.api.issues.ignoreIssue` | `write` | Ignore an issue Requires issues:write. |
| `issues.ignoreIssueGroup` | `aikido.api.issues.ignoreIssueGroup` | `write` | Ignore an issue group Requires issues:write. |
| `issues.listNotesForIssueGroup` | `aikido.api.issues.listNotesForIssueGroup` | `read` | List notes for an issue group Requires issues:read. |
| `issues.listOpenGroups` | `aikido.api.issues.listOpenGroups` | `read` | Returns a list of all the open issue groups in your account, as seen in the feed. Use the header X-Has-Next-Page for easy pagination. Requires issues:read. |
| `issues.snoozeIssue` | `aikido.api.issues.snoozeIssue` | `write` | Snooze an issue for a given period Requires issues:write. |
| `issues.snoozeIssueGroup` | `aikido.api.issues.snoozeIssueGroup` | `write` | Snooze an issue group for a given period Requires issues:write. |
| `issues.solveIssue` | `aikido.api.issues.solveIssue` | `write` | Solve an issue Requires issues:write. |
| `issues.unignoreIssue` | `aikido.api.issues.unignoreIssue` | `write` | Unignore an issue Requires issues:write. |
| `issues.unignoreIssueGroup` | `aikido.api.issues.unignoreIssueGroup` | `write` | Unignore an issue group Requires issues:write. |
| `issues.unsnoozeIssue` | `aikido.api.issues.unsnoozeIssue` | `write` | Unsnooze an issue for a given period Requires issues:write. |
| `issues.unsnoozeIssueGroup` | `aikido.api.issues.unsnoozeIssueGroup` | `write` | Unsnooze an issue group Requires issues:write. |
| `licenses.listLicenses` | `aikido.api.licenses.listLicenses` | `read` | Returns a list of licenses Requires licenses:read. |
| `licenses.markLicenseAsInternalForPackage` | `aikido.api.licenses.markLicenseAsInternalForPackage` | `write` | Mark licenses for a package as internally developed. Aikido will no longer show these licenses as a risk. Requires licenses:write. |
| `licenses.overwriteLicenseForPackage` | `aikido.api.licenses.overwriteLicenseForPackage` | `destructive` | Overwrite License For Package Requires licenses:write. |
| `protection.listEndpointProtectionActivityLogs` | `aikido.api.protection.listEndpointProtectionActivityLogs` | `read` | Returns a paginated list of endpoint protection activity log items Requires endpoint_protection:read. |
| `protection.listEndpointProtectionDevices` | `aikido.api.protection.listEndpointProtectionDevices` | `read` | Returns a list of all the endpoint protection devices Requires endpoint_protection:read. |
| `protection.listEndpointProtectionExceptions` | `aikido.api.protection.listEndpointProtectionExceptions` | `read` | Returns a list of all the endpoint protection exceptions Requires endpoint_protection:read. |
| `protection.listEndpointProtectionFirewallHosts` | `aikido.api.protection.listEndpointProtectionFirewallHosts` | `read` | Returns the custom host rules of the Device Protection firewall. A permission group ID of -1 means the rule applies to every permission group. Requires endpoint_protection:read. |
| `protection.listEndpointProtectionInstalledPackages` | `aikido.api.protection.listEndpointProtectionInstalledPackages` | `read` | Returns a list of all the installed packages Requires endpoint_protection:read. |
| `protection.listEndpointProtectionPermissionGroups` | `aikido.api.protection.listEndpointProtectionPermissionGroups` | `read` | Returns a list of all the endpoint protection permission groups Requires endpoint_protection:read. |
| `protection.removeEndpointProtectionDevice` | `aikido.api.protection.removeEndpointProtectionDevice` | `destructive` | Removes a device from endpoint protection Requires endpoint_protection:write. |
| `quality.ignoreCodeQualityRepoFinding` | `aikido.api.quality.ignoreCodeQualityRepoFinding` | `write` | Ignores an open code quality finding. Use the finding id returned by the repo-findings list endpoint. Requires code_quality:write. |
| `quality.listCodeQualityFindingsForPullRequest` | `aikido.api.quality.listCodeQualityFindingsForPullRequest` | `read` | Returns a list of code quality findings for a specific pull request. Only the findings from the latest scan are returned, excluding any suppressed findings. Requires code_quality:read. |
| `quality.listCodeQualityFullRepoFindings` | `aikido.api.quality.listCodeQualityFullRepoFindings` | `read` | Returns a paginated list of code quality findings for a repository. Findings represent repository state across full-repository scans rather than a snapshot of one scan. Use the header X-Has-Next-Page for pagination. Requires code_quality:read. |
| `reports.exportPdf` | `aikido.api.reports.exportPdf` | `read` | Returns a report as a pdf Requires reports:read. |
| `reports.listActivityLog` | `aikido.api.reports.listActivityLog` | `read` | Returns the activity log items Requires reports:read. |
| `reports.listCloudRules` | `aikido.api.reports.listCloudRules` | `read` | List cloud rules. Requires scope clouds:read Requires clouds:read. |
| `reports.listIacRules` | `aikido.api.reports.listIacRules` | `read` | List IaC rules. Requires scope repositories:read Requires repositories:read. |
| `reports.listMobileRules` | `aikido.api.reports.listMobileRules` | `read` | List Mobile rules. Requires scope repositories:read Requires repositories:read. |
| `reports.listSastRules` | `aikido.api.reports.listSastRules` | `read` | List SAST rules. Requires scope repositories:read Requires repositories:read. |
| `repositories.activateCodeRepo` | `aikido.api.repositories.activateCodeRepo` | `destructive` | Activate code repo Requires repositories:write. |
| `repositories.addCodeRepoDeepReviewMemory` | `aikido.api.repositories.addCodeRepoDeepReviewMemory` | `destructive` | Add review instructions from another code review tool to the Deep Review memory of a code repository. Deep Review must be enabled for the repository. Aikido AI rewrites the instructions into the memory format and skips instructions that are already in the memory. This happens in the background and can take a few minutes. Requires repositories:write. |
| `repositories.addCodeRepoExcludePath` | `aikido.api.repositories.addCodeRepoExcludePath` | `destructive` | Add an exclude path to a code repo Requires repositories:write. |
| `repositories.addCodeRepoLabel` | `aikido.api.repositories.addCodeRepoLabel` | `write` | Add a label to a code repository Requires repositories:write. |
| `repositories.addPrivateRegistry` | `aikido.api.repositories.addPrivateRegistry` | `destructive` | Add or update your private package registry connection, such as a private NPM or Maven package registry. Requires repositories:write. |
| `repositories.deactivateCodeRepo` | `aikido.api.repositories.deactivateCodeRepo` | `destructive` | Deactivate code repo Requires repositories:write. |
| `repositories.deleteCodeRepo` | `aikido.api.repositories.deleteCodeRepo` | `destructive` | Delete code repo. Only supported for selfscanned or cloned repositories. Requires repositories:write. |
| `repositories.exportCodeRepoLicenses` | `aikido.api.repositories.exportCodeRepoLicenses` | `read` | Returns an overview of all packages & licenses found in a code repository Requires repositories:read. |
| `repositories.exportCodeRepoLicensesForTeam` | `aikido.api.repositories.exportCodeRepoLicensesForTeam` | `read` | Only available for Scale plan workspaces! Returns an overview of all packages & licenses found in code repositories linked to a specified team Requires repositories:read. |
| `repositories.get` | `aikido.api.repositories.get` | `read` | Returns the details of a code repository Requires repositories:read. |
| `repositories.importNewCodeRepositories` | `aikido.api.repositories.importNewCodeRepositories` | `destructive` | Triggers a code repositories sync with your Git provider Requires repositories:write. |
| `repositories.list` | `aikido.api.repositories.list` | `read` | Returns a list of all the active code repositories in your account Requires repositories:read. |
| `repositories.removeCodeRepoExcludePath` | `aikido.api.repositories.removeCodeRepoExcludePath` | `destructive` | Remove an exclude path from a code repo Requires repositories:write. |
| `repositories.removeCodeRepoLabel` | `aikido.api.repositories.removeCodeRepoLabel` | `write` | Remove a label from a code repository Requires repositories:write. |
| `repositories.setEnvironmentVariables` | `aikido.api.repositories.setEnvironmentVariables` | `destructive` | Add or update environment variables, including Gradle private registry variables such as ORG_GRADLE_PROJECT_*. An environment variable that already exists is overwritten. Keys omitted from the request are left unchanged. This endpoint does not delete environment variables. Requires repositories:write. |
| `repositories.updateCodeRepoConnectivity` | `aikido.api.repositories.updateCodeRepoConnectivity` | `write` | Update code repository connectivity Requires repositories:write. |
| `repositories.updateCodeRepoDevDepScan` | `aikido.api.repositories.updateCodeRepoDevDepScan` | `destructive` | Update code repository dev dependency scanning Requires repositories:write. |
| `repositories.updateCodeRepoLabel` | `aikido.api.repositories.updateCodeRepoLabel` | `write` | Update a label for a code repository Requires repositories:write. |
| `repositories.updateCodeRepoSensitivity` | `aikido.api.repositories.updateCodeRepoSensitivity` | `write` | Update code repository sensitivity Requires repositories:write. |
| `requests.listUserRequests` | `aikido.api.requests.listUserRequests` | `read` | Returns a paginated list of user requests in your account. Use the header X-Has-Next-Page for pagination. Requires request_inbox:read. |
| `requests.reviewUserRequest` | `aikido.api.requests.reviewUserRequest` | `destructive` | Reviews a user request Requires request_inbox:write. |
| `research.listMalwarePackages` | `aikido.api.research.listMalwarePackages` | `read` | List packages flagged by the malware feed. Requires research:read. |
| `research.listCweDescriptions` | `aikido.api.research.listCweDescriptions` | `read` | List weakness classes and descriptions. Requires research:read. |
| `research.getCveDetails` | `aikido.api.research.getCveDetails` | `read` | Look up package, severity and patched versions by CVE ID. Requires research:read. |
| `research.getChangelogSummary` | `aikido.api.research.getChangelogSummary` | `read` | Get changelog summary for package Requires research:read. |
| `research.getPackageDetails` | `aikido.api.research.getPackageDetails` | `read` | Returns the health of the latest available version of a package, plus any malware and known vulnerabilities found across all its versions. Requires research:read. |
| `research.getPackageHealthBulk` | `aikido.api.research.getPackageHealthBulk` | `read` | Returns a health score and summary for each requested package version that has been scored. Packages must use the name@version format. Maven package names must include the group and artifact IDs, for example org.springframework:spring-core@6.2.3. Packages without a score are not included. A missing result does not mean that the package or version does not exist. Requires research:read. |
| `research.listEolRuntimes` | `aikido.api.research.listEolRuntimes` | `read` | Returns the global end-of-life catalog for runtimes, frameworks, and operating systems. This is reference data, not the runtimes detected in a workspace. Match an end-of-life finding's affected package to runtime_name. A date of 0000-00-00 means the version is end-of-life without a known date. A date of 9999-01-01 means no end-of-life date has been announced. Requires research:read. |
| `reviews.listCodeAudits` | `aikido.api.reviews.listCodeAudits` | `read` | Returns all AI scans (code, cloud, DSPM, crypto,..) in your account, newest first. Requires pentests:read. |
| `rules.createCustomRule` | `aikido.api.rules.createCustomRule` | `destructive` | Create a new custom semgrep rule Requires custom_sast_rules:write. |
| `rules.editCustomRule` | `aikido.api.rules.editCustomRule` | `destructive` | Edit a custom semgrep rule Requires custom_sast_rules:write. |
| `rules.getCustomRule` | `aikido.api.rules.getCustomRule` | `read` | Get a custom semgrep rule Requires custom_sast_rules:read. |
| `rules.listCustomRules` | `aikido.api.rules.listCustomRules` | `read` | List custom semgrep rules Requires custom_sast_rules:read. |
| `rules.removeCustomRule` | `aikido.api.rules.removeCustomRule` | `destructive` | Remove a custom semgrep rule Requires custom_sast_rules:write. |
| `subscriptions.create` | `aikido.api.subscriptions.create` | `destructive` | Add webhook Requires webhooks:write. |
| `subscriptions.delete` | `aikido.api.subscriptions.delete` | `destructive` | Remove webhook Requires webhooks:write. |
| `subscriptions.list` | `aikido.api.subscriptions.list` | `read` | List webhooks Requires webhooks:read. |
| `tasks.getIssueGroupTasks` | `aikido.api.tasks.getIssueGroupTasks` | `read` | Returns the tasks related to an issue group Requires issues:read. |
| `tasks.getProjectMapping` | `aikido.api.tasks.getProjectMapping` | `read` | Get project mapping Requires task_tracking:read. |
| `tasks.getProjects` | `aikido.api.tasks.getProjects` | `read` | List task tracking projects Requires task_tracking:read. |
| `tasks.getTasks` | `aikido.api.tasks.getTasks` | `read` | List tasks live from the integrated task tracker Requires task_tracking:read. |
| `tasks.linkTaskToIssueGroup` | `aikido.api.tasks.linkTaskToIssueGroup` | `write` | Link existing task to issue group Requires task_tracking:write. |
| `tasks.listTaskTrackingIntegrations` | `aikido.api.tasks.listTaskTrackingIntegrations` | `read` | List task tracking integrations Requires task_tracking:read. |
| `tasks.mapReposToProject` | `aikido.api.tasks.mapReposToProject` | `destructive` | Map code repo to task tracking projects. Make sure the mapping mode is set to 'repos' in the task tracker settings. Requires task_tracking:write. |
| `tasks.mapTeamsToProject` | `aikido.api.tasks.mapTeamsToProject` | `destructive` | Map teams to task tracking projects. Make sure the mapping mode is set to 'teams' in the task tracker settings. Requires task_tracking:write. |
| `tasks.unlinkTaskFromIssueGroup` | `aikido.api.tasks.unlinkTaskFromIssueGroup` | `write` | Removes the link between a task and an issue group. Requires task_tracking:write. |
| `teams.replaceResponsibilities` | `aikido.api.teams.replaceResponsibilities` | `destructive` | Replace all team responsibilities. An empty list clears the entire set. Requires teams:write. |
| `teams.addUserToTeam` | `aikido.api.teams.addUserToTeam` | `destructive` | Add user to team Requires teams:write. |
| `teams.create` | `aikido.api.teams.create` | `write` | Create a new team Requires teams:write. |
| `teams.createParentTeam` | `aikido.api.teams.createParentTeam` | `write` | Create a new parent team and link it to the provided child teams. Parent teams aggregate the responsibilities of their child teams. Unknown child team IDs are ignored. Requires teams:write. |
| `teams.delete` | `aikido.api.teams.delete` | `destructive` | Delete a non-imported team Requires teams:write. |
| `teams.linkResourceToTeam` | `aikido.api.teams.linkResourceToTeam` | `destructive` | Link resource to team Requires teams:write. |
| `teams.list` | `aikido.api.teams.list` | `read` | Returns a list of all the teams in your account Requires teams:read. |
| `teams.removeUserFromTeam` | `aikido.api.teams.removeUserFromTeam` | `destructive` | Remove user from team Requires teams:write. |
| `teams.unlinkResourceFromTeam` | `aikido.api.teams.unlinkResourceFromTeam` | `destructive` | Unlink resource from team Requires teams:write. |
| `teams.update` | `aikido.api.teams.update` | `write` | Rename a team without changing its responsibilities. Requires teams:write. |
| `teams.updateChildTeamsForParentTeam` | `aikido.api.teams.updateChildTeamsForParentTeam` | `destructive` | Replace the child teams linked to a parent team. The provided list of child team IDs entirely replaces the current set: missing child teams are linked and extra child teams are unlinked. Parent team responsibilities are then recalculated from the linked child teams. Requires teams:write. |
| `teams.updateTeamRepoPathLimitation` | `aikido.api.teams.updateTeamRepoPathLimitation` | `destructive` | Update the path limitations for a repository that is already linked to a team. This works for both manually created and imported teams (e.g. GitHub teams), and does not change which resources are linked to the team. Requires teams:write. |
| `users.disableUser` | `aikido.api.users.disableUser` | `destructive` | Disable (remove from the workspace) the specified user Requires users:write. |
| `users.get` | `aikido.api.users.get` | `read` | Returns the specified user details Requires users:read. |
| `users.list` | `aikido.api.users.list` | `read` | Returns a list of all the users Requires users:read. |
| `users.listIdeAdoption` | `aikido.api.users.listIdeAdoption` | `read` | Returns a list of all the users that have an active IDE token Requires users:read. |
| `users.listPendingInvites` | `aikido.api.users.listPendingInvites` | `read` | Returns unused user invites that have not been accepted yet. Includes email invites and shareable link invites. Requires users:read. |
| `users.listUserLoginHistory` | `aikido.api.users.listUserLoginHistory` | `read` | Returns a paginated list of user login events in your workspace, newest first. Requires users:read. |
| `users.updateUserRights` | `aikido.api.users.updateUserRights` | `destructive` | Update the specified user rights Requires users:write. |
| `virtualMachines.exportVirtualMachineSBOM` | `aikido.api.virtualMachines.exportVirtualMachineSBOM` | `read` | Returns a SBOM of a virtual machine Requires virtual_machines:read. |
| `virtualMachines.listVirtualMachines` | `aikido.api.virtualMachines.listVirtualMachines` | `read` | Returns a list of all the virtual machines in your account Requires virtual_machines:read. |
| `workspace.getLatestLocalScanInfo` | `aikido.api.workspace.getLatestLocalScanInfo` | `read` | Read the current local scanner version. |
| `workspace.get` | `aikido.api.workspace.get` | `read` | Returns information about the workspace of the client Requires basics:read. |
| `workspace.getSlaSettings` | `aikido.api.workspace.getSlaSettings` | `read` | Returns the SLA settings for the workspace Requires basics:read. |
| `workspace.getWalletBalance` | `aikido.api.workspace.getWalletBalance` | `read` | Returns the current credit balance of the workspace's wallet Requires basics:read. |
| `workspace.getWorkspaceConfigurationErrors` | `aikido.api.workspace.getWorkspaceConfigurationErrors` | `read` | Returns the configuration errors of the workspace Requires basics:read. |
| `zen.getEvent` | `aikido.api.zen.getEvent` | `read` | Read a Zen event ID, kind and timestamp. Request data is excluded. Requires firewall:read. |
| `zen.createApp` | `aikido.api.zen.createApp` | `destructive` | Create a new Zen app Store the issued token now. Requires firewall:write. |
| `zen.deleteApp` | `aikido.api.zen.deleteApp` | `destructive` | Delete a Zen app Requires firewall:write. |
| `zen.getApp` | `aikido.api.zen.getApp` | `read` | Get a Zen app Requires firewall:read. |
| `zen.getBotLists` | `aikido.api.zen.getBotLists` | `read` | Get the bot lists configuration for an app Requires firewall:read. |
| `zen.getCountries` | `aikido.api.zen.getCountries` | `read` | Get the country-based IP blocking configuration for an app Requires firewall:read. |
| `zen.getIpLists` | `aikido.api.zen.getIpLists` | `read` | Get the IP lists configuration for an app including known threat actors and Tor settings Requires firewall:read. |
| `zen.listApps` | `aikido.api.zen.listApps` | `read` | List Zen apps Requires firewall:read. |
| `zen.listZenUsers` | `aikido.api.zen.listZenUsers` | `read` | List the users for a Zen app Requires firewall:read. |
| `zen.rotateAppToken` | `aikido.api.zen.rotateAppToken` | `destructive` | creates a new token and revokes the current token if it exists for a Zen app Store the issued token now. Requires firewall:write. |
| `zen.updateApp` | `aikido.api.zen.updateApp` | `destructive` | update an existing Zen app Requires firewall:write. |
| `zen.updateBlocking` | `aikido.api.zen.updateBlocking` | `destructive` | Enable or disable blocking mode for a Zen app Requires firewall:write. |
| `zen.updateBotLists` | `aikido.api.zen.updateBotLists` | `destructive` | Update the bot lists configuration for an app Replaces all bot subscriptions. Requires firewall:write. |
| `zen.updateCountries` | `aikido.api.zen.updateCountries` | `destructive` | Update the country-based IP blocking configuration for an app Requires firewall:write. |
| `zen.updateIpBlocklist` | `aikido.api.zen.updateIpBlocklist` | `destructive` | Set the custom IP blocklist for an app. This will replace the existing blocklist with the new one. Requires firewall:write. |
| `zen.updateIpLists` | `aikido.api.zen.updateIpLists` | `destructive` | Update the IP lists configuration for an app including known threat actors and Tor settings. This endpoint supports partial updates - only include the properties you want to modify. Omitted properties will remain unchanged. Requires firewall:write. |
| `zen.updateUser` | `aikido.api.zen.updateUser` | `destructive` | update blocking status of a user Requires firewall:write. |

## Auth

Have a workspace admin create client credentials in the Aikido REST API settings. Enter the client ID and secret for that workspace.

## Webhooks

Handles 25 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/aikido

## License

Apache-2.0
