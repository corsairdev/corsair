import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { SemgrepContext } from '../index';
import { routes } from './routes';
import {
	semgrepEndpointInputSchemas as inputs,
	semgrepEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<SemgrepContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success) throw new Error('Invalid Semgrep ' + id + ' input');
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				'Invalid or empty Semgrep ' +
					id +
					' response.' +
					(riskLevel === 'read' ? '' : ' Check the outcome before retrying.'),
			);
		// The schema selected by this ID validated the result, but indexing widened the union.
		return output.data as Output<K>;
	};
}

// Project the same ID into the public schema and metadata maps.
const ids = Object.keys(routes) as Id[];
export const endpointMeta = Object.fromEntries(
	ids.map((id) => {
		const { description, riskLevel } = routes[id];
		return [id, { description, riskLevel }];
	}),
) as { [K in Id]: Pick<(typeof routes)[K], 'description' | 'riskLevel'> };
export const endpointSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: inputs[id], output: outputs[id] }]),
) as { [K in Id]: { input: (typeof inputs)[K]; output: (typeof outputs)[K] } };

export const endpoints = {
	deployments: { list: operation('deployments.list') },
	projects: {
		getProject: operation('projects.getProject'),
		listProjects: operation('projects.listProjects'),
		addProjectTags: operation('projects.addProjectTags'),
		deleteProjectTags: operation('projects.deleteProjectTags'),
		deleteProject: operation('projects.deleteProject'),
		updateProject: operation('projects.updateProject'),
		toggleProjectManagedScan: operation('projects.toggleProjectManagedScan'),
		bulkArchiveProjects: operation('projects.bulkArchiveProjects'),
		archiveProject: operation('projects.archiveProject'),
	},
	scans: {
		getScan: operation('scans.getScan'),
		searchScans: operation('scans.searchScans'),
		listScans: operation('scans.listScans'),
		retryScans: operation('scans.retryScans'),
		getScanV2: operation('scans.getScanV2'),
	},
	supplyChain: {
		listDependencies: operation('supplyChain.listDependencies'),
		listLockfilesForDependencies: operation(
			'supplyChain.listLockfilesForDependencies',
		),
		listRepositoriesForDependencies: operation(
			'supplyChain.listRepositoriesForDependencies',
		),
		createSbomExport: operation('supplyChain.createSbomExport'),
		getSbomExport: operation('supplyChain.getSbomExport'),
	},
	teams: {
		checkRbacStatus: operation('teams.checkRbacStatus'),
		getDeploymentTeam: operation('teams.getDeploymentTeam'),
		listTeamUsers: operation('teams.listTeamUsers'),
		listTeamRepos: operation('teams.listTeamRepos'),
		createDeploymentTeam: operation('teams.createDeploymentTeam'),
		listDeploymentTeams: operation('teams.listDeploymentTeams'),
		deleteDeploymentTeam: operation('teams.deleteDeploymentTeam'),
		updateDeploymentTeam: operation('teams.updateDeploymentTeam'),
	},
	findings: { listFindings: operation('findings.listFindings') },
	secrets: { listSecretsPath: operation('secrets.listSecretsPath') },
	ticketing: {
		createTicket: operation('ticketing.createTicket'),
		linkTicket: operation('ticketing.linkTicket'),
		deleteTicket: operation('ticketing.deleteTicket'),
		unlinkTicket: operation('ticketing.unlinkTicket'),
	},
	triage: { bulkTriage: operation('triage.bulkTriage') },
	policies: {
		getDetectionPolicySummary: operation('policies.getDetectionPolicySummary'),
		getDetectionPolicy: operation('policies.getDetectionPolicy'),
		applyDetectionPolicy: operation('policies.applyDetectionPolicy'),
		dryRunDetectionPolicy: operation('policies.dryRunDetectionPolicy'),
		getRemediationPolicies: operation('policies.getRemediationPolicies'),
		applyRemediationPolicies: operation('policies.applyRemediationPolicies'),
		dryRunRemediationPolicies: operation('policies.dryRunRemediationPolicies'),
		getVocab: operation('policies.getVocab'),
	},
	reports: {
		getReportFindings: operation('reports.getReportFindings'),
		getFindingsActivityReport: operation('reports.getFindingsActivityReport'),
		getBacklogByProductReport: operation('reports.getBacklogByProductReport'),
		getBacklogByRuleReport: operation('reports.getBacklogByRuleReport'),
		getBacklogBySeverityReport: operation('reports.getBacklogBySeverityReport'),
		getFindingsByProjectAndProductReport: operation(
			'reports.getFindingsByProjectAndProductReport',
		),
		getFindingsByProjectAndSeverityReport: operation(
			'reports.getFindingsByProjectAndSeverityReport',
		),
		getFindingsFunnelReport: operation('reports.getFindingsFunnelReport'),
		getGuardrailsActivityReport: operation(
			'reports.getGuardrailsActivityReport',
		),
		getGuardrailsAdoptionReport: operation(
			'reports.getGuardrailsAdoptionReport',
		),
		getMalwareFirewallBlockedMalDepsByAdvisoryReport: operation(
			'reports.getMalwareFirewallBlockedMalDepsByAdvisoryReport',
		),
		getMalwareFirewallBlockedMalDepsByDepVersionAndEcosystemReport: operation(
			'reports.getMalwareFirewallBlockedMalDepsByDepVersionAndEcosystemReport',
		),
		getMalwareFirewallBlockedMalDepsByEcosystemReport: operation(
			'reports.getMalwareFirewallBlockedMalDepsByEcosystemReport',
		),
		getMalwareFirewallScanActivityReport: operation(
			'reports.getMalwareFirewallScanActivityReport',
		),
		getMalwareFirewallSummaryReport: operation(
			'reports.getMalwareFirewallSummaryReport',
		),
		getMedianOpenAgeByProductReport: operation(
			'reports.getMedianOpenAgeByProductReport',
		),
		getMedianOpenAgeBySeverityReport: operation(
			'reports.getMedianOpenAgeBySeverityReport',
		),
	},
};
