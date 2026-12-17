import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { Request } from '../client';
import { send } from '../client';
import type { HuntressContext } from '../index';

function operation<I extends z.ZodType, O extends z.ZodType>(
	description: string,
	riskLevel: 'read' | 'destructive' | 'write',
	input: I,
	output: O,
	wire: (args: z.output<I>) => Request,
) {
	const endpoint: CorsairEndpoint<
		HuntressContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, args) => {
		const parsed = input.safeParse(args);
		if (!parsed.success) {
			const issue = parsed.error.issues[0];
			throw new Error(
				'Invalid Huntress input at ' +
					String(issue?.path[0] ?? 'root') +
					' (' +
					issue?.code +
					')',
			);
		}
		const result = output.safeParse(await send(ctx.key, wire(parsed.data)));
		if (!result.success)
			throw new Error(
				'Unexpected Huntress response. ' +
					(riskLevel === 'read'
						? 'Check the API version.'
						: 'Check the account before resubmitting.'),
			);
		return result.data;
	};
	return { endpoint, description, riskLevel, input, output };
}
const id = z.number().int().positive();
const text = z.string().trim().min(1);
const byId = z.strictObject({ id });
const page = z.strictObject({
	limit: id.max(500).optional(),
	page_token: text.optional(),
});
const pagination = z
	.looseObject({ next_page_token: z.string().nullish() })
	.nullish();
// Project individual records to exclude contacts, identity details and report links.
const agentsItem = z.object({
	id: id,
	hostname: z.string().nullish(),
	organization_id: z.number().nullish(),
	platform: z.string().nullish(),
	os: z.string().nullish(),
	version: z.string().nullish(),
	edr_version: z.string().nullish(),
	firewall_status: z.string().nullish(),
	defender_status: z.string().nullish(),
	last_callback_at: z.string().nullish(),
});
const organizationsItem = z.object({
	id: id,
	name: z.string().nullish(),
	agents_count: z.number().nullish(),
	account_id: z.number().nullish(),
	incident_reports_count: z.number().nullish(),
});
const incidentsItem = z.object({
	id: id,
	agent_id: z.number().nullish(),
	organization_id: z.number().nullish(),
	subject: z.string().nullish(),
	severity: z.string().nullish(),
	status: z.string().nullish(),
	platform: z.string().nullish(),
	closed_at: z.string().nullish(),
	sent_at: z.string().nullish(),
});
const escalationsItem = z.object({
	id: id,
	status: z.string().nullish(),
	severity: z.string().nullish(),
	subject: z.string().nullish(),
	subtype: z.string().nullish(),
	created_at: z.string().nullish(),
	resolved_at: z.string().nullish(),
});
const actionsItem = z.object({
	id: id,
	status: z.string().nullish(),
	severity: z.string().nullish(),
	subject: z.string().nullish(),
	type_code: z.string().nullish(),
	created_at: z.string().nullish(),
	resolved_at: z.string().nullish(),
});
const controlsItem = z.object({
	id: id,
	status: z.string().nullish(),
	name: z.string().nullish(),
	severity: z.string().nullish(),
	category: z.string().nullish(),
	last_checked_at: z.string().nullish(),
});
const signalsItem = z.object({
	id: id,
	name: z.string().nullish(),
	status: z.string().nullish(),
	type: z.string().nullish(),
	investigated_at: z.string().nullish(),
	created_at: z.string().nullish(),
});
const identitiesItem = z.object({
	id: id,
	enabled: z.boolean().nullish(),
	mfa_enabled: z.boolean().nullish(),
	risk_level: z.string().nullish(),
	risk_state: z.string().nullish(),
	risk_last_updated_at: z.string().nullish(),
});
const reportsItem = z.object({
	id: id,
	organization_id: z.number().nullish(),
	agents_count: z.number().nullish(),
	blocked_malware_count: z.number().nullish(),
	incidents_reported: z.number().nullish(),
	incidents_resolved: z.number().nullish(),
	created_at: z.string().nullish(),
	period: z.string().nullish(),
});
const pdfReportsItem = z.object({
	id: id,
	organization_id: z.number().nullish(),
	period: z.string().nullish(),
	type: z.string().nullish(),
	created_at: z.string().nullish(),
});
const logSourcesItem = z.object({
	id: id,
	name: z.string().nullish(),
	last_processed_at: z.string().nullish(),
	type_code: z.string().nullish(),
	status: z.string().nullish(),
});
const remediationsItem = z.object({
	id: id,
	type: z.string().nullish(),
	action: z.string().nullish(),
	status: z.string().nullish(),
	approved_at: z.string().nullish(),
	completed_at: z.string().nullish(),
});

const operations = {
	'account.get': operation(
		'Read the current account status',
		'read',
		z.strictObject({}),
		z.looseObject({
			account: z.object({ id, name: text, status: z.string().nullish() }),
		}),
		(a) => ({ path: '/v1/account' }),
	),
	'agents.list': operation(
		'List Agents',
		'read',
		page.extend({
			sort_field: z.enum(['id', 'created_at', 'updated_at']).optional(),
			sort_direction: z.enum(['asc', 'desc']).optional(),
			organization_id: id.optional(),
			platform: z.enum(['windows', 'darwin', 'linux']).optional(),
			hostname: text.optional(),
			os: text.optional(),
			version: text.optional(),
		}),
		z.looseObject({ agents: z.array(agentsItem), pagination }),
		(a) => ({ path: `/v1/agents`, query: a }),
	),
	'agents.get': operation(
		'Get Agent',
		'read',
		byId,
		z.looseObject({ agent: agentsItem }),
		(a) => ({ path: `/v1/agents/${a.id}` }),
	),
	'organizations.list': operation(
		'List Organizations',
		'read',
		page.extend({
			sort_field: z
				.enum(['id', 'created_at', 'updated_at', 'name', 'key'])
				.optional(),
			sort_direction: z.enum(['asc', 'desc']).optional(),
			name: text.optional(),
		}),
		z.looseObject({ organizations: z.array(organizationsItem), pagination }),
		(a) => ({ path: `/v1/organizations`, query: a }),
	),
	'organizations.get': operation(
		'Get Organization',
		'read',
		byId,
		z.looseObject({ organization: organizationsItem }),
		(a) => ({ path: `/v1/organizations/${a.id}` }),
	),
	'incidents.list': operation(
		'List Incident Reports',
		'read',
		page.extend({
			sort_field: z.enum(['id', 'created_at', 'updated_at']).optional(),
			sort_direction: z.enum(['asc', 'desc']).optional(),
			indicator_type: z
				.enum([
					'footholds',
					'monitored_files',
					'ransomware_canaries',
					'antivirus_detections',
					'process_detections',
					'managed_identity',
					'mde_detections',
					'siem_detections',
					'favicon_detections',
					'behavioral_detections',
					'email_security_detections',
					'app_control',
					'ai_misuse',
				])
				.optional(),
			status: z
				.enum([
					'sent',
					'closed',
					'dismissed',
					'auto_remediating',
					'deleting',
					'partner_dismissed',
				])
				.optional(),
			severity: z.enum(['low', 'high', 'critical']).optional(),
			platform: z
				.enum([
					'windows',
					'darwin',
					'microsoft_365',
					'google',
					'linux',
					'email_security',
					'other',
				])
				.optional(),
			organization_id: id.optional(),
			agent_id: id.optional(),
			psa_ticket_eid: text.optional(),
		}),
		z.looseObject({ incident_reports: z.array(incidentsItem), pagination }),
		(a) => ({ path: `/v1/incident_reports`, query: a }),
	),
	'incidents.get': operation(
		'Get Incident Report',
		'read',
		byId,
		z.looseObject({ incident_report: incidentsItem }),
		(a) => ({ path: `/v1/incident_reports/${a.id}` }),
	),
	'escalations.list': operation(
		'List Escalations',
		'read',
		page.extend({
			sort_field: z
				.enum(['id', 'severity', 'due_at', 'created_at', 'updated_at'])
				.optional(),
			sort_direction: z.enum(['asc', 'desc']).optional(),
			status: z.enum(['open', 'overdue', 'resolved']).optional(),
			severity: z.enum(['low', 'high', 'critical']).optional(),
			subtype: text.optional(),
			organization_id: id.optional(),
			psa_ticket_eid: text.optional(),
		}),
		z.looseObject({ escalations: z.array(escalationsItem), pagination }),
		(a) => ({ path: `/v1/escalations`, query: a }),
	),
	'escalations.get': operation(
		'Get Escalation',
		'read',
		byId,
		z.looseObject({ escalation: escalationsItem }),
		(a) => ({ path: `/v1/escalations/${a.id}` }),
	),
	'actions.list': operation(
		'List Platform Actions',
		'read',
		page.extend({
			sort_field: z
				.enum(['id', 'severity', 'due_at', 'created_at', 'updated_at'])
				.optional(),
			sort_direction: z.enum(['asc', 'desc']).optional(),
			status: z.enum(['open', 'overdue', 'resolved']).optional(),
			severity: z.enum(['low', 'high', 'critical']).optional(),
			subtype: text.optional(),
			organization_id: id.optional(),
		}),
		z.looseObject({ platform_actions: z.array(actionsItem), pagination }),
		(a) => ({ path: `/v1/platform_actions`, query: a }),
	),
	'actions.get': operation(
		'Get Platform Action',
		'read',
		byId,
		z.looseObject({ platform_action: actionsItem }),
		(a) => ({ path: `/v1/platform_actions/${a.id}` }),
	),
	'controls.list': operation(
		'List Security Controls',
		'read',
		page.extend({
			sort_field: z.enum(['id']).optional(),
			sort_direction: z.enum(['asc', 'desc']).optional(),
			organization_id: id.optional(),
			status: z
				.enum(['not_compliant', 'compliant', 'risk_accepted'])
				.optional(),
			severity: z.enum(['low', 'medium', 'high']).optional(),
			category: z
				.enum([
					'entra',
					'conditional_access',
					'exchange',
					'teams',
					'sharepoint',
					'intune',
					'applications',
				])
				.optional(),
			related_capability: z
				.enum([
					'unwanted_access',
					'account_takeover',
					'evasive_behaviors',
					'rogue_devices',
					'shadow_workflows',
					'rogue_apps',
				])
				.optional(),
		}),
		z.looseObject({ security_controls: z.array(controlsItem), pagination }),
		(a) => ({ path: `/v1/security_controls`, query: a }),
	),
	'controls.get': operation(
		'Get Security Control',
		'read',
		byId,
		z.looseObject({ security_control: controlsItem }),
		(a) => ({ path: `/v1/security_controls/${a.id}` }),
	),
	'signals.list': operation(
		'List Signals',
		'read',
		page.extend({
			sort_field: z
				.enum(['id', 'created_at', 'updated_at', 'status'])
				.optional(),
			sort_direction: z.enum(['asc', 'desc']).optional(),
			investigated_at_min: text.optional(),
			investigated_at_max: text.optional(),
			entity_type: z
				.enum([
					'user_entity',
					'source',
					'mailbox',
					'service_principal',
					'agent',
					'identity',
				])
				.optional(),
			entity_id: text.optional(),
			organization_id: id.optional(),
			types: text.optional(),
			statuses: text.optional(),
		}),
		z.looseObject({ signals: z.array(signalsItem), pagination }),
		(a) => ({ path: `/v1/signals`, query: a }),
	),
	'signals.get': operation(
		'Get Signal',
		'read',
		byId,
		z.looseObject({ signal: signalsItem }),
		(a) => ({ path: `/v1/signals/${a.id}` }),
	),
	'identities.list': operation(
		'List Identities',
		'read',
		page.extend({
			sort_field: z.enum(['id', 'created_at', 'updated_at']).optional(),
			sort_direction: z.enum(['asc', 'desc']).optional(),
			organization_id: id.optional(),
			tenant_type: z.enum(['microsoft_365', 'google_workspace']).optional(),
			billable: z.boolean().optional(),
			enabled: z.boolean().optional(),
			external: z.boolean().optional(),
			risk_level: z.enum(['none', 'low', 'medium', 'high']).optional(),
			mfa_enabled: z.boolean().optional(),
			escalation_id: id.optional(),
		}),
		z.looseObject({ identities: z.array(identitiesItem), pagination }),
		(a) => ({ path: `/v1/identities`, query: a }),
	),
	'identities.get': operation(
		'Get Identity',
		'read',
		byId,
		z.looseObject({ identity: identitiesItem }),
		(a) => ({ path: `/v1/identities/${a.id}` }),
	),
	'reports.list': operation(
		'List Summary Reports',
		'read',
		page.extend({
			sort_field: z.enum(['id', 'created_at', 'updated_at']).optional(),
			sort_direction: z.enum(['asc', 'desc']).optional(),
			period_min: text.optional(),
			period_max: text.optional(),
			organization_id: id.optional(),
			type: z.enum(['monthly_summary', 'quarterly_summary']).optional(),
		}),
		z.looseObject({ reports: z.array(reportsItem), pagination }),
		(a) => ({ path: `/v1/reports`, query: a }),
	),
	'reports.get': operation(
		'Get Summary Report',
		'read',
		byId,
		z.looseObject({ report: reportsItem }),
		(a) => ({ path: `/v1/reports/${a.id}` }),
	),
	'pdfReports.list': operation(
		'List PDF Reports',
		'read',
		page.extend({
			sort_field: z.enum(['id', 'created_at', 'updated_at']).optional(),
			sort_direction: z.enum(['asc', 'desc']).optional(),
			period_min: text.optional(),
			period_max: text.optional(),
			organization_id: id.optional(),
			type: z.enum(['monthly_summary', 'quarterly_summary']).optional(),
		}),
		z.looseObject({ pdf_reports: z.array(pdfReportsItem), pagination }),
		(a) => ({ path: `/v1/pdf_reports`, query: a }),
	),
	'pdfReports.get': operation(
		'Get PDF Report',
		'read',
		byId,
		z.looseObject({ pdf_report: pdfReportsItem }),
		(a) => ({ path: `/v1/pdf_reports/${a.id}` }),
	),
	'logSources.list': operation(
		'List SIEM Log Sources',
		'read',
		page.extend({
			only_for_account: z.boolean().optional(),
			organization_id: id.optional(),
			type_code: text.optional(),
			platform_action_id: id.optional(),
		}),
		z.looseObject({ log_sources: z.array(logSourcesItem), pagination }),
		(a) => ({ path: `/v1/siem/log_sources`, query: a }),
	),
	'logSources.get': operation(
		'Get Log Source',
		'read',
		byId,
		z.looseObject({ log_source: logSourcesItem }),
		(a) => ({ path: `/v1/siem/log_sources/${a.id}` }),
	),
	'remediations.list': operation(
		'List Remediations',
		'read',
		page.extend({
			incident_report_id: id,
			sort_field: z.enum(['id', 'created_at', 'updated_at']).optional(),
			sort_direction: z.enum(['asc', 'desc']).optional(),
		}),
		z.looseObject({ remediations: z.array(remediationsItem), pagination }),
		(a) => ({
			path: `/v1/incident_reports/${a.incident_report_id}/remediations`,
			query: {
				limit: a.limit,
				page_token: a.page_token,
				sort_field: a.sort_field,
				sort_direction: a.sort_direction,
			},
		}),
	),
	'remediations.get': operation(
		'Get Remediation',
		'read',
		z.strictObject({ incident_report_id: id, remediation_id: id }),
		z.looseObject({ remediation: remediationsItem }),
		(a) => ({
			path: `/v1/incident_reports/${a.incident_report_id}/remediations/${a.remediation_id}`,
		}),
	),
	'organizations.posture': operation(
		'Read organization compliance and secure scores',
		'read',
		byId,
		z.looseObject({
			posture_assessment: z.object({
				generated_at: text,
				secure_score: z.number().nullish(),
				compliance_percentage: z.number().nullish(),
				potential_compliance_percentage: z.number().nullish(),
			}),
		}),
		(a) => ({ path: '/v1/organizations/' + a.id + '/posture_assessment' }),
	),
	'agents.isolate': operation(
		'Schedule isolation of a single agent',
		'destructive',
		byId.extend({ reason: text, strict_isolation: z.boolean().optional() }),
		z.looseObject({ agent: agentsItem }),
		(a) => ({
			path: '/v1/agents/' + a.id + '/isolation',
			method: 'POST',
			body: { reason: a.reason, strict_isolation: a.strict_isolation },
		}),
	),
	'agents.release': operation(
		'Schedule release from isolation',
		'destructive',
		byId,
		agentsItem,
		(a) => ({ path: '/v1/agents/' + a.id + '/isolation', method: 'DELETE' }),
	),
};
export const huntressEndpoints = {
	account: { get: operations['account.get'].endpoint },
	agents: {
		list: operations['agents.list'].endpoint,
		get: operations['agents.get'].endpoint,
		isolate: operations['agents.isolate'].endpoint,
		release: operations['agents.release'].endpoint,
	},
	organizations: {
		list: operations['organizations.list'].endpoint,
		get: operations['organizations.get'].endpoint,
		posture: operations['organizations.posture'].endpoint,
	},
	incidents: {
		list: operations['incidents.list'].endpoint,
		get: operations['incidents.get'].endpoint,
	},
	escalations: {
		list: operations['escalations.list'].endpoint,
		get: operations['escalations.get'].endpoint,
	},
	actions: {
		list: operations['actions.list'].endpoint,
		get: operations['actions.get'].endpoint,
	},
	controls: {
		list: operations['controls.list'].endpoint,
		get: operations['controls.get'].endpoint,
	},
	signals: {
		list: operations['signals.list'].endpoint,
		get: operations['signals.get'].endpoint,
	},
	identities: {
		list: operations['identities.list'].endpoint,
		get: operations['identities.get'].endpoint,
	},
	reports: {
		list: operations['reports.list'].endpoint,
		get: operations['reports.get'].endpoint,
	},
	pdfReports: {
		list: operations['pdfReports.list'].endpoint,
		get: operations['pdfReports.get'].endpoint,
	},
	logSources: {
		list: operations['logSources.list'].endpoint,
		get: operations['logSources.get'].endpoint,
	},
	remediations: {
		list: operations['remediations.list'].endpoint,
		get: operations['remediations.get'].endpoint,
	},
};
type OperationId = keyof typeof operations;
function selectOperations<T>(
	select: (entry: (typeof operations)[OperationId]) => T,
): Record<OperationId, T> {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, select(op)]),
	) as Record<OperationId, T>;
}
export const huntressEndpointSchemas = selectOperations(
	({ input, output }) => ({
		input,
		output,
	}),
);
export const huntressEndpointMeta = selectOperations(
	({ riskLevel, description }) => ({
		riskLevel,
		description,
	}),
);

export const huntressEndpointInputSchemas = selectOperations(
	({ input }) => input,
);
export const huntressEndpointOutputSchemas = selectOperations(
	({ output }) => output,
);
