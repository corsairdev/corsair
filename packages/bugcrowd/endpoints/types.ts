// Contracts from https://docs.bugcrowd.com/api/1.4.1/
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
	id: z.string().nullish(),
	type: z.string(),
	attributes: z
		.looseObject({
			name: z.string().nullish(),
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

export const bugcrowdEndpointInputSchemas = {
	'organizations.get': z.strictObject({ id: pathId }),
	'organizations.listOrganizationMembers': z.strictObject({
		id: pathId,
		'page[limit]': z.number().int().positive().optional(),
		'page[offset]': z.number().int().nonnegative().optional(),
	}),
	'organizations.listProgramRoles': z.strictObject({
		id: pathId,
		'filter[user_id]': z.string().min(1).optional(),
		'filter[program_id]': z.string().min(1).optional(),
	}),
	'organizations.getOrganizationMember': z.strictObject({
		id: pathId,
		member_id: pathId,
	}),
	'organizations.list': z.strictObject({
		'page[limit]': z.number().int().positive().optional(),
		'page[offset]': z.number().int().nonnegative().optional(),
		sort: z.string().min(1).optional(),
	}),
	'teams.list': z.strictObject({
		'page[limit]': z.number().int().positive().optional(),
		'page[offset]': z.number().int().nonnegative().optional(),
	}),
	'teams.get': z.strictObject({ id: pathId }),
	'teams.getTeamMember': z.strictObject({
		id: pathId,
		member_id: pathId,
		'page[limit]': z.number().int().positive().optional(),
		'page[offset]': z.number().int().nonnegative().optional(),
	}),
	'teams.listTeamMembers': z.strictObject({
		id: pathId,
		'page[limit]': z.number().int().positive().optional(),
		'page[offset]': z.number().int().nonnegative().optional(),
	}),
	'authorizationLogs.list': z.strictObject({
		'filter[organization_id]': z.string().min(1).optional(),
		'filter[start_date]': z.string().min(1),
		'filter[end_date]': z.string().min(1),
	}),
	'disclosureRequests.list': z.strictObject({
		'filter[status]': z.string().min(1).optional(),
	}),
	'engagements.list': z.strictObject({
		'page[limit]': z.number().int().positive().optional(),
		'page[offset]': z.number().int().nonnegative().optional(),
		sort: z.string().min(1).optional(),
	}),
	'engagements.get': z.strictObject({ id: pathId }),
	'authenticationLogs.list': z.strictObject({
		'filter[organization_id]': z.string().min(1).optional(),
		'page[limit]': z.number().int().positive().optional(),
		'page[offset]': z.number().int().nonnegative().optional(),
		'filter[start_date]': z.string().min(1),
		'filter[end_date]': z.string().min(1),
	}),
	'programs.list': z.strictObject({
		'page[limit]': z.number().int().positive().optional(),
		'page[offset]': z.number().int().nonnegative().optional(),
		'filter[organization_id]': z.string().min(1).optional(),
		sort: z.string().min(1).optional(),
	}),
	'programs.get': z.strictObject({ id: pathId }),
	'submissions.getSubComments': z.strictObject({
		id: pathId,
		'page[limit]': z.number().int().positive().optional(),
		'page[offset]': z.number().int().nonnegative().optional(),
		'filter[visibility_scope]': z.string().min(1).optional(),
	}),
	'submissions.getSubActivities': z.strictObject({
		id: pathId,
		'page[limit]': z.number().int().positive().optional(),
		'page[offset]': z.number().int().nonnegative().optional(),
		'filter[key]': z.string().min(1).optional(),
	}),
	'submissions.get': z.strictObject({ id: pathId }),
	'submissions.list': z.strictObject({
		'page[limit]': z.number().int().positive().optional(),
		'page[offset]': z.number().int().nonnegative().optional(),
		'filter[assignees]': z.string().min(1).optional(),
		'filter[assignee]': z.string().min(1).optional(),
		'filter[engagement]': z.string().min(1).optional(),
		'filter[blocked_by]': z.string().min(1).optional(),
		'filter[duplicate]': z.string().min(1).optional(),
		'filter[payments]': z.string().min(1).optional(),
		'filter[points]': z.string().min(1).optional(),
		'filter[program]': z.string().min(1).optional(),
		'filter[researcher]': z.string().min(1).optional(),
		'filter[retest]': z.string().min(1).optional(),
		'filter[search]': z.string().min(1).optional(),
		'filter[severity]': z.string().min(1).optional(),
		'filter[source]': z.string().min(1).optional(),
		'filter[state]': z.string().min(1).optional(),
		'filter[submitted]': z.string().min(1).optional(),
		'filter[target]': z.string().min(1).optional(),
		'filter[target_type]': z.string().min(1).optional(),
		'filter[updated]': z.string().min(1).optional(),
		'filter[last_activity_feed_item_created_at]': z.string().min(1).optional(),
		'filter[vrt]': z.string().min(1).optional(),
		sort: z.string().min(1).optional(),
	}),
	'monetaryRewards.get': z.strictObject({ id: pathId }),
};
export const bugcrowdEndpointOutputSchemas = {
	'organizations.get': item,
	'organizations.listOrganizationMembers': page,
	'organizations.listProgramRoles': page,
	'organizations.getOrganizationMember': item,
	'organizations.list': page,
	'teams.list': page,
	'teams.get': item,
	'teams.getTeamMember': item,
	'teams.listTeamMembers': page,
	'authorizationLogs.list': page,
	'disclosureRequests.list': page,
	'engagements.list': page,
	'engagements.get': item,
	'authenticationLogs.list': page,
	'programs.list': page,
	'programs.get': item,
	'submissions.getSubComments': page,
	'submissions.getSubActivities': page,
	'submissions.get': item,
	'submissions.list': page,
	'monetaryRewards.get': item,
};
