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
| `findings.list` | `semgrep.api.findings.list` | `read` | List code, supply chain, or AI-powered detection findings |
| `policies.applyDetectionPolicy` | `semgrep.api.policies.applyDetectionPolicy` | `destructive` | Apply a detection policy |
| `policies.applyRemediationPolicies` | `semgrep.api.policies.applyRemediationPolicies` | `destructive` | Apply remediation policies |
| `policies.dryRunDetectionPolicy` | `semgrep.api.policies.dryRunDetectionPolicy` | `read` | Preview a detection policy apply |
| `policies.dryRunRemediationPolicies` | `semgrep.api.policies.dryRunRemediationPolicies` | `read` | Preview a remediation policies apply |
| `policies.getDetectionPolicy` | `semgrep.api.policies.getDetectionPolicy` | `read` | Get a detection policy |
| `policies.getDetectionPolicySummary` | `semgrep.api.policies.getDetectionPolicySummary` | `read` | Get the detection policy summary |
| `policies.getRemediationPolicies` | `semgrep.api.policies.getRemediationPolicies` | `read` | Get remediation policies |
| `policies.getVocab` | `semgrep.api.policies.getVocab` | `read` | Get the policy vocabulary |
| `projects.addTags` | `semgrep.api.projects.addTags` | `write` | Add tags to project |
| `projects.archive` | `semgrep.api.projects.archive` | `destructive` | Archive project |
| `projects.archiveMany` | `semgrep.api.projects.archiveMany` | `destructive` | Bulk archive projects |
| `projects.delete` | `semgrep.api.projects.delete` | `destructive` | Delete project |
| `projects.deleteTags` | `semgrep.api.projects.deleteTags` | `destructive` | Remove tags from project |
| `projects.get` | `semgrep.api.projects.get` | `read` | Get project details |
| `projects.list` | `semgrep.api.projects.list` | `read` | List all projects |
| `projects.toggleManagedScan` | `semgrep.api.projects.toggleManagedScan` | `destructive` | Toggle Managed Scans for a project |
| `projects.update` | `semgrep.api.projects.update` | `write` | Update project details |
| `reports.getBacklogByProduct` | `semgrep.api.reports.getBacklogByProduct` | `read` | Get backlog by product report |
| `reports.getBacklogByRule` | `semgrep.api.reports.getBacklogByRule` | `read` | Get backlog by rule report |
| `reports.getBacklogBySeverity` | `semgrep.api.reports.getBacklogBySeverity` | `read` | Get backlog by severity report |
| `reports.getFindings` | `semgrep.api.reports.getFindings` | `read` | Get report findings |
| `reports.getFindingsActivity` | `semgrep.api.reports.getFindingsActivity` | `read` | Get findings activity report |
| `reports.getFindingsByProjectAndProduct` | `semgrep.api.reports.getFindingsByProjectAndProduct` | `read` | Get findings by project and product report |
| `reports.getFindingsByProjectAndSeverity` | `semgrep.api.reports.getFindingsByProjectAndSeverity` | `read` | Get findings by project and severity report |
| `reports.getFindingsFunnel` | `semgrep.api.reports.getFindingsFunnel` | `read` | Get findings funnel report |
| `reports.getGuardrailsActivity` | `semgrep.api.reports.getGuardrailsActivity` | `read` | Get guardrails activity report |
| `reports.getGuardrailsAdoption` | `semgrep.api.reports.getGuardrailsAdoption` | `read` | Get guardrails adoption report |
| `reports.getMalwareFirewallBlockedMalDepsByAdvisory` | `semgrep.api.reports.getMalwareFirewallBlockedMalDepsByAdvisory` | `read` | Get Malware Firewall blocked malicious dependencies by advisory report |
| `reports.getMalwareFirewallBlockedMalDepsByDepVersionAndEcosystem` | `semgrep.api.reports.getMalwareFirewallBlockedMalDepsByDepVersionAndEcosystem` | `read` | Get Malware Firewall blocked malicious dependencies by dependency, version, and ecosystem report |
| `reports.getMalwareFirewallBlockedMalDepsByEcosystem` | `semgrep.api.reports.getMalwareFirewallBlockedMalDepsByEcosystem` | `read` | Get Malware Firewall blocked malicious dependencies by ecosystem report |
| `reports.getMalwareFirewallScanActivity` | `semgrep.api.reports.getMalwareFirewallScanActivity` | `read` | Get Malware Firewall scan activity report |
| `reports.getMalwareFirewallSummary` | `semgrep.api.reports.getMalwareFirewallSummary` | `read` | Get Malware Firewall summary report |
| `reports.getMedianOpenAgeByProduct` | `semgrep.api.reports.getMedianOpenAgeByProduct` | `read` | Get median open age by product report |
| `reports.getMedianOpenAgeBySeverity` | `semgrep.api.reports.getMedianOpenAgeBySeverity` | `read` | Get median open age by severity report |
| `scans.get` | `semgrep.api.scans.get` | `read` | Get scan |
| `scans.list` | `semgrep.api.scans.list` | `read` | List scans |
| `scans.retry` | `semgrep.api.scans.retry` | `destructive` | Retry failed Managed Scans |
| `scans.search` | `semgrep.api.scans.search` | `read` | List scans (beta) |
| `secrets.list` | `semgrep.api.secrets.list` | `read` | List secrets |
| `supplyChain.createSbomExport` | `semgrep.api.supplyChain.createSbomExport` | `destructive` | Create a new SBOM export job |
| `supplyChain.getSbomExport` | `semgrep.api.supplyChain.getSbomExport` | `read` | Get the status of a SBOM export job |
| `supplyChain.listDependencies` | `semgrep.api.supplyChain.listDependencies` | `read` | List dependencies |
| `supplyChain.listLockfiles` | `semgrep.api.supplyChain.listLockfiles` | `read` | List lockfiles in a given repository with dependencies |
| `supplyChain.listRepositories` | `semgrep.api.supplyChain.listRepositories` | `read` | List repositories with dependencies |
| `teams.checkRbacStatus` | `semgrep.api.teams.checkRbacStatus` | `read` | Check RBAC status |
| `teams.create` | `semgrep.api.teams.create` | `destructive` | Create a deployment RBAC team |
| `teams.delete` | `semgrep.api.teams.delete` | `destructive` | Delete a deployment RBAC team |
| `teams.get` | `semgrep.api.teams.get` | `read` | Get a deployment RBAC team |
| `teams.list` | `semgrep.api.teams.list` | `read` | List deployment teams |
| `teams.listRepos` | `semgrep.api.teams.listRepos` | `read` | List an RBAC team's projects |
| `teams.listUsers` | `semgrep.api.teams.listUsers` | `read` | List an RBAC team's users |
| `teams.update` | `semgrep.api.teams.update` | `destructive` | Update a deployment RBAC team |
| `ticketing.createTicket` | `semgrep.api.ticketing.createTicket` | `destructive` | Create Jira tickets |
| `ticketing.deleteTicket` | `semgrep.api.ticketing.deleteTicket` | `destructive` | Unlink a Jira ticket |
| `ticketing.linkTicket` | `semgrep.api.ticketing.linkTicket` | `write` | Link an existing ticket to findings |
| `ticketing.unlinkTicket` | `semgrep.api.ticketing.unlinkTicket` | `destructive` | Unlink a ticket from findings |
| `triage.apply` | `semgrep.api.triage.apply` | `write` | Bulk triage |

## Auth

Web API token from Semgrep Settings → Tokens.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/semgrep

## License

Apache-2.0
