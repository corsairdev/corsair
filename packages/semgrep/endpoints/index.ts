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
		if (!input.success)
			throw new Error(
				'Invalid Semgrep ' +
					id +
					' input at ' +
					(input.error.issues[0]?.path.join('.') || 'request'),
			);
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
		get: operation('projects.get'),
		list: operation('projects.list'),
		addTags: operation('projects.addTags'),
		deleteTags: operation('projects.deleteTags'),
		delete: operation('projects.delete'),
		update: operation('projects.update'),
		toggleManagedScan: operation('projects.toggleManagedScan'),
		archiveMany: operation('projects.archiveMany'),
		archive: operation('projects.archive'),
	},
	scans: {
		search: operation('scans.search'),
		list: operation('scans.list'),
		retry: operation('scans.retry'),
		get: operation('scans.get'),
	},
	supplyChain: {
		listDependencies: operation('supplyChain.listDependencies'),
		listLockfiles: operation('supplyChain.listLockfiles'),
		listRepositories: operation('supplyChain.listRepositories'),
		createSbomExport: operation('supplyChain.createSbomExport'),
		getSbomExport: operation('supplyChain.getSbomExport'),
	},
	teams: {
		checkRbacStatus: operation('teams.checkRbacStatus'),
		get: operation('teams.get'),
		listUsers: operation('teams.listUsers'),
		listRepos: operation('teams.listRepos'),
		create: operation('teams.create'),
		list: operation('teams.list'),
		delete: operation('teams.delete'),
		update: operation('teams.update'),
	},
	findings: { list: operation('findings.list') },
	secrets: { list: operation('secrets.list') },
	ticketing: {
		createTicket: operation('ticketing.createTicket'),
		linkTicket: operation('ticketing.linkTicket'),
		deleteTicket: operation('ticketing.deleteTicket'),
		unlinkTicket: operation('ticketing.unlinkTicket'),
	},
	triage: { apply: operation('triage.apply') },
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
		getFindings: operation('reports.getFindings'),
		getFindingsActivity: operation('reports.getFindingsActivity'),
		getBacklogByProduct: operation('reports.getBacklogByProduct'),
		getBacklogByRule: operation('reports.getBacklogByRule'),
		getBacklogBySeverity: operation('reports.getBacklogBySeverity'),
		getFindingsByProjectAndProduct: operation(
			'reports.getFindingsByProjectAndProduct',
		),
		getFindingsByProjectAndSeverity: operation(
			'reports.getFindingsByProjectAndSeverity',
		),
		getFindingsFunnel: operation('reports.getFindingsFunnel'),
		getGuardrailsActivity: operation('reports.getGuardrailsActivity'),
		getGuardrailsAdoption: operation('reports.getGuardrailsAdoption'),
		getMalwareFirewallBlockedMalDepsByAdvisory: operation(
			'reports.getMalwareFirewallBlockedMalDepsByAdvisory',
		),
		getMalwareFirewallBlockedMalDepsByDepVersionAndEcosystem: operation(
			'reports.getMalwareFirewallBlockedMalDepsByDepVersionAndEcosystem',
		),
		getMalwareFirewallBlockedMalDepsByEcosystem: operation(
			'reports.getMalwareFirewallBlockedMalDepsByEcosystem',
		),
		getMalwareFirewallScanActivity: operation(
			'reports.getMalwareFirewallScanActivity',
		),
		getMalwareFirewallSummary: operation('reports.getMalwareFirewallSummary'),
		getMedianOpenAgeByProduct: operation('reports.getMedianOpenAgeByProduct'),
		getMedianOpenAgeBySeverity: operation('reports.getMedianOpenAgeBySeverity'),
	},
	issues: { get: operation('issues.get') },
};
