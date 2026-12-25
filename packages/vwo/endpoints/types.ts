import { FileOutputSchema } from 'corsair/http';
import { z } from 'zod';

/** One part of a path: refuses what would leave the part or is encoded already, such as a slash, ".." or %2F. */
const segment = z
	.union([z.string().min(1), z.number()])
	.refine(
		(value) =>
			!/^\.{1,2}$|\[set\]|[\\/%?#\s\u0000-\u001f\u007f]/.test(String(value)),
		'Not a valid id',
	);
/** The reply of a change that may also stay blank. It has to carry one of the names the API documents. */
const told = <S extends z.ZodRawShape>(shape: S) =>
	z
		.looseObject(shape)
		.refine(
			(value) => Object.keys(shape).some((name) => name in value),
			'Not a documented reply',
		);
/** Ids are accepted as text or as a number, so one read from a reply works as it is. */
const id = z.union([z.string().min(1), z.number()]);
// Replies: a number or text is accepted where the API documents either, so a loose field never hides a result.
const text = z.union([z.string(), z.number()]);
const count = z.union([z.number(), z.string()]);
const flag = z.union([z.boolean(), z.number(), z.string()]);
// Values the API reference leaves open: custom fields and settings that differ per account.
const open = z.json();
// Named values that differ per account.
const map = z.record(z.string(), z.json());

const page = () =>
	z.strictObject({
		type: z.enum([
			'url',
			'startsWith',
			'endsWith',
			'contains',
			'pattern',
			'regex',
		]),
		value: z.string().min(1),
	});
const GOAL_NEEDS =
	'clickElement needs cssSelectors, engagement needs neither, every other goal needs urls';
/** At least one of the values is given. */
const anySet = (value: object) =>
	Object.values(value).some((one) => one !== undefined);
// urls and cssSelectors are only asked whether they are there, so their type does not matter.
/** What VWO needs beside the type of a goal. */
const complete = (one: {
	type?: string;
	urls?: unknown;
	cssSelectors?: unknown;
}) =>
	one.type === 'engagement' ||
	Boolean(one.type === 'clickElement' ? one.cssSelectors : one.urls);
const goal = () =>
	z
		.strictObject({
			name: z.string().min(1),
			type: z.enum([
				'visitPage',
				'engagement',
				'formSubmit',
				'clickLink',
				'clickElement',
				'revenue',
				'custom-conversion',
			]),
			urls: z.array(page()).min(1).optional(),
			cssSelectors: z.array(z.string().min(1)).min(1).optional(),
		})
		.refine(complete, GOAL_NEEDS);
const code = () =>
	z.strictObject({
		html: z.string().min(1),
		js: z.strictObject({ data: z.string() }).optional(),
		css: z.string().optional(),
	});
/** A change replaces all code, so no part may go missing unseen. */
const fullCode = () =>
	z.strictObject({
		html: z.string().min(1),
		js: z.strictObject({ data: z.string() }),
		css: z.string(),
	});
// A value can be anything here; each line says which values fit a type.
const FITS: Record<string, (value: unknown) => boolean> = {
	string: (value) => typeof value === 'string',
	int: (value) => Number.isInteger(value),
	integer: (value) => Number.isInteger(value),
	float: (value) => typeof value === 'number',
	boolean: (value) => typeof value === 'boolean',
	json: (value) => typeof value === 'object' && value !== null,
};
/** One line with text in it. */
const attributeValue = () =>
	z
		.string()
		.refine(
			(value) => Boolean(value.trim()) && !/[\r\n]/.test(value),
			'Give one line of text per value',
		);
const VARIABLE = {
	variableName: z.string().min(1),
	// VWO lists int, and its samples write integer.
	dataType: z.enum(['string', 'int', 'integer', 'float', 'boolean', 'json']),
	defaultValue: z.json(),
};
/** Something flags.get returned: its id and other fields go back as they are. */
const saved = <S extends z.ZodRawShape>(shape: S) =>
	z.looseObject({ id: z.number().int().positive().optional(), ...shape });
const savedVariation = () =>
	saved({
		name: z.string().min(1),
		key: z.string().min(1),
		variables: z
			.array(
				z.looseObject({
					variableId: z.number().int().positive(),
					value: z.json(),
				}),
			)
			.optional(),
	});
const variable = (old = false) =>
	(old ? saved(VARIABLE) : z.strictObject(VARIABLE)).refine(
		(one) => FITS[one.dataType]?.(one.defaultValue),
		'defaultValue does not match dataType',
	);
const inOrder = (first?: number, last?: number) =>
	first === undefined || last === undefined || first <= last;

export const vwoEndpointInputSchemas = {
	'workspaces.list': z.strictObject({
		includeCurrent: z
			.boolean()
			.optional()
			.describe('Also the workspace of the token'),
		status: z
			.enum(['all', 'active', 'disabled'])
			.optional()
			.describe('Which ones'),
	}),
	'workspaces.create': z.strictObject({
		name: z.string().min(1).describe('Name of the workspace'),
	}),
	'workspaces.get': z.strictObject({
		account_id: z
			.union([z.literal('current'), z.number().int().positive()])
			.describe(
				'Workspace ID from workspaces.list, or current for the workspace of the token',
			),
	}),
	'workspaces.update': z
		.strictObject({
			account_id: z
				.union([z.literal('current'), z.number().int().positive()])
				.describe(
					'Workspace ID from workspaces.list, or current for the workspace of the token',
				),
			name: z.string().min(1).optional().describe('Name'),
			timezone: z
				.string()
				.min(1)
				.optional()
				.describe('Time zone such as Asia/Kolkata'),
			company: z
				.strictObject({
					name: z.string().optional(),
					website: z.string().optional(),
					size: z
						.enum(['1-200', '201-500', '501-1000', '1001-2000', '2000+'])
						.optional(),
					industry: z
						.strictObject({
							type: z.enum([
								'ecommerce',
								'saas',
								'media',
								'agency',
								'travel',
								'ngo',
								'entertainment',
								'banking',
								'businessConsulting',
								'health',
								'education',
								'telecom',
							]),
						})
						.optional(),
				})
				.refine(anySet, 'Give at least one detail')
				.optional()
				.describe('Company the workspace belongs to'),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, v]) =>
						!/^(account_id|feature|.*_id)$/.test(name) && v !== undefined,
				),
			'Give at least one value to change',
		),
	'workspaces.setEnabled': z.strictObject({
		account_id: z
			.number()
			.int()
			.positive()
			.describe('Workspace ID, from workspaces.list'),
		enabled: z.boolean().describe('false switches it off'),
	}),
	'workspaces.listActivity': z
		.strictObject({
			account_id: z
				.union([z.literal('current'), z.number().int().positive()])
				.describe(
					'Workspace ID from workspaces.list, or current for the workspace of the token',
				),
			limit: z
				.number()
				.int()
				.min(1)
				.max(100)
				.optional()
				.describe('How many to return'),
			offset: z.number().int().min(0).optional().describe('How many to skip'),
			startTime: z
				.number()
				.int()
				.positive()
				.optional()
				.describe('From this moment, in seconds since 1970'),
			endTime: z
				.number()
				.int()
				.positive()
				.optional()
				.describe('Until this moment, in seconds since 1970'),
		})
		.refine(
			(value) => inOrder(value.startTime, value.endTime),
			'endTime is before startTime',
		),
	'drafts.list': z.strictObject({
		account_id: z
			.union([z.literal('current'), z.number().int().positive()])
			.describe(
				'Workspace ID from workspaces.list, or current for the workspace of the token',
			),
	}),
	'drafts.get': z.strictObject({
		account_id: z
			.union([z.literal('current'), z.number().int().positive()])
			.describe(
				'Workspace ID from workspaces.list, or current for the workspace of the token',
			),
		draft_id: z
			.number()
			.int()
			.positive()
			.describe('Draft ID, from drafts.list'),
	}),
	'drafts.update': z.strictObject({
		account_id: z
			.union([z.literal('current'), z.number().int().positive()])
			.describe(
				'Workspace ID from workspaces.list, or current for the workspace of the token',
			),
		draft_id: z
			.number()
			.int()
			.positive()
			.describe('Draft ID, from drafts.list'),
		body: z
			.record(z.string(), z.json())
			.refine(
				(draft) =>
					typeof draft.type === 'string' && Array.isArray(draft.variations),
				'Give the whole draft, as drafts.get returned it',
			)
			.refine(
				(draft) => draft.status === undefined || draft.status === 'draft',
				'A draft keeps the status draft. Use campaigns.setStatus to start a campaign',
			)
			.describe(
				'The whole draft, as _data of drafts.get returned it, with your changes',
			),
	}),
	'drafts.delete': z.strictObject({
		account_id: z
			.union([z.literal('current'), z.number().int().positive()])
			.describe(
				'Workspace ID from workspaces.list, or current for the workspace of the token',
			),
		draft_id: z
			.number()
			.int()
			.positive()
			.describe('Draft ID, from drafts.list'),
	}),
	'campaigns.list': z.strictObject({
		account_id: z
			.union([z.literal('current'), z.number().int().positive()])
			.describe(
				'Workspace ID from workspaces.list, or current for the workspace of the token',
			),
		limit: z.number().int().min(1).optional().describe('How many to return'),
		offset: z.number().int().min(0).optional().describe('How many to skip'),
		type: z
			.enum([
				'ab',
				'multivariate',
				'split',
				'targeting',
				'heatmap',
				'conversion',
				'usability',
				'survey',
				'analysis',
				'analyze-heatmap',
				'recording',
				'form-analysis',
				'mobile-ab',
				'server-ab',
				'feature-rollout',
				'feature-test',
				'experience',
			])
			.optional()
			.describe('Only this type'),
		platform: z
			.enum(['website', 'full-stack', 'mobile-app'])
			.optional()
			.describe('Only this platform'),
		label: z
			.array(z.string().regex(/^[^,]+$/))
			.min(1)
			.optional()
			.describe('Only campaigns with one of these labels'),
		showDetailedInfo: z
			.boolean()
			.optional()
			.describe('Also segments, schedules, variations and notes'),
		projectId: z
			.number()
			.int()
			.positive()
			.optional()
			.describe('Only campaigns that use this Feature Experimentation project'),
	}),
	'campaigns.create': z
		.strictObject({
			account_id: z
				.union([z.literal('current'), z.number().int().positive()])
				.describe(
					'Workspace ID from workspaces.list, or current for the workspace of the token',
				),
			type: z
				.enum(['ab', 'multivariate', 'heatmap', 'conversion', 'split'])
				.describe('Type of campaign'),
			name: z.string().min(1).optional().describe('Name'),
			urls: z
				.array(
					z.strictObject({
						type: z.enum([
							'url',
							'startsWith',
							'endsWith',
							'contains',
							'pattern',
							'regex',
						]),
						value: z.string().min(1),
					}),
				)
				.min(1)
				.describe('Pages the campaign runs on'),
			primaryUrl: z
				.url({ protocol: /^https?$/ })
				.describe('Page the test is made on'),
			goals: z
				.array(goal())
				.min(1)
				.describe(
					'What counts as a conversion. engagement needs no urls, clickElement needs cssSelectors, all others need urls',
				),
			percentTraffic: z
				.number()
				.min(0)
				.max(100)
				.optional()
				.describe('Percent of visitors who take part'),
			variations: z
				.array(
					z.strictObject({
						name: z.string().min(1),
						urls: z
							.array(
								z.strictObject({
									type: z.enum([
										'url',
										'startsWith',
										'endsWith',
										'contains',
										'pattern',
										'regex',
									]),
									value: z.string().min(1),
								}),
							)
							.min(1)
							.optional(),
						percentSplit: z.number().min(0).max(100).optional(),
					}),
				)
				.min(1)
				.optional()
				.describe('Variations, the original first'),
		})
		.refine(
			(value) =>
				value.type !== 'split' ||
				((value.variations?.length ?? 0) > 1 &&
					value.variations?.every((one) => one.urls)),
			'A split test needs two or more variations, each with urls',
		)
		.refine((value) => {
			const given = (value.variations ?? []).flatMap(
				(one) => one.percentSplit ?? [],
			);
			return (
				!given.length ||
				(given.length === value.variations?.length &&
					Math.abs(given.reduce((sum, one) => sum + one, 0) - 100) < 0.1)
			);
		}, 'Give percentSplit for every variation, 100 in total, or for none'),
	'campaigns.get': z.strictObject({
		account_id: z
			.union([z.literal('current'), z.number().int().positive()])
			.describe(
				'Workspace ID from workspaces.list, or current for the workspace of the token',
			),
		campaign_id: z
			.number()
			.int()
			.positive()
			.describe('Campaign ID, from campaigns.list'),
	}),
	'campaigns.update': z
		.strictObject({
			account_id: z
				.union([z.literal('current'), z.number().int().positive()])
				.describe(
					'Workspace ID from workspaces.list, or current for the workspace of the token',
				),
			campaign_id: z
				.number()
				.int()
				.positive()
				.describe('Campaign ID, from campaigns.list'),
			name: z.string().min(1).optional().describe('Name'),
			percentTraffic: z
				.number()
				.min(0)
				.max(100)
				.optional()
				.describe('Percent of visitors who take part'),
			isCrossDomainEnabled: z
				.boolean()
				.optional()
				.describe('Count conversions across several domains'),
			urls: z
				.array(
					z.strictObject({
						type: z.enum([
							'url',
							'startsWith',
							'endsWith',
							'contains',
							'pattern',
							'regex',
						]),
						value: z.string().min(1),
					}),
				)
				.min(1)
				.optional()
				.describe('All pages the campaign runs on'),
			excludedUrls: z
				.array(
					z.strictObject({
						type: z.enum([
							'url',
							'startsWith',
							'endsWith',
							'contains',
							'pattern',
							'regex',
						]),
						value: z.string().min(1),
					}),
				)
				.min(1)
				.optional()
				.describe('All pages it must not run on'),
			primaryUrl: z
				.url({ protocol: /^https?$/ })
				.optional()
				.describe('Page the test is made on'),
			thresholds: z
				.strictObject({
					winningPercent: z.number().min(0).max(1).optional(),
					losingPercent: z.number().min(0).max(1).optional(),
					visitors: z.number().int().min(0).optional(),
				})
				.refine(anySet, 'Give at least one threshold')
				.optional()
				.describe(
					'When a variation counts as a winner or loser. Here 0.95 means 95 percent',
				),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, v]) =>
						!/^(account_id|feature|.*_id)$/.test(name) && v !== undefined,
				),
			'Give at least one value to change',
		),
	'campaigns.setStatus': z.strictObject({
		account_id: z
			.union([z.literal('current'), z.number().int().positive()])
			.describe(
				'Workspace ID from workspaces.list, or current for the workspace of the token',
			),
		ids: z
			.array(z.number().int().positive())
			.min(1)
			.max(50)
			.describe('Campaign IDs, from campaigns.list'),
		status: z
			.enum(['PAUSED', 'RUNNING', 'STOPPED', 'TRASHED', 'RESTORED'])
			.describe('What to do with them'),
	}),
	'goals.list': z.strictObject({
		account_id: z
			.union([z.literal('current'), z.number().int().positive()])
			.describe(
				'Workspace ID from workspaces.list, or current for the workspace of the token',
			),
		campaign_id: z
			.number()
			.int()
			.positive()
			.describe('Campaign ID, from campaigns.list'),
	}),
	'goals.create': z
		.strictObject({
			account_id: z
				.union([z.literal('current'), z.number().int().positive()])
				.describe(
					'Workspace ID from workspaces.list, or current for the workspace of the token',
				),
			campaign_id: z
				.number()
				.int()
				.positive()
				.describe('Campaign ID, from campaigns.list'),
			name: z.string().min(1).describe('Name'),
			type: z
				.enum([
					'visitPage',
					'engagement',
					'formSubmit',
					'clickLink',
					'clickElement',
					'revenue',
					'custom-conversion',
				])
				.describe(
					'Type. engagement needs no urls, clickElement needs cssSelectors, all others need urls',
				),
			urls: z
				.array(
					z.strictObject({
						type: z.enum([
							'url',
							'startsWith',
							'endsWith',
							'contains',
							'pattern',
							'regex',
						]),
						value: z.string().min(1),
					}),
				)
				.min(1)
				.optional()
				.describe('Pages the goal counts on'),
			cssSelectors: z
				.array(z.string().min(1))
				.min(1)
				.optional()
				.describe('Elements that count when clicked'),
		})
		.refine(complete, GOAL_NEEDS),
	'goals.get': z.strictObject({
		account_id: z
			.union([z.literal('current'), z.number().int().positive()])
			.describe(
				'Workspace ID from workspaces.list, or current for the workspace of the token',
			),
		campaign_id: z
			.number()
			.int()
			.positive()
			.describe('Campaign ID, from campaigns.list'),
		goal_id: z.number().int().positive().describe('Goal ID, from goals.list'),
	}),
	'goals.update': z
		.strictObject({
			account_id: z
				.union([z.literal('current'), z.number().int().positive()])
				.describe(
					'Workspace ID from workspaces.list, or current for the workspace of the token',
				),
			campaign_id: z
				.number()
				.int()
				.positive()
				.describe('Campaign ID, from campaigns.list'),
			goal_id: z.number().int().positive().describe('Goal ID, from goals.list'),
			name: z.string().min(1).optional().describe('Name'),
			type: z
				.enum([
					'visitPage',
					'engagement',
					'formSubmit',
					'clickLink',
					'clickElement',
					'revenue',
					'custom-conversion',
				])
				.optional()
				.describe('Type'),
			urls: z
				.array(
					z.strictObject({
						type: z.enum([
							'url',
							'startsWith',
							'endsWith',
							'contains',
							'pattern',
							'regex',
						]),
						value: z.string().min(1),
					}),
				)
				.min(1)
				.optional()
				.describe('Pages the goal counts on'),
			cssSelectors: z
				.array(z.string().min(1))
				.min(1)
				.optional()
				.describe('Elements that count when clicked'),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, v]) =>
						!/^(account_id|feature|.*_id)$/.test(name) && v !== undefined,
				),
			'Give at least one value to change',
		),
	'goals.delete': z.strictObject({
		account_id: z
			.union([z.literal('current'), z.number().int().positive()])
			.describe(
				'Workspace ID from workspaces.list, or current for the workspace of the token',
			),
		campaign_id: z
			.number()
			.int()
			.positive()
			.describe('Campaign ID, from campaigns.list'),
		goal_id: z.number().int().positive().describe('Goal ID, from goals.list'),
	}),
	'variations.list': z.strictObject({
		account_id: z
			.union([z.literal('current'), z.number().int().positive()])
			.describe(
				'Workspace ID from workspaces.list, or current for the workspace of the token',
			),
		campaign_id: z
			.number()
			.int()
			.positive()
			.describe('Campaign ID, from campaigns.list'),
	}),
	'variations.create': z.strictObject({
		account_id: z
			.union([z.literal('current'), z.number().int().positive()])
			.describe(
				'Workspace ID from workspaces.list, or current for the workspace of the token',
			),
		campaign_id: z
			.number()
			.int()
			.positive()
			.describe('Campaign ID, from campaigns.list'),
		name: z.string().min(1).describe('Name'),
		changes: z
			.string()
			.min(1)
			.optional()
			.describe(
				'JavaScript or CSS that makes the change on the page. It runs in the browser of every visitor who gets this variation',
			),
	}),
	'variations.get': z.strictObject({
		account_id: z
			.union([z.literal('current'), z.number().int().positive()])
			.describe(
				'Workspace ID from workspaces.list, or current for the workspace of the token',
			),
		campaign_id: z
			.number()
			.int()
			.positive()
			.describe('Campaign ID, from campaigns.list'),
		variation_id: z
			.string()
			.regex(
				/^\d+(,\d+)?$/,
				'A number such as 2, or section and variation such as 1,2',
			)
			.describe(
				'Variation ID. For a multivariate campaign give section and variation, such as 1,2',
			),
	}),
	'variations.update': z
		.strictObject({
			account_id: z
				.union([z.literal('current'), z.number().int().positive()])
				.describe(
					'Workspace ID from workspaces.list, or current for the workspace of the token',
				),
			campaign_id: z
				.number()
				.int()
				.positive()
				.describe('Campaign ID, from campaigns.list'),
			variation_id: z
				.string()
				.regex(
					/^\d+(,\d+)?$/,
					'A number such as 2, or section and variation such as 1,2',
				)
				.describe(
					'Variation ID. For a multivariate campaign give section and variation, such as 1,2',
				),
			name: z.string().min(1).optional().describe('Name'),
			percentSplit: z
				.number()
				.min(0)
				.max(100)
				.optional()
				.describe('Percent of the traffic'),
			changes: z
				.string()
				.min(1)
				.optional()
				.describe(
					'JavaScript or CSS that makes the change on the page. It runs in the browser of every visitor who gets this variation',
				),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, v]) =>
						!/^(account_id|feature|.*_id)$/.test(name) && v !== undefined,
				),
			'Give at least one value to change',
		),
	'variations.delete': z.strictObject({
		account_id: z
			.union([z.literal('current'), z.number().int().positive()])
			.describe(
				'Workspace ID from workspaces.list, or current for the workspace of the token',
			),
		campaign_id: z
			.number()
			.int()
			.positive()
			.describe('Campaign ID, from campaigns.list'),
		variation_id: z
			.string()
			.regex(
				/^\d+(,\d+)?$/,
				'A number such as 2, or section and variation such as 1,2',
			)
			.describe(
				'Variation ID. For a multivariate campaign give section and variation, such as 1,2',
			),
	}),
	'sections.list': z.strictObject({
		account_id: z
			.union([z.literal('current'), z.number().int().positive()])
			.describe(
				'Workspace ID from workspaces.list, or current for the workspace of the token',
			),
		campaign_id: z
			.number()
			.int()
			.positive()
			.describe('Campaign ID, from campaigns.list'),
	}),
	'sections.create': z.strictObject({
		account_id: z
			.union([z.literal('current'), z.number().int().positive()])
			.describe(
				'Workspace ID from workspaces.list, or current for the workspace of the token',
			),
		campaign_id: z
			.number()
			.int()
			.positive()
			.describe('Campaign ID, from campaigns.list'),
		name: z.string().min(1).describe('Name'),
		cssSelector: z.string().min(1).describe('Where the section is on the page'),
		variations: z
			.array(z.strictObject({ name: z.string().min(1) }))
			.min(1)
			.optional()
			.describe('Variations of the section'),
	}),
	'sections.get': z.strictObject({
		account_id: z
			.union([z.literal('current'), z.number().int().positive()])
			.describe(
				'Workspace ID from workspaces.list, or current for the workspace of the token',
			),
		campaign_id: z
			.number()
			.int()
			.positive()
			.describe('Campaign ID, from campaigns.list'),
		section_id: z
			.number()
			.int()
			.positive()
			.describe('Section ID, from sections.list'),
	}),
	'sections.rename': z.strictObject({
		account_id: z
			.union([z.literal('current'), z.number().int().positive()])
			.describe(
				'Workspace ID from workspaces.list, or current for the workspace of the token',
			),
		campaign_id: z
			.number()
			.int()
			.positive()
			.describe('Campaign ID, from campaigns.list'),
		section_id: z
			.number()
			.int()
			.positive()
			.describe('Section ID, from sections.list'),
		name: z.string().min(1).describe('New name'),
	}),
	'sections.delete': z.strictObject({
		account_id: z
			.union([z.literal('current'), z.number().int().positive()])
			.describe(
				'Workspace ID from workspaces.list, or current for the workspace of the token',
			),
		campaign_id: z
			.number()
			.int()
			.positive()
			.describe('Campaign ID, from campaigns.list'),
		section_id: z
			.number()
			.int()
			.positive()
			.describe('Section ID, from sections.list'),
	}),
	'labels.list': z.strictObject({
		account_id: z
			.union([z.literal('current'), z.number().int().positive()])
			.describe(
				'Workspace ID from workspaces.list, or current for the workspace of the token',
			),
		campaign_id: z
			.number()
			.int()
			.positive()
			.describe('Campaign ID, from campaigns.list'),
	}),
	'labels.add': z.strictObject({
		account_id: z
			.union([z.literal('current'), z.number().int().positive()])
			.describe(
				'Workspace ID from workspaces.list, or current for the workspace of the token',
			),
		campaign_id: z
			.number()
			.int()
			.positive()
			.describe('Campaign ID, from campaigns.list'),
		labels: z
			.array(
				z.union([
					z.strictObject({ id: z.number().int().positive() }),
					z.strictObject({ name: z.string().min(1) }),
				]),
			)
			.min(1)
			.describe('Labels, each with an id or a name'),
	}),
	'labels.remove': z.strictObject({
		account_id: z
			.union([z.literal('current'), z.number().int().positive()])
			.describe(
				'Workspace ID from workspaces.list, or current for the workspace of the token',
			),
		campaign_id: z
			.number()
			.int()
			.positive()
			.describe('Campaign ID, from campaigns.list'),
		label_id: z
			.number()
			.int()
			.positive()
			.describe('Label ID, from labels.list'),
	}),
	'metricReports.list': z.strictObject({
		account_id: z
			.union([z.literal('current'), z.number().int().positive()])
			.describe(
				'Workspace ID from workspaces.list, or current for the workspace of the token',
			),
		limit: z.number().int().min(1).optional().describe('How many to return'),
		offset: z.number().int().min(0).optional().describe('How many to skip'),
		status: z
			.string()
			.min(1)
			.optional()
			.describe('Only this status, such as RUNNING'),
	}),
	'metricReports.get': z.strictObject({
		account_id: z
			.union([z.literal('current'), z.number().int().positive()])
			.describe(
				'Workspace ID from workspaces.list, or current for the workspace of the token',
			),
		report_id: z
			.number()
			.int()
			.positive()
			.describe('Report ID, from metricReports.list'),
	}),
	'widgets.list': z.strictObject({
		account_id: z
			.union([z.literal('current'), z.number().int().positive()])
			.describe(
				'Workspace ID from workspaces.list, or current for the workspace of the token',
			),
	}),
	'widgets.create': z.strictObject({
		account_id: z
			.union([z.literal('current'), z.number().int().positive()])
			.describe(
				'Workspace ID from workspaces.list, or current for the workspace of the token',
			),
		name: z.string().min(1).describe('Name'),
		description: z.string().min(1).optional().describe('What it does'),
		isGlobal: z
			.boolean()
			.describe('Changes to a global widget reach all campaigns that use it'),
		code: code().describe(
			'HTML, with JavaScript in js.data and CSS if needed. A global widget can have 500 KB',
		),
	}),
	'widgets.get': z.strictObject({
		account_id: z
			.union([z.literal('current'), z.number().int().positive()])
			.describe(
				'Workspace ID from workspaces.list, or current for the workspace of the token',
			),
		widget_id: z
			.number()
			.int()
			.positive()
			.describe('Widget ID, from widgets.list'),
	}),
	'widgets.update': z
		.strictObject({
			account_id: z
				.union([z.literal('current'), z.number().int().positive()])
				.describe(
					'Workspace ID from workspaces.list, or current for the workspace of the token',
				),
			widget_id: z
				.number()
				.int()
				.positive()
				.describe('Widget ID, from widgets.list'),
			description: z.string().min(1).optional().describe('What it does'),
			isGlobal: z.boolean().optional().describe('true makes it global'),
			code: fullCode()
				.optional()
				.describe(
					'All code of the widget. js and css must be given too, empty text for none',
				),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, v]) =>
						!/^(account_id|feature|.*_id)$/.test(name) && v !== undefined,
				),
			'Give at least one value to change',
		),
	'widgets.delete': z.strictObject({
		account_id: z
			.union([z.literal('current'), z.number().int().positive()])
			.describe(
				'Workspace ID from workspaces.list, or current for the workspace of the token',
			),
		widget_id: z
			.number()
			.int()
			.positive()
			.describe('Widget ID, from widgets.list'),
	}),
	'widgets.listCampaigns': z.strictObject({
		account_id: z
			.union([z.literal('current'), z.number().int().positive()])
			.describe(
				'Workspace ID from workspaces.list, or current for the workspace of the token',
			),
		widget_id: z
			.number()
			.int()
			.positive()
			.describe('Widget ID, from widgets.list'),
	}),
	'widgets.createMany': z.strictObject({
		account_id: z
			.union([z.literal('current'), z.number().int().positive()])
			.describe(
				'Workspace ID from workspaces.list, or current for the workspace of the token',
			),
		widgets: z
			.array(
				z.strictObject({
					name: z.string().min(1),
					description: z.string().optional(),
					isGlobal: z.boolean(),
					code: code(),
				}),
			)
			.min(1)
			.max(25)
			.describe('Widgets to create'),
	}),
	'flags.list': z.strictObject({
		account_id: z
			.union([z.literal('current'), z.number().int().positive()])
			.describe(
				'Workspace ID from workspaces.list, or current for the workspace of the token',
			),
		limit: z.number().int().min(1).optional().describe('How many to return'),
		offset: z.number().int().min(0).optional().describe('How many to skip'),
	}),
	'flags.create': z.strictObject({
		account_id: z
			.union([z.literal('current'), z.number().int().positive()])
			.describe(
				'Workspace ID from workspaces.list, or current for the workspace of the token',
			),
		name: z.string().min(1).describe('Name'),
		featureKey: z
			.string()
			.regex(/^[A-Za-z0-9_-]+$/)
			.describe('Key your code asks for. It cannot be changed later'),
		description: z.string().min(1).optional().describe('What it is for'),
		featureType: z
			.enum(['TEMPORARY', 'PERMANENT'])
			.describe('TEMPORARY for a release, PERMANENT for a setting that stays'),
		goals: z
			.array(z.strictObject({ metricId: z.number().int().positive() }))
			.min(1)
			.describe('Metrics to measure, at least one'),
		variables: z
			.array(variable())
			.min(1)
			.optional()
			.describe('Variables. The default must match the type'),
	}),
	'flags.get': z.strictObject({
		account_id: z
			.union([z.literal('current'), z.number().int().positive()])
			.describe(
				'Workspace ID from workspaces.list, or current for the workspace of the token',
			),
		feature: z
			.union([
				z.number().int().positive(),
				z.string().regex(/^[A-Za-z0-9_-]+$/),
			])
			.describe('ID or key of the feature flag'),
	}),
	'flags.update': z
		.strictObject({
			account_id: z
				.union([z.literal('current'), z.number().int().positive()])
				.describe(
					'Workspace ID from workspaces.list, or current for the workspace of the token',
				),
			feature: z
				.union([
					z.number().int().positive(),
					z.string().regex(/^[A-Za-z0-9_-]+$/),
				])
				.describe('ID or key of the feature flag'),
			name: z.string().min(1).optional().describe('Name'),
			description: z.string().min(1).optional().describe('What it is for'),
			goals: z
				.array(z.looseObject({ metricId: z.number().int().positive() }))
				.min(1)
				.optional()
				.describe('All metrics to measure, each as flags.get gave it'),
			variables: z
				.array(variable(true))
				.min(1)
				.optional()
				.describe(
					'All variables, each as flags.get gave it, with its id. A new one has none. The default must match the type',
				),
			variations: z
				.array(savedVariation())
				.min(1)
				.optional()
				.describe(
					'All variations with their variable values, each as flags.get gave it, with its id: rules point to that id. A new one has none',
				),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, v]) =>
						!/^(account_id|feature|.*_id)$/.test(name) && v !== undefined,
				),
			'Give at least one value to change',
		),
	'flags.delete': z.strictObject({
		account_id: z
			.union([z.literal('current'), z.number().int().positive()])
			.describe(
				'Workspace ID from workspaces.list, or current for the workspace of the token',
			),
		feature: z
			.union([
				z.number().int().positive(),
				z.string().regex(/^[A-Za-z0-9_-]+$/),
			])
			.describe('ID or key of the feature flag'),
	}),
	'flags.setEnabled': z.strictObject({
		account_id: z
			.union([z.literal('current'), z.number().int().positive()])
			.describe(
				'Workspace ID from workspaces.list, or current for the workspace of the token',
			),
		environment: z
			.union([
				z.number().int().positive(),
				z.string().regex(/^[A-Za-z0-9_-]+$/),
			])
			.describe('ID or key of the environment, from projects.list'),
		feature: z
			.union([
				z.number().int().positive(),
				z.string().regex(/^[A-Za-z0-9_-]+$/),
			])
			.describe('ID or key of the feature flag'),
		isEnabled: z.boolean().describe('true switches it on'),
	}),
	'projects.list': z.strictObject({
		account_id: z
			.union([z.literal('current'), z.number().int().positive()])
			.describe(
				'Workspace ID from workspaces.list, or current for the workspace of the token',
			),
	}),
	'flagRules.list': z.strictObject({
		account_id: z
			.union([z.literal('current'), z.number().int().positive()])
			.describe(
				'Workspace ID from workspaces.list, or current for the workspace of the token',
			),
		environment: z
			.union([
				z.number().int().positive(),
				z.string().regex(/^[A-Za-z0-9_-]+$/),
			])
			.describe('ID or key of the environment, from projects.list'),
		feature: z
			.union([
				z.number().int().positive(),
				z.string().regex(/^[A-Za-z0-9_-]+$/),
			])
			.describe('ID or key of the feature flag'),
		limit: z.number().int().min(1).optional().describe('How many to return'),
		offset: z.number().int().min(0).optional().describe('How many to skip'),
	}),
	'flagRules.create': z.strictObject({
		account_id: z
			.union([z.literal('current'), z.number().int().positive()])
			.describe(
				'Workspace ID from workspaces.list, or current for the workspace of the token',
			),
		environment: z
			.union([
				z.number().int().positive(),
				z.string().regex(/^[A-Za-z0-9_-]+$/),
			])
			.describe('ID or key of the environment, from projects.list'),
		feature: z
			.union([
				z.number().int().positive(),
				z.string().regex(/^[A-Za-z0-9_-]+$/),
			])
			.describe('ID or key of the feature flag'),
		name: z.string().min(1).describe('Name'),
		key: z
			.string()
			.regex(/^[A-Za-z0-9_-]+$/)
			.describe('Key of the rule'),
		type: z
			.enum([
				'FLAG_ROLLOUT',
				'FLAG_PERSONALIZE',
				'FLAG_TESTING',
				'FLAG_MULTIVARIATE',
			])
			.describe('Kind of rule'),
		campaignData: z
			.strictObject({
				percentSplit: z.number().int().min(0).max(100),
				variations: z
					.array(
						z.strictObject({ featureVariationId: z.number().int().positive() }),
					)
					.min(1)
					.optional(),
			})
			.describe(
				'percentSplit is the percent of users who get it. variations are IDs from flags.get',
			),
	}),
	'flagRules.get': z.strictObject({
		account_id: z
			.union([z.literal('current'), z.number().int().positive()])
			.describe(
				'Workspace ID from workspaces.list, or current for the workspace of the token',
			),
		environment: z
			.union([
				z.number().int().positive(),
				z.string().regex(/^[A-Za-z0-9_-]+$/),
			])
			.describe('ID or key of the environment, from projects.list'),
		feature: z
			.union([
				z.number().int().positive(),
				z.string().regex(/^[A-Za-z0-9_-]+$/),
			])
			.describe('ID or key of the feature flag'),
		rule: z
			.union([
				z.number().int().positive(),
				z.string().regex(/^[A-Za-z0-9_-]+$/),
			])
			.describe('ID or key of the rule, from flagRules.list'),
	}),
	'flagRules.update': z.strictObject({
		account_id: z
			.union([z.literal('current'), z.number().int().positive()])
			.describe(
				'Workspace ID from workspaces.list, or current for the workspace of the token',
			),
		environment: z
			.union([
				z.number().int().positive(),
				z.string().regex(/^[A-Za-z0-9_-]+$/),
			])
			.describe('ID or key of the environment, from projects.list'),
		feature: z
			.union([
				z.number().int().positive(),
				z.string().regex(/^[A-Za-z0-9_-]+$/),
			])
			.describe('ID or key of the feature flag'),
		rule: z
			.union([
				z.number().int().positive(),
				z.string().regex(/^[A-Za-z0-9_-]+$/),
			])
			.describe('ID or key of the rule, from flagRules.list'),
		campaignData: z
			.strictObject({
				percentSplit: z.number().int().min(0).max(100),
				variations: z
					.array(
						z.strictObject({ featureVariationId: z.number().int().positive() }),
					)
					.min(1)
					.optional(),
			})
			.describe(
				'percentSplit is the percent of users who get it. variations are IDs from flags.get',
			),
	}),
	'flagRules.delete': z.strictObject({
		account_id: z
			.union([z.literal('current'), z.number().int().positive()])
			.describe(
				'Workspace ID from workspaces.list, or current for the workspace of the token',
			),
		environment: z
			.union([
				z.number().int().positive(),
				z.string().regex(/^[A-Za-z0-9_-]+$/),
			])
			.describe('ID or key of the environment, from projects.list'),
		feature: z
			.union([
				z.number().int().positive(),
				z.string().regex(/^[A-Za-z0-9_-]+$/),
			])
			.describe('ID or key of the feature flag'),
		rule: z
			.union([
				z.number().int().positive(),
				z.string().regex(/^[A-Za-z0-9_-]+$/),
			])
			.describe('ID or key of the rule, from flagRules.list'),
	}),
	'flagRules.setEnabled': z.strictObject({
		account_id: z
			.union([z.literal('current'), z.number().int().positive()])
			.describe(
				'Workspace ID from workspaces.list, or current for the workspace of the token',
			),
		environment: z
			.union([
				z.number().int().positive(),
				z.string().regex(/^[A-Za-z0-9_-]+$/),
			])
			.describe('ID or key of the environment, from projects.list'),
		feature: z
			.union([
				z.number().int().positive(),
				z.string().regex(/^[A-Za-z0-9_-]+$/),
			])
			.describe('ID or key of the feature flag'),
		rule: z
			.union([
				z.number().int().positive(),
				z.string().regex(/^[A-Za-z0-9_-]+$/),
			])
			.describe('ID or key of the rule, from flagRules.list'),
		isEnabled: z.boolean().describe('true switches it on'),
	}),
	'websites.list': z.strictObject({
		account_id: z
			.union([z.literal('current'), z.number().int().positive()])
			.describe(
				'Workspace ID from workspaces.list, or current for the workspace of the token',
			),
	}),
	'websites.get': z.strictObject({
		account_id: z
			.union([z.literal('current'), z.number().int().positive()])
			.describe(
				'Workspace ID from workspaces.list, or current for the workspace of the token',
			),
		website_id: z
			.number()
			.int()
			.positive()
			.describe('Website ID, from websites.list'),
	}),
	'websites.getCode': z.strictObject({
		account_id: z
			.union([z.literal('current'), z.number().int().positive()])
			.describe(
				'Workspace ID from workspaces.list, or current for the workspace of the token',
			),
		website_id: z
			.number()
			.int()
			.positive()
			.describe('Website ID, from websites.list'),
	}),
	'websites.getCodeSettings': z.strictObject({
		account_id: z
			.union([z.literal('current'), z.number().int().positive()])
			.describe(
				'Workspace ID from workspaces.list, or current for the workspace of the token',
			),
		website_id: z
			.number()
			.int()
			.positive()
			.describe('Website ID, from websites.list'),
	}),
	'websites.updateCodeSettings': z
		.strictObject({
			account_id: z
				.union([z.literal('current'), z.number().int().positive()])
				.describe(
					'Workspace ID from workspaces.list, or current for the workspace of the token',
				),
			website_id: z
				.number()
				.int()
				.positive()
				.describe('Website ID, from websites.list'),
			codeType: z
				.enum(['async', 'sync'])
				.optional()
				.describe('How the code loads'),
			settingsTimeout: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe('Milliseconds to wait for the settings'),
			libraryTimeout: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe('Milliseconds to wait for the library'),
			useJquery: z.boolean().optional().describe('Use the jQuery of the site'),
			rocketLoader: z
				.boolean()
				.optional()
				.describe('The site uses Cloudflare Rocket Loader'),
			hideBodyHtml: z
				.boolean()
				.optional()
				.describe('Hide the page until the test is ready'),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, v]) =>
						!/^(account_id|feature|.*_id)$/.test(name) && v !== undefined,
				),
			'Give at least one value to change',
		),
	'workspaces.getCode': z.strictObject({
		account_id: z
			.union([z.literal('current'), z.number().int().positive()])
			.describe(
				'Workspace ID from workspaces.list, or current for the workspace of the token',
			),
	}),
	'pageInsights.get': z
		.strictObject({
			account_id: z
				.union([z.literal('current'), z.number().int().positive()])
				.describe(
					'Workspace ID from workspaces.list, or current for the workspace of the token',
				),
			from: z
				.number()
				.int()
				.positive()
				.describe('First moment, in seconds since 1970'),
			to: z
				.number()
				.int()
				.positive()
				.describe('Last moment, in seconds since 1970'),
			pageUrl: z.url({ protocol: /^https?$/ }).describe('Page to look at'),
		})
		.refine((value) => inOrder(value.from, value.to), 'to is before from'),
	'users.list': z.strictObject({
		account_id: z
			.union([z.literal('current'), z.number().int().positive()])
			.describe(
				'Workspace ID from workspaces.list, or current for the workspace of the token',
			),
	}),
	'users.get': z.strictObject({
		account_id: z
			.union([z.literal('current'), z.number().int().positive()])
			.describe(
				'Workspace ID from workspaces.list, or current for the workspace of the token',
			),
		user_id: z.number().int().positive().describe('User ID, from users.list'),
	}),
	'users.update': z
		.strictObject({
			account_id: z
				.union([z.literal('current'), z.number().int().positive()])
				.describe(
					'Workspace ID from workspaces.list, or current for the workspace of the token',
				),
			user_id: z.number().int().positive().describe('User ID, from users.list'),
			name: z.string().min(1).optional().describe('Name'),
			phone: z.string().min(1).optional().describe('Phone number'),
			country: z.string().min(1).optional().describe('Country'),
			department: z.string().min(1).optional().describe('Department'),
			title: z.string().min(1).optional().describe('Job title'),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, v]) =>
						!/^(account_id|feature|.*_id)$/.test(name) && v !== undefined,
				),
			'Give at least one value to change',
		),
	'users.setPermission': z.strictObject({
		account_id: z
			.union([z.literal('current'), z.number().int().positive()])
			.describe(
				'Workspace ID from workspaces.list, or current for the workspace of the token',
			),
		user_id: z.number().int().positive().describe('User ID, from users.list'),
		permission: z
			.enum(['Browse', 'Design', 'Publish', 'Admin'])
			.describe('New permission'),
	}),
	'users.delete': z.strictObject({
		account_id: z
			.union([z.literal('current'), z.number().int().positive()])
			.describe(
				'Workspace ID from workspaces.list, or current for the workspace of the token',
			),
		user_id: z.number().int().positive().describe('User ID, from users.list'),
	}),
	'thresholds.get': z.strictObject({
		account_id: z
			.union([z.literal('current'), z.number().int().positive()])
			.describe(
				'Workspace ID from workspaces.list, or current for the workspace of the token',
			),
	}),
	'thresholds.update': z
		.strictObject({
			account_id: z
				.union([z.literal('current'), z.number().int().positive()])
				.describe(
					'Workspace ID from workspaces.list, or current for the workspace of the token',
				),
			winningPercent: z
				.number()
				.int()
				.min(0)
				.max(100)
				.optional()
				.describe('Percent to win, such as 95'),
			losingPercent: z
				.number()
				.int()
				.min(0)
				.max(100)
				.optional()
				.describe('Percent to lose, such as 5'),
			visitors: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('Visitors needed before a result counts'),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, v]) =>
						!/^(account_id|feature|.*_id)$/.test(name) && v !== undefined,
				),
			'Give at least one value to change',
		),
	'integrations.list': z.strictObject({
		account_id: z
			.union([z.literal('current'), z.number().int().positive()])
			.describe(
				'Workspace ID from workspaces.list, or current for the workspace of the token',
			),
	}),
	'integrations.delete': z.strictObject({
		account_id: z
			.union([z.literal('current'), z.number().int().positive()])
			.describe(
				'Workspace ID from workspaces.list, or current for the workspace of the token',
			),
		connection_id: segment.describe('ID of the connection'),
	}),
	'billing.get': z.strictObject({}),
	'billing.listCycles': z.strictObject({}),
	'billing.getInvoice': z.strictObject({
		'billing-cycle': z
			.number()
			.int()
			.positive()
			.describe('Billing period ID, from billing.listCycles'),
	}),
	'partners.get': z.strictObject({}),
	'attributeLists.create': z.strictObject({
		account_id: z
			.union([z.literal('current'), z.number().int().positive()])
			.describe(
				'Workspace ID from workspaces.list, or current for the workspace of the token',
			),
		name: z.string().min(1).max(25).describe('Name, up to 25 characters'),
		description: z
			.string()
			.min(1)
			.max(50)
			.optional()
			.describe('What it holds, up to 50 characters'),
		values: z
			.array(attributeValue())
			.min(1)
			.describe(
				'Values, one per user or item. No email addresses, phone numbers or names: VWO asks for hashed or anonymous IDs',
			),
	}),
	'attributeLists.replace': z.strictObject({
		account_id: z
			.union([z.literal('current'), z.number().int().positive()])
			.describe(
				'Workspace ID from workspaces.list, or current for the workspace of the token',
			),
		list_id: z
			.number()
			.int()
			.positive()
			.describe('ID of the list, from attributeLists.create'),
		name: z
			.string()
			.min(1)
			.max(25)
			.optional()
			.describe('New name, up to 25 characters'),
		description: z
			.string()
			.min(1)
			.max(50)
			.optional()
			.describe('What it holds, up to 50 characters'),
		values: z
			.array(attributeValue())
			.min(1)
			.describe(
				'Values, one per user or item. No email addresses, phone numbers or names: VWO asks for hashed or anonymous IDs',
			),
	}),
};

export const vwoEndpointOutputSchemas = {
	'workspaces.list': z.looseObject({
		_data: z.array(
			z.looseObject({
				id: id.nullish(),
				name: text.nullish(),
				createdOn: count.nullish(),
				timezone: text.nullish(),
				enabled: flag.nullish(),
				company: map.nullish(),
			}),
		),
	}),
	'workspaces.create': z.looseObject({
		_data: z.looseObject({
			id: id.nullish(),
			name: text.nullish(),
			createdOn: count.nullish(),
			timezone: text.nullish(),
			enabled: flag.nullish(),
			company: map.nullish(),
		}),
	}),
	'workspaces.get': z.looseObject({
		_data: z.looseObject({
			id: id.nullish(),
			name: text.nullish(),
			createdOn: count.nullish(),
			timezone: text.nullish(),
			enabled: flag.nullish(),
			company: map.nullish(),
		}),
	}),
	'workspaces.update': z.looseObject({
		_data: z.looseObject({
			name: text.nullish(),
			timezone: text.nullish(),
			enabled: flag.nullish(),
			company: map.nullish(),
		}),
	}),
	'workspaces.setEnabled': z.looseObject({
		_data: z.looseObject({
			name: text.nullish(),
			timezone: text.nullish(),
			enabled: flag.nullish(),
			company: map.nullish(),
		}),
	}),
	'workspaces.listActivity': z.looseObject({
		_data: z.array(
			z.looseObject({
				id: id.nullish(),
				type: text.nullish(),
				what: text.nullish(),
				when: open.nullish(),
				who: z.looseObject({ name: text.nullish() }).nullish(),
				campaign: z
					.looseObject({
						id: id.nullish(),
						name: text.nullish(),
						platform: text.nullish(),
						type: text.nullish(),
					})
					.nullish(),
			}),
		),
	}),
	'drafts.list': z.looseObject({
		_data: z.array(
			z.looseObject({
				draftId: id.nullish(),
				type: text.nullish(),
				status: text.nullish(),
				platform: text.nullish(),
				createdOn: count.nullish(),
				currentDraftStepIndex: count.nullish(),
				name: text.nullish(),
				urls: open.nullish(),
				createdBy: open.nullish(),
			}),
		),
	}),
	'drafts.get': z.looseObject({
		_data: z.looseObject({
			draftId: id.nullish(),
			type: text.nullish(),
			status: text.nullish(),
			platform: text.nullish(),
			name: text.nullish(),
			urls: open.nullish(),
			variations: open.nullish(),
			goals: open.nullish(),
		}),
	}),
	'drafts.update': z.looseObject({
		_data: z.looseObject({
			draftId: id.nullish(),
			createdOn: count.nullish(),
			createdBy: open.nullish(),
		}),
	}),
	'drafts.delete': z.null(),
	'campaigns.list': z.looseObject({ _data: open }),
	'campaigns.create': z.looseObject({
		_data: z.looseObject({
			id: id.nullish(),
			status: text.nullish(),
			goals: open.nullish(),
		}),
	}),
	'campaigns.get': z.looseObject({
		_data: z.looseObject({
			id: id.nullish(),
			name: text.nullish(),
			type: text.nullish(),
			status: text.nullish(),
			platform: text.nullish(),
			createdOn: count.nullish(),
			percentTraffic: count.nullish(),
			primaryUrl: text.nullish(),
			urls: open.nullish(),
			labels: open.nullish(),
			goals: open.nullish(),
			variations: open.nullish(),
			thresholds: open.nullish(),
			variationGoalData: open.nullish(),
			stats: open.nullish(),
		}),
	}),
	'campaigns.update': z.looseObject({
		_data: z.looseObject({
			id: id.nullish(),
			name: text.nullish(),
			type: text.nullish(),
			status: text.nullish(),
			platform: text.nullish(),
			createdOn: count.nullish(),
			percentTraffic: count.nullish(),
			primaryUrl: text.nullish(),
			urls: open.nullish(),
			labels: open.nullish(),
			goals: open.nullish(),
			variations: open.nullish(),
			thresholds: open.nullish(),
			variationGoalData: open.nullish(),
			stats: open.nullish(),
		}),
	}),
	'campaigns.setStatus': z.looseObject({
		_data: z.looseObject({ status: text.nullish(), ids: open.nullish() }),
	}),
	'goals.list': z.looseObject({
		_data: z.array(
			z.looseObject({
				id: id.nullish(),
				name: text.nullish(),
				type: text.nullish(),
				isPrimary: flag.nullish(),
				urls: open.nullish(),
				excludedUrls: open.nullish(),
				cssSelectors: open.nullish(),
				isCreatedInEditor: flag.nullish(),
			}),
		),
	}),
	'goals.create': z.looseObject({
		_data: z.looseObject({
			id: id.nullish(),
			name: text.nullish(),
			type: text.nullish(),
			isPrimary: flag.nullish(),
			urls: open.nullish(),
			excludedUrls: open.nullish(),
			cssSelectors: open.nullish(),
			isCreatedInEditor: flag.nullish(),
		}),
	}),
	'goals.get': z.looseObject({
		_data: z.looseObject({
			id: id.nullish(),
			name: text.nullish(),
			type: text.nullish(),
			isPrimary: flag.nullish(),
			urls: open.nullish(),
			excludedUrls: open.nullish(),
			cssSelectors: open.nullish(),
			isCreatedInEditor: flag.nullish(),
		}),
	}),
	'goals.update': z.looseObject({
		_data: z.looseObject({
			id: id.nullish(),
			name: text.nullish(),
			type: text.nullish(),
			isPrimary: flag.nullish(),
			urls: open.nullish(),
			excludedUrls: open.nullish(),
			cssSelectors: open.nullish(),
			isCreatedInEditor: flag.nullish(),
		}),
	}),
	'goals.delete': z.null(),
	'variations.list': z.looseObject({
		_data: z.array(
			z.looseObject({
				id: id.nullish(),
				name: text.nullish(),
				isControl: flag.nullish(),
				isDisabled: flag.nullish(),
				percentSplit: count.nullish(),
				editorData: open.nullish(),
				sectionId: id.nullish(),
				heatmapThumbUrl: text.nullish(),
				screenshots: open.nullish(),
			}),
		),
	}),
	'variations.create': z.looseObject({
		_data: z.looseObject({
			id: id.nullish(),
			name: text.nullish(),
			isControl: flag.nullish(),
			isDisabled: flag.nullish(),
			percentSplit: count.nullish(),
			editorData: open.nullish(),
			sectionId: id.nullish(),
			heatmapThumbUrl: text.nullish(),
			screenshots: open.nullish(),
		}),
	}),
	'variations.get': z.looseObject({
		_data: z.looseObject({
			id: id.nullish(),
			name: text.nullish(),
			isControl: flag.nullish(),
			isDisabled: flag.nullish(),
			percentSplit: count.nullish(),
			editorData: open.nullish(),
			sectionId: id.nullish(),
			heatmapThumbUrl: text.nullish(),
			screenshots: open.nullish(),
		}),
	}),
	'variations.update': z.looseObject({
		_data: z.looseObject({
			id: id.nullish(),
			name: text.nullish(),
			isControl: flag.nullish(),
			isDisabled: flag.nullish(),
			percentSplit: count.nullish(),
			editorData: open.nullish(),
			sectionId: id.nullish(),
			heatmapThumbUrl: text.nullish(),
			screenshots: open.nullish(),
		}),
	}),
	'variations.delete': z.null(),
	'sections.list': z.looseObject({
		_data: z.array(
			z.looseObject({
				id: id.nullish(),
				name: text.nullish(),
				cssSelector: text.nullish(),
				variations: open.nullish(),
			}),
		),
	}),
	'sections.create': z.looseObject({
		_data: z.array(
			z.looseObject({
				id: id.nullish(),
				name: text.nullish(),
				cssSelector: text.nullish(),
				variations: open.nullish(),
			}),
		),
	}),
	'sections.get': z.looseObject({
		_data: z.looseObject({
			id: id.nullish(),
			name: text.nullish(),
			cssSelector: text.nullish(),
			variations: open.nullish(),
		}),
	}),
	'sections.rename': z.looseObject({
		_data: z.looseObject({
			id: id.nullish(),
			name: text.nullish(),
			cssSelector: text.nullish(),
			variations: open.nullish(),
		}),
	}),
	'sections.delete': z.null(),
	'labels.list': z.looseObject({
		_data: z.array(z.looseObject({ id: id.nullish(), name: text.nullish() })),
	}),
	'labels.add': z.looseObject({
		_data: z.array(z.looseObject({ id: id.nullish(), name: text.nullish() })),
	}),
	'labels.remove': z.null(),
	'metricReports.list': z.looseObject({
		_data: z.looseObject({
			partialCollection: z
				.array(
					z.looseObject({
						id: id.nullish(),
						name: text.nullish(),
						status: text.nullish(),
						type: text.nullish(),
						platform: text.nullish(),
						createdOn: count.nullish(),
						modifiedOn: count.nullish(),
						isDeleted: flag.nullish(),
						dataIntervalRange: open.nullish(),
						goals: open.nullish(),
					}),
				)
				.nullish(),
			totalCount: count.nullish(),
			offset: count.nullish(),
			limit: count.nullish(),
		}),
	}),
	'metricReports.get': z.looseObject({
		_data: z.looseObject({
			id: id.nullish(),
			name: text.nullish(),
			status: text.nullish(),
			type: text.nullish(),
			platform: text.nullish(),
			createdOn: count.nullish(),
			modifiedOn: count.nullish(),
			isDeleted: flag.nullish(),
			dataIntervalRange: open.nullish(),
			goals: open.nullish(),
		}),
	}),
	'widgets.list': z.looseObject({ _data: open }),
	'widgets.create': told({
		id: count.nullish(),
		_data: open.nullish(),
	}).nullable(),
	'widgets.get': z.looseObject({ _data: open }),
	'widgets.update': z.looseObject({ _data: open }),
	'widgets.delete': z.null(),
	'widgets.listCampaigns': z.looseObject({ _data: open }),
	'widgets.createMany': z.looseObject({
		_data: z.array(z.looseObject({ id: id.nullish() })),
	}),
	'flags.list': open,
	'flags.create': told({ _data: open.nullish() }).nullable(),
	'flags.get': open,
	'flags.update': told({ _data: open.nullish() }).nullable(),
	'flags.delete': told({ success: z.literal('ok') }).nullable(),
	'flags.setEnabled': told({ _data: open.nullish() }).nullable(),
	'projects.list': z.looseObject({
		_data: z.array(
			z.looseObject({
				id: id.nullish(),
				name: text.nullish(),
				createdOn: count.nullish(),
				modifiedOn: count.nullish(),
				languages: open.nullish(),
				environments: open.nullish(),
			}),
		),
	}),
	'flagRules.list': open,
	'flagRules.create': told({ _data: open.nullish() }).nullable(),
	'flagRules.get': open,
	'flagRules.update': told({ _data: open.nullish() }).nullable(),
	'flagRules.delete': told({ _data: open.nullish() }).nullable(),
	'flagRules.setEnabled': told({ _data: open.nullish() }).nullable(),
	'websites.list': z.looseObject({
		_data: z.array(
			z.looseObject({
				id: id.nullish(),
				accountId: id.nullish(),
				name: text.nullish(),
				domain: text.nullish(),
				platform: text.nullish(),
				isArchived: flag.nullish(),
				archivedAt: open.nullish(),
				isRegistered: flag.nullish(),
				createdAt: count.nullish(),
				lastUpdatedAt: count.nullish(),
				lastActivity: open.nullish(),
				status: text.nullish(),
			}),
		),
	}),
	'websites.get': z.looseObject({
		_data: z.looseObject({
			id: id.nullish(),
			accountId: id.nullish(),
			name: text.nullish(),
			domain: text.nullish(),
			platform: text.nullish(),
			isArchived: flag.nullish(),
			archivedAt: open.nullish(),
			isRegistered: flag.nullish(),
			createdAt: count.nullish(),
			lastUpdatedAt: count.nullish(),
			lastActivity: open.nullish(),
			status: text.nullish(),
		}),
	}),
	'websites.getCode': z.looseObject({
		_data: z.looseObject({ code: text.nullish() }),
	}),
	'websites.getCodeSettings': z.looseObject({
		_data: z.looseObject({
			codeType: text.nullish(),
			settingsTimeout: count.nullish(),
			libraryTimeout: count.nullish(),
			useJquery: flag.nullish(),
			rocketLoader: flag.nullish(),
			hideBodyHtml: flag.nullish(),
			id: id.nullish(),
		}),
	}),
	'websites.updateCodeSettings': z.looseObject({
		_data: z.looseObject({
			codeType: text.nullish(),
			settingsTimeout: count.nullish(),
			libraryTimeout: count.nullish(),
			useJquery: flag.nullish(),
			rocketLoader: flag.nullish(),
			hideBodyHtml: flag.nullish(),
			id: id.nullish(),
		}),
	}),
	'workspaces.getCode': z.looseObject({
		_data: z.looseObject({ sync: text.nullish() }),
	}),
	'pageInsights.get': z.looseObject({
		_data: z.looseObject({ stats: open.nullish() }),
	}),
	'users.list': z.looseObject({
		_data: z.array(
			z.looseObject({
				id: id.nullish(),
				name: text.nullish(),
				email: text.nullish(),
				permission: text.nullish(),
				account: count.nullish(),
				createdOn: count.nullish(),
				phone: text.nullish(),
				country: text.nullish(),
				department: text.nullish(),
				title: text.nullish(),
			}),
		),
	}),
	'users.get': z.looseObject({
		_data: z.looseObject({
			id: id.nullish(),
			name: text.nullish(),
			email: text.nullish(),
			permission: text.nullish(),
			account: count.nullish(),
			createdOn: count.nullish(),
			phone: text.nullish(),
			country: text.nullish(),
			department: text.nullish(),
			title: text.nullish(),
		}),
	}),
	'users.update': z.looseObject({
		_data: z.looseObject({
			id: id.nullish(),
			name: text.nullish(),
			email: text.nullish(),
			permission: text.nullish(),
			account: count.nullish(),
			createdOn: count.nullish(),
			phone: text.nullish(),
			country: text.nullish(),
			department: text.nullish(),
			title: text.nullish(),
		}),
	}),
	'users.setPermission': z.looseObject({
		_data: z.looseObject({
			id: id.nullish(),
			name: text.nullish(),
			email: text.nullish(),
			permission: text.nullish(),
			account: count.nullish(),
			createdOn: count.nullish(),
			phone: text.nullish(),
			country: text.nullish(),
			department: text.nullish(),
			title: text.nullish(),
		}),
	}),
	'users.delete': z.null(),
	'thresholds.get': z.looseObject({
		_data: z.looseObject({
			winningPercent: count.nullish(),
			losingPercent: count.nullish(),
			visitors: count.nullish(),
		}),
	}),
	'thresholds.update': z.looseObject({
		_data: z.looseObject({
			winningPercent: count.nullish(),
			losingPercent: count.nullish(),
			visitors: count.nullish(),
		}),
	}),
	'integrations.list': z.looseObject({ _data: open }),
	'integrations.delete': told({ _data: open.nullish() }).nullable(),
	'billing.get': z.looseObject({
		_data: z.looseObject({
			paymentProcessor: text.nullish(),
			customerName: text.nullish(),
			billingAddress: text.nullish(),
			paymentMethod: text.nullish(),
		}),
	}),
	'billing.listCycles': z.looseObject({
		_data: z.array(
			z.looseObject({
				id: id.nullish(),
				visitorsAllowed: count.nullish(),
				visitorsUsed: count.nullish(),
				plan: open.nullish(),
				isCurrent: flag.nullish(),
				usages: open.nullish(),
				invoice: open.nullish(),
			}),
		),
	}),
	'billing.getInvoice': FileOutputSchema,
	'partners.get': z.looseObject({ _data: open }),
	'attributeLists.create': z.looseObject({
		_data: z.looseObject({
			id: id.nullish(),
			name: text.nullish(),
			description: text.nullish(),
			createdOn: count.nullish(),
			updatedOn: count.nullish(),
			source: text.nullish(),
			status: text.nullish(),
		}),
	}),
	'attributeLists.replace': told({ _data: open.nullish() }).nullable(),
};
