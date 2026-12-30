export const routes = {
	'deployments.list': {
		method: 'GET',
		path: '/api/v1/deployments',
		description: 'Request the deployments your auth can access.',
		riskLevel: 'read',
		empty: false,
	},
	'projects.get': {
		method: 'GET',
		path: '/api/v1/deployments/{deploymentSlug}/projects/{projectName}',
		description:
			'Retrieve details for a single project associated with a deployment that you have access to.',
		riskLevel: 'read',
		empty: false,
	},
	'projects.list': {
		method: 'GET',
		path: '/api/v1/deployments/{deploymentSlug}/projects',
		description:
			'Request the list of projects that have been scanned or onboarded to Managed Scans.',
		riskLevel: 'read',
		empty: false,
	},
	'scans.search': {
		method: 'POST',
		path: '/api/v1/deployments/{deploymentId}/scans/search',
		description:
			'List the scans associated with a particular repository over the past 30 days.',
		riskLevel: 'read',
		empty: false,
	},
	'supplyChain.listDependencies': {
		method: 'POST',
		path: '/api/v1/deployments/{deploymentId}/dependencies',
		description: 'List dependencies.',
		riskLevel: 'read',
		empty: false,
	},
	'supplyChain.listLockfiles': {
		method: 'POST',
		path: '/api/v1/deployments/{deploymentId}/dependencies/repositories/{repositoryId}/lockfiles',
		description: 'List lockfiles in a given repository with dependencies.',
		riskLevel: 'read',
		empty: false,
	},
	'supplyChain.listRepositories': {
		method: 'POST',
		path: '/api/v1/deployments/{deploymentId}/dependencies/repositories',
		description: 'List repositories with dependencies.',
		riskLevel: 'read',
		empty: false,
	},
	'teams.checkRbacStatus': {
		method: 'GET',
		path: '/api/permissions/v2/deployments/{deploymentId}/status',
		description:
			'Indicates if deployment has Role-Based Access Control enabled.',
		riskLevel: 'read',
		empty: false,
	},
	'teams.get': {
		method: 'GET',
		path: '/api/permissions/v2/deployments/{deploymentId}/teams/{teamId}',
		description: "Get a deployment's Role-Based Access Control team.",
		riskLevel: 'read',
		empty: false,
	},
	'teams.listUsers': {
		method: 'GET',
		path: '/api/permissions/v2/deployments/{deploymentId}/teams/{teamId}/members',
		description: 'List the users assigned to a Role-Based Access Control team.',
		riskLevel: 'read',
		empty: false,
	},
	'teams.listRepos': {
		method: 'GET',
		path: '/api/permissions/v2/deployments/{deploymentId}/teams/{teamId}/repos',
		description:
			'List the projects assigned to a Role-Based Access Control team.',
		riskLevel: 'read',
		empty: false,
	},
	'findings.list': {
		method: 'GET',
		path: '/api/v1/deployments/{deploymentSlug}/findings',
		description:
			'Request the list of code, supply chain, or AI-powered detection findings in an organization, paginated in pages of 100 entries and limited by the since timestamp.',
		riskLevel: 'read',
		empty: false,
	},
	'projects.addTags': {
		method: 'PUT',
		path: '/api/v1/deployments/{deploymentSlug}/projects/{projectName}/tags',
		description: 'Add tags to a project for a deployment you have access to.',
		riskLevel: 'write',
		empty: false,
	},
	'projects.deleteTags': {
		method: 'DELETE',
		path: '/api/v1/deployments/{deploymentSlug}/projects/{projectName}/tags',
		description:
			'Remove tags from a project for a deployment you have access to.',
		riskLevel: 'destructive',
		empty: false,
	},
	'projects.delete': {
		method: 'DELETE',
		path: '/api/v1/deployments/{deploymentSlug}/projects/{projectName}',
		description: 'Delete a project for a deployment you have access to.',
		riskLevel: 'destructive',
		empty: false,
	},
	'projects.update': {
		method: 'PATCH',
		path: '/api/v1/deployments/{deploymentSlug}/projects/{projectName}',
		description:
			'Change the primary branch or tags for a project. Use toggleManagedScan for scan settings.',
		riskLevel: 'write',
		empty: false,
	},
	'projects.toggleManagedScan': {
		method: 'PATCH',
		path: '/api/v1/deployments/{deploymentSlug}/projects/{projectName}/managed-scan',
		description: 'Enable or disable Semgrep Managed Scans for a project.',
		riskLevel: 'destructive',
		empty: false,
	},
	'secrets.list': {
		method: 'GET',
		path: '/api/v1/deployments/{deploymentId}/secrets',
		description: 'List secrets.',
		riskLevel: 'read',
		empty: false,
	},
	'supplyChain.createSbomExport': {
		method: 'POST',
		path: '/api/v1/deployments/{deploymentId}/sbom/export',
		description: 'Create a new SBOM export job.',
		riskLevel: 'write',
		empty: false,
	},
	'supplyChain.getSbomExport': {
		method: 'GET',
		path: '/api/v1/deployments/{deploymentId}/sbom/export/{taskToken}',
		description: 'Get the status of a SBOM export job.',
		riskLevel: 'read',
		empty: false,
	},
	'ticketing.createTicket': {
		method: 'POST',
		path: '/api/v1/deployments/{deploymentSlug}/tickets',
		description: 'Create Jira tickets for your findings.',
		riskLevel: 'destructive',
		empty: false,
	},
	'ticketing.linkTicket': {
		method: 'POST',
		path: '/api/v1/deployments/{deploymentId}/tickets/link',
		description:
			'Link the selected issues to an existing external ticket by URL.',
		riskLevel: 'write',
		empty: false,
	},
	'ticketing.deleteTicket': {
		method: 'DELETE',
		path: '/api/v1/deployments/{deploymentId}/ticketing/v2/tickets/{externalTicketId}',
		description: 'Unlink a Jira ticket by its ID.',
		riskLevel: 'destructive',
		empty: false,
	},
	'ticketing.unlinkTicket': {
		method: 'POST',
		path: '/api/v1/deployments/{deploymentId}/tickets/unlink',
		description:
			'Remove the ticket association from one or more Semgrep findings by providing a list of finding IDs.',
		riskLevel: 'destructive',
		empty: false,
	},
	'triage.apply': {
		method: 'POST',
		path: '/api/v1/deployments/{deploymentSlug}/triage',
		description:
			'Change the triage state or internal note of the selected findings. The operation affects all matching findings up to the supplied limit.',
		riskLevel: 'destructive',
		empty: false,
	},
	'projects.archiveMany': {
		method: 'POST',
		path: '/api/agent/deployments/{deploymentId}/repos/_archive',
		description:
			'Archive or unarchive many projects that match the given filters.',
		riskLevel: 'destructive',
		empty: false,
	},
	'projects.archive': {
		method: 'POST',
		path: '/api/agent/deployments/{deploymentId}/repos/{repoId}/archive',
		description: 'Archive or unarchive a project in Semgrep.',
		riskLevel: 'destructive',
		empty: false,
	},
	'teams.create': {
		method: 'POST',
		path: '/api/permissions/v2/deployments/{deploymentId}/teams',
		description:
			'Create a new Role-Based Access Control team for a deployment.',
		riskLevel: 'destructive',
		empty: false,
	},
	'teams.list': {
		method: 'POST',
		path: '/api/permissions/v2/deployments/{deploymentId}/teams/list',
		description: "List a deployment's Role-Based Access Control teams.",
		riskLevel: 'read',
		empty: false,
	},
	'teams.delete': {
		method: 'DELETE',
		path: '/api/permissions/v2/deployments/{deploymentId}/teams/{teamId}',
		description: "Delete a deployment's Role-Based Access Control team.",
		riskLevel: 'destructive',
		empty: false,
	},
	'teams.update': {
		method: 'PATCH',
		path: '/api/permissions/v2/deployments/{deploymentId}/teams/{teamId}',
		description: "Update a deployment team's name, users, and projects.",
		riskLevel: 'destructive',
		empty: false,
	},
	'policies.getDetectionPolicySummary': {
		method: 'GET',
		path: '/api/policies/v2/deployments/{deploymentId}/detection-policy',
		description:
			'Returns the detection policy bundles and state_versions for every enabled product in one read-only call.',
		riskLevel: 'read',
		empty: false,
	},
	'policies.getDetectionPolicy': {
		method: 'GET',
		path: '/api/policies/v2/deployments/{deploymentId}/detection-policy/{product}',
		description:
			'Returns the detection policy bundle for one product (code or secrets), including its exceptions, plus the state_version required to apply changes.',
		riskLevel: 'read',
		empty: false,
	},
	'policies.applyDetectionPolicy': {
		method: 'PUT',
		path: '/api/policies/v2/deployments/{deploymentId}/detection-policy/{product}',
		description:
			'Strictly applies a candidate detection policy bundle for one product: the submitted bundle replaces the current state, and exceptions absent from it are deleted.',
		riskLevel: 'destructive',
		empty: false,
	},
	'policies.dryRunDetectionPolicy': {
		method: 'POST',
		path: '/api/policies/v2/deployments/{deploymentId}/detection-policy/{product}:dryRun',
		description:
			'Validates a candidate detection policy bundle and returns the diff a strict apply would produce, without changing anything.',
		riskLevel: 'read',
		empty: false,
	},
	'policies.getRemediationPolicies': {
		method: 'GET',
		path: '/api/policies/v2/deployments/{deploymentId}/remediation-policies',
		description:
			'Returns the remediation policies bundle for the deployment plus the state_version required to apply changes.',
		riskLevel: 'read',
		empty: false,
	},
	'policies.applyRemediationPolicies': {
		method: 'PUT',
		path: '/api/policies/v2/deployments/{deploymentId}/remediation-policies',
		description:
			'Strictly applies a candidate remediation policies bundle: the submitted list replaces the current state, and policies absent from it are deleted.',
		riskLevel: 'destructive',
		empty: false,
	},
	'policies.dryRunRemediationPolicies': {
		method: 'POST',
		path: '/api/policies/v2/deployments/{deploymentId}/remediation-policies:dryRun',
		description:
			'Validates a candidate remediation policies bundle and returns the diff a strict apply would produce, without changing anything.',
		riskLevel: 'read',
		empty: false,
	},
	'policies.getVocab': {
		method: 'GET',
		path: '/api/policies/v2/deployments/{deploymentId}/vocab',
		description:
			'Returns the condition types, action types, and value enums this API accepts, so bundles can be validated client-side (for example in CI) without a round trip.',
		riskLevel: 'read',
		empty: false,
	},
	'reports.getFindings': {
		method: 'POST',
		path: '/api/reporting/{deploymentId}/findings',
		description: "Lists the findings behind a report's counts.",
		riskLevel: 'read',
		empty: false,
	},
	'reports.getFindingsActivity': {
		method: 'POST',
		path: '/api/reporting/{deploymentId}/reports/activity',
		description:
			'Counts findings opened, fixed, ignored, provisionally ignored, and removed over time, with totals for this period and the previous one.',
		riskLevel: 'read',
		empty: false,
	},
	'reports.getBacklogByProduct': {
		method: 'POST',
		path: '/api/reporting/{deploymentId}/reports/backlog/by-product',
		description:
			'Counts open findings over time, split into Code, Supply Chain, and Secrets.',
		riskLevel: 'read',
		empty: false,
	},
	'reports.getBacklogByRule': {
		method: 'POST',
		path: '/api/reporting/{deploymentId}/reports/backlog/by-rule',
		description:
			'Counts open findings over time for each rule in filters.ruleIds.',
		riskLevel: 'read',
		empty: false,
	},
	'reports.getBacklogBySeverity': {
		method: 'POST',
		path: '/api/reporting/{deploymentId}/reports/backlog/by-severity',
		description: 'Counts open findings over time, split by severity.',
		riskLevel: 'read',
		empty: false,
	},
	'reports.getFindingsByProjectAndProduct': {
		method: 'POST',
		path: '/api/reporting/{deploymentId}/reports/by-project/by-product',
		description:
			'Counts open findings in the 10 projects with the most, split into Code, Supply Chain, and Secrets.',
		riskLevel: 'read',
		empty: false,
	},
	'reports.getFindingsByProjectAndSeverity': {
		method: 'POST',
		path: '/api/reporting/{deploymentId}/reports/by-project/by-severity',
		description:
			'Counts open findings in the 10 projects with the most, split by severity.',
		riskLevel: 'read',
		empty: false,
	},
	'reports.getFindingsFunnel': {
		method: 'POST',
		path: '/api/reporting/{deploymentId}/reports/funnel',
		description: 'Get findings funnel report.',
		riskLevel: 'read',
		empty: false,
	},
	'reports.getGuardrailsActivity': {
		method: 'POST',
		path: '/api/reporting/{deploymentId}/reports/guardrails-activity',
		description:
			'Counts the findings Semgrep commented on in pull requests or merge requests that are open, fixed, ignored, or silenced, over time and in total.',
		riskLevel: 'read',
		empty: false,
	},
	'reports.getGuardrailsAdoption': {
		method: 'POST',
		path: '/api/reporting/{deploymentId}/reports/guardrails-adoption',
		description:
			'Counts new findings and how many of them developers saw as pull request or merge request comments, over time and in total.',
		riskLevel: 'read',
		empty: false,
	},
	'reports.getMalwareFirewallBlockedMalDepsByAdvisory': {
		method: 'POST',
		path: '/api/reporting/{deploymentId}/reports/malware-firewall/blocked-mal-deps/by-advisory',
		description:
			'Get Malware Firewall blocked malicious dependencies by advisory report.',
		riskLevel: 'read',
		empty: false,
	},
	'reports.getMalwareFirewallBlockedMalDepsByDepVersionAndEcosystem': {
		method: 'POST',
		path: '/api/reporting/{deploymentId}/reports/malware-firewall/blocked-mal-deps/by-dep-version-and-ecosystem',
		description:
			'Get Malware Firewall blocked malicious dependencies by dependency, version, and ecosystem report.',
		riskLevel: 'read',
		empty: false,
	},
	'reports.getMalwareFirewallBlockedMalDepsByEcosystem': {
		method: 'POST',
		path: '/api/reporting/{deploymentId}/reports/malware-firewall/blocked-mal-deps/by-ecosystem',
		description:
			'Get Malware Firewall blocked malicious dependencies by ecosystem report.',
		riskLevel: 'read',
		empty: false,
	},
	'reports.getMalwareFirewallScanActivity': {
		method: 'POST',
		path: '/api/reporting/{deploymentId}/reports/malware-firewall/scan-activity',
		description: 'Get Malware Firewall scan activity report.',
		riskLevel: 'read',
		empty: false,
	},
	'reports.getMalwareFirewallSummary': {
		method: 'POST',
		path: '/api/reporting/{deploymentId}/reports/malware-firewall/summary',
		description: 'Get Malware Firewall summary report.',
		riskLevel: 'read',
		empty: false,
	},
	'reports.getMedianOpenAgeByProduct': {
		method: 'POST',
		path: '/api/reporting/{deploymentId}/reports/median-open-age/by-product',
		description:
			'Returns the median age, in days, of open findings over time, split into Code, Supply Chain, and Secrets.',
		riskLevel: 'read',
		empty: false,
	},
	'reports.getMedianOpenAgeBySeverity': {
		method: 'POST',
		path: '/api/reporting/{deploymentId}/reports/median-open-age/by-severity',
		description:
			'Returns the median age, in days, of open findings over time, split by severity.',
		riskLevel: 'read',
		empty: false,
	},
	'scans.list': {
		method: 'POST',
		path: '/api/v2/deployments/{deploymentId}/projects/{projectId}/scans/list',
		description:
			'List the scans associated with a particular project from the past 30 days.',
		riskLevel: 'read',
		empty: false,
	},
	'scans.retry': {
		method: 'POST',
		path: '/api/v2/deployments/{deploymentId}/scans/retry',
		description: 'Retry one or more failed Semgrep Managed Scans (SMS).',
		riskLevel: 'destructive',
		empty: false,
	},
	'scans.get': {
		method: 'GET',
		path: '/api/v2/deployments/{deploymentId}/scans/{scanId}',
		description: 'Get a scan by ID.',
		riskLevel: 'read',
		empty: false,
	},
	'issues.get': {
		method: 'GET',
		path: '/api/issues/{deploymentId}/issue/{issueId}',
		description:
			'Get one Agentic Workflows issue, optionally including stored remediation guidance. This API is experimental.',
		riskLevel: 'read',
		empty: false,
	},
} as const;
