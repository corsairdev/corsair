// Contracts from https://api.hackerone.com/customer-resources/
import { z } from 'zod';

const pathId = z
	.string()
	.trim()
	.min(1)
	.max(512)
	.refine((s) => s !== '.' && s !== '..' && !/[\\/?#%\u0000-\u001f]/.test(s));
const numeric = z.union([
	z.number(),
	z.string().regex(/^-?\d+(?:\.\d+)?(?:e[+-]?\d+)?$/i),
]);
const resource = z.looseObject({
	id: z.union([z.string(), z.number()]).nullish(),
	type: z.string(),
	attributes: z
		.looseObject({
			name: z.string().nullish(),
			state: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.nullish(),
});
const page = z.looseObject({
	data: z.array(resource),
	links: z.record(z.string(), z.unknown()).nullish(),
});
const item = z.looseObject({ data: resource });

export const hackeroneEndpointInputSchemas = {
	'organizations.list': z.strictObject({
		'page[number]': z.number().int().optional(),
		'page[size]': z.number().int().optional(),
	}),
	'organizations.eligibilitySettings': z.strictObject({
		organization_id: pathId,
		'page[number]': z.number().int().optional(),
		'page[size]': z.number().int().optional(),
	}),
	'organizations.eligibilitySettingsDetail': z.strictObject({
		organization_id: pathId,
		id: pathId,
	}),
	'organizations.inboxes': z.strictObject({
		organization_id: pathId,
		'page[number]': z.number().int().optional(),
		'page[size]': z.number().int().optional(),
	}),
	'organizations.groupsDetail': z.strictObject({
		organization_id: pathId,
		id: pathId,
	}),
	'organizations.groups': z.strictObject({
		organization_id: pathId,
		'page[number]': z.number().int().optional(),
		'page[size]': z.number().int().optional(),
	}),
	'organizations.members': z.strictObject({
		organization_id: pathId,
		'page[number]': z.number().int().optional(),
		'page[size]': z.number().int().optional(),
	}),
	'organizations.membersDetail': z.strictObject({
		organization_id: pathId,
		id: pathId,
	}),
	'organizations.programs': z.strictObject({
		organization_id: pathId,
		'page[number]': z.number().int().optional(),
		'page[size]': z.number().int().optional(),
	}),
	'programs.list': z.strictObject({
		'page[number]': z.number().int().optional(),
		'page[size]': z.number().int().optional(),
	}),
	'programs.allowedReporters': z.strictObject({
		id: pathId,
		'page[number]': z.number().int().optional(),
		'page[size]': z.number().int().optional(),
	}),
	'programs.bountyTable': z.strictObject({ id: pathId }),
	'programs.campaigns': z.strictObject({
		id: pathId,
		'page[number]': z.number().int().optional(),
		'page[size]': z.number().int().optional(),
	}),
	'programs.commonResponses': z.strictObject({
		id: pathId,
		'page[number]': z.number().int().optional(),
		'page[size]': z.number().int().optional(),
	}),
	'programs.members': z.strictObject({
		id: pathId,
		'filter[exclude_system_users]': z.boolean().optional(),
		'page[number]': z.number().int().optional(),
		'page[size]': z.number().int().optional(),
	}),
	'programs.reporters': z.strictObject({
		id: pathId,
		'page[number]': z.number().int().optional(),
		'page[size]': z.number().int().optional(),
	}),
	'programs.swag': z.strictObject({
		id: pathId,
		'page[number]': z.number().int().optional(),
		'page[size]': z.number().int().optional(),
	}),
	'programs.thanks': z.strictObject({
		id: pathId,
		'page[number]': z.number().int().optional(),
		'page[size]': z.number().int().optional(),
	}),
	'programs.triageReviews': z.strictObject({
		id: pathId,
		'page[number]': z.number().int().optional(),
		'page[size]': z.number().int().optional(),
	}),
	'programs.get': z.strictObject({ id: pathId }),
	'reports.list': z.strictObject({
		'filter[program][]': z.array(z.string().min(1)).optional(),
		'filter[inbox_ids][]': z.array(z.number().int()).optional(),
		'filter[reporter][]': z.array(z.string().min(1)).optional(),
		'filter[assignee][]': z.array(z.string().min(1)).optional(),
		'filter[state][]': z.array(z.string().min(1)).optional(),
		'filter[id][]': z.array(z.number().int()).optional(),
		'filter[weakness_id][]': z.array(z.number().int()).optional(),
		'filter[severity][]': z.array(z.string().min(1)).optional(),
		'filter[asset_ids][]': z.array(z.number().int()).optional(),
		'filter[hacker_published]': z.boolean().optional(),
		'filter[hai_is_priority]': z.boolean().optional(),
		'filter[created_at__gt]': z.string().min(1).optional(),
		'filter[created_at__lt]': z.string().min(1).optional(),
		'filter[submitted_at__gt]': z.string().min(1).optional(),
		'filter[submitted_at__lt]': z.string().min(1).optional(),
		'filter[triaged_at__gt]': z.string().min(1).optional(),
		'filter[triaged_at__lt]': z.string().min(1).optional(),
		'filter[triaged_at__null]': z.boolean().optional(),
		'filter[closed_at__gt]': z.string().min(1).optional(),
		'filter[closed_at__lt]': z.string().min(1).optional(),
		'filter[closed_at__null]': z.boolean().optional(),
		'filter[disclosed_at__gt]': z.string().min(1).optional(),
		'filter[disclosed_at__lt]': z.string().min(1).optional(),
		'filter[disclosed_at__null]': z.boolean().optional(),
		'filter[reporter_agreed_on_going_public]': z.boolean().optional(),
		'filter[bounty_awarded_at__gt]': z.string().min(1).optional(),
		'filter[bounty_awarded_at__lt]': z.string().min(1).optional(),
		'filter[bounty_awarded_at__null]': z.boolean().optional(),
		'filter[swag_awarded_at__gt]': z.string().min(1).optional(),
		'filter[swag_awarded_at__lt]': z.string().min(1).optional(),
		'filter[swag_awarded_at__null]': z.boolean().optional(),
		'filter[last_reporter_activity_at__gt]': z.string().min(1).optional(),
		'filter[last_reporter_activity_at__lt]': z.string().min(1).optional(),
		'filter[first_program_activity_at__gt]': z.string().min(1).optional(),
		'filter[first_program_activity_at__lt]': z.string().min(1).optional(),
		'filter[first_program_activity_at__null]': z.boolean().optional(),
		'filter[last_program_activity_at__gt]': z.string().min(1).optional(),
		'filter[last_program_activity_at__lt]': z.string().min(1).optional(),
		'filter[last_activity_at__gt]': z.string().min(1).optional(),
		'filter[last_activity_at__lt]': z.string().min(1).optional(),
		'filter[last_public_activity_at__gt]': z.string().min(1).optional(),
		'filter[last_public_activity_at__lt]': z.string().min(1).optional(),
		'filter[keyword]': z.string().min(1).optional(),
		'filter[issue_tracker_reference_id]': z.string().min(1).optional(),
		'filter[issue_tracker_reference_id__null]': z.boolean().optional(),
		'filter[custom_fields][]': z.array(z.string().min(1)).optional(),
		sort: z.string().min(1).optional(),
		'page[number]': z.number().int().optional(),
		'page[size]': z.number().int().optional(),
	}),
	'reports.get': z.strictObject({ id: pathId }),
};
export const hackeroneEndpointOutputSchemas = {
	'organizations.list': page,
	'organizations.eligibilitySettings': page,
	'organizations.eligibilitySettingsDetail': item,
	'organizations.inboxes': page,
	'organizations.groupsDetail': item,
	'organizations.groups': page,
	'organizations.members': page,
	'organizations.membersDetail': item,
	'organizations.programs': page,
	'programs.list': page,
	'programs.allowedReporters': page,
	'programs.bountyTable': item,
	'programs.campaigns': page,
	'programs.commonResponses': z.looseObject({
		data: z.array(
			z.looseObject({
				id: z.string(),
				attributes: z.looseObject({ title: z.string().nullish() }),
			}),
		),
	}),
	'programs.members': page,
	'programs.reporters': page,
	'programs.swag': page,
	'programs.thanks': page,
	'programs.triageReviews': page,
	'programs.get': item,
	'reports.list': page,
	'reports.get': item,
};
