# @corsair-dev/semgrep

Review and triage Semgrep findings, manage projects, tags, policies and teams, and track scans and tickets.

## Install

```bash
pnpm add @corsair-dev/semgrep
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `deployments.list` | `semgrep.api.deployments.list` | `read` | Request the deployments your auth can access. |
| `findings.list` | `semgrep.api.findings.list` | `read` | Request the list of code, supply chain, or AI-powered detection findings in an organization, paginated in pages of 100 entries and limited by the since timestamp. |
| `issues.get` | `semgrep.api.issues.get` | `read` | Get one Agentic Workflows issue, optionally including stored remediation guidance. This API is experimental. |
| `policies.applyDetectionPolicy` | `semgrep.api.policies.applyDetectionPolicy` | `destructive` | Strictly applies a candidate detection policy bundle for one product: the submitted bundle replaces the current state, and exceptions absent from it are deleted. |
| `policies.applyRemediationPolicies` | `semgrep.api.policies.applyRemediationPolicies` | `destructive` | Strictly applies a candidate remediation policies bundle: the submitted list replaces the current state, and policies absent from it are deleted. |
| `policies.dryRunDetectionPolicy` | `semgrep.api.policies.dryRunDetectionPolicy` | `read` | Validates a candidate detection policy bundle and returns the diff a strict apply would produce, without changing anything. |
| `policies.dryRunRemediationPolicies` | `semgrep.api.policies.dryRunRemediationPolicies` | `read` | Validates a candidate remediation policies bundle and returns the diff a strict apply would produce, without changing anything. |
| `policies.getDetectionPolicy` | `semgrep.api.policies.getDetectionPolicy` | `read` | Returns the detection policy bundle for one product (code or secrets), including its exceptions, plus the state_version required to apply changes. |
| `policies.getDetectionPolicySummary` | `semgrep.api.policies.getDetectionPolicySummary` | `read` | Returns the detection policy bundles and state_versions for every enabled product in one read-only call. |
| `policies.getRemediationPolicies` | `semgrep.api.policies.getRemediationPolicies` | `read` | Returns the remediation policies bundle for the deployment plus the state_version required to apply changes. |
| `policies.getVocab` | `semgrep.api.policies.getVocab` | `read` | Returns the condition types, action types, and value enums this API accepts, so bundles can be validated client-side (for example in CI) without a round trip. |
| `projects.addTags` | `semgrep.api.projects.addTags` | `write` | Add tags to a project for a deployment you have access to. |
| `projects.archive` | `semgrep.api.projects.archive` | `destructive` | Archive or unarchive a project in Semgrep. |
| `projects.archiveMany` | `semgrep.api.projects.archiveMany` | `destructive` | Archive or unarchive many projects that match the given filters. |
| `projects.delete` | `semgrep.api.projects.delete` | `destructive` | Delete a project for a deployment you have access to. |
| `projects.deleteTags` | `semgrep.api.projects.deleteTags` | `destructive` | Remove tags from a project for a deployment you have access to. |
| `projects.get` | `semgrep.api.projects.get` | `read` | Retrieve details for a single project associated with a deployment that you have access to. |
| `projects.list` | `semgrep.api.projects.list` | `read` | Request the list of projects that have been scanned or onboarded to Managed Scans. |
| `projects.toggleManagedScan` | `semgrep.api.projects.toggleManagedScan` | `destructive` | Enable or disable Semgrep Managed Scans for a project. |
| `projects.update` | `semgrep.api.projects.update` | `write` | Change the primary branch or tags for a project. Use toggleManagedScan for scan settings. |
| `reports.getBacklogByProduct` | `semgrep.api.reports.getBacklogByProduct` | `read` | Counts open findings over time, split into Code, Supply Chain, and Secrets. |
| `reports.getBacklogByRule` | `semgrep.api.reports.getBacklogByRule` | `read` | Counts open findings over time for each rule in filters.ruleIds. |
| `reports.getBacklogBySeverity` | `semgrep.api.reports.getBacklogBySeverity` | `read` | Counts open findings over time, split by severity. |
| `reports.getFindings` | `semgrep.api.reports.getFindings` | `read` | Lists the findings behind a report's counts. |
| `reports.getFindingsActivity` | `semgrep.api.reports.getFindingsActivity` | `read` | Counts findings opened, fixed, ignored, provisionally ignored, and removed over time, with totals for this period and the previous one. |
| `reports.getFindingsByProjectAndProduct` | `semgrep.api.reports.getFindingsByProjectAndProduct` | `read` | Counts open findings in the 10 projects with the most, split into Code, Supply Chain, and Secrets. |
| `reports.getFindingsByProjectAndSeverity` | `semgrep.api.reports.getFindingsByProjectAndSeverity` | `read` | Counts open findings in the 10 projects with the most, split by severity. |
| `reports.getFindingsFunnel` | `semgrep.api.reports.getFindingsFunnel` | `read` | Get findings funnel report. |
| `reports.getGuardrailsActivity` | `semgrep.api.reports.getGuardrailsActivity` | `read` | Counts the findings Semgrep commented on in pull requests or merge requests that are open, fixed, ignored, or silenced, over time and in total. |
| `reports.getGuardrailsAdoption` | `semgrep.api.reports.getGuardrailsAdoption` | `read` | Counts new findings and how many of them developers saw as pull request or merge request comments, over time and in total. |
| `reports.getMalwareFirewallBlockedMalDepsByAdvisory` | `semgrep.api.reports.getMalwareFirewallBlockedMalDepsByAdvisory` | `read` | Get Malware Firewall blocked malicious dependencies by advisory report. |
| `reports.getMalwareFirewallBlockedMalDepsByDepVersionAndEcosystem` | `semgrep.api.reports.getMalwareFirewallBlockedMalDepsByDepVersionAndEcosystem` | `read` | Get Malware Firewall blocked malicious dependencies by dependency, version, and ecosystem report. |
| `reports.getMalwareFirewallBlockedMalDepsByEcosystem` | `semgrep.api.reports.getMalwareFirewallBlockedMalDepsByEcosystem` | `read` | Get Malware Firewall blocked malicious dependencies by ecosystem report. |
| `reports.getMalwareFirewallScanActivity` | `semgrep.api.reports.getMalwareFirewallScanActivity` | `read` | Get Malware Firewall scan activity report. |
| `reports.getMalwareFirewallSummary` | `semgrep.api.reports.getMalwareFirewallSummary` | `read` | Get Malware Firewall summary report. |
| `reports.getMedianOpenAgeByProduct` | `semgrep.api.reports.getMedianOpenAgeByProduct` | `read` | Returns the median age, in days, of open findings over time, split into Code, Supply Chain, and Secrets. |
| `reports.getMedianOpenAgeBySeverity` | `semgrep.api.reports.getMedianOpenAgeBySeverity` | `read` | Returns the median age, in days, of open findings over time, split by severity. |
| `scans.get` | `semgrep.api.scans.get` | `read` | Get a scan by ID. |
| `scans.list` | `semgrep.api.scans.list` | `read` | List the scans associated with a particular project from the past 30 days. |
| `scans.retry` | `semgrep.api.scans.retry` | `destructive` | Retry one or more failed Semgrep Managed Scans (SMS). |
| `scans.search` | `semgrep.api.scans.search` | `read` | List the scans associated with a particular repository over the past 30 days. |
| `secrets.list` | `semgrep.api.secrets.list` | `read` | List secrets. |
| `supplyChain.createSbomExport` | `semgrep.api.supplyChain.createSbomExport` | `write` | Create a new SBOM export job. |
| `supplyChain.getSbomExport` | `semgrep.api.supplyChain.getSbomExport` | `read` | Get the status of a SBOM export job. |
| `supplyChain.listDependencies` | `semgrep.api.supplyChain.listDependencies` | `read` | List dependencies. |
| `supplyChain.listLockfiles` | `semgrep.api.supplyChain.listLockfiles` | `read` | List lockfiles in a given repository with dependencies. |
| `supplyChain.listRepositories` | `semgrep.api.supplyChain.listRepositories` | `read` | List repositories with dependencies. |
| `teams.checkRbacStatus` | `semgrep.api.teams.checkRbacStatus` | `read` | Indicates if deployment has Role-Based Access Control enabled. |
| `teams.create` | `semgrep.api.teams.create` | `destructive` | Create a new Role-Based Access Control team for a deployment. |
| `teams.delete` | `semgrep.api.teams.delete` | `destructive` | Delete a deployment's Role-Based Access Control team. |
| `teams.get` | `semgrep.api.teams.get` | `read` | Get a deployment's Role-Based Access Control team. |
| `teams.list` | `semgrep.api.teams.list` | `read` | List a deployment's Role-Based Access Control teams. |
| `teams.listRepos` | `semgrep.api.teams.listRepos` | `read` | List the projects assigned to a Role-Based Access Control team. |
| `teams.listUsers` | `semgrep.api.teams.listUsers` | `read` | List the users assigned to a Role-Based Access Control team. |
| `teams.update` | `semgrep.api.teams.update` | `destructive` | Update a deployment team's name, users, and projects. |
| `ticketing.createTicket` | `semgrep.api.ticketing.createTicket` | `destructive` | Create Jira tickets for your findings. |
| `ticketing.deleteTicket` | `semgrep.api.ticketing.deleteTicket` | `destructive` | Unlink a Jira ticket by its ID. |
| `ticketing.linkTicket` | `semgrep.api.ticketing.linkTicket` | `write` | Link the selected issues to an existing external ticket by URL. |
| `ticketing.unlinkTicket` | `semgrep.api.ticketing.unlinkTicket` | `destructive` | Remove the ticket association from one or more Semgrep findings by providing a list of finding IDs. |
| `triage.apply` | `semgrep.api.triage.apply` | `destructive` | Change the triage state or internal note of the selected findings. The operation affects all matching findings up to the supplied limit. |

## Auth

Web API token from Semgrep Settings → Tokens.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/semgrep

## License

Apache-2.0
