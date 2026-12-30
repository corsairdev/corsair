import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { Method } from '../client';
import { send } from '../client';
import type { VisualpingContext } from '../index';

function operation<
	// Resource-specific fields vary across operations. Keep the caller's
	// concrete input type in I and validate it with that operation's schema.
	I extends z.ZodType<Record<string, unknown>>,
	O extends z.ZodType,
>(
	id: string,
	method: Method,
	path: string,
	input: I,
	output: O,
	description: string,
	riskLevel: 'read' | 'write' | 'destructive',
	receiptStatus?: number,
) {
	const endpoint: CorsairEndpoint<
		VisualpingContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, raw) => {
		const parsed = input.safeParse(raw);
		if (!parsed.success) throw new Error('Invalid Visualping ' + id + ' input');
		const response = await send(
			ctx.key,
			method,
			path,
			parsed.data,
			receiptStatus,
		);
		const result = output.safeParse(response);
		if (!result.success)
			throw new Error('Invalid Visualping ' + id + ' response');
		return result.data;
	};
	return { endpoint, input, output, description, riskLevel };
}

const id = z.int().positive();
const ids = z.array(id).min(1);
const text = z.string().min(1);
const publicId = z.union([id, z.string().regex(/^[1-9]\d*$/)]);
const mode = z.enum(['VISUAL', 'TEXT', 'WEB', 'ALL']);
const address = z.url({ protocol: /^https?$/ });
const binary = z.union([z.literal(0), z.literal(1)]);
const alert = z.union([
	z.strictObject({ threshold: id }),
	z.strictObject({ never: z.literal(true) }),
	z.strictObject({ change_baseline: z.literal(true) }),
]);
const channel = z.strictObject({
	url: z.url({ protocol: /^https$/ }),
	active: z.boolean(),
	notificationType: text,
	channels: z.array(text).optional(),
});
const notification = z.strictObject({
	enableSmsAlert: z.boolean().optional(),
	enableEmailAlert: z.boolean().optional(),
	onlyImportantAlerts: z.boolean().optional(),
	config: z
		.strictObject({
			webhook: channel.optional(),
			slack: channel.optional(),
			teams: channel.optional(),
			discord: channel.optional(),
			slack_app: channel.optional(),
			google_chat: channel.optional(),
			google_sheets: channel.optional(),
		})
		.optional(),
});
const settings = {
	description: z.string().optional(),
	mode: mode.optional(),
	active: z.boolean().optional(),
	interval: z
		.string()
		.regex(/^[1-9]\d*$/)
		.optional(),
	trigger: text.optional(),
	crop: z
		.strictObject({
			x: z.int().nonnegative(),
			y: z.int().nonnegative(),
			width: id,
			height: id,
		})
		.optional(),
	proxy_id: z.int().optional(),
	xpath: z.string().optional(),
	keyword_action: text.optional(),
	keywords: z.string().optional(),
	disable_js: z.boolean().optional(),
	enable_cookies_and_ad_blocker: z.boolean().optional(),
	preactions: z
		.strictObject({
			active: z.boolean(),
			actions: z.array(
				z.strictObject({
					action: text,
					selector: text,
					value: z.string().optional(),
				}),
			),
		})
		.optional(),
	advanced_schedule: z
		.strictObject({
			start_time: z.int().min(0).max(24),
			stop_time: z.int().min(0).max(24),
			active_days: z.array(z.int().min(0).max(7)),
		})
		.optional(),
	notification: notification.optional(),
	retention_policy: text.optional(),
	alert_on_error: alert.nullish(),
	labelIds: z.array(id).optional(),
	summalyzer: z
		.union([
			z.strictObject({
				importantDefinitionType: z.literal('custom'),
				importantDefinition: text,
			}),
			z.strictObject({ importantDefinitionType: z.enum(['default', 'none']) }),
		])
		.optional(),
};
const monitor = z.strictObject({ ...settings, url: address });
const created = z.object({ jobid: publicId });
const detail = z.object({
	created: text,
	mode: z.string().nullish(),
	PercentDifference: z.number().nullish(),
	notification_send: z.boolean().nullish(),
	initial: z.boolean().nullish(),
	englishSummary: z.string().nullish(),
	analyzerAlertTriggered: z.boolean().nullish(),
	diff: z
		.object({
			nodePercentDiff: z.number().nullish(),
			areaPercentDiff: z.number().nullish(),
			wordPercentDiff: z.number().nullish(),
			pixelPercentDiff: z.number().nullish(),
		})
		.nullish(),
});
const job = z.object({
	id: publicId,
	description: z.string().nullish(),
	mode: z.string().nullish(),
	active: z.boolean().nullish(),
	interval: z.union([z.number(), z.string()]).nullish(),
	runs: z.number().nullish(),
	error_count: z.number().nullish(),
	in_progress: z.boolean().nullish(),
	scheduled_at: z.string().nullish(),
	last_run: z.string().nullish(),
	next_run: z.string().nullish(),
	history: z.array(detail).nullish(),
	changes: z.array(detail).nullish(),
	labelIds: z.array(id).nullish(),
	alert_on_error: alert.nullish(),
});
const labelFields = {
	name: text,
	color: z.string().regex(/^#[0-9a-fA-F]{6}$/),
	emoji: z.string().optional(),
};
const label = z.object({
	id,
	name: text,
	color: z.string().nullish(),
	emoji: z.string().nullish(),
	numOfJobsLabeled: z.int().nullish(),
});
const receipt = z.object({
	status: z.union([z.literal(200), z.literal(201), z.literal(204)]),
});
const workspace = z.object({
	id,
	name: text,
	timeZone: z.string().nullish(),
	role: z.string().nullish(),
	status: z.string().nullish(),
});
const launch = {
	workspaceId: id.optional(),
	restartSchedule: z.boolean().optional(),
	dryRun: z.boolean(),
};

const operations = {
	'account.get': operation(
		'account.get',
		'GET',
		'/describe-user',
		z.strictObject({}),
		z.object({
			userId: id,
			locale: z.string().nullish(),
			timeZone: z.string().nullish(),
			organisation: workspace.nullish(),
			workspaces: z.array(workspace).nullish(),
		}),
		'Find the current account, organization and available workspaces.',
		'read',
	),
	'jobs.list': operation(
		'jobs.list',
		'GET',
		'/v2/jobs',
		z
			.strictObject({
				workspaceId: id.optional(),
				pageIndex: z.int().nonnegative().optional(),
				pageSize: id.optional(),
				activeFilter: z.array(binary).optional(),
				modeFilter: z.array(mode).optional(),
				frequencyFilter: z.array(text).optional(),
				hasAdvancedScheduleFilter: binary.optional(),
				eventFilter: z
					.enum(['changed', 'changedImportant', 'errored', 'checked'])
					.optional(),
				dateFilter: text.optional(),
				dateFilterStart: text.optional(),
				fullTextSearchFilter: text.optional(),
				labelsFilter: ids.optional(),
				sortBy: z
					.array(
						z.enum([
							'id_asc',
							'id_desc',
							'created_asc',
							'created_desc',
							'lastrun_asc',
							'lastrun_desc',
							'active_first',
							'inactive_first',
							'frequency_asc',
							'frequency_desc',
							'alphabetical_asc',
							'alphabetical_desc',
							'last_diff_detected_asc',
							'last_diff_detected_desc',
						]),
					)
					.optional(),
			})
			.refine(
				(v) => v.dateFilter !== 'since_custom_date' || !!v.dateFilterStart,
			),
		z.object({
			jobs: z.array(job),
			totalPages: z.int().nonnegative(),
			totalJobs: z.int().nullish(),
		}),
		'List monitors by workspace, status, keyword or label.',
		'read',
	),
	'jobs.get': operation(
		'jobs.get',
		'GET',
		'/v2/jobs/{jobId}',
		z.strictObject({ jobId: publicId, workspaceId: id.optional() }),
		job,
		'Read one monitor with its check history and change summaries.',
		'read',
	),
	'jobs.create': operation(
		'jobs.create',
		'POST',
		'/v2/jobs',
		z.strictObject({ body: monitor.extend({ workspaceId: id.optional() }) }),
		created,
		'Schedule a monitor with optional webhook notifications.',
		'destructive',
	),
	'jobs.createFromPreset': operation(
		'jobs.createFromPreset',
		'POST',
		'/v2/jobs/from-saved-settings',
		z.strictObject({
			body: z.strictObject({
				url: address,
				description: z.string().optional(),
				workspaceId: id,
				savedJobSettingsId: id.optional(),
			}),
		}),
		created,
		'Create a business monitor from a preset.',
		'destructive',
	),
	'jobs.bulkCreate': operation(
		'jobs.bulkCreate',
		'PUT',
		'/v2/jobs/bulk',
		z.strictObject({
			body: z.strictObject({
				workspaceId: id.optional(),
				initToBlank: z.boolean().optional(),
				settings: z.strictObject(settings),
				jobs: z.array(monitor).min(1),
			}),
		}),
		receipt,
		'Create multiple monitors with shared settings.',
		'destructive',
		200,
	),
	'jobs.bulkCreateFromPreset': operation(
		'jobs.bulkCreateFromPreset',
		'POST',
		'/v2/jobs/bulk-from-saved-settings',
		z.strictObject({
			body: z.strictObject({
				workspaceId: id,
				savedJobSettingsId: id.optional(),
				jobs: z
					.array(
						z.strictObject({
							url: address,
							description: z.string().optional(),
						}),
					)
					.min(1)
					.max(1000),
			}),
		}),
		z.object({ jobIds: ids }),
		'Create up to 1,000 monitors from a business preset.',
		'destructive',
	),
	'jobs.update': operation(
		'jobs.update',
		'PUT',
		'/v2/jobs/{jobId}',
		z.strictObject({
			jobId: publicId,
			body: z
				.strictObject({
					...settings,
					url: address.optional(),
					workspaceId: id.optional(),
				})
				.refine((v) =>
					Object.entries(v).some(
						([k, x]) => k !== 'workspaceId' && x !== undefined,
					),
				),
		}),
		receipt,
		'Edit monitoring rules, pause a monitor or update notification delivery.',
		'destructive',
		200,
	),
	'jobs.delete': operation(
		'jobs.delete',
		'DELETE',
		'/v2/jobs/{jobId}',
		z.strictObject({ jobId: publicId, workspaceId: id.optional() }),
		receipt,
		'Remove a monitor and stop future checks.',
		'destructive',
		200,
	),
	'jobs.launch': operation(
		'jobs.launch',
		'POST',
		'/v2/jobs/launch',
		z.strictObject({
			body: z.union([
				z.strictObject({ ...launch, jobId: id }),
				z.strictObject({ ...launch, jobIds: ids }),
				z
					.strictObject({
						...launch,
						workspaceId: id,
						allJobs: z.literal(true),
					})
					.transform(({ workspaceId, dryRun, restartSchedule }) => ({
						workspaceId,
						dryRun,
						restartSchedule,
					})),
			]),
		}),
		z.object({
			neededCredits: z.int(),
			userCredits: z.int(),
			enoughCredits: z.boolean(),
		}),
		'Estimate credits or launch immediate checks with dryRun set to false.',
		'destructive',
	),
	'reports.activity': operation(
		'reports.activity',
		'POST',
		'/v2/jobs/report-page',
		z.strictObject({
			body: z
				.strictObject({
					workspaceId: id,
					scope: z.strictObject({ comboId: z.int().negative() }),
					includeErrors: z.boolean().optional(),
					level: text.optional(),
				})
				.refine((v) => v.workspaceId === -v.scope.comboId),
		}),
		z.object({
			count: z.int(),
			items: z.array(
				z.object({
					jobId: id,
					description: z.string().nullish(),
					screenshotLogCreated: z.string().nullish(),
					changeDetectionLevel: z.string().nullish(),
					notificationSent: z.boolean().nullish(),
					aiOutput: z
						.object({
							changeSummary: z.string().nullish(),
							changeIsImportant: z.boolean().nullish(),
							changeIsImportantReason: z.string().nullish(),
						})
						.nullish(),
					matchedKeywords: z.array(z.string()).nullish(),
					errorLabel: z.string().nullish(),
				}),
			),
		}),
		'Read recent checks with comboId set to the negative workspace ID.',
		'read',
	),
	'labels.list': operation(
		'labels.list',
		'GET',
		'/v2/jobs/labels',
		z.strictObject({
			organisationId: id,
			sortBy: z.enum(['alphabetical_asc', 'alphabetical_desc']).optional(),
			computeUsage: binary.optional(),
		}),
		z.union([
			z.array(label),
			z.object({ labels: z.array(label) }),
			z.object({ items: z.array(label) }),
		]),
		'Find labels and optional job counts for the organization.',
		'read',
	),
	'labels.create': operation(
		'labels.create',
		'POST',
		'/v2/jobs/labels',
		z.strictObject({
			body: z.strictObject({
				organisationId: id,
				labels: z
					.array(z.strictObject({ ...labelFields, id: z.int().negative() }))
					.min(1),
			}),
		}),
		receipt,
		'Create organization labels using temporary negative IDs.',
		'write',
		200,
	),
	'labels.update': operation(
		'labels.update',
		'PUT',
		'/v2/jobs/labels',
		z.strictObject({
			body: z.strictObject({
				organisationId: id,
				labels: z.array(z.strictObject({ ...labelFields, id: id })).min(1),
			}),
		}),
		receipt,
		'Rename or recolor existing organization labels.',
		'write',
		200,
	),
	'labels.delete': operation(
		'labels.delete',
		'DELETE',
		'/v2/jobs/labels',
		z.strictObject({ body: z.strictObject({ organisationId: id, id }) }),
		receipt,
		'Delete one organization label.',
		'destructive',
		200,
	),
	'labels.assign': operation(
		'labels.assign',
		'PUT',
		'/v2/jobs/joblabels',
		z.strictObject({
			body: z
				.strictObject({
					organisationId: id,
					jobIds: ids,
					addLabelIds: ids.optional(),
					removeLabelIds: ids.optional(),
				})
				.refine((v) => !!(v.addLabelIds || v.removeLabelIds)),
		}),
		receipt,
		'Add or remove labels on multiple monitors.',
		'write',
		200,
	),
	'presets.list': operation(
		'presets.list',
		'GET',
		'/v2/jobs/saved-job-settings',
		z.strictObject({ organisationId: id }),
		z.object({
			items: z.array(
				z.object({
					id,
					name: text,
					created: z.string().nullish(),
					defaultForWorkspaces: z.array(id).nullish(),
					settings: z
						.object({
							interval: z.string().nullish(),
							mode: z.string().nullish(),
							trigger: z.string().nullish(),
						})
						.nullish(),
				}),
			),
		}),
		'List saved monitor settings for an organization.',
		'read',
	),
	'presets.create': operation(
		'presets.create',
		'POST',
		'/v2/jobs/saved-job-settings',
		z.strictObject({
			body: z.strictObject({
				organisationId: id,
				settings: z.strictObject({
					name: text.max(120),
					settings: z.strictObject(settings),
					defaultForWorkspaces: z.array(id).optional(),
				}),
			}),
		}),
		z.object({ savedJobSettingsId: id }),
		'Save reusable monitor settings.',
		'write',
	),
	'presets.delete': operation(
		'presets.delete',
		'DELETE',
		'/v2/jobs/saved-job-settings/{savedJobSettingsId}',
		z
			.strictObject({
				savedJobSettingsId: id,
				body: z.strictObject({ organisationId: id, savedJobSettingsId: id }),
			})
			.refine((v) => v.savedJobSettingsId === v.body.savedJobSettingsId),
		receipt,
		'Delete a saved preset.',
		'destructive',
		200,
	),
	'presets.toggleDefault': operation(
		'presets.toggleDefault',
		'PUT',
		'/v2/jobs/saved-job-settings/{savedJobSettingsId}/default',
		z
			.strictObject({
				savedJobSettingsId: id,
				body: z.strictObject({
					organisationId: id,
					savedJobSettingsId: id,
					workspaceId: id,
				}),
			})
			.refine((v) => v.savedJobSettingsId === v.body.savedJobSettingsId),
		receipt,
		'Toggle the default preset for a workspace.',
		'write',
		200,
	),
};
export const visualpingEndpoints = {
	account: { get: operations['account.get'].endpoint },
	jobs: {
		list: operations['jobs.list'].endpoint,
		get: operations['jobs.get'].endpoint,
		create: operations['jobs.create'].endpoint,
		createFromPreset: operations['jobs.createFromPreset'].endpoint,
		bulkCreate: operations['jobs.bulkCreate'].endpoint,
		bulkCreateFromPreset: operations['jobs.bulkCreateFromPreset'].endpoint,
		update: operations['jobs.update'].endpoint,
		delete: operations['jobs.delete'].endpoint,
		launch: operations['jobs.launch'].endpoint,
	},
	reports: { activity: operations['reports.activity'].endpoint },
	labels: {
		list: operations['labels.list'].endpoint,
		create: operations['labels.create'].endpoint,
		update: operations['labels.update'].endpoint,
		delete: operations['labels.delete'].endpoint,
		assign: operations['labels.assign'].endpoint,
	},
	presets: {
		list: operations['presets.list'].endpoint,
		create: operations['presets.create'].endpoint,
		delete: operations['presets.delete'].endpoint,
		toggleDefault: operations['presets.toggleDefault'].endpoint,
	},
};
type Operations = typeof operations;
type OperationId = keyof Operations;
// Object.fromEntries loses the relationship between each ID and its field.
// Each projection keeps the original ID and reads only from that operation.
function project<K extends keyof Operations[OperationId]>(field: K) {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, op[field]]),
	) as {
		[Id in OperationId]: Operations[Id][K];
	};
}
// Preserve each ID's exact input/output pair after Object.fromEntries widens the keys.
export const visualpingEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
// The same one-to-one projection preserves the risk and description for each ID.
export const visualpingEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const visualpingEndpointInputSchemas = project('input');
export const visualpingEndpointOutputSchemas = project('output');
