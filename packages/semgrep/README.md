# @corsair-dev/semgrep

Review and triage Semgrep findings, manage projects, tags, policies and teams, and track scans and tickets.

## Install

```bash
pnpm add @corsair-dev/semgrep
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `deployments.list` | `semgrep.api.deployments.list` | `read` | List deployments |
| `findings.listFindings` | `semgrep.api.findings.listFindings` | `read` | List code, supply chain, or AI-powered detection findings |
| `policies.applyDetectionPolicy` | `semgrep.api.policies.applyDetectionPolicy` | `destructive` | Apply a detection policy |
| `policies.applyRemediationPolicies` | `semgrep.api.policies.applyRemediationPolicies` | `destructive` | Apply remediation policies |
| `policies.dryRunDetectionPolicy` | `semgrep.api.policies.dryRunDetectionPolicy` | `read` | Preview a detection policy apply |
| `policies.dryRunRemediationPolicies` | `semgrep.api.policies.dryRunRemediationPolicies` | `read` | Preview a remediation policies apply |
| `policies.getDetectionPolicy` | `semgrep.api.policies.getDetectionPolicy` | `read` | Get a detection policy |
| `policies.getDetectionPolicySummary` | `semgrep.api.policies.getDetectionPolicySummary` | `read` | Get the detection policy summary |
| `policies.getRemediationPolicies` | `semgrep.api.policies.getRemediationPolicies` | `read` | Get remediation policies |
| `policies.getVocab` | `semgrep.api.policies.getVocab` | `read` | Get the policy vocabulary |
| `projects.addProjectTags` | `semgrep.api.projects.addProjectTags` | `write` | Add tags to project |
| `projects.archiveProject` | `semgrep.api.projects.archiveProject` | `destructive` | Archive project |
| `projects.bulkArchiveProjects` | `semgrep.api.projects.bulkArchiveProjects` | `destructive` | Bulk archive projects |
| `projects.deleteProject` | `semgrep.api.projects.deleteProject` | `destructive` | Delete project |
| `projects.deleteProjectTags` | `semgrep.api.projects.deleteProjectTags` | `destructive` | Remove tags from project |
| `projects.getProject` | `semgrep.api.projects.getProject` | `read` | Get project details |
| `projects.listProjects` | `semgrep.api.projects.listProjects` | `read` | List all projects |
| `projects.toggleProjectManagedScan` | `semgrep.api.projects.toggleProjectManagedScan` | `destructive` | Toggle Managed Scans for a project |
| `projects.updateProject` | `semgrep.api.projects.updateProject` | `write` | Update project details |
| `reports.getBacklogByProductReport` | `semgrep.api.reports.getBacklogByProductReport` | `read` | Get backlog by product report |
| `reports.getBacklogByRuleReport` | `semgrep.api.reports.getBacklogByRuleReport` | `read` | Get backlog by rule report |
| `reports.getBacklogBySeverityReport` | `semgrep.api.reports.getBacklogBySeverityReport` | `read` | Get backlog by severity report |
| `reports.getFindingsActivityReport` | `semgrep.api.reports.getFindingsActivityReport` | `read` | Get findings activity report |
| `reports.getFindingsByProjectAndProductReport` | `semgrep.api.reports.getFindingsByProjectAndProductReport` | `read` | Get findings by project and product report |
| `reports.getFindingsByProjectAndSeverityReport` | `semgrep.api.reports.getFindingsByProjectAndSeverityReport` | `read` | Get findings by project and severity report |
| `reports.getFindingsFunnelReport` | `semgrep.api.reports.getFindingsFunnelReport` | `read` | Get findings funnel report |
| `reports.getGuardrailsActivityReport` | `semgrep.api.reports.getGuardrailsActivityReport` | `read` | Get guardrails activity report |
| `reports.getGuardrailsAdoptionReport` | `semgrep.api.reports.getGuardrailsAdoptionReport` | `read` | Get guardrails adoption report |
| `reports.getMalwareFirewallBlockedMalDepsByAdvisoryReport` | `semgrep.api.reports.getMalwareFirewallBlockedMalDepsByAdvisoryReport` | `read` | Get Malware Firewall blocked malicious dependencies by advisory report |
| `reports.getMalwareFirewallBlockedMalDepsByDepVersionAndEcosystemReport` | `semgrep.api.reports.getMalwareFirewallBlockedMalDepsByDepVersionAndEcosystemReport` | `read` | Get Malware Firewall blocked malicious dependencies by dependency, version, and ecosystem report |
| `reports.getMalwareFirewallBlockedMalDepsByEcosystemReport` | `semgrep.api.reports.getMalwareFirewallBlockedMalDepsByEcosystemReport` | `read` | Get Malware Firewall blocked malicious dependencies by ecosystem report |
| `reports.getMalwareFirewallScanActivityReport` | `semgrep.api.reports.getMalwareFirewallScanActivityReport` | `read` | Get Malware Firewall scan activity report |
| `reports.getMalwareFirewallSummaryReport` | `semgrep.api.reports.getMalwareFirewallSummaryReport` | `read` | Get Malware Firewall summary report |
| `reports.getMedianOpenAgeByProductReport` | `semgrep.api.reports.getMedianOpenAgeByProductReport` | `read` | Get median open age by product report |
| `reports.getMedianOpenAgeBySeverityReport` | `semgrep.api.reports.getMedianOpenAgeBySeverityReport` | `read` | Get median open age by severity report |
| `reports.getReportFindings` | `semgrep.api.reports.getReportFindings` | `read` | Get report findings |
| `scans.getScan` | `semgrep.api.scans.getScan` | `read` | Get scan details |
| `scans.getScanV2` | `semgrep.api.scans.getScanV2` | `read` | Get scan |
| `scans.listScans` | `semgrep.api.scans.listScans` | `read` | List scans |
| `scans.retryScans` | `semgrep.api.scans.retryScans` | `destructive` | Retry failed Managed Scans |
| `scans.searchScans` | `semgrep.api.scans.searchScans` | `read` | List scans (beta) |
| `secrets.listSecretsPath` | `semgrep.api.secrets.listSecretsPath` | `read` | List secrets |
| `supplyChain.createSbomExport` | `semgrep.api.supplyChain.createSbomExport` | `destructive` | Create a new SBOM export job |
| `supplyChain.getSbomExport` | `semgrep.api.supplyChain.getSbomExport` | `read` | Get the status of a SBOM export job |
| `supplyChain.listDependencies` | `semgrep.api.supplyChain.listDependencies` | `read` | List dependencies |
| `supplyChain.listLockfilesForDependencies` | `semgrep.api.supplyChain.listLockfilesForDependencies` | `read` | List lockfiles in a given repository with dependencies |
| `supplyChain.listRepositoriesForDependencies` | `semgrep.api.supplyChain.listRepositoriesForDependencies` | `read` | List repositories with dependencies |
| `teams.checkRbacStatus` | `semgrep.api.teams.checkRbacStatus` | `read` | Check RBAC status |
| `teams.createDeploymentTeam` | `semgrep.api.teams.createDeploymentTeam` | `destructive` | Create a deployment RBAC team |
| `teams.deleteDeploymentTeam` | `semgrep.api.teams.deleteDeploymentTeam` | `destructive` | Delete a deployment RBAC team |
| `teams.getDeploymentTeam` | `semgrep.api.teams.getDeploymentTeam` | `read` | Get a deployment RBAC team |
| `teams.listDeploymentTeams` | `semgrep.api.teams.listDeploymentTeams` | `read` | List deployment teams |
| `teams.listTeamRepos` | `semgrep.api.teams.listTeamRepos` | `read` | List an RBAC team's projects |
| `teams.listTeamUsers` | `semgrep.api.teams.listTeamUsers` | `read` | List an RBAC team's users |
| `teams.updateDeploymentTeam` | `semgrep.api.teams.updateDeploymentTeam` | `destructive` | Update a deployment RBAC team |
| `ticketing.createTicket` | `semgrep.api.ticketing.createTicket` | `destructive` | Create Jira tickets |
| `ticketing.deleteTicket` | `semgrep.api.ticketing.deleteTicket` | `destructive` | Unlink a Jira ticket |
| `ticketing.linkTicket` | `semgrep.api.ticketing.linkTicket` | `write` | Link an existing ticket to findings |
| `ticketing.unlinkTicket` | `semgrep.api.ticketing.unlinkTicket` | `destructive` | Unlink a ticket from findings |
| `triage.bulkTriage` | `semgrep.api.triage.bulkTriage` | `destructive` | Bulk triage |

## Auth

Web API token from Semgrep Settings → Tokens.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/semgrep

## License

Apache-2.0
