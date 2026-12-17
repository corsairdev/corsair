import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { Request } from '../client';
import { send } from '../client';
import type { TestRailContext } from '../index';

function operation<I extends z.ZodType, O extends z.ZodType>(
	description: string,
	riskLevel: 'read' | 'destructive' | 'write',
	input: I,
	output: O,
	wire: (args: z.output<I>) => Request,
) {
	const endpoint: CorsairEndpoint<
		TestRailContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, args) => {
		const parsed = input.safeParse(args);
		if (!parsed.success) {
			const issue = parsed.error.issues[0];
			throw new Error(
				'Invalid TestRail input at ' +
					String(issue?.path[0] ?? 'root') +
					' (' +
					issue?.code +
					')',
			);
		}
		const result = output.safeParse(await send(ctx.key, wire(parsed.data)));
		if (!result.success)
			throw new Error(
				'Unexpected TestRail response. ' +
					(riskLevel === 'read'
						? 'Check the API version.'
						: 'Check the account before resubmitting.'),
			);
		return result.data;
	};
	return { endpoint, description, riskLevel, input, output };
}
const segment = z
	.string()
	.min(1)
	.refine((v) => !['.', '..'].includes(v) && !/[\/\\\x00-\x1f]/.test(v));

const operations = {
	'projects.getProjects': operation(
		'Get projects',
		'read',
		z.strictObject({
			is_completed: z.boolean().optional(),
			limit: z.int().optional(),
			offset: z.int().optional(),
		}),
		z.looseObject({
			projects: z.array(z.looseObject({ id: z.number() })),
			size: z.number().nullish(),
			limit: z.number().nullish(),
			offset: z.number().nullish(),
			_links: z.record(z.string(), z.json()).nullish(),
		}),
		(a) => ({
			path: `/index.php?/api/v2/get_projects`,
			query: {
				is_completed: a['is_completed'],
				limit: a['limit'],
				offset: a['offset'],
			},
		}),
	),
	'attachments.getAttachmentsForCase': operation(
		'Get attachments for case',
		'read',
		z.strictObject({
			case_id: z.int().positive(),
			limit: z.int().optional(),
			offset: z.int().optional(),
		}),
		z.looseObject({
			offset: z.number().nullish(),
			limit: z.number().nullish(),
			size: z.number().nullish(),
			_link: z
				.looseObject({ next: z.json().nullish(), prev: z.json().nullish() })
				.nullish(),
			attachments: z.array(
				z.looseObject({
					id: z.number(),
					name: z.string().nullish(),
					size: z.number().nullish(),
					created_on: z.number().nullish(),
					project_id: z.number().nullish(),
					case_id: z.number().nullish(),
					user_id: z.number().nullish(),
					result_id: z.json().nullish(),
				}),
			),
		}),
		(a) => ({
			path: `/index.php?/api/v2/get_attachments_for_case/${encodeURIComponent(a['case_id'])}`,
			query: { limit: a['limit'], offset: a['offset'] },
		}),
	),
	'attachments.getAttachmentsForPlan': operation(
		'Get attachments for plan',
		'read',
		z.strictObject({
			plan_id: z.int().positive(),
			limit: z.int().optional(),
			offset: z.int().optional(),
		}),
		z.array(
			z.looseObject({
				id: z.number(),
				name: z.string().nullish(),
				size: z.number().nullish(),
				created_on: z.number().nullish(),
				project_id: z.number().nullish(),
				case_id: z.json().nullish(),
				user_id: z.number().nullish(),
				entity_attachments_id: z.number().nullish(),
				icon_name: z.string().nullish(),
				result_id: z.json().nullish(),
			}),
		),
		(a) => ({
			path: `/index.php?/api/v2/get_attachments_for_plan/${encodeURIComponent(a['plan_id'])}`,
			query: { limit: a['limit'], offset: a['offset'] },
		}),
	),
	'attachments.getAttachmentsForPlanEntry': operation(
		'Get attachments for plan entry',
		'read',
		z.strictObject({
			plan_id: z.int().positive(),
			entry_id: z.int().positive(),
			limit: z.int().optional(),
			offset: z.int().optional(),
		}),
		z.looseObject({
			attachments: z.array(z.looseObject({ id: z.number() })),
			size: z.number().nullish(),
			limit: z.number().nullish(),
			offset: z.number().nullish(),
			_links: z.record(z.string(), z.json()).nullish(),
		}),
		(a) => ({
			path: `/index.php?/api/v2/get_attachments_for_plan_entry/${encodeURIComponent(a['plan_id'])}/${encodeURIComponent(a['entry_id'])}`,
			query: { limit: a['limit'], offset: a['offset'] },
		}),
	),
	'attachments.getAttachmentsForRun': operation(
		'Get attachments for run',
		'read',
		z.strictObject({
			run_id: z.int().positive(),
			limit: z.int().optional(),
			offset: z.int().optional(),
		}),
		z.looseObject({
			attachments: z.array(z.looseObject({ id: z.number() })),
			size: z.number().nullish(),
			limit: z.number().nullish(),
			offset: z.number().nullish(),
			_links: z.record(z.string(), z.json()).nullish(),
		}),
		(a) => ({
			path: `/index.php?/api/v2/get_attachments_for_run/${encodeURIComponent(a['run_id'])}`,
			query: { limit: a['limit'], offset: a['offset'] },
		}),
	),
	'attachments.getAttachmentsForTest': operation(
		'Get attachments for test',
		'read',
		z.strictObject({
			test_id: z.int().positive(),
			limit: z.int().optional(),
			offset: z.int().optional(),
		}),
		z.looseObject({
			attachments: z.array(z.looseObject({ id: z.number() })),
			size: z.number().nullish(),
			limit: z.number().nullish(),
			offset: z.number().nullish(),
			_links: z.record(z.string(), z.json()).nullish(),
		}),
		(a) => ({
			path: `/index.php?/api/v2/get_attachments_for_test/${encodeURIComponent(a['test_id'])}`,
			query: { limit: a['limit'], offset: a['offset'] },
		}),
	),
	'bDDs.getBddsCount': operation(
		'Get bdds count',
		'read',
		z.strictObject({ project_id: z.int().positive() }),
		z
			.looseObject({
				count: z.number().nullish(),
				pages: z.number().nullish(),
				requests: z.number().nullish(),
			})
			.refine((v) =>
				Object.keys(v).some((k) => ['count', 'pages', 'requests'].includes(k)),
			),
		(a) => ({
			path: `/index.php?/api/v2/get_bdds_count/${encodeURIComponent(a['project_id'])}`,
		}),
	),
	'caseFields.getCaseFields': operation(
		'Get case fields',
		'read',
		z.strictObject({}),
		z.array(
			z.looseObject({
				configs: z
					.array(
						z.looseObject({
							context: z
								.looseObject({
									is_global: z.json().nullish(),
									project_ids: z.json().nullish(),
								})
								.nullish(),
							id: z.string(),
							options: z
								.looseObject({
									default_value: z.json().nullish(),
									format: z.json().nullish(),
									is_required: z.json().nullish(),
									rows: z.json().nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
				description: z.string().nullish(),
				display_order: z.number().nullish(),
				id: z.number(),
				label: z.string().nullish(),
				name: z.string().nullish(),
				system_name: z.string().nullish(),
				type_id: z.number().nullish(),
			}),
		),
		(a) => ({ path: `/index.php?/api/v2/get_case_fields` }),
	),
	'caseTypes.getCaseTypes': operation(
		'Get case types',
		'read',
		z.strictObject({}),
		z.array(
			z.looseObject({
				id: z.number(),
				is_default: z.boolean().nullish(),
				name: z.string().nullish(),
			}),
		),
		(a) => ({ path: `/index.php?/api/v2/get_case_types` }),
	),
	'cases.getCase': operation(
		'Get case',
		'read',
		z.strictObject({ case_id: z.int().positive() }),
		z.looseObject({
			id: z.number(),
			name: z.string().nullish(),
			description: z.string().nullish(),
		}),
		(a) => ({
			path: `/index.php?/api/v2/get_case/${encodeURIComponent(a['case_id'])}`,
		}),
	),
	'cases.getCases': operation(
		'Get cases',
		'read',
		z.strictObject({
			project_id: z.int().positive(),
			suite_id: z.int().optional(),
			created_after: z.int().optional(),
			created_before: z.int().optional(),
			created_by: z.json().optional(),
			fields: z.string().optional(),
			filter: z.string().optional(),
			limit: z.int().optional(),
			milestone_id: z.json().optional(),
			offset: z.int().optional(),
			priority_id: z.json().optional(),
			refs: z.string().optional(),
			section_id: z.int().optional(),
			status_id: z.json().optional(),
			template_id: z.json().optional(),
			type_id: z.json().optional(),
			updated_after: z.int().optional(),
			updated_before: z.int().optional(),
			updated_by: z.int().optional(),
			label_id: z.json().optional(),
			assignedto_id: z.json().optional(),
		}),
		z.looseObject({
			offset: z.number().nullish(),
			limit: z.number().nullish(),
			size: z.number().nullish(),
			_links: z
				.looseObject({ next: z.string().nullish(), prev: z.json().nullish() })
				.nullish(),
			cases: z.array(
				z.looseObject({ id: z.number(), title: z.string().nullish() }),
			),
		}),
		(a) => ({
			path: `/index.php?/api/v2/get_cases/${encodeURIComponent(a['project_id'])}`,
			query: {
				suite_id: a['suite_id'],
				created_after: a['created_after'],
				created_before: a['created_before'],
				created_by: a['created_by'],
				fields: a['fields'],
				filter: a['filter'],
				limit: a['limit'],
				milestone_id: a['milestone_id'],
				offset: a['offset'],
				priority_id: a['priority_id'],
				refs: a['refs'],
				section_id: a['section_id'],
				status_id: a['status_id'],
				template_id: a['template_id'],
				type_id: a['type_id'],
				updated_after: a['updated_after'],
				updated_before: a['updated_before'],
				updated_by: a['updated_by'],
				label_id: a['label_id'],
				assignedto_id: a['assignedto_id'],
			},
		}),
	),
	'cases.getCasesCount': operation(
		'Get cases count',
		'read',
		z.strictObject({ project_id: z.int().positive() }),
		z
			.looseObject({
				count: z.number().nullish(),
				pages: z.number().nullish(),
				requests: z.number().nullish(),
			})
			.refine((v) =>
				Object.keys(v).some((k) => ['count', 'pages', 'requests'].includes(k)),
			),
		(a) => ({
			path: `/index.php?/api/v2/get_cases_count/${encodeURIComponent(a['project_id'])}`,
		}),
	),
	'cases.getHistoryForCase': operation(
		'Get history for case',
		'read',
		z.strictObject({
			case_id: z.int().positive(),
			limit: z.int().optional(),
			offset: z.int().optional(),
			id: z.int().optional(),
			created_on: z.int().optional(),
			type_id: z.int().optional(),
			user_id: z.int().optional(),
			changes: z.string().optional(),
			old_text: z.string().optional(),
			new_text: z.string().optional(),
			label: z.string().optional(),
			options: z.string().optional(),
			field: z.string().optional(),
			old_value: z.json().optional(),
			new_value: z.json().optional(),
		}),
		z.array(
			z.looseObject({
				offset: z.number().nullish(),
				limit: z.number().nullish(),
				size: z.number().nullish(),
				_links: z
					.looseObject({ next: z.json().nullish(), prev: z.json().nullish() })
					.nullish(),
				history: z
					.array(
						z.looseObject({
							id: z.number(),
							type_id: z.number().nullish(),
							created_on: z.number().nullish(),
							user_id: z.number().nullish(),
							changes: z.array(z.json()).nullish(),
						}),
					)
					.nullish(),
			}),
		),
		(a) => ({
			path: `/index.php?/api/v2/get_history_for_case/${encodeURIComponent(a['case_id'])}`,
			query: {
				limit: a['limit'],
				offset: a['offset'],
				id: a['id'],
				created_on: a['created_on'],
				type_id: a['type_id'],
				user_id: a['user_id'],
				changes: a['changes'],
				old_text: a['old_text'],
				new_text: a['new_text'],
				label: a['label'],
				options: a['options'],
				field: a['field'],
				old_value: a['old_value'],
				new_value: a['new_value'],
			},
		}),
	),
	'configurations.getConfigs': operation(
		'Get configs',
		'read',
		z.strictObject({ project_id: z.int().positive() }),
		z.array(
			z.looseObject({
				id: z.number(),
				name: z.string().nullish(),
				project_id: z.number().nullish(),
				configs: z
					.array(
						z.looseObject({
							id: z.number(),
							name: z.string().nullish(),
							group_id: z.number().nullish(),
						}),
					)
					.nullish(),
			}),
		),
		(a) => ({
			path: `/index.php?/api/v2/get_configs/${encodeURIComponent(a['project_id'])}`,
		}),
	),
	'datasets.getDataset': operation(
		'Get dataset',
		'read',
		z.strictObject({ dataset_id: z.int().positive() }),
		z.looseObject({
			id: z.number(),
			name: z.string().nullish(),
			variables: z
				.array(
					z.looseObject({
						id: z.number(),
						name: z.string().nullish(),
						value: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		(a) => ({
			path: `/index.php?/api/v2/get_dataset/${encodeURIComponent(a['dataset_id'])}`,
		}),
	),
	'datasets.getDatasets': operation(
		'Get datasets',
		'read',
		z.strictObject({
			project_id: z.int().positive(),
			limit: z.int().optional(),
			offset: z.int().optional(),
		}),
		z.looseObject({
			offset: z.number().nullish(),
			limit: z.number().nullish(),
			size: z.number().nullish(),
			_links: z
				.looseObject({ next: z.json().nullish(), prev: z.json().nullish() })
				.nullish(),
			datasets: z.array(
				z.looseObject({
					id: z.number(),
					name: z.string().nullish(),
					variables: z
						.array(
							z.looseObject({
								id: z.json(),
								name: z.json().nullish(),
								value: z.json().nullish(),
							}),
						)
						.nullish(),
				}),
			),
		}),
		(a) => ({
			path: `/index.php?/api/v2/get_datasets/${encodeURIComponent(a['project_id'])}`,
			query: { limit: a['limit'], offset: a['offset'] },
		}),
	),
	'groups.getGroup': operation(
		'Get group',
		'read',
		z.strictObject({ group_id: z.int().positive() }),
		z.looseObject({
			id: z.number(),
			name: z.string().nullish(),
			user_ids: z.array(z.number()).nullish(),
		}),
		(a) => ({
			path: `/index.php?/api/v2/get_group/${encodeURIComponent(a['group_id'])}`,
		}),
	),
	'groups.getGroups': operation(
		'Get groups',
		'read',
		z.strictObject({ limit: z.int().optional(), offset: z.int().optional() }),
		z.looseObject({
			offset: z.number().nullish(),
			limit: z.number().nullish(),
			size: z.number().nullish(),
			_links: z
				.looseObject({ next: z.json().nullish(), prev: z.json().nullish() })
				.nullish(),
			groups: z.array(
				z.looseObject({
					id: z.number(),
					name: z.string().nullish(),
					user_ids: z.array(z.number()).nullish(),
				}),
			),
		}),
		(a) => ({
			path: `/index.php?/api/v2/get_groups`,
			query: { limit: a['limit'], offset: a['offset'] },
		}),
	),
	'labels.getLabel': operation(
		'Get label',
		'read',
		z.strictObject({ label_id: z.int().positive() }),
		z.looseObject({
			id: z.number(),
			name: z.string().nullish(),
			description: z.string().nullish(),
		}),
		(a) => ({
			path: `/index.php?/api/v2/get_label/${encodeURIComponent(a['label_id'])}`,
		}),
	),
	'labels.getLabels': operation(
		'Get labels',
		'read',
		z.strictObject({
			project_id: z.int().positive(),
			offset: z.int().optional(),
			limit: z.int().optional(),
			title: z.string(),
		}),
		z.looseObject({
			offset: z.number().nullish(),
			limit: z.number().nullish(),
			size: z.number().nullish(),
			_links: z
				.looseObject({ next: z.string().nullish(), prev: z.json().nullish() })
				.nullish(),
			labels: z.array(
				z.looseObject({
					id: z.number(),
					title: z.string().nullish(),
					created_by: z.string().nullish(),
					created_on: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			path: `/index.php?/api/v2/get_labels/${encodeURIComponent(a['project_id'])}`,
			query: { offset: a['offset'], limit: a['limit'], title: a['title'] },
		}),
	),
	'milestones.getMilestone': operation(
		'Get milestone',
		'read',
		z.strictObject({ milestone_id: z.int().positive() }),
		z.looseObject({
			completed_on: z.number().nullish(),
			description: z.string().nullish(),
			due_on: z.number().nullish(),
			id: z.number(),
			is_completed: z.boolean().nullish(),
			name: z.string().nullish(),
			project_id: z.number().nullish(),
			refs: z.string().nullish(),
			url: z.string().nullish(),
		}),
		(a) => ({
			path: `/index.php?/api/v2/get_milestone/${encodeURIComponent(a['milestone_id'])}`,
		}),
	),
	'milestones.getMilestones': operation(
		'Get milestones',
		'read',
		z.strictObject({
			project_id: z.int().positive(),
			is_completed: z.boolean().optional(),
			is_started: z.boolean().optional(),
			limit: z.int().optional(),
			offset: z.int().optional(),
			updated_after: z.int().optional(),
			updated_by: z.int().optional(),
		}),
		z.looseObject({
			milestones: z.array(z.looseObject({ id: z.number() })),
			size: z.number().nullish(),
			limit: z.number().nullish(),
			offset: z.number().nullish(),
			_links: z.record(z.string(), z.json()).nullish(),
		}),
		(a) => ({
			path: `/index.php?/api/v2/get_milestones/${encodeURIComponent(a['project_id'])}`,
			query: {
				is_completed: a['is_completed'],
				is_started: a['is_started'],
				limit: a['limit'],
				offset: a['offset'],
				updated_after: a['updated_after'],
				updated_by: a['updated_by'],
			},
		}),
	),
	'plans.getPlan': operation(
		'Get plan',
		'read',
		z.strictObject({ plan_id: z.int().positive() }),
		z.looseObject({
			id: z.number(),
			name: z.string().nullish(),
			description: z.json().nullish(),
			milestone_id: z.number().nullish(),
			assignedto_id: z.json().nullish(),
			is_completed: z.boolean().nullish(),
			completed_on: z.json().nullish(),
			passed_count: z.number().nullish(),
			blocked_count: z.number().nullish(),
			untested_count: z.number().nullish(),
			retest_count: z.number().nullish(),
			failed_count: z.number().nullish(),
			custom_status1_count: z.number().nullish(),
			custom_status2_count: z.number().nullish(),
			custom_status3_count: z.number().nullish(),
			custom_status4_count: z.number().nullish(),
			custom_status5_count: z.number().nullish(),
			custom_status6_count: z.number().nullish(),
			custom_status7_count: z.number().nullish(),
			project_id: z.number().nullish(),
			created_on: z.number().nullish(),
			created_by: z.number().nullish(),
			url: z.string().nullish(),
			start_on: z.json().nullish(),
			due_date: z.json().nullish(),
			entries: z
				.array(
					z.looseObject({
						id: z.string(),
						suite_id: z.number().nullish(),
						name: z.string().nullish(),
						refs: z.json().nullish(),
						description: z.json().nullish(),
						include_all: z.boolean().nullish(),
						runs: z
							.array(
								z.looseObject({
									id: z.json(),
									suite_id: z.json().nullish(),
									name: z.json().nullish(),
									description: z.json().nullish(),
									milestone_id: z.json().nullish(),
									assignedto_id: z.json().nullish(),
									include_all: z.json().nullish(),
									is_completed: z.json().nullish(),
									completed_on: z.json().nullish(),
									passed_count: z.json().nullish(),
									blocked_count: z.json().nullish(),
									untested_count: z.json().nullish(),
									retest_count: z.json().nullish(),
									failed_count: z.json().nullish(),
									custom_status1_count: z.json().nullish(),
									custom_status2_count: z.json().nullish(),
									custom_status3_count: z.json().nullish(),
									custom_status4_count: z.json().nullish(),
									custom_status5_count: z.json().nullish(),
									custom_status6_count: z.json().nullish(),
									custom_status7_count: z.json().nullish(),
									project_id: z.json().nullish(),
									plan_id: z.json().nullish(),
									entry_index: z.json().nullish(),
									entry_id: z.json().nullish(),
									config: z.json().nullish(),
									config_ids: z.json().nullish(),
									created_on: z.json().nullish(),
									refs: z.json().nullish(),
									created_by: z.json().nullish(),
									url: z.json().nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
		}),
		(a) => ({
			path: `/index.php?/api/v2/get_plan/${encodeURIComponent(a['plan_id'])}`,
		}),
	),
	'plans.getPlans': operation(
		'Get plans',
		'read',
		z.strictObject({
			project_id: z.int().positive(),
			created_after: z.int().optional(),
			created_before: z.int().optional(),
			created_by: z.json().optional(),
			is_completed: z.boolean().optional(),
			limit: z.int().optional(),
			offset: z.int().optional(),
			milestone_id: z.json().optional(),
			refs: z.string().optional(),
		}),
		z.looseObject({
			offset: z.number().nullish(),
			limit: z.number().nullish(),
			size: z.number().nullish(),
			_links: z
				.looseObject({ next: z.json().nullish(), prev: z.json().nullish() })
				.nullish(),
			plans: z.array(
				z.looseObject({ id: z.number(), name: z.string().nullish() }),
			),
		}),
		(a) => ({
			path: `/index.php?/api/v2/get_plans/${encodeURIComponent(a['project_id'])}`,
			query: {
				created_after: a['created_after'],
				created_before: a['created_before'],
				created_by: a['created_by'],
				is_completed: a['is_completed'],
				limit: a['limit'],
				offset: a['offset'],
				milestone_id: a['milestone_id'],
				refs: a['refs'],
			},
		}),
	),
	'priorities.getPriorities': operation(
		'Get priorities',
		'read',
		z.strictObject({}),
		z.array(
			z.looseObject({
				id: z.number(),
				is_default: z.boolean().nullish(),
				name: z.string().nullish(),
				priority: z.number().nullish(),
				short_name: z.string().nullish(),
			}),
		),
		(a) => ({ path: `/index.php?/api/v2/get_priorities` }),
	),
	'projects.getProject': operation(
		'Get project',
		'read',
		z.strictObject({ project_id: z.int().positive() }),
		z.looseObject({
			id: z.number(),
			announcement: z.string().nullish(),
			completed_on: z.number().nullish(),
			default_role_id: z.number().nullish(),
			default_role: z.string().nullish(),
			is_completed: z.boolean().nullish(),
			name: z.string().nullish(),
			show_announcement: z.boolean().nullish(),
			suite_mode: z.number().nullish(),
			url: z.string().nullish(),
			users: z
				.array(
					z.looseObject({
						id: z.number(),
						global_role_id: z.json().nullish(),
						global_role: z.json().nullish(),
						project_role_id: z.json().nullish(),
						project_role: z.json().nullish(),
					}),
				)
				.nullish(),
			groups: z.array(z.json()).nullish(),
		}),
		(a) => ({
			path: `/index.php?/api/v2/get_project/${encodeURIComponent(a['project_id'])}`,
		}),
	),
	'reportsAndCrossProjectReports.getReports': operation(
		'Get reports',
		'read',
		z.strictObject({ project_id: z.int().positive() }),
		z.array(
			z.looseObject({
				id: z.number(),
				name: z.string().nullish(),
				description: z.json().nullish(),
				notify_user: z.boolean().nullish(),
				notify_link: z.boolean().nullish(),
				notify_link_recipients: z.json().nullish(),
				notify_attachment: z.boolean().nullish(),
				notify_attachment_recipients: z.string().nullish(),
				notify_attachment_html_format: z.boolean().nullish(),
				notify_attachment_pdf_format: z.boolean().nullish(),
				cases_groupby: z.string().nullish(),
				changes_daterange: z.string().nullish(),
				changes_daterange_from: z.json().nullish(),
				changes_daterange_to: z.json().nullish(),
				suites_include: z.string().nullish(),
				suites_ids: z.json().nullish(),
				sections_include: z.string().nullish(),
				sections_ids: z.json().nullish(),
				cases_columns: z.record(z.string(), z.json()).nullish(),
				cases_filters: z.json().nullish(),
				cases_limit: z.number().nullish(),
				content_hide_links: z.boolean().nullish(),
				cases_include_new: z.boolean().nullish(),
				cases_include_updated: z.boolean().nullish(),
			}),
		),
		(a) => ({
			path: `/index.php?/api/v2/get_reports/${encodeURIComponent(a['project_id'])}`,
		}),
	),
	'reportsAndCrossProjectReports.getCrossProjectReports': operation(
		'Get cross project reports',
		'read',
		z.strictObject({}),
		z.array(
			z.looseObject({
				id: z.number(),
				name: z.string().nullish(),
				description: z.json().nullish(),
				project_ids: z.array(z.json()).nullish(),
				include_open_milestones: z.boolean().nullish(),
				include_completed_milestones: z.boolean().nullish(),
				include_open_runs_and_plans: z.boolean().nullish(),
				include_completed_runs_and_plans: z.boolean().nullish(),
				report_timeframe: z.string().nullish(),
				included_statuses: z.string().nullish(),
				content_hide_links: z.boolean().nullish(),
				notify_user: z.boolean().nullish(),
				notify_link: z.boolean().nullish(),
				notify_link_recipients: z.json().nullish(),
				notify_attachment: z.boolean().nullish(),
				notify_attachment_recipients: z.string().nullish(),
				notify_attachment_html_format: z.boolean().nullish(),
				notify_attachment_pdf_format: z.boolean().nullish(),
			}),
		),
		(a) => ({ path: `/index.php?/api/v2/get_cross_project_reports` }),
	),
	'resultFields.getResultFields': operation(
		'Get result fields',
		'read',
		z.strictObject({}),
		z.array(
			z.looseObject({
				id: z.number(),
				is_active: z.boolean().nullish(),
				type_id: z.number().nullish(),
				name: z.string().nullish(),
				system_name: z.string().nullish(),
				label: z.string().nullish(),
				description: z.string().nullish(),
				configs: z
					.array(
						z.looseObject({
							context: z
								.looseObject({
									is_global: z.json().nullish(),
									project_ids: z.json().nullish(),
								})
								.nullish(),
							options: z
								.looseObject({
									is_required: z.json().nullish(),
									default_value: z.json().nullish(),
									format: z.json().nullish(),
									rows: z.json().nullish(),
								})
								.nullish(),
							id: z.string(),
						}),
					)
					.nullish(),
				display_order: z.number().nullish(),
				include_all: z.boolean().nullish(),
				i18n_custom_id: z.string().nullish(),
				template_ids: z.array(z.number()).nullish(),
			}),
		),
		(a) => ({ path: `/index.php?/api/v2/get_result_fields` }),
	),
	'results.getResults': operation(
		'Get results',
		'read',
		z.strictObject({
			test_id: z.int().positive(),
			limit: z.int().optional(),
			offset: z.int().optional(),
			fields: z.string().optional(),
			defects: z.string().optional(),
			status_id: z.json().optional(),
			assignedto_id: z.json().optional(),
			created_by: z.json().optional(),
			updated_by: z.json().optional(),
		}),
		z.looseObject({
			offset: z.number().nullish(),
			limit: z.number().nullish(),
			size: z.number().nullish(),
			_links: z
				.looseObject({ next: z.string().nullish(), prev: z.json().nullish() })
				.nullish(),
			results: z.array(
				z.looseObject({
					assignedto_id: z.number().nullish(),
					comment: z.string().nullish(),
					created_by: z.number().nullish(),
					created_on: z.number().nullish(),
					custom_step_results: z.array(z.json()).nullish(),
					defects: z.string().nullish(),
					elapsed: z.string().nullish(),
					id: z.number(),
					status_id: z.number().nullish(),
					test_id: z.number().nullish(),
					version: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			path: `/index.php?/api/v2/get_results/${encodeURIComponent(a['test_id'])}`,
			query: {
				limit: a['limit'],
				offset: a['offset'],
				fields: a['fields'],
				defects: a['defects'],
				status_id: a['status_id'],
				assignedto_id: a['assignedto_id'],
				created_by: a['created_by'],
				updated_by: a['updated_by'],
			},
		}),
	),
	'results.getResultsForCase': operation(
		'Get results for case',
		'read',
		z.strictObject({
			run_id: z.int().positive(),
			case_id: z.int().positive(),
			fields: z.string().optional(),
			defects: z.string().optional(),
			limit: z.int().optional(),
			offset: z.int().optional(),
			status_id: z.json().optional(),
			assignedto_id: z.json().optional(),
			created_by: z.json().optional(),
			updated_by: z.json().optional(),
		}),
		z.looseObject({
			offset: z.number().nullish(),
			limit: z.number().nullish(),
			size: z.number().nullish(),
			_links: z
				.looseObject({ next: z.string().nullish(), prev: z.json().nullish() })
				.nullish(),
			results: z.array(
				z.looseObject({
					assignedto_id: z.number().nullish(),
					comment: z.string().nullish(),
					created_by: z.number().nullish(),
					created_on: z.number().nullish(),
					custom_step_results: z.array(z.json()).nullish(),
					defects: z.string().nullish(),
					elapsed: z.string().nullish(),
					id: z.number(),
					status_id: z.number().nullish(),
					test_id: z.number().nullish(),
					case_id: z.number().nullish(),
					version: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			path: `/index.php?/api/v2/get_results_for_case/${encodeURIComponent(a['run_id'])}/${encodeURIComponent(a['case_id'])}`,
			query: {
				fields: a['fields'],
				defects: a['defects'],
				limit: a['limit'],
				offset: a['offset'],
				status_id: a['status_id'],
				assignedto_id: a['assignedto_id'],
				created_by: a['created_by'],
				updated_by: a['updated_by'],
			},
		}),
	),
	'results.getResultsForRun': operation(
		'Get results for run',
		'read',
		z.strictObject({
			run_id: z.int().positive(),
			fields: z.string().optional(),
			created_after: z.int().optional(),
			created_before: z.int().optional(),
			created_by: z.json().optional(),
			defects: z.string().optional(),
			limit: z.int().optional(),
			offset: z.int().optional(),
			status_id: z.json().optional(),
			assignedto_id: z.json().optional(),
			updated_by: z.json().optional(),
		}),
		z.looseObject({
			offset: z.number().nullish(),
			limit: z.number().nullish(),
			size: z.number().nullish(),
			_links: z
				.looseObject({ next: z.string().nullish(), prev: z.json().nullish() })
				.nullish(),
			results: z.array(
				z.looseObject({
					assignedto_id: z.number().nullish(),
					comment: z.string().nullish(),
					created_by: z.number().nullish(),
					created_on: z.number().nullish(),
					custom_step_results: z.array(z.json()).nullish(),
					defects: z.string().nullish(),
					elapsed: z.string().nullish(),
					id: z.number(),
					case_id: z.number().nullish(),
					status_id: z.number().nullish(),
					test_id: z.number().nullish(),
					version: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			path: `/index.php?/api/v2/get_results_for_run/${encodeURIComponent(a['run_id'])}`,
			query: {
				fields: a['fields'],
				created_after: a['created_after'],
				created_before: a['created_before'],
				created_by: a['created_by'],
				defects: a['defects'],
				limit: a['limit'],
				offset: a['offset'],
				status_id: a['status_id'],
				assignedto_id: a['assignedto_id'],
				updated_by: a['updated_by'],
			},
		}),
	),
	'results.getTestStatesForRun': operation(
		'Get test states for run',
		'read',
		z.strictObject({
			run_id: z.int().positive(),
			limit: z.int().optional(),
			offset: z.int().optional(),
		}),
		z.looseObject({
			offset: z.number().nullish(),
			limit: z.number().nullish(),
			size: z.number().nullish(),
			_links: z
				.looseObject({ next: z.string().nullish(), prev: z.json().nullish() })
				.nullish(),
			results: z.array(
				z.looseObject({
					assignedto_id: z.number().nullish(),
					comment: z.string().nullish(),
					created_by: z.number().nullish(),
					created_on: z.number().nullish(),
					custom_step_results: z.array(z.json()).nullish(),
					defects: z.string().nullish(),
					elapsed: z.string().nullish(),
					id: z.number(),
					case_id: z.number().nullish(),
					status_id: z.number().nullish(),
					test_id: z.number().nullish(),
					version: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			path: `/index.php?/api/v2/get_test_states_for_run/${encodeURIComponent(a['run_id'])}`,
			query: { limit: a['limit'], offset: a['offset'] },
		}),
	),
	'roles.getRoles': operation(
		'Get roles',
		'read',
		z.strictObject({ limit: z.int().optional(), offset: z.int().optional() }),
		z.looseObject({
			offset: z.number().nullish(),
			limit: z.number().nullish(),
			size: z.number().nullish(),
			_links: z
				.looseObject({ next: z.json().nullish(), prev: z.json().nullish() })
				.nullish(),
			roles: z.array(
				z.looseObject({
					id: z.number(),
					name: z.string().nullish(),
					is_default: z.boolean().nullish(),
				}),
			),
		}),
		(a) => ({
			path: `/index.php?/api/v2/get_roles`,
			query: { limit: a['limit'], offset: a['offset'] },
		}),
	),
	'runs.getRun': operation(
		'Get run',
		'read',
		z.strictObject({ run_id: z.int().positive() }),
		z.looseObject({
			id: z.number(),
			name: z.string().nullish(),
			description: z.json().nullish(),
			suite_id: z.number().nullish(),
			project_id: z.number().nullish(),
			plan_id: z.json().nullish(),
			milestone_id: z.json().nullish(),
			assignedto_id: z.json().nullish(),
			include_all: z.boolean().nullish(),
			is_completed: z.boolean().nullish(),
			completed_on: z.json().nullish(),
			is_archived: z.boolean().nullish(),
			archived_on: z.json().nullish(),
			config: z.json().nullish(),
			config_ids: z.array(z.json()).nullish(),
			passed_count: z.number().nullish(),
			blocked_count: z.number().nullish(),
			untested_count: z.number().nullish(),
			retest_count: z.number().nullish(),
			failed_count: z.number().nullish(),
			created_by: z.number().nullish(),
			created_on: z.number().nullish(),
			updated_on: z.number().nullish(),
			refs: z.json().nullish(),
			url: z.string().nullish(),
			start_on: z.json().nullish(),
			due_on: z.json().nullish(),
			version: z.json().nullish(),
			dynamic_filters: z
				.looseObject({
					mode: z.string().nullish(),
					filters: z.record(z.string(), z.json()).nullish(),
				})
				.nullish(),
			custom_status1_count: z.number().nullish(),
			custom_status2_count: z.number().nullish(),
			custom_status3_count: z.number().nullish(),
			custom_status4_count: z.number().nullish(),
			custom_status5_count: z.number().nullish(),
			custom_status6_count: z.number().nullish(),
			custom_status7_count: z.number().nullish(),
			dataset_id: z.json().nullish(),
		}),
		(a) => ({
			path: `/index.php?/api/v2/get_run/${encodeURIComponent(a['run_id'])}`,
		}),
	),
	'runs.getRuns': operation(
		'Get runs',
		'read',
		z.strictObject({
			project_id: z.int().positive(),
			fields: z.string().optional(),
			created_after: z.int().optional(),
			created_before: z.int().optional(),
			created_by: z.int().optional(),
			include_plan_runs: z.boolean().optional(),
			is_completed: z.boolean().optional(),
			limit: z.int().optional(),
			offset: z.int().optional(),
			milestone_id: z.json().optional(),
			refs: z.string().optional(),
			suite_id: z.json().optional(),
			status_id: z.json().optional(),
			label_id: z.json().optional(),
			priority_id: z.json().optional(),
			assignedto_id: z.json().optional(),
			updated_after: z.int().optional(),
			updated_by: z.json().optional(),
		}),
		z.looseObject({
			offset: z.number().nullish(),
			limit: z.number().nullish(),
			size: z.number().nullish(),
			_links: z
				.looseObject({ next: z.string().nullish(), prev: z.json().nullish() })
				.nullish(),
			runs: z.array(
				z.looseObject({
					id: z.number(),
					name: z.string().nullish(),
					description: z.json().nullish(),
					suite_id: z.number().nullish(),
					project_id: z.number().nullish(),
					plan_id: z.json().nullish(),
					milestone_id: z.json().nullish(),
					assignedto_id: z.json().nullish(),
					include_all: z.boolean().nullish(),
					is_completed: z.boolean().nullish(),
					completed_on: z.json().nullish(),
					is_archived: z.boolean().nullish(),
					archived_on: z.json().nullish(),
					config: z.json().nullish(),
					config_ids: z.array(z.json()).nullish(),
					passed_count: z.number().nullish(),
					blocked_count: z.number().nullish(),
					untested_count: z.number().nullish(),
					retest_count: z.number().nullish(),
					failed_count: z.number().nullish(),
					created_by: z.number().nullish(),
					created_on: z.number().nullish(),
					updated_on: z.number().nullish(),
					refs: z.json().nullish(),
					url: z.string().nullish(),
					start_on: z.json().nullish(),
					due_on: z.json().nullish(),
					version: z.json().nullish(),
					dynamic_filters: z
						.looseObject({
							mode: z.string().nullish(),
							filters: z.record(z.string(), z.json()).nullish(),
						})
						.nullish(),
					custom_status1_count: z.number().nullish(),
					custom_status2_count: z.number().nullish(),
					custom_status3_count: z.number().nullish(),
					custom_status4_count: z.number().nullish(),
					custom_status5_count: z.number().nullish(),
					custom_status6_count: z.number().nullish(),
					custom_status7_count: z.number().nullish(),
					dataset_id: z.json().nullish(),
				}),
			),
		}),
		(a) => ({
			path: `/index.php?/api/v2/get_runs/${encodeURIComponent(a['project_id'])}`,
			query: {
				fields: a['fields'],
				created_after: a['created_after'],
				created_before: a['created_before'],
				created_by: a['created_by'],
				include_plan_runs: a['include_plan_runs'],
				is_completed: a['is_completed'],
				limit: a['limit'],
				offset: a['offset'],
				milestone_id: a['milestone_id'],
				refs: a['refs'],
				suite_id: a['suite_id'],
				status_id: a['status_id'],
				label_id: a['label_id'],
				priority_id: a['priority_id'],
				assignedto_id: a['assignedto_id'],
				updated_after: a['updated_after'],
				updated_by: a['updated_by'],
			},
		}),
	),
	'sections.getSection': operation(
		'Get section',
		'read',
		z.strictObject({ section_id: z.int().positive() }),
		z.looseObject({
			depth: z.number().nullish(),
			description: z.json().nullish(),
			display_order: z.number().nullish(),
			id: z.number(),
			name: z.string().nullish(),
			parent_id: z.json().nullish(),
			suite_id: z.number().nullish(),
		}),
		(a) => ({
			path: `/index.php?/api/v2/get_section/${encodeURIComponent(a['section_id'])}`,
		}),
	),
	'sections.getSections': operation(
		'Get sections',
		'read',
		z.strictObject({
			project_id: z.int().positive(),
			suite_id: z.int().optional(),
			limit: z.int().optional(),
			offset: z.int().optional(),
		}),
		z.looseObject({
			offset: z.number().nullish(),
			limit: z.number().nullish(),
			size: z.number().nullish(),
			_links: z
				.looseObject({ next: z.json().nullish(), prev: z.json().nullish() })
				.nullish(),
			sections: z.array(
				z.looseObject({
					depth: z.number().nullish(),
					display_order: z.number().nullish(),
					id: z.number(),
					name: z.string().nullish(),
					parent_id: z.json().nullish(),
					suite_id: z.number().nullish(),
				}),
			),
		}),
		(a) => ({
			path: `/index.php?/api/v2/get_sections/${encodeURIComponent(a['project_id'])}`,
			query: {
				suite_id: a['suite_id'],
				limit: a['limit'],
				offset: a['offset'],
			},
		}),
	),
	'sharedSteps.getSharedStep': operation(
		'Get shared step',
		'read',
		z.strictObject({
			shared_step_id: z.int().positive(),
			additional_info: z.string().optional(),
			content: z.string().optional(),
			expected: z.string().optional(),
			refs: z.string().optional(),
		}),
		z.looseObject({
			id: z.number(),
			title: z.string().nullish(),
			project_id: z.number().nullish(),
			created_by: z.number().nullish(),
			created_on: z.number().nullish(),
			updated_by: z.number().nullish(),
			updated_on: z.number().nullish(),
			custom_steps_separated: z
				.array(
					z.looseObject({
						content: z.string().nullish(),
						additional_info: z.json().nullish(),
						expected: z.string().nullish(),
						refs: z.string().nullish(),
					}),
				)
				.nullish(),
			case_ids: z.array(z.number()).nullish(),
		}),
		(a) => ({
			path: `/index.php?/api/v2/get_shared_step/${encodeURIComponent(a['shared_step_id'])}`,
			query: {
				additional_info: a['additional_info'],
				content: a['content'],
				expected: a['expected'],
				refs: a['refs'],
			},
		}),
	),
	'sharedSteps.getSharedStepHistory': operation(
		'Get shared step history',
		'read',
		z.strictObject({
			shared_step_id: z.int().positive(),
			id: z.int().optional(),
			user_id: z.int().optional(),
			timestamp: z.int().optional(),
			custom_steps_separated: z.json().optional(),
			limit: z.int().optional(),
			offset: z.int().optional(),
		}),
		z.looseObject({
			offset: z.number().nullish(),
			limit: z.number().nullish(),
			size: z.number().nullish(),
			_links: z
				.looseObject({ next: z.json().nullish(), prev: z.json().nullish() })
				.nullish(),
			step_history: z.array(
				z.looseObject({
					id: z.string(),
					timestamp: z.number().nullish(),
					user_id: z.string().nullish(),
					custom_steps_separated: z
						.array(
							z.looseObject({
								content: z.json().nullish(),
								additional_info: z.json().nullish(),
								expected: z.json().nullish(),
								refs: z.json().nullish(),
							}),
						)
						.nullish(),
					title: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			path: `/index.php?/api/v2/get_shared_step_history/${encodeURIComponent(a['shared_step_id'])}`,
			query: {
				id: a['id'],
				user_id: a['user_id'],
				timestamp: a['timestamp'],
				custom_steps_separated: a['custom_steps_separated'],
				limit: a['limit'],
				offset: a['offset'],
			},
		}),
	),
	'sharedSteps.getSharedSteps': operation(
		'Get shared steps',
		'read',
		z.strictObject({
			project_id: z.int().positive(),
			created_after: z.int().optional(),
			created_before: z.int().optional(),
			created_by: z.json().optional(),
			limit: z.int().optional(),
			offset: z.int().optional(),
			updated_after: z.int().optional(),
			updated_before: z.int().optional(),
			refs: z.string().optional(),
		}),
		z.looseObject({
			offset: z.number().nullish(),
			limit: z.number().nullish(),
			size: z.number().nullish(),
			_links: z
				.looseObject({ next: z.string().nullish(), prev: z.json().nullish() })
				.nullish(),
			shared_steps: z.array(
				z.looseObject({ id: z.number(), title: z.string().nullish() }),
			),
		}),
		(a) => ({
			path: `/index.php?/api/v2/get_shared_steps/${encodeURIComponent(a['project_id'])}`,
			query: {
				created_after: a['created_after'],
				created_before: a['created_before'],
				created_by: a['created_by'],
				limit: a['limit'],
				offset: a['offset'],
				updated_after: a['updated_after'],
				updated_before: a['updated_before'],
				refs: a['refs'],
			},
		}),
	),
	'statuses.getCaseStatuses': operation(
		'Get case statuses',
		'read',
		z.strictObject({
			case_status_id: z.int().optional(),
			name: z.string().optional(),
			abbreviation: z.string().optional(),
			is_default: z.boolean().optional(),
			is_approved: z.boolean().optional(),
		}),
		z.array(
			z.looseObject({
				case_status_id: z.number().nullish(),
				name: z.string(),
				abbreviation: z.json().nullish(),
				is_default: z.boolean().nullish(),
				is_approved: z.boolean().nullish(),
			}),
		),
		(a) => ({
			path: `/index.php?/api/v2/get_case_statuses`,
			query: {
				case_status_id: a['case_status_id'],
				name: a['name'],
				abbreviation: a['abbreviation'],
				is_default: a['is_default'],
				is_approved: a['is_approved'],
			},
		}),
	),
	'statuses.getStatuses': operation(
		'Get statuses',
		'read',
		z.strictObject({}),
		z.array(
			z.looseObject({
				color_bright: z.number().nullish(),
				color_dark: z.number().nullish(),
				color_medium: z.number().nullish(),
				id: z.number(),
				is_final: z.boolean().nullish(),
				is_system: z.boolean().nullish(),
				is_untested: z.boolean().nullish(),
				label: z.string().nullish(),
				name: z.string().nullish(),
			}),
		),
		(a) => ({ path: `/index.php?/api/v2/get_statuses` }),
	),
	'suites.getSuite': operation(
		'Get suite',
		'read',
		z.strictObject({ suite_id: z.int().positive() }),
		z.looseObject({
			completed_on: z.json().nullish(),
			description: z.string().nullish(),
			id: z.number(),
			is_baseline: z.boolean().nullish(),
			is_completed: z.boolean().nullish(),
			is_master: z.boolean().nullish(),
			name: z.string().nullish(),
			project_id: z.number().nullish(),
			url: z.string().nullish(),
		}),
		(a) => ({
			path: `/index.php?/api/v2/get_suite/${encodeURIComponent(a['suite_id'])}`,
		}),
	),
	'suites.getSuites': operation(
		'Get suites',
		'read',
		z.strictObject({
			project_id: z.int().positive(),
			limit: z.int().optional(),
			offset: z.int().optional(),
		}),
		z.looseObject({
			offset: z.number().nullish(),
			limit: z.number().nullish(),
			size: z.number().nullish(),
			_links: z
				.looseObject({ next: z.string().nullish(), prev: z.json().nullish() })
				.nullish(),
			suites: z.array(
				z.looseObject({
					completed_on: z.json().nullish(),
					description: z.string().nullish(),
					id: z.number(),
					is_baseline: z.boolean().nullish(),
					is_completed: z.boolean().nullish(),
					is_master: z.boolean().nullish(),
					name: z.string().nullish(),
					project_id: z.number().nullish(),
					url: z.string().nullish(),
				}),
			),
		}),
		(a) => ({
			path: `/index.php?/api/v2/get_suites/${encodeURIComponent(a['project_id'])}`,
			query: { limit: a['limit'], offset: a['offset'] },
		}),
	),
	'templates.getTemplates': operation(
		'Get templates',
		'read',
		z.strictObject({ project_id: z.int().positive() }),
		z.array(
			z.looseObject({
				id: z.number(),
				name: z.string().nullish(),
				i18n_custom_id: z.string().nullish(),
				is_default: z.boolean().nullish(),
			}),
		),
		(a) => ({
			path: `/index.php?/api/v2/get_templates/${encodeURIComponent(a['project_id'])}`,
		}),
	),
	'tests.getTest': operation(
		'Get test',
		'read',
		z.strictObject({
			test_id: z.int().positive(),
			with_data: z.string().optional(),
			assigned_to_id: z.json().optional(),
		}),
		z.looseObject({
			assignedto_id: z.number().nullish(),
			case_id: z.number().nullish(),
			custom_expected: z.string().nullish(),
			custom_preconds: z.string().nullish(),
			custom_steps_separated: z
				.array(
					z.looseObject({
						content: z.string().nullish(),
						expected: z.string().nullish(),
					}),
				)
				.nullish(),
			estimate: z.string().nullish(),
			estimate_forecast: z.json().nullish(),
			id: z.number(),
			priority_id: z.number().nullish(),
			run_id: z.number().nullish(),
			status_id: z.number().nullish(),
			title: z.string().nullish(),
			type_id: z.number().nullish(),
			labels: z
				.array(z.looseObject({ id: z.number(), title: z.string().nullish() }))
				.nullish(),
		}),
		(a) => ({
			path: `/index.php?/api/v2/get_test/${encodeURIComponent(a['test_id'])}`,
			query: { with_data: a['with_data'], assigned_to_id: a['assigned_to_id'] },
		}),
	),
	'tests.getTests': operation(
		'Get tests',
		'read',
		z.strictObject({
			run_id: z.int().positive(),
			status_id: z.json().optional(),
			limit: z.int().optional(),
			offset: z.int().optional(),
			label_id: z.json().optional(),
		}),
		z.looseObject({
			offset: z.number().nullish(),
			limit: z.number().nullish(),
			size: z.number().nullish(),
			_links: z
				.looseObject({ next: z.json().nullish(), prev: z.json().nullish() })
				.nullish(),
			tests: z.array(
				z.looseObject({ id: z.number(), title: z.string().nullish() }),
			),
		}),
		(a) => ({
			path: `/index.php?/api/v2/get_tests/${encodeURIComponent(a['run_id'])}`,
			query: {
				status_id: a['status_id'],
				limit: a['limit'],
				offset: a['offset'],
				label_id: a['label_id'],
			},
		}),
	),
	'users.getUser': operation(
		'Get user',
		'read',
		z.strictObject({ user_id: z.int().positive() }),
		z.looseObject({
			id: z.number(),
			email: z.string().nullish(),
			email_notifications: z.boolean().nullish(),
			is_active: z.boolean().nullish(),
			is_admin: z.boolean().nullish(),
			name: z.string().nullish(),
			role_id: z.number().nullish(),
			role: z.string().nullish(),
			group_ids: z.array(z.number()).nullish(),
			mfa_required: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/index.php?/api/v2/get_user/${encodeURIComponent(a['user_id'])}`,
		}),
	),
	'users.getCurrentUser': operation(
		'Get current user',
		'read',
		z.strictObject({}),
		z.looseObject({
			id: z.number(),
			email: z.string().nullish(),
			is_active: z.boolean().nullish(),
			name: z.string().nullish(),
			role_id: z.number().nullish(),
			role: z.string().nullish(),
		}),
		(a) => ({ path: `/index.php?/api/v2/get_current_user` }),
	),
	'users.getUserByEmail': operation(
		'Get user by email',
		'read',
		z.strictObject({ email: z.string() }),
		z.looseObject({
			id: z.number(),
			name: z.string().nullish(),
			description: z.string().nullish(),
		}),
		(a) => ({
			path: `/index.php?/api/v2/get_user_by_email`,
			query: { email: a['email'] },
		}),
	),
	'users.getUsers': operation(
		'Get users',
		'read',
		z.strictObject({ project_id: z.int() }),
		z.array(z.looseObject({ id: z.number(), name: z.string().nullish() })),
		(a) => ({
			path: `/index.php?/api/v2/get_users`,
			query: { project_id: a['project_id'] },
		}),
	),
	'variables.getVariables': operation(
		'Get variables',
		'read',
		z.strictObject({
			project_id: z.int().positive(),
			limit: z.int().optional(),
			offset: z.int().optional(),
		}),
		z.looseObject({
			offset: z.number().nullish(),
			limit: z.number().nullish(),
			size: z.number().nullish(),
			_links: z
				.looseObject({ next: z.json().nullish(), prev: z.json().nullish() })
				.nullish(),
			variables: z.array(
				z.looseObject({ id: z.number(), name: z.string().nullish() }),
			),
		}),
		(a) => ({
			path: `/index.php?/api/v2/get_variables/${encodeURIComponent(a['project_id'])}`,
			query: { limit: a['limit'], offset: a['offset'] },
		}),
	),
	'caseFields.addCaseField': operation(
		'Add case field',
		'write',
		z.strictObject({
			body: z.looseObject({
				type: z.string(),
				name: z.string(),
				label: z.string(),
				description: z.string().optional(),
				include_all: z.boolean().optional(),
				template_ids: z.array(z.json()).optional(),
				configs: z.json(),
			}),
		}),
		z.looseObject({
			id: z.number(),
			name: z.string().nullish(),
			system_name: z.string().nullish(),
			entity_id: z.number().nullish(),
			label: z.string().nullish(),
			description: z.string().nullish(),
			type_id: z.number().nullish(),
			location_id: z.number().nullish(),
			display_order: z.number().nullish(),
			configs: z.string().nullish(),
			is_multi: z.number().nullish(),
			is_active: z.number().nullish(),
			status_id: z.number().nullish(),
			is_system: z.number().nullish(),
			include_all: z.number().nullish(),
			template_ids: z.array(z.json()).nullish(),
		}),
		(a) => ({
			path: `/index.php?/api/v2/add_case_field`,
			method: 'POST',
			body: a.body,
		}),
	),
	'cases.addCases': operation(
		'Add cases',
		'write',
		z.strictObject({
			section_id: z.int().positive(),
			body: z.looseObject({
				cases: z.array(z.json()),
				title: z.string(),
				template_id: z.int().optional(),
				type_id: z.int().optional(),
				priority_id: z.int().optional(),
				estimate: z.json().optional(),
				milestone_id: z.int().optional(),
				refs: z.string().optional(),
				labels: z.array(z.int()).optional(),
				is_legacy: z.boolean().optional(),
			}),
		}),
		z.array(
			z.looseObject({
				id: z.number(),
				title: z.string().nullish(),
				section_id: z.number().nullish(),
				template_id: z.number().nullish(),
				type_id: z.number().nullish(),
				priority_id: z.number().nullish(),
				milestone_id: z.json().nullish(),
				refs: z.string().nullish(),
				created_by: z.number().nullish(),
				created_on: z.number().nullish(),
			}),
		),
		(a) => ({
			path: `/index.php?/api/v2/add_cases/${encodeURIComponent(a['section_id'])}`,
			method: 'POST',
			body: a.body,
		}),
	),
	'cases.copyCasesToSection': operation(
		'Copy cases to section',
		'write',
		z.strictObject({
			section_id: z.int().positive(),
			body: z.looseObject({ case_ids: z.array(z.int()).optional() }),
		}),
		z.looseObject({
			id: z.number(),
			name: z.string().nullish(),
			title: z.string().nullish(),
			description: z.string().nullish(),
			status_id: z.number().nullish(),
			is_completed: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/index.php?/api/v2/copy_cases_to_section/${encodeURIComponent(a['section_id'])}`,
			method: 'POST',
			body: a.body,
		}),
	),
	'cases.updateCase': operation(
		'Update case',
		'write',
		z.strictObject({
			case_id: z.int().positive(),
			body: z.looseObject({
				section_id: z.int().optional(),
				title: z.string().optional(),
				template_id: z.int().optional(),
				type_id: z.int().optional(),
				priority_id: z.int().optional(),
				estimate: z.json().optional(),
				milestone_id: z.int().optional(),
				refs: z.string().optional(),
				labels: z.array(z.int()).optional(),
				is_legacy: z.boolean().optional(),
			}),
		}),
		z.looseObject({
			id: z.number(),
			name: z.string().nullish(),
			title: z.string().nullish(),
			description: z.string().nullish(),
			status_id: z.number().nullish(),
			is_completed: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/index.php?/api/v2/update_case/${encodeURIComponent(a['case_id'])}`,
			method: 'POST',
			body: a.body,
		}),
	),
	'cases.updateCases': operation(
		'Update cases',
		'write',
		z.strictObject({
			suite_id: z.int().positive(),
			body: z.looseObject({
				case_ids: z.array(z.int()),
				section_id: z.int().optional(),
				title: z.string().optional(),
				template_id: z.int().optional(),
				type_id: z.int().optional(),
				priority_id: z.int().optional(),
				estimate: z.json().optional(),
				milestone_id: z.int().optional(),
				refs: z.string().optional(),
				labels: z.array(z.int()).optional(),
			}),
		}),
		z.array(z.looseObject({ id: z.number(), status_id: z.number().nullish() })),
		(a) => ({
			path: `/index.php?/api/v2/update_cases/${encodeURIComponent(a['suite_id'])}`,
			method: 'POST',
			body: a.body,
		}),
	),
	'cases.moveCasesToSection': operation(
		'Move cases to section',
		'destructive',
		z.strictObject({
			section_id: z.int().positive(),
			body: z.looseObject({ suite_id: z.int(), case_ids: z.array(z.int()) }),
		}),
		z.looseObject({
			id: z.number(),
			name: z.string().nullish(),
			title: z.string().nullish(),
			description: z.string().nullish(),
			status_id: z.number().nullish(),
			is_completed: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/index.php?/api/v2/move_cases_to_section/${encodeURIComponent(a['section_id'])}`,
			method: 'POST',
			body: a.body,
		}),
	),
	'configurations.addConfigGroup': operation(
		'Add config group',
		'write',
		z.strictObject({
			project_id: z.int().positive(),
			body: z.looseObject({ name: z.string() }),
		}),
		z.looseObject({
			id: z.number(),
			name: z.string().nullish(),
			title: z.string().nullish(),
			description: z.string().nullish(),
			status_id: z.number().nullish(),
			is_completed: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/index.php?/api/v2/add_config_group/${encodeURIComponent(a['project_id'])}`,
			method: 'POST',
			body: a.body,
		}),
	),
	'configurations.addConfig': operation(
		'Add config',
		'write',
		z.strictObject({
			config_group_id: z.int().positive(),
			body: z.looseObject({ name: z.string() }),
		}),
		z.looseObject({
			id: z.number(),
			name: z.string().nullish(),
			title: z.string().nullish(),
			description: z.string().nullish(),
			status_id: z.number().nullish(),
			is_completed: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/index.php?/api/v2/add_config/${encodeURIComponent(a['config_group_id'])}`,
			method: 'POST',
			body: a.body,
		}),
	),
	'configurations.updateConfigGroup': operation(
		'Update config group',
		'write',
		z.strictObject({
			config_group_id: z.int().positive(),
			body: z.looseObject({ name: z.string().optional() }),
		}),
		z.looseObject({
			id: z.number(),
			name: z.string().nullish(),
			title: z.string().nullish(),
			description: z.string().nullish(),
			status_id: z.number().nullish(),
			is_completed: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/index.php?/api/v2/update_config_group/${encodeURIComponent(a['config_group_id'])}`,
			method: 'POST',
			body: a.body,
		}),
	),
	'configurations.updateConfig': operation(
		'Update config',
		'write',
		z.strictObject({
			config_id: z.int().positive(),
			body: z.looseObject({ name: z.string().optional() }),
		}),
		z.looseObject({
			id: z.number(),
			name: z.string().nullish(),
			title: z.string().nullish(),
			description: z.string().nullish(),
			status_id: z.number().nullish(),
			is_completed: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/index.php?/api/v2/update_config/${encodeURIComponent(a['config_id'])}`,
			method: 'POST',
			body: a.body,
		}),
	),
	'datasets.addDataset': operation(
		'Add dataset',
		'write',
		z.strictObject({
			project_id: z.int().positive(),
			body: z.looseObject({
				name: z.string(),
				variables: z.record(z.string(), z.json()).optional(),
			}),
		}),
		z.looseObject({
			id: z.number(),
			name: z.string().nullish(),
			variables: z
				.array(
					z.looseObject({
						id: z.number(),
						name: z.string().nullish(),
						value: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
		(a) => ({
			path: `/index.php?/api/v2/add_dataset/${encodeURIComponent(a['project_id'])}`,
			method: 'POST',
			body: a.body,
		}),
	),
	'datasets.updateDataset': operation(
		'Update dataset',
		'write',
		z.strictObject({
			dataset_id: z.int().positive(),
			body: z.looseObject({
				name: z.string().optional(),
				variables: z.record(z.string(), z.json()).optional(),
			}),
		}),
		z.looseObject({
			id: z.number(),
			name: z.string().nullish(),
			title: z.string().nullish(),
			description: z.string().nullish(),
			status_id: z.number().nullish(),
			is_completed: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/index.php?/api/v2/update_dataset/${encodeURIComponent(a['dataset_id'])}`,
			method: 'POST',
			body: a.body,
		}),
	),
	'groups.addGroup': operation(
		'Add group',
		'write',
		z.strictObject({
			body: z.looseObject({
				name: z.string().optional(),
				user_ids: z.array(z.number()).optional(),
			}),
		}),
		z.looseObject({
			id: z.number(),
			name: z.string().nullish(),
			title: z.string().nullish(),
			description: z.string().nullish(),
			status_id: z.number().nullish(),
			is_completed: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/index.php?/api/v2/add_group`,
			method: 'POST',
			body: a.body,
		}),
	),
	'groups.updateGroup': operation(
		'Update group',
		'write',
		z.strictObject({
			group_id: z.int().positive(),
			body: z.looseObject({
				name: z.string().optional(),
				user_ids: z.array(z.int()).optional(),
			}),
		}),
		z.looseObject({
			id: z.number(),
			name: z.string().nullish(),
			title: z.string().nullish(),
			description: z.string().nullish(),
			status_id: z.number().nullish(),
			is_completed: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/index.php?/api/v2/update_group/${encodeURIComponent(a['group_id'])}`,
			method: 'POST',
			body: a.body,
		}),
	),
	'milestones.addMilestone': operation(
		'Add milestone',
		'write',
		z.strictObject({
			project_id: z.int().positive(),
			body: z.looseObject({
				name: z.string(),
				description: z.string().optional(),
				due_on: z.int().optional(),
				parent_id: z.int().optional(),
				refs: z.string().optional(),
				start_on: z.int().optional(),
			}),
		}),
		z.looseObject({
			id: z.number(),
			name: z.string().nullish(),
			title: z.string().nullish(),
			description: z.string().nullish(),
			status_id: z.number().nullish(),
			is_completed: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/index.php?/api/v2/add_milestone/${encodeURIComponent(a['project_id'])}`,
			method: 'POST',
			body: a.body,
		}),
	),
	'milestones.updateMilestone': operation(
		'Update milestone',
		'write',
		z.strictObject({
			milestone_id: z.int().positive(),
			body: z.looseObject({
				is_completed: z.boolean().optional(),
				is_started: z.boolean().optional(),
				parent_id: z.int().optional(),
				start_on: z.int().optional(),
			}),
		}),
		z.looseObject({
			id: z.number(),
			name: z.string().nullish(),
			title: z.string().nullish(),
			description: z.string().nullish(),
			status_id: z.number().nullish(),
			is_completed: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/index.php?/api/v2/update_milestone/${encodeURIComponent(a['milestone_id'])}`,
			method: 'POST',
			body: a.body,
		}),
	),
	'plans.addPlan': operation(
		'Add plan',
		'write',
		z.strictObject({
			project_id: z.int().positive(),
			body: z.looseObject({
				name: z.string(),
				description: z.string().optional(),
				milestone_id: z.int().optional(),
				start_on: z.int().optional(),
				due_on: z.int().optional(),
				entries: z.array(z.json()).optional(),
			}),
		}),
		z.looseObject({
			id: z.number(),
			name: z.string().nullish(),
			title: z.string().nullish(),
			description: z.string().nullish(),
			status_id: z.number().nullish(),
			is_completed: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/index.php?/api/v2/add_plan/${encodeURIComponent(a['project_id'])}`,
			method: 'POST',
			body: a.body,
		}),
	),
	'plans.addPlanEntry': operation(
		'Add plan entry',
		'write',
		z.strictObject({
			plan_id: z.int().positive(),
			body: z.looseObject({
				dynamic_filters: z.json().optional(),
				suite_id: z.int().optional(),
				name: z.string().optional(),
				description: z.string().optional(),
				assignedto_id: z.int().optional(),
				start_on: z.int().optional(),
				due_on: z.int().optional(),
				include_all: z.boolean().optional(),
				case_ids: z.array(z.json()).optional(),
				config_ids: z.array(z.json()).optional(),
				refs: z.string().optional(),
				runs: z.array(z.json()).optional(),
			}),
		}),
		z.looseObject({
			id: z.number(),
			name: z.string().nullish(),
			title: z.string().nullish(),
			description: z.string().nullish(),
			status_id: z.number().nullish(),
			is_completed: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/index.php?/api/v2/add_plan_entry/${encodeURIComponent(a['plan_id'])}`,
			method: 'POST',
			body: a.body,
		}),
	),
	'plans.addRunToPlanEntry': operation(
		'Add run to plan entry',
		'write',
		z.strictObject({
			plan_id: z.int().positive(),
			entry_id: segment,
			body: z.looseObject({
				dynamic_filters: z.json().optional(),
				config_ids: z.array(z.json()),
				description: z.string().optional(),
				assignedto_id: z.int().optional(),
				start_on: z.int().optional(),
				due_on: z.int().optional(),
				include_all: z.boolean().optional(),
				case_ids: z.array(z.json()).optional(),
				refs: z.string().optional(),
				suite_id: z.number().optional(),
				name: z.string().optional(),
			}),
		}),
		z.looseObject({
			id: z.number(),
			name: z.string().nullish(),
			title: z.string().nullish(),
			description: z.string().nullish(),
			status_id: z.number().nullish(),
			is_completed: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/index.php?/api/v2/add_run_to_plan_entry/${encodeURIComponent(a['plan_id'])}/${encodeURIComponent(a['entry_id'])}`,
			method: 'POST',
			body: a.body,
		}),
	),
	'plans.updatePlan': operation(
		'Update plan',
		'write',
		z.strictObject({
			plan_id: z.int().positive(),
			body: z.looseObject({
				name: z.string().optional(),
				description: z.string().optional(),
				milestone_id: z.int().optional(),
			}),
		}),
		z.looseObject({
			id: z.number(),
			name: z.string().nullish(),
			title: z.string().nullish(),
			description: z.string().nullish(),
			status_id: z.number().nullish(),
			is_completed: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/index.php?/api/v2/update_plan/${encodeURIComponent(a['plan_id'])}`,
			method: 'POST',
			body: a.body,
		}),
	),
	'plans.updatePlanEntry': operation(
		'Update plan entry',
		'write',
		z.strictObject({
			plan_id: z.int().positive(),
			entry_id: segment,
			body: z.looseObject({
				dynamic_filters: z.json().optional(),
				name: z.string(),
				description: z.string().optional(),
				assignedto_id: z.int().optional(),
				start_on: z.int().optional(),
				due_on: z.int().optional(),
				include_all: z.boolean().optional(),
				case_ids: z.array(z.json()).optional(),
				refs: z.string().optional(),
			}),
		}),
		z.looseObject({
			id: z.number(),
			name: z.string().nullish(),
			title: z.string().nullish(),
			description: z.string().nullish(),
			status_id: z.number().nullish(),
			is_completed: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/index.php?/api/v2/update_plan_entry/${encodeURIComponent(a['plan_id'])}/${encodeURIComponent(a['entry_id'])}`,
			method: 'POST',
			body: a.body,
		}),
	),
	'plans.updateRunInPlanEntry': operation(
		'Update run in plan entry',
		'write',
		z.strictObject({
			run_id: z.int().positive(),
			body: z.looseObject({
				dynamic_filters: z.json().optional(),
				description: z.string().optional(),
				assignedto_id: z.int().optional(),
				start_on: z.int().optional(),
				due_on: z.int().optional(),
				include_all: z.boolean().optional(),
				case_ids: z.array(z.json()).optional(),
				refs: z.string().optional(),
			}),
		}),
		z.looseObject({
			id: z.number(),
			name: z.string().nullish(),
			title: z.string().nullish(),
			description: z.string().nullish(),
			status_id: z.number().nullish(),
			is_completed: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/index.php?/api/v2/update_run_in_plan_entry/${encodeURIComponent(a['run_id'])}`,
			method: 'POST',
			body: a.body,
		}),
	),
	'plans.closePlan': operation(
		'Close plan',
		'destructive',
		z.strictObject({ plan_id: z.int().positive() }),
		z.looseObject({
			id: z.number(),
			name: z.string().nullish(),
			title: z.string().nullish(),
			description: z.string().nullish(),
			status_id: z.number().nullish(),
			is_completed: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/index.php?/api/v2/close_plan/${encodeURIComponent(a['plan_id'])}`,
			method: 'POST',
		}),
	),
	'plans.rerunPlan': operation(
		'Rerun plan',
		'destructive',
		z.strictObject({
			plan_id: z.int().positive(),
			body: z.looseObject({
				name: z.string().optional(),
				milestone_id: z.int().optional(),
				status_ids: z.array(z.json()).optional(),
				copy_assignees: z.boolean().optional(),
				copy_ai_priority: z.boolean().optional(),
			}),
		}),
		z.looseObject({
			id: z.number(),
			name: z.string().nullish(),
			title: z.string().nullish(),
			description: z.string().nullish(),
			status_id: z.number().nullish(),
			is_completed: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/index.php?/api/v2/rerun_plan/${encodeURIComponent(a['plan_id'])}`,
			method: 'POST',
			body: a.body,
		}),
	),
	'projects.addProject': operation(
		'Add project',
		'write',
		z.strictObject({
			body: z.looseObject({
				name: z.string(),
				announcement: z.string().optional(),
				show_announcement: z.boolean().optional(),
				suite_mode: z.int().optional(),
			}),
		}),
		z.looseObject({
			id: z.number(),
			name: z.string().nullish(),
			title: z.string().nullish(),
			description: z.string().nullish(),
			status_id: z.number().nullish(),
			is_completed: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/index.php?/api/v2/add_project`,
			method: 'POST',
			body: a.body,
		}),
	),
	'projects.updateProject': operation(
		'Update project',
		'destructive',
		z.strictObject({
			project_id: z.int().positive(),
			body: z.looseObject({
				name: z.string(),
				announcement: z.string().optional(),
				show_announcement: z.boolean().optional(),
				suite_mode: z.int().optional(),
			}),
		}),
		z.looseObject({
			id: z.number(),
			name: z.string().nullish(),
			title: z.string().nullish(),
			description: z.string().nullish(),
			status_id: z.number().nullish(),
			is_completed: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/index.php?/api/v2/update_project/${encodeURIComponent(a['project_id'])}`,
			method: 'POST',
			body: a.body,
		}),
	),
	'reportsAndCrossProjectReports.runReport': operation(
		'Run report',
		'destructive',
		z.strictObject({ report_template_id: z.int().positive() }),
		z
			.looseObject({
				report_url: z.string().nullish(),
				report_html: z.string().nullish(),
				report_pdf: z.string().nullish(),
			})
			.refine((v) =>
				Object.keys(v).some((k) =>
					['report_url', 'report_html', 'report_pdf'].includes(k),
				),
			),
		(a) => ({
			path: `/index.php?/api/v2/run_report/${encodeURIComponent(a['report_template_id'])}`,
		}),
	),
	'reportsAndCrossProjectReports.runCrossProjectReport': operation(
		'Run cross project report',
		'destructive',
		z.strictObject({ report_template_id: z.int().positive() }),
		z
			.looseObject({
				report_url: z.string().nullish(),
				report_html: z.string().nullish(),
				report_pdf: z.string().nullish(),
			})
			.refine((v) =>
				Object.keys(v).some((k) =>
					['report_url', 'report_html', 'report_pdf'].includes(k),
				),
			),
		(a) => ({
			path: `/index.php?/api/v2/run_cross_project_report/${encodeURIComponent(a['report_template_id'])}`,
		}),
	),
	'results.addResult': operation(
		'Add result',
		'destructive',
		z.strictObject({
			test_id: z.int().positive(),
			body: z.looseObject({
				status_id: z.int().optional(),
				comment: z.string().optional(),
				version: z.string().optional(),
				elapsed: z.json().optional(),
				defects: z.string().optional(),
				assignedto_id: z.int().optional(),
				custom_step_results: z
					.array(
						z.strictObject({
							content: z.string().optional(),
							expected: z.string().optional(),
							actual: z.string().optional(),
							status_id: z.number().optional(),
						}),
					)
					.optional(),
			}),
		}),
		z.looseObject({
			id: z.number(),
			name: z.string().nullish(),
			title: z.string().nullish(),
			description: z.string().nullish(),
			status_id: z.number().nullish(),
			is_completed: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/index.php?/api/v2/add_result/${encodeURIComponent(a['test_id'])}`,
			method: 'POST',
			body: a.body,
		}),
	),
	'results.addResultForCase': operation(
		'Add result for case',
		'destructive',
		z.strictObject({
			run_id: z.int().positive(),
			case_id: z.int().positive(),
			body: z.looseObject({
				status_id: z.number().optional(),
				comment: z.string().optional(),
				elapsed: z.string().optional(),
				version: z.string().optional(),
				defects: z.string().optional(),
				assignedto_id: z.number().optional(),
			}),
		}),
		z.looseObject({
			id: z.number(),
			name: z.string().nullish(),
			title: z.string().nullish(),
			description: z.string().nullish(),
			status_id: z.number().nullish(),
			is_completed: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/index.php?/api/v2/add_result_for_case/${encodeURIComponent(a['run_id'])}/${encodeURIComponent(a['case_id'])}`,
			method: 'POST',
			body: a.body,
		}),
	),
	'results.addResults': operation(
		'Add results',
		'destructive',
		z.strictObject({
			run_id: z.int().positive(),
			body: z.looseObject({
				results: z
					.array(
						z.strictObject({
							test_id: z.number().optional(),
							status_id: z.number().optional(),
							comment: z.string().optional(),
							defects: z.string().optional(),
						}),
					)
					.optional(),
			}),
		}),
		z.array(z.looseObject({ id: z.number(), status_id: z.number().nullish() })),
		(a) => ({
			path: `/index.php?/api/v2/add_results/${encodeURIComponent(a['run_id'])}`,
			method: 'POST',
			body: a.body,
		}),
	),
	'results.addResultsForCases': operation(
		'Add results for cases',
		'destructive',
		z.strictObject({
			run_id: z.int().positive(),
			body: z.looseObject({
				results: z
					.array(
						z.strictObject({
							case_id: z.number().optional(),
							status_id: z.number().optional(),
							comment: z.string().optional(),
							defects: z.string().optional(),
						}),
					)
					.optional(),
			}),
		}),
		z.array(
			z.looseObject({
				assignedto_id: z.number().nullish(),
				comment: z.string().nullish(),
				created_by: z.number().nullish(),
				created_on: z.number().nullish(),
				custom_step_results: z.array(z.json()).nullish(),
				defects: z.string().nullish(),
				elapsed: z.string().nullish(),
				id: z.number(),
				status_id: z.number().nullish(),
				test_id: z.number().nullish(),
				version: z.string().nullish(),
			}),
		),
		(a) => ({
			path: `/index.php?/api/v2/add_results_for_cases/${encodeURIComponent(a['run_id'])}`,
			method: 'POST',
			body: a.body,
		}),
	),
	'results.editResult': operation(
		'Edit result',
		'destructive',
		z.strictObject({
			result_id: z.int().positive(),
			body: z.looseObject({
				status_id: z.boolean().optional(),
				comment: z.string().optional(),
				version: z.string().optional(),
				elapsed: z.json().optional(),
				defects: z.string().optional(),
				assignedto_id: z.int().optional(),
				custom_step_results: z
					.array(
						z.strictObject({
							content: z.string().optional(),
							expected: z.string().optional(),
							actual: z.string().optional(),
							status_id: z.number().optional(),
						}),
					)
					.optional(),
			}),
		}),
		z.looseObject({
			id: z.number(),
			name: z.string().nullish(),
			title: z.string().nullish(),
			description: z.string().nullish(),
			status_id: z.number().nullish(),
			is_completed: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/index.php?/api/v2/edit_result/${encodeURIComponent(a['result_id'])}`,
			method: 'POST',
			body: a.body,
		}),
	),
	'results.updateResults': operation(
		'Update results',
		'destructive',
		z.strictObject({
			body: z.looseObject({
				result: z.array(z.json()),
				result_id: z.int(),
				status_id: z.int().optional(),
				comment: z.string().optional(),
				elapsed: z.json().optional(),
				version: z.string().optional(),
				defects: z.string().optional(),
				assignedto_id: z.int().optional(),
				results: z
					.array(
						z.strictObject({
							result_id: z.number().optional(),
							status_id: z.number().optional(),
							comment: z.string().optional(),
						}),
					)
					.optional(),
			}),
		}),
		z
			.looseObject({
				updated: z
					.array(
						z.looseObject({
							result_id: z.number().nullish(),
							success: z.literal(true),
						}),
					)
					.nullish(),
				failed: z
					.array(
						z.looseObject({
							result_id: z.number().nullish(),
							error: z.string().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((v) =>
				Object.keys(v).some((k) => ['updated', 'failed'].includes(k)),
			),
		(a) => ({
			path: `/index.php?/api/v2/update_results`,
			method: 'POST',
			body: a.body,
		}),
	),
	'runs.addRun': operation(
		'Add run',
		'write',
		z.strictObject({
			project_id: z.int().positive(),
			body: z.looseObject({
				dynamic_filters: z.json().optional(),
				suite_id: z.int().optional(),
				name: z.string().optional(),
				description: z.string().optional(),
				milestone_id: z.int().optional(),
				assignedto_id: z.int().optional(),
				include_all: z.boolean().optional(),
				case_ids: z.array(z.json()).optional(),
				refs: z.string().optional(),
				start_on: z.int().optional(),
				due_on: z.int().optional(),
				version: z.string().optional(),
			}),
		}),
		z.looseObject({
			id: z.number(),
			name: z.string().nullish(),
			title: z.string().nullish(),
			description: z.string().nullish(),
			status_id: z.number().nullish(),
			is_completed: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/index.php?/api/v2/add_run/${encodeURIComponent(a['project_id'])}`,
			method: 'POST',
			body: a.body,
		}),
	),
	'runs.updateRun': operation(
		'Update run',
		'write',
		z.strictObject({
			run_id: z.int().positive(),
			body: z.looseObject({
				description: z.string().optional(),
				include_all: z.boolean().optional(),
				case_ids: z.array(z.number()).optional(),
			}),
		}),
		z.looseObject({
			id: z.number(),
			name: z.string().nullish(),
			title: z.string().nullish(),
			description: z.string().nullish(),
			status_id: z.number().nullish(),
			is_completed: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/index.php?/api/v2/update_run/${encodeURIComponent(a['run_id'])}`,
			method: 'POST',
			body: a.body,
		}),
	),
	'runs.addCasesToRun': operation(
		'Add cases to run',
		'write',
		z.strictObject({
			run_id: z.int().positive(),
			body: z.looseObject({ case_ids: z.array(z.json()) }),
		}),
		z.looseObject({
			id: z.number(),
			name: z.string().nullish(),
			title: z.string().nullish(),
			description: z.string().nullish(),
			status_id: z.number().nullish(),
			is_completed: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/index.php?/api/v2/add_cases_to_run/${encodeURIComponent(a['run_id'])}`,
			method: 'POST',
			body: a.body,
		}),
	),
	'runs.rerunRun': operation(
		'Rerun run',
		'destructive',
		z.strictObject({
			run_id: z.int().positive(),
			body: z.looseObject({
				name: z.string().optional(),
				milestone_id: z.int().optional(),
				status_ids: z.array(z.json()).optional(),
				copy_assignees: z.boolean().optional(),
				copy_ai_priority: z.boolean(),
			}),
		}),
		z.looseObject({
			id: z.number(),
			name: z.string().nullish(),
			title: z.string().nullish(),
			description: z.string().nullish(),
			status_id: z.number().nullish(),
			is_completed: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/index.php?/api/v2/rerun_run/${encodeURIComponent(a['run_id'])}`,
			method: 'POST',
			body: a.body,
		}),
	),
	'runs.closeRun': operation(
		'Close run',
		'destructive',
		z.strictObject({ run_id: z.int().positive() }),
		z.looseObject({
			id: z.number(),
			name: z.string().nullish(),
			title: z.string().nullish(),
			description: z.string().nullish(),
			status_id: z.number().nullish(),
			is_completed: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/index.php?/api/v2/close_run/${encodeURIComponent(a['run_id'])}`,
			method: 'POST',
		}),
	),
	'sections.addSection': operation(
		'Add section',
		'write',
		z.strictObject({
			project_id: z.int().positive(),
			body: z.looseObject({
				description: z.string().optional(),
				suite_id: z.int().optional(),
				parent_id: z.int().optional(),
				name: z.string(),
			}),
		}),
		z.looseObject({
			id: z.number(),
			name: z.string().nullish(),
			title: z.string().nullish(),
			description: z.string().nullish(),
			status_id: z.number().nullish(),
			is_completed: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/index.php?/api/v2/add_section/${encodeURIComponent(a['project_id'])}`,
			method: 'POST',
			body: a.body,
		}),
	),
	'sections.moveSection': operation(
		'Move section',
		'destructive',
		z.strictObject({
			section_id: z.int().positive(),
			body: z.looseObject({
				parent_id: z.int().optional(),
				after_id: z.int().optional(),
			}),
		}),
		z.looseObject({
			id: z.number(),
			name: z.string().nullish(),
			title: z.string().nullish(),
			description: z.string().nullish(),
			status_id: z.number().nullish(),
			is_completed: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/index.php?/api/v2/move_section/${encodeURIComponent(a['section_id'])}`,
			method: 'POST',
			body: a.body,
		}),
	),
	'sections.updateSection': operation(
		'Update section',
		'write',
		z.strictObject({
			section_id: z.int().positive(),
			body: z.looseObject({
				description: z.string().optional(),
				name: z.string().optional(),
			}),
		}),
		z.looseObject({
			id: z.number(),
			name: z.string().nullish(),
			title: z.string().nullish(),
			description: z.string().nullish(),
			status_id: z.number().nullish(),
			is_completed: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/index.php?/api/v2/update_section/${encodeURIComponent(a['section_id'])}`,
			method: 'POST',
			body: a.body,
		}),
	),
	'sharedSteps.addSharedStep': operation(
		'Add shared step',
		'write',
		z.strictObject({
			project_id: z.int().positive(),
			body: z.looseObject({
				custom_steps_separated: z.array(z.json()).optional(),
				title: z.string(),
				created_by: z.json().optional(),
				limit: z.int().optional(),
				offset: z.int().optional(),
				updated_after: z.int().optional(),
				updated_before: z.int().optional(),
				refs: z.string().optional(),
				additional_info: z.string().optional(),
				content: z.string().optional(),
				expected: z.string().optional(),
			}),
		}),
		z.looseObject({
			id: z.number(),
			name: z.string().nullish(),
			title: z.string().nullish(),
			description: z.string().nullish(),
			status_id: z.number().nullish(),
			is_completed: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/index.php?/api/v2/add_shared_step/${encodeURIComponent(a['project_id'])}`,
			method: 'POST',
			body: a.body,
		}),
	),
	'sharedSteps.updateSharedStep': operation(
		'Update shared step',
		'write',
		z.strictObject({
			shared_update_id: z.int().positive(),
			body: z.looseObject({
				custom_steps_separated: z.array(z.json()).optional(),
				title: z.string(),
				created_by: z.json().optional(),
				limit: z.int().optional(),
				offset: z.int().optional(),
				updated_after: z.int().optional(),
				updated_before: z.int().optional(),
				refs: z.string().optional(),
			}),
		}),
		z.looseObject({
			id: z.number(),
			title: z.string().nullish(),
			project_id: z.number().nullish(),
			created_by: z.number().nullish(),
			created_on: z.number().nullish(),
			updated_by: z.number().nullish(),
			updated_on: z.number().nullish(),
			custom_steps_separated: z
				.array(
					z.looseObject({
						content: z.string().nullish(),
						additional_info: z.json().nullish(),
						expected: z.string().nullish(),
						refs: z.string().nullish(),
					}),
				)
				.nullish(),
			case_ids: z.array(z.number()).nullish(),
		}),
		(a) => ({
			path: `/index.php?/api/v2/update_shared_step/${encodeURIComponent(a['shared_update_id'])}`,
			method: 'POST',
			body: a.body,
		}),
	),
	'suites.addSuite': operation(
		'Add suite',
		'write',
		z.strictObject({
			project_id: z.int().positive(),
			body: z.looseObject({
				name: z.string(),
				description: z.string().optional(),
			}),
		}),
		z.looseObject({
			id: z.number(),
			name: z.string().nullish(),
			title: z.string().nullish(),
			description: z.string().nullish(),
			status_id: z.number().nullish(),
			is_completed: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/index.php?/api/v2/add_suite/${encodeURIComponent(a['project_id'])}`,
			method: 'POST',
			body: a.body,
		}),
	),
	'suites.updateSuite': operation(
		'Update suite',
		'write',
		z.strictObject({
			suite_id: z.int().positive(),
			body: z.looseObject({
				name: z.string().optional(),
				description: z.string().optional(),
			}),
		}),
		z.looseObject({
			id: z.number(),
			name: z.string().nullish(),
			title: z.string().nullish(),
			description: z.string().nullish(),
			status_id: z.number().nullish(),
			is_completed: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/index.php?/api/v2/update_suite/${encodeURIComponent(a['suite_id'])}`,
			method: 'POST',
			body: a.body,
		}),
	),
	'tests.updateTest': operation(
		'Update test',
		'write',
		z.strictObject({
			test_id: z.int().positive(),
			body: z.looseObject({ labels: z.array(z.int()) }),
		}),
		z.looseObject({
			assignedto_id: z.number().nullish(),
			case_id: z.number().nullish(),
			custom_expected: z.string().nullish(),
			custom_preconds: z.string().nullish(),
			custom_steps_separated: z
				.array(
					z.looseObject({
						content: z.string().nullish(),
						expected: z.string().nullish(),
					}),
				)
				.nullish(),
			estimate: z.string().nullish(),
			estimate_forecast: z.json().nullish(),
			id: z.number(),
			priority_id: z.number().nullish(),
			run_id: z.number().nullish(),
			status_id: z.number().nullish(),
			title: z.string().nullish(),
			type_id: z.number().nullish(),
			labels: z
				.array(z.looseObject({ id: z.number(), title: z.string().nullish() }))
				.nullish(),
		}),
		(a) => ({
			path: `/index.php?/api/v2/update_test/${encodeURIComponent(a['test_id'])}`,
			method: 'POST',
			body: a.body,
		}),
	),
	'tests.updateTests': operation(
		'Update tests',
		'write',
		z.strictObject({
			body: z.looseObject({ test_id: z.int(), labels: z.array(z.int()) }),
		}),
		z
			.looseObject({
				test_ids: z.array(z.number()).nullish(),
				labels: z
					.array(z.looseObject({ id: z.number(), title: z.string().nullish() }))
					.nullish(),
			})
			.refine((v) =>
				Object.keys(v).some((k) => ['test_ids', 'labels'].includes(k)),
			),
		(a) => ({
			path: `/index.php?/api/v2/update_tests`,
			method: 'POST',
			body: a.body,
		}),
	),
	'users.addUser': operation(
		'Add user',
		'destructive',
		z.strictObject({
			body: z.looseObject({
				name: z.string().optional(),
				email: z.string().optional(),
				assigned_projects: z.array(z.json()).optional(),
				email_notifications: z.boolean().optional(),
				is_active: z.boolean().optional(),
				is_admin: z.boolean().optional(),
				group_ids: z.array(z.json()).optional(),
				mfa_required: z.boolean().optional(),
				role_id: z.int().optional(),
				sso_enabled: z.boolean().optional(),
			}),
		}),
		z.looseObject({
			id: z.number(),
			name: z.string().nullish(),
			title: z.string().nullish(),
			description: z.string().nullish(),
			status_id: z.number().nullish(),
			is_completed: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/index.php?/api/v2/add_user`,
			method: 'POST',
			body: a.body,
		}),
	),
	'users.updateUser': operation(
		'Update user',
		'destructive',
		z.strictObject({ body: z.looseObject({ user_id: z.int() }) }),
		z.looseObject({
			id: z.number(),
			name: z.string().nullish(),
			title: z.string().nullish(),
			description: z.string().nullish(),
			status_id: z.number().nullish(),
			is_completed: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/index.php?/api/v2/update_user/:user_id`,
			method: 'POST',
			body: a.body,
		}),
	),
	'variables.addVariable': operation(
		'Add variable',
		'write',
		z.strictObject({
			project_id: z.int().positive(),
			body: z.looseObject({ name: z.string() }),
		}),
		z.looseObject({ id: z.number(), name: z.string().nullish() }),
		(a) => ({
			path: `/index.php?/api/v2/add_variable/${encodeURIComponent(a['project_id'])}`,
			method: 'POST',
			body: a.body,
		}),
	),
	'variables.updateVariable': operation(
		'Update variable',
		'write',
		z.strictObject({
			variable_id: z.int().positive(),
			body: z.looseObject({ name: z.string().optional() }),
		}),
		z.looseObject({
			id: z.number(),
			name: z.string().nullish(),
			title: z.string().nullish(),
			description: z.string().nullish(),
			status_id: z.number().nullish(),
			is_completed: z.boolean().nullish(),
		}),
		(a) => ({
			path: `/index.php?/api/v2/update_variable/${encodeURIComponent(a['variable_id'])}`,
			method: 'POST',
			body: a.body,
		}),
	),
	'cases.addCase': operation(
		'Add case',
		'write',
		z.strictObject({
			section_id: z.int().positive(),
			body: z.looseObject({
				title: z.string(),
				template_id: z.int().optional(),
				type_id: z.int().optional(),
				priority_id: z.int().optional(),
				estimate: z.json().optional(),
				milestone_id: z.int().optional(),
				refs: z.string().optional(),
				version: z.string().optional(),
				labels: z.array(z.int()).optional(),
				is_legacy: z.boolean().optional(),
			}),
		}),
		z.looseObject({
			id: z.number(),
			title: z.string().nullish(),
			section_id: z.number().nullish(),
			template_id: z.number().nullish(),
			type_id: z.number().nullish(),
			priority_id: z.number().nullish(),
			milestone_id: z.json().nullish(),
			refs: z.json().nullish(),
			created_by: z.number().nullish(),
			created_on: z.number().nullish(),
		}),
		(a) => ({
			path: `/index.php?/api/v2/add_case/${encodeURIComponent(a['section_id'])}`,
			method: 'POST',
			body: a.body,
		}),
	),
};
export const testrailEndpoints = {
	projects: {
		getProjects: operations['projects.getProjects'].endpoint,
		getProject: operations['projects.getProject'].endpoint,
		addProject: operations['projects.addProject'].endpoint,
		updateProject: operations['projects.updateProject'].endpoint,
	},
	attachments: {
		getAttachmentsForCase:
			operations['attachments.getAttachmentsForCase'].endpoint,
		getAttachmentsForPlan:
			operations['attachments.getAttachmentsForPlan'].endpoint,
		getAttachmentsForPlanEntry:
			operations['attachments.getAttachmentsForPlanEntry'].endpoint,
		getAttachmentsForRun:
			operations['attachments.getAttachmentsForRun'].endpoint,
		getAttachmentsForTest:
			operations['attachments.getAttachmentsForTest'].endpoint,
	},
	bDDs: { getBddsCount: operations['bDDs.getBddsCount'].endpoint },
	caseFields: {
		getCaseFields: operations['caseFields.getCaseFields'].endpoint,
		addCaseField: operations['caseFields.addCaseField'].endpoint,
	},
	caseTypes: { getCaseTypes: operations['caseTypes.getCaseTypes'].endpoint },
	cases: {
		getCase: operations['cases.getCase'].endpoint,
		getCases: operations['cases.getCases'].endpoint,
		getCasesCount: operations['cases.getCasesCount'].endpoint,
		getHistoryForCase: operations['cases.getHistoryForCase'].endpoint,
		addCases: operations['cases.addCases'].endpoint,
		copyCasesToSection: operations['cases.copyCasesToSection'].endpoint,
		updateCase: operations['cases.updateCase'].endpoint,
		updateCases: operations['cases.updateCases'].endpoint,
		moveCasesToSection: operations['cases.moveCasesToSection'].endpoint,
		addCase: operations['cases.addCase'].endpoint,
	},
	configurations: {
		getConfigs: operations['configurations.getConfigs'].endpoint,
		addConfigGroup: operations['configurations.addConfigGroup'].endpoint,
		addConfig: operations['configurations.addConfig'].endpoint,
		updateConfigGroup: operations['configurations.updateConfigGroup'].endpoint,
		updateConfig: operations['configurations.updateConfig'].endpoint,
	},
	datasets: {
		getDataset: operations['datasets.getDataset'].endpoint,
		getDatasets: operations['datasets.getDatasets'].endpoint,
		addDataset: operations['datasets.addDataset'].endpoint,
		updateDataset: operations['datasets.updateDataset'].endpoint,
	},
	groups: {
		getGroup: operations['groups.getGroup'].endpoint,
		getGroups: operations['groups.getGroups'].endpoint,
		addGroup: operations['groups.addGroup'].endpoint,
		updateGroup: operations['groups.updateGroup'].endpoint,
	},
	labels: {
		getLabel: operations['labels.getLabel'].endpoint,
		getLabels: operations['labels.getLabels'].endpoint,
	},
	milestones: {
		getMilestone: operations['milestones.getMilestone'].endpoint,
		getMilestones: operations['milestones.getMilestones'].endpoint,
		addMilestone: operations['milestones.addMilestone'].endpoint,
		updateMilestone: operations['milestones.updateMilestone'].endpoint,
	},
	plans: {
		getPlan: operations['plans.getPlan'].endpoint,
		getPlans: operations['plans.getPlans'].endpoint,
		addPlan: operations['plans.addPlan'].endpoint,
		addPlanEntry: operations['plans.addPlanEntry'].endpoint,
		addRunToPlanEntry: operations['plans.addRunToPlanEntry'].endpoint,
		updatePlan: operations['plans.updatePlan'].endpoint,
		updatePlanEntry: operations['plans.updatePlanEntry'].endpoint,
		updateRunInPlanEntry: operations['plans.updateRunInPlanEntry'].endpoint,
		closePlan: operations['plans.closePlan'].endpoint,
		rerunPlan: operations['plans.rerunPlan'].endpoint,
	},
	priorities: {
		getPriorities: operations['priorities.getPriorities'].endpoint,
	},
	reportsAndCrossProjectReports: {
		getReports: operations['reportsAndCrossProjectReports.getReports'].endpoint,
		getCrossProjectReports:
			operations['reportsAndCrossProjectReports.getCrossProjectReports']
				.endpoint,
		runReport: operations['reportsAndCrossProjectReports.runReport'].endpoint,
		runCrossProjectReport:
			operations['reportsAndCrossProjectReports.runCrossProjectReport']
				.endpoint,
	},
	resultFields: {
		getResultFields: operations['resultFields.getResultFields'].endpoint,
	},
	results: {
		getResults: operations['results.getResults'].endpoint,
		getResultsForCase: operations['results.getResultsForCase'].endpoint,
		getResultsForRun: operations['results.getResultsForRun'].endpoint,
		getTestStatesForRun: operations['results.getTestStatesForRun'].endpoint,
		addResult: operations['results.addResult'].endpoint,
		addResultForCase: operations['results.addResultForCase'].endpoint,
		addResults: operations['results.addResults'].endpoint,
		addResultsForCases: operations['results.addResultsForCases'].endpoint,
		editResult: operations['results.editResult'].endpoint,
		updateResults: operations['results.updateResults'].endpoint,
	},
	roles: { getRoles: operations['roles.getRoles'].endpoint },
	runs: {
		getRun: operations['runs.getRun'].endpoint,
		getRuns: operations['runs.getRuns'].endpoint,
		addRun: operations['runs.addRun'].endpoint,
		updateRun: operations['runs.updateRun'].endpoint,
		addCasesToRun: operations['runs.addCasesToRun'].endpoint,
		rerunRun: operations['runs.rerunRun'].endpoint,
		closeRun: operations['runs.closeRun'].endpoint,
	},
	sections: {
		getSection: operations['sections.getSection'].endpoint,
		getSections: operations['sections.getSections'].endpoint,
		addSection: operations['sections.addSection'].endpoint,
		moveSection: operations['sections.moveSection'].endpoint,
		updateSection: operations['sections.updateSection'].endpoint,
	},
	sharedSteps: {
		getSharedStep: operations['sharedSteps.getSharedStep'].endpoint,
		getSharedStepHistory:
			operations['sharedSteps.getSharedStepHistory'].endpoint,
		getSharedSteps: operations['sharedSteps.getSharedSteps'].endpoint,
		addSharedStep: operations['sharedSteps.addSharedStep'].endpoint,
		updateSharedStep: operations['sharedSteps.updateSharedStep'].endpoint,
	},
	statuses: {
		getCaseStatuses: operations['statuses.getCaseStatuses'].endpoint,
		getStatuses: operations['statuses.getStatuses'].endpoint,
	},
	suites: {
		getSuite: operations['suites.getSuite'].endpoint,
		getSuites: operations['suites.getSuites'].endpoint,
		addSuite: operations['suites.addSuite'].endpoint,
		updateSuite: operations['suites.updateSuite'].endpoint,
	},
	templates: { getTemplates: operations['templates.getTemplates'].endpoint },
	tests: {
		getTest: operations['tests.getTest'].endpoint,
		getTests: operations['tests.getTests'].endpoint,
		updateTest: operations['tests.updateTest'].endpoint,
		updateTests: operations['tests.updateTests'].endpoint,
	},
	users: {
		getUser: operations['users.getUser'].endpoint,
		getCurrentUser: operations['users.getCurrentUser'].endpoint,
		getUserByEmail: operations['users.getUserByEmail'].endpoint,
		getUsers: operations['users.getUsers'].endpoint,
		addUser: operations['users.addUser'].endpoint,
		updateUser: operations['users.updateUser'].endpoint,
	},
	variables: {
		getVariables: operations['variables.getVariables'].endpoint,
		addVariable: operations['variables.addVariable'].endpoint,
		updateVariable: operations['variables.updateVariable'].endpoint,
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
export const testrailEndpointSchemas = selectOperations(
	({ input, output }) => ({
		input,
		output,
	}),
);
export const testrailEndpointMeta = selectOperations(
	({ riskLevel, description }) => ({
		riskLevel,
		description,
	}),
);

export const testrailEndpointInputSchemas = selectOperations(
	({ input }) => input,
);
export const testrailEndpointOutputSchemas = selectOperations(
	({ output }) => output,
);
