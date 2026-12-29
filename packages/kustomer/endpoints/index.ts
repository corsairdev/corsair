import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { Request } from '../client';
import { send, storedValue } from '../client';
import type { KustomerContext } from '../index';

const outboundHook = z.looseObject({
	name: z.string().min(1),
	url: z.url({ protocol: /^https$/ }),
	events: z.array(z.string().min(1)).min(1),
	enabled: z.boolean().optional(),
	headers: z
		.array(z.strictObject({ name: z.string(), value: z.string() }))
		.optional(),
});
const webhookFields = z.looseObject({
	name: z.string().nullish(),
	url: z.string().nullish(),
	enabled: z.boolean().nullish(),
	events: z.array(z.string()).nullish(),
});
const createdWebhookAttributes = webhookFields
	.extend({ token: z.string().nullish() })
	.transform(({ headers: _headers, ...rest }) => rest);
const webhookAttributes = webhookFields.transform(
	({ token: _token, headers: _headers, ...rest }) => rest,
);

function operation<I extends z.ZodType, O extends z.ZodType>(
	description: string,
	riskLevel: 'read' | 'destructive' | 'write',
	input: I,
	output: O,
	wire: (args: z.output<I>) => Request,
) {
	const endpoint: CorsairEndpoint<
		KustomerContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, args) => {
		const parsed = input.safeParse(args);
		if (!parsed.success)
			throw new Error(
				'Invalid Kustomer input (' + parsed.error.issues[0]?.code + ')',
			);
		const result = output.safeParse(
			await send(
				ctx.key.startsWith('{')
					? ctx.key
					: JSON.stringify({
							key: ctx.key,
							organization:
								(await storedValue(() => ctx.keys.get_organization())) ??
								(ctx.tenantId === 'default' &&
								'hasExplicitAccount' in ctx &&
								ctx.hasExplicitAccount === false
									? ctx.options.organization
									: undefined),
						}),
				wire(parsed.data),
			),
		);
		if (!result.success)
			throw new Error(
				'Unexpected Kustomer response. ' +
					(riskLevel === 'read'
						? 'Check the API version.'
						: 'Check the account before resubmitting.'),
			);
		return result.data;
	};
	return { endpoint, description, riskLevel, input, output };
}
const resource = z.looseObject({
	id: z.string().min(1),
	type: z.string().min(1),
});
const operations = {
	'customers.getCustomers': operation(
		'Get customers',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					sort: z.string().min(1).optional(),
					page: z.int().optional(),
					pageSize: z.int().optional(),
					'filter[createdAt][gt]': z.string().min(1).optional(),
					'filter[createdAt][gte]': z.string().min(1).optional(),
					'filter[createdAt][lt]': z.string().min(1).optional(),
					'filter[createdAt][lte]': z.string().min(1).optional(),
					'filter[updatedAt][gt]': z.string().min(1).optional(),
					'filter[updatedAt][gte]': z.string().min(1).optional(),
					'filter[updatedAt][lt]': z.string().min(1).optional(),
					'filter[updatedAt][lte]': z.string().min(1).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				meta: z.json().nullish(),
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z.json().nullish(),
							relationships: z.json().nullish(),
						}),
					)
					.nullish(),
				links: z.json().nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({ method: 'GET', path: `/v1/customers`, query: a.query }),
	),
	'teams.addTeamMember': operation(
		'Add Team Member',
		'write',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({ members: z.array(z.string()).min(1) }).optional(),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'POST',
			path: `/v1/teams/${encodeURIComponent(String(a['id']))}/members`,
			body: a.body,
		}),
	),
	'roleGroups.createARoleGroup': operation(
		'Create a Role Group',
		'destructive',
		z.strictObject({
			body: z
				.looseObject({
					name: z.string().min(1),
					description: z.string().min(1).optional(),
					display: z.boolean().optional(),
					roles: z.array(z.string()).min(1).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({ method: 'POST', path: `/v1/role-groups`, body: a.body }),
	),
	'users.createInviteNewUser': operation(
		'Create / Invite New User',
		'destructive',
		z.strictObject({
			body: z
				.looseObject({
					displayName: z.string().min(1).optional(),
					avatarUrl: z.string().min(1).optional(),
					name: z.string().min(1),
					email: z.string().min(1),
					mobile: z.string().min(1).optional(),
					emailSignature: z.string().min(1).optional(),
					userType: z.string().min(1).optional(),
					roleGroups: z.array(z.string()).min(1).optional(),
					roles: z.array(z.string()).min(1).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({ method: 'POST', path: `/v1/users`, body: a.body }),
	),
	'teams.createTeam': operation(
		'Create Team',
		'write',
		z.strictObject({
			body: z
				.looseObject({
					icon: z.string().min(1).optional(),
					name: z.string().min(1),
					displayName: z.string().min(1).optional(),
					createdAt: z.string().min(1).optional(),
					importedAt: z.string().min(1).optional(),
					members: z.array(z.string()).min(1).optional(),
					externalId: z.string().min(1).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({ method: 'POST', path: `/v1/teams`, body: a.body }),
	),
	'roleGroups.deleteARoleGroup': operation(
		'Delete a Role Group',
		'destructive',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ status: z.literal(204) }),
		(a) => ({
			method: 'DELETE',
			path: `/v1/role-groups/${encodeURIComponent(String(a['id']))}`,
			empty: [204],
		}),
	),
	'teamsByID.deleteTeam': operation(
		'Delete Team',
		'destructive',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ status: z.literal(204) }),
		(a) => ({
			method: 'DELETE',
			path: `/v1/teams/${encodeURIComponent(String(a['id']))}`,
			empty: [204],
		}),
	),
	'roleGroups.getARoleGroupByID': operation(
		'Get A Role Group By ID',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/role-groups/${encodeURIComponent(String(a['id']))}`,
		}),
	),
	'teams.getAUserSTeams': operation(
		"Get a User's Teams",
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					page: z.int().optional(),
					pageSize: z.int().optional(),
					include: z.string().min(1).optional(),
					fields: z.string().min(1).optional(),
					deleted: z.boolean().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				meta: z.json().nullish(),
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z.json().nullish(),
							relationships: z.json().nullish(),
						}),
					)
					.nullish(),
				links: z.json().nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/users/${encodeURIComponent(String(a['id']))}/teams`,
			query: a.query,
		}),
	),
	'roleGroups.getAllRoleGroups': operation(
		'Get All Role Groups',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					page: z.int().optional(),
					pageSize: z.int().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				meta: z.json().nullish(),
				links: z.json().nullish(),
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z.json().nullish(),
							relationships: z.json().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({ method: 'GET', path: `/v1/role-groups`, query: a.query }),
	),
	'users.getCurrentUser': operation(
		'Get Current User',
		'read',
		z.strictObject({}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({ method: 'GET', path: `/v1/users/current` }),
	),
	'usersByID.getMultipleUsersByIDs': operation(
		'Get Multiple Users by IDs',
		'read',
		z.strictObject({
			ids: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z.json().nullish(),
							relationships: z.json().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/users/${encodeURIComponent(String(a['ids']))}`,
		}),
	),
	'teamsByID.getTeamByID': operation(
		'Get Team by ID',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/teams/${encodeURIComponent(String(a['id']))}`,
		}),
	),
	'teams.getTeams': operation(
		'Get Teams',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					page: z.int().optional(),
					pageSize: z.int().optional(),
					fields: z.string().min(1).optional(),
					deleted: z.boolean().optional(),
					roleGroups: z.string().min(1).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				meta: z.json().nullish(),
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z.json().nullish(),
							relationships: z.json().nullish(),
						}),
					)
					.nullish(),
				links: z.json().nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({ method: 'GET', path: `/v1/teams`, query: a.query }),
	),
	'usersByID.getUserByID': operation(
		'Get User by ID',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/users/${encodeURIComponent(String(a['id']))}`,
		}),
	),
	'users.getUsers': operation(
		'Get Users',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					page: z.int().optional(),
					pageSize: z.int().optional(),
					pending: z.boolean().optional(),
					deleted: z.boolean().optional(),
					userType: z.string().min(1).optional(),
					email: z.string().min(1).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				meta: z.json().nullish(),
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z.json().nullish(),
							relationships: z.json().nullish(),
						}),
					)
					.nullish(),
				links: z.json().nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({ method: 'GET', path: `/v1/users`, query: a.query }),
	),
	'teams.removeTeamMember': operation(
		'Remove Team Member',
		'destructive',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({ members: z.array(z.string()).min(1) }).optional(),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'DELETE',
			path: `/v1/teams/${encodeURIComponent(String(a['id']))}/members`,
			body: a.body,
		}),
	),
	'roleGroups.updateARoleGroup': operation(
		'Update a Role Group',
		'destructive',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z
				.looseObject({
					name: z.string().min(1).optional(),
					description: z.string().min(1).optional(),
					display: z.boolean().optional(),
					roles: z.array(z.string()).min(1).optional(),
					meta: z.json().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'PUT',
			path: `/v1/role-groups/${encodeURIComponent(String(a['id']))}`,
			body: a.body,
		}),
	),
	'users.updateCurrentUser': operation(
		'Update Current User',
		'destructive',
		z.strictObject({
			body: z
				.looseObject({
					displayName: z.string().min(1).optional(),
					avatarUrl: z.string().min(1).optional(),
					name: z.string().min(1).optional(),
					email: z.string().min(1).optional(),
					mobile: z.string().min(1).optional(),
					emailSignature: z.string().min(1).optional(),
					deleted: z.boolean().optional(),
					password: z.string().min(1).optional(),
					currentPassword: z.string().min(1).optional(),
					userType: z.string().min(1).optional(),
					roleGroups: z.array(z.string()).min(1).optional(),
					roles: z.array(z.string()).min(1).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({ method: 'PUT', path: `/v1/users/current`, body: a.body }),
	),
	'teamsByID.updateTeamAttributes': operation(
		'Update Team Attributes',
		'write',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z
				.looseObject({
					icon: z.json().optional(),
					name: z.string().min(1).optional(),
					displayName: z.string().min(1).optional(),
					members: z.array(z.string()).min(1).optional(),
					createdAt: z.string().min(1).optional(),
					deleted: z.boolean().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'PATCH',
			path: `/v1/teams/${encodeURIComponent(String(a['id']))}`,
			body: a.body,
		}),
	),
	'teamsByID.updateTeamByID': operation(
		'Update Team by ID',
		'write',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z
				.looseObject({
					icon: z.json().optional(),
					name: z.string().min(1),
					displayName: z.string().min(1).optional(),
					members: z.array(z.string()).min(1).optional(),
					createdAt: z.string().min(1).optional(),
					deleted: z.boolean().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'PUT',
			path: `/v1/teams/${encodeURIComponent(String(a['id']))}`,
			body: a.body,
		}),
	),
	'usersByID.updateUserByID': operation(
		'Update User by ID',
		'destructive',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z
				.looseObject({
					displayName: z.string().min(1).optional(),
					avatarUrl: z.string().min(1).optional(),
					name: z.string().min(1).optional(),
					email: z.string().min(1).optional(),
					mobile: z.string().min(1).optional(),
					emailSignature: z.string().min(1).optional(),
					deleted: z.boolean().optional(),
					password: z.string().min(1).optional(),
					currentPassword: z.string().min(1).optional(),
					userType: z.string().min(1).optional(),
					roleGroups: z.array(z.string()).min(1).optional(),
					roles: z.array(z.string()).min(1).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'PUT',
			path: `/v1/users/${encodeURIComponent(String(a['id']))}`,
			body: a.body,
		}),
	),
	'summaries.batchGetAISummariesByResourceIDs': operation(
		'Batch get AI summaries by resource IDs',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					resourceIds: z.string().min(1).optional(),
					page: z.int().optional(),
					pageSize: z.int().optional(),
					lang: z.string().min(1).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				meta: z.json().nullish(),
				links: z.json().nullish(),
				data: z.array(z.json()).nullish(),
			})
			.refine((a) => ['meta', 'links', 'data'].some((k) => a[k] !== undefined)),
		(a) => ({ method: 'GET', path: `/v1/ai/summaries/batch`, query: a.query }),
	),
	'evaluationTestCases.createAnEvaluationTestCase': operation(
		'Create an evaluation test case',
		'write',
		z.strictObject({
			body: z.looseObject({
				name: z.string().min(1),
				evaluationId: z.string().min(1),
				input: z.string().min(1),
				conversationId: z.string().min(1).optional(),
				messageId: z.string().min(1).optional(),
				resourceId: z.string().min(1),
				resourceType: z.string().min(1),
				toolCalls: z.array(z.json()).min(1).optional(),
				resumeNode: z.string().min(1).optional(),
				expectedOutput: z.string().min(1).optional(),
			}),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => ['data'].some((k) => a[k] !== undefined)),
		(a) => ({
			method: 'POST',
			path: `/v1/ai/evaluation-testcases`,
			body: a.body,
		}),
	),
	'evaluations.createAnEvaluation': operation(
		'Create an evaluation',
		'write',
		z.strictObject({
			body: z.looseObject({
				name: z.string().min(1).optional(),
				automationId: z.string().min(1),
			}),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => ['data'].some((k) => a[k] !== undefined)),
		(a) => ({ method: 'POST', path: `/v1/ai/evaluations`, body: a.body }),
	),
	'evaluationTestCases.deleteAnEvaluationTestCase': operation(
		'Delete an evaluation test case',
		'destructive',
		z.strictObject({
			testCaseId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ status: z.literal(204) }),
		(a) => ({
			method: 'DELETE',
			path: `/v1/ai/evaluation-testcases/${encodeURIComponent(String(a['testCaseId']))}`,
			empty: [204],
		}),
	),
	'evaluations.deleteAnEvaluation': operation(
		'Delete an evaluation',
		'destructive',
		z.strictObject({
			evaluationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ status: z.literal(204) }),
		(a) => ({
			method: 'DELETE',
			path: `/v1/ai/evaluations/${encodeURIComponent(String(a['evaluationId']))}`,
			empty: [204],
		}),
	),
	'automations.getAIAutomationByID': operation(
		'Get AI automation by ID',
		'read',
		z.strictObject({
			automationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => ['data'].some((k) => a[k] !== undefined)),
		(a) => ({
			method: 'GET',
			path: `/v1/ai/automations/${encodeURIComponent(String(a['automationId']))}`,
		}),
	),
	'summaries.getAISummaryByResourceID': operation(
		'Get AI summary by resource ID',
		'read',
		z.strictObject({
			resourceId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z.strictObject({ lang: z.string().min(1).optional() }).optional(),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => ['data'].some((k) => a[k] !== undefined)),
		(a) => ({
			method: 'GET',
			path: `/v1/ai/summaries/${encodeURIComponent(String(a['resourceId']))}`,
			query: a.query,
		}),
	),
	'evaluations.getEvaluationByID': operation(
		'Get evaluation by ID',
		'read',
		z.strictObject({
			evaluationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => ['data'].some((k) => a[k] !== undefined)),
		(a) => ({
			method: 'GET',
			path: `/v1/ai/evaluations/${encodeURIComponent(String(a['evaluationId']))}`,
		}),
	),
	'evaluationRuns.getEvaluationRunByID': operation(
		'Get evaluation run by ID',
		'read',
		z.strictObject({
			runId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => ['data'].some((k) => a[k] !== undefined)),
		(a) => ({
			method: 'GET',
			path: `/v1/ai/evaluation-runs/${encodeURIComponent(String(a['runId']))}`,
		}),
	),
	'evaluationTestCases.getEvaluationTestCaseByID': operation(
		'Get evaluation test case by ID',
		'read',
		z.strictObject({
			testCaseId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => ['data'].some((k) => a[k] !== undefined)),
		(a) => ({
			method: 'GET',
			path: `/v1/ai/evaluation-testcases/${encodeURIComponent(String(a['testCaseId']))}`,
		}),
	),
	'evaluationTestCaseResults.getTestCaseResultByID': operation(
		'Get test case result by ID',
		'read',
		z.strictObject({
			resultId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => ['data'].some((k) => a[k] !== undefined)),
		(a) => ({
			method: 'GET',
			path: `/v1/ai/evaluation-testcase-results/${encodeURIComponent(String(a['resultId']))}`,
		}),
	),
	'automations.listAIAutomations': operation(
		'List AI automations',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					type: z.string().min(1).optional(),
					name: z.string().min(1).optional(),
					triggers: z.string().min(1).optional(),
					page: z.int().optional(),
					pageSize: z.int().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				meta: z.json().nullish(),
				links: z.json().nullish(),
				data: z.array(z.json()).nullish(),
			})
			.refine((a) => ['meta', 'links', 'data'].some((k) => a[k] !== undefined)),
		(a) => ({ method: 'GET', path: `/v1/ai/automations`, query: a.query }),
	),
	'evaluationRuns.listEvaluationRuns': operation(
		'List evaluation runs',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					evaluationIds: z.string().min(1).optional(),
					page: z.int().optional(),
					pageSize: z.int().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				meta: z.json().nullish(),
				links: z.json().nullish(),
				data: z.array(z.json()).nullish(),
			})
			.refine((a) => ['meta', 'links', 'data'].some((k) => a[k] !== undefined)),
		(a) => ({ method: 'GET', path: `/v1/ai/evaluation-runs`, query: a.query }),
	),
	'evaluationTestCaseResults.listEvaluationTestCaseResults': operation(
		'List evaluation test case results',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					evaluationRunIds: z.string().min(1).optional(),
					page: z.int().optional(),
					pageSize: z.int().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				meta: z.json().nullish(),
				links: z.json().nullish(),
				data: z.array(z.json()).nullish(),
			})
			.refine((a) => ['meta', 'links', 'data'].some((k) => a[k] !== undefined)),
		(a) => ({
			method: 'GET',
			path: `/v1/ai/evaluation-testcase-results`,
			query: a.query,
		}),
	),
	'evaluationTestCases.listEvaluationTestCases': operation(
		'List evaluation test cases',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					evaluationIds: z.string().min(1).optional(),
					page: z.int().optional(),
					pageSize: z.int().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				meta: z.json().nullish(),
				links: z.json().nullish(),
				data: z.array(z.json()).nullish(),
			})
			.refine((a) => ['meta', 'links', 'data'].some((k) => a[k] !== undefined)),
		(a) => ({
			method: 'GET',
			path: `/v1/ai/evaluation-testcases`,
			query: a.query,
		}),
	),
	'evaluations.listEvaluationsForAnAutomation': operation(
		'List evaluations for an automation',
		'read',
		z.strictObject({
			automationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					page: z.int().optional(),
					pageSize: z.int().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				meta: z.json().nullish(),
				links: z.json().nullish(),
				data: z.array(z.json()).nullish(),
			})
			.refine((a) => ['meta', 'links', 'data'].some((k) => a[k] !== undefined)),
		(a) => ({
			method: 'GET',
			path: `/v1/ai/automations/${encodeURIComponent(String(a['automationId']))}/evaluations`,
			query: a.query,
		}),
	),
	'evaluations.runAnEvaluation': operation(
		'Run an evaluation',
		'destructive',
		z.strictObject({
			evaluationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({ runsPerTestCase: z.int().optional() }).optional(),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => ['data'].some((k) => a[k] !== undefined)),
		(a) => ({
			method: 'POST',
			path: `/v1/ai/evaluations/${encodeURIComponent(String(a['evaluationId']))}/run`,
			body: a.body,
		}),
	),
	'evaluationTestCases.updateAnEvaluationTestCase': operation(
		'Update an evaluation test case',
		'write',
		z.strictObject({
			testCaseId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				name: z.string().min(1).optional(),
				input: z.string().min(1),
				resourceId: z.string().min(1),
				resourceType: z.string().min(1),
				toolCalls: z.array(z.json()).min(1).optional(),
				resumeNode: z.string().min(1).optional(),
				expectedOutput: z.string().min(1).optional(),
			}),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => ['data'].some((k) => a[k] !== undefined)),
		(a) => ({
			method: 'PUT',
			path: `/v1/ai/evaluation-testcases/${encodeURIComponent(String(a['testCaseId']))}`,
			body: a.body,
		}),
	),
	'evaluations.updateAnEvaluation': operation(
		'Update an evaluation',
		'write',
		z.strictObject({
			evaluationId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({ name: z.string().min(1).optional() }),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => ['data'].some((k) => a[k] !== undefined)),
		(a) => ({
			method: 'PUT',
			path: `/v1/ai/evaluations/${encodeURIComponent(String(a['evaluationId']))}`,
			body: a.body,
		}),
	),
	'cards.createACard': operation(
		'Create a Card',
		'write',
		z.strictObject({
			body: z
				.looseObject({
					app: z.string().min(1).optional(),
					name: z.string().min(1),
					description: z.string().min(1),
					url: z.string().min(1),
					contexts: z.array(z.string()).min(1),
				})
				.optional(),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({ method: 'POST', path: `/v1/cards/available`, body: a.body }),
	),
	'hooksEmailHooks.createEmailHook': operation(
		'Create Email Hook',
		'destructive',
		z.strictObject({
			body: z
				.looseObject({
					title: z.string().min(1),
					description: z.string().min(1).optional(),
					eventName: z.string().min(1).optional(),
					outputTemplate: z.json().optional(),
					outputSchema: z.json().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({ method: 'POST', path: `/v1/hooks/email`, body: a.body }),
	),
	'hooksFormHooks.createFormHookOrgTransaction': operation(
		'Create Form Hook Org Transaction',
		'destructive',
		z.strictObject({
			body: z.record(z.string(), z.json()),
			org: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			hash: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			body: a.body,
			method: 'POST',
			path: `/v1/hooks/form/${encodeURIComponent(String(a['org']))}/${encodeURIComponent(String(a['hash']))}`,
		}),
	),
	'hooksFormHooks.createFormHookTransaction': operation(
		'Create Form Hook Transaction',
		'destructive',
		z.strictObject({
			body: z.record(z.string(), z.json()),
			hash: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			body: a.body,
			method: 'POST',
			path: `/v1/hooks/form/${encodeURIComponent(String(a['hash']))}`,
		}),
	),
	'hooksFormHooks.createFormHook': operation(
		'Create Form Hook',
		'write',
		z.strictObject({
			body: z
				.looseObject({
					title: z.string().min(1),
					description: z.string().min(1).optional(),
					eventName: z.string().min(1).optional(),
					outputTemplate: z.json().optional(),
					outputSchema: z.json().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({ method: 'POST', path: `/v1/hooks/form`, body: a.body }),
	),
	'outboundWebHooks.createOutboundWebhook': operation(
		'Create Outbound Webhook',
		'write',
		z.strictObject({ body: outboundHook }),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: createdWebhookAttributes.nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({ method: 'POST', path: `/v1/outbound-webhooks`, body: a.body }),
	),
	'hooksWebHooks.createWebHookTransaction': operation(
		'Create Web Hook Transaction',
		'destructive',
		z.strictObject({
			body: z.record(z.string(), z.json()),
			hash: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			body: a.body,
			method: 'POST',
			path: `/v1/hooks/web/${encodeURIComponent(String(a['hash']))}`,
		}),
	),
	'hooksWebHooks.createWebHook': operation(
		'Create Web Hook',
		'write',
		z.strictObject({
			body: z
				.looseObject({
					title: z.string().min(1),
					description: z.string().min(1).optional(),
					eventName: z.string().min(1).optional(),
					outputTemplate: z.json().optional(),
					outputSchema: z.json().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({ method: 'POST', path: `/v1/hooks/web`, body: a.body }),
	),
	'cards.deleteACard': operation(
		'Delete a Card',
		'destructive',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ status: z.literal(204) }),
		(a) => ({
			method: 'DELETE',
			path: `/v1/cards/${encodeURIComponent(String(a['id']))}`,
			empty: [204],
		}),
	),
	'outboundWebHooks.deleteOutboundWebhook': operation(
		'Delete Outbound Webhook',
		'destructive',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ status: z.literal(204) }),
		(a) => ({
			method: 'DELETE',
			path: `/v1/outbound-webhooks/${encodeURIComponent(String(a['id']))}`,
			empty: [204],
		}),
	),
	'hooksFormHooks.getAFormHookByID': operation(
		'Get a Form Hook by ID',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/hooks/form/${encodeURIComponent(String(a['id']))}`,
		}),
	),
	'hooksWebHooks.getAWebHookByID': operation(
		'Get a Web Hook by ID',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/hooks/web/${encodeURIComponent(String(a['id']))}`,
		}),
	),
	'hooksEmailHooks.getAnEmailHookByID': operation(
		'Get an Email Hook by ID',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/hooks/email/${encodeURIComponent(String(a['id']))}`,
		}),
	),
	'apps.getAvailableApp': operation(
		'Get Available App',
		'read',
		z.strictObject({
			appVersion: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/apps/available/${encodeURIComponent(String(a['appVersion']))}`,
		}),
	),
	'apps.getAvailableApps': operation(
		'Get Available Apps',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					page: z.int().optional(),
					pageSize: z.int().optional(),
					fields: z.string().min(1).optional(),
					system: z.boolean().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				meta: z.json().nullish(),
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z.json().nullish(),
							relationships: z.json().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({ method: 'GET', path: `/v1/apps/available`, query: a.query }),
	),
	'cards.getCard': operation(
		'Get Card',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/cards/${encodeURIComponent(String(a['id']))}`,
		}),
	),
	'cards.getCards': operation(
		'Get Cards',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					page: z.int().optional(),
					pageSize: z.int().optional(),
					context: z.string().min(1).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				meta: z.json().nullish(),
				links: z.json().nullish(),
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z.json().nullish(),
							relationships: z.json().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({ method: 'GET', path: `/v1/cards`, query: a.query }),
	),
	'hooksEmailHooks.getEmailHookTransactions': operation(
		'Get Email Hook Transactions',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					page: z.int().optional(),
					pageSize: z.int().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				meta: z.json().nullish(),
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z.json().nullish(),
							relationships: z.json().nullish(),
						}),
					)
					.nullish(),
				links: z.json().nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/hooks/email/${encodeURIComponent(String(a['id']))}/transactions`,
			query: a.query,
		}),
	),
	'hooksEmailHooks.getEmailHooks': operation(
		'Get Email Hooks',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					page: z.int().optional(),
					pageSize: z.int().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				meta: z.json().nullish(),
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z.json().nullish(),
							relationships: z.json().nullish(),
						}),
					)
					.nullish(),
				links: z.json().nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({ method: 'GET', path: `/v1/hooks/email`, query: a.query }),
	),
	'hooksFormHooks.gETFormHookTransactions': operation(
		'GET Form Hook Transactions',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					page: z.int().optional(),
					pageSize: z.int().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				meta: z.json().nullish(),
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z.json().nullish(),
							relationships: z.json().nullish(),
						}),
					)
					.nullish(),
				links: z.json().nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/hooks/form/${encodeURIComponent(String(a['id']))}/transactions`,
			query: a.query,
		}),
	),
	'hooksFormHooks.getFormHooks': operation(
		'Get Form Hooks',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					page: z.int().optional(),
					pageSize: z.int().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				meta: z.json().nullish(),
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z.json().nullish(),
							relationships: z.json().nullish(),
						}),
					)
					.nullish(),
				links: z.json().nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({ method: 'GET', path: `/v1/hooks/form`, query: a.query }),
	),
	'apps.getInstalledAppsBySpecificVersion': operation(
		'Get Installed Apps (By Specific Version)',
		'read',
		z.strictObject({
			appVersion: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/apps/${encodeURIComponent(String(a['appVersion']))}`,
		}),
	),
	'apps.getInstalledApps': operation(
		'Get Installed Apps',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					page: z.int().optional(),
					pageSize: z.int().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				meta: z.json().nullish(),
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z.json().nullish(),
							relationships: z.json().nullish(),
						}),
					)
					.nullish(),
				links: z.json().nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({ method: 'GET', path: `/v1/apps`, query: a.query }),
	),
	'kViewsKlassViews.getKViewsByResource': operation(
		'Get KViews by Resource',
		'read',
		z.strictObject({
			resource: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					page: z.int().optional(),
					pageSize: z.int().optional(),
					context: z.string().min(1).optional(),
					enabled: z.boolean().optional(),
					appDisabled: z.boolean().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				meta: z.json().nullish(),
				links: z.json().nullish(),
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z.json().nullish(),
							relationships: z.json().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/kviews/${encodeURIComponent(String(a['resource']))}`,
			query: a.query,
		}),
	),
	'kViewsKlassViews.getKViews': operation(
		'Get KViews',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					page: z.int().optional(),
					pageSize: z.int().optional(),
					appDisabled: z.boolean().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				meta: z.json().nullish(),
				links: z.json().nullish(),
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z.json().nullish(),
							relationships: z.json().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({ method: 'GET', path: `/v1/kviews`, query: a.query }),
	),
	'outboundWebHooks.getOutboundWebhook': operation(
		'Get Outbound Webhook',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: webhookAttributes.nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/outbound-webhooks/${encodeURIComponent(String(a['id']))}`,
		}),
	),
	'hooksWebHooks.getWebHookTransactions': operation(
		'Get Web Hook Transactions',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					page: z.int().optional(),
					pageSize: z.int().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				meta: z.json().nullish(),
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z.json().nullish(),
							relationships: z.json().nullish(),
						}),
					)
					.nullish(),
				links: z.json().nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/hooks/web/${encodeURIComponent(String(a['id']))}/transactions`,
			query: a.query,
		}),
	),
	'hooksWebHooks.getWebHooks': operation(
		'Get Web Hooks',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					page: z.int().optional(),
					pageSize: z.int().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				meta: z.json().nullish(),
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z.json().nullish(),
							relationships: z.json().nullish(),
						}),
					)
					.nullish(),
				links: z.json().nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({ method: 'GET', path: `/v1/hooks/web`, query: a.query }),
	),
	'cards.installACard': operation(
		'Install a Card',
		'destructive',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({ contexts: z.array(z.string()).min(1) }).optional(),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'POST',
			path: `/v1/cards/available/${encodeURIComponent(String(a['id']))}/install`,
			body: a.body,
		}),
	),
	'outboundWebHooks.listOutboundWebhooks': operation(
		'List Outbound Webhooks',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					appDisabled: z.boolean().optional(),
					from: z.string().min(1).optional(),
					'filter[events]': z.string().min(1).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: webhookAttributes.nullish(),
							relationships: z.json().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({ method: 'GET', path: `/v1/outbound-webhooks`, query: a.query }),
	),
	'outboundWebHooks.listSubscribableEvents': operation(
		'List Subscribable Events',
		'read',
		z.strictObject({}),
		z
			.looseObject({ events: z.array(z.string()).nullish() })
			.refine((a) => a['events'] != null),
		(a) => ({ method: 'GET', path: `/v1/outbound-webhooks/events` }),
	),
	'outboundWebHooksTransactions.listTransactionsForWebhook': operation(
		'List Transactions For Webhook',
		'read',
		z.strictObject({
			webhookId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z.json().nullish(),
							relationships: z.json().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/outbound-webhooks/${encodeURIComponent(String(a['webhookId']))}/transactions`,
		}),
	),
	'outboundWebHooksTransactions.listTransactions': operation(
		'List Transactions',
		'read',
		z.strictObject({}),
		z
			.looseObject({
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z.json().nullish(),
							relationships: z.json().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({ method: 'GET', path: `/v1/outbound-webhooks/transactions` }),
	),
	'cards.updateACard': operation(
		'Update a Card',
		'write',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z
				.looseObject({ contexts: z.array(z.string()).min(1).optional() })
				.optional(),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'PUT',
			path: `/v1/cards/${encodeURIComponent(String(a['id']))}`,
			body: a.body,
		}),
	),
	'hooksEmailHooks.updateEmailHook': operation(
		'Update Email Hook',
		'destructive',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z
				.looseObject({
					debug: z.boolean().optional(),
					description: z.string().min(1).optional(),
					title: z.string().min(1).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'PATCH',
			path: `/v1/hooks/email/${encodeURIComponent(String(a['id']))}`,
			body: a.body,
		}),
	),
	'hooksFormHooks.updateFormHook': operation(
		'Update Form Hook',
		'write',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z
				.looseObject({
					debug: z.boolean().optional(),
					description: z.string().min(1).optional(),
					title: z.string().min(1).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'PATCH',
			path: `/v1/hooks/form/${encodeURIComponent(String(a['id']))}`,
			body: a.body,
		}),
	),
	'kViewsKlassViews.updateKView': operation(
		'Update KView',
		'write',
		z.strictObject({
			resource: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z
				.looseObject({
					template: z.string().min(1).optional(),
					context: z.string().min(1).optional(),
					meta: z.json().optional(),
					enabled: z.boolean().optional(),
					advanced: z.boolean().optional(),
					layout: z.array(z.json()).min(1).optional(),
					components: z.json().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'PUT',
			path: `/v1/kviews/${encodeURIComponent(String(a['resource']))}/${encodeURIComponent(String(a['id']))}`,
			body: a.body,
		}),
	),
	'kViewsKlassViews.updateKViewsOrder': operation(
		'Update KViews Order',
		'write',
		z.strictObject({
			resource: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			context: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({ kviews: z.array(z.string()).min(1) }).optional(),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'PUT',
			path: `/v1/kviews/${encodeURIComponent(String(a['resource']))}/${encodeURIComponent(String(a['context']))}/order`,
			body: a.body,
		}),
	),
	'outboundWebHooks.updateOutboundWebhook': operation(
		'Update Outbound Webhook',
		'write',
		z.strictObject({
			body: outboundHook.partial(),
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: webhookAttributes.nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			body: a.body,
			method: 'PATCH',
			path: `/v1/outbound-webhooks/${encodeURIComponent(String(a['id']))}`,
		}),
	),
	'hooksWebHooks.updateWebHook': operation(
		'Update Web Hook',
		'write',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z
				.looseObject({
					debug: z.boolean().optional(),
					description: z.string().min(1).optional(),
					title: z.string().min(1).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'PATCH',
			path: `/v1/hooks/web/${encodeURIComponent(String(a['id']))}`,
			body: a.body,
		}),
	),
	'chatConversations.createAChatSessionViaHandoff': operation(
		'Create a chat session via handoff',
		'destructive',
		z.strictObject({
			body: z.looseObject({
				customerId: z.string().min(1),
				active: z.boolean(),
				from: z.string().min(1),
				messages: z.array(z.json()).min(1),
				externalId: z.string().min(1).optional(),
				custom: z.json().optional(),
				brand: z.string().min(1).optional(),
				lang: z.string().min(1).optional(),
				subStatus: z.string().min(1).optional(),
				trackingId: z.string().min(1).optional(),
			}),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => ['data'].some((k) => a[k] !== undefined)),
		(a) => ({ method: 'POST', path: `/v2.1/chat/handoff`, body: a.body }),
	),
	'chatConversations.createAChatSession': operation(
		'Create a chat session',
		'destructive',
		z.strictObject({
			body: z.looseObject({
				customerId: z.string().min(1).optional(),
				trackingId: z.string().min(1).optional(),
				title: z.string().min(1).optional(),
				isInAssistantMode: z.boolean().optional(),
				brand: z.string().min(1).optional(),
				assistant: z.string().min(1).optional(),
				custom: z.json().optional(),
				externalId: z.string().min(1).optional(),
				importedAt: z.string().min(1).optional(),
				createdAt: z.string().min(1).optional(),
				assignedUsers: z.array(z.json()).min(1).optional(),
				assignedTeams: z.array(z.json()).min(1).optional(),
				tags: z.array(z.string()).min(1).optional(),
			}),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => ['data'].some((k) => a[k] !== undefined)),
		(a) => ({ method: 'POST', path: `/v2.1/chat/sessions`, body: a.body }),
	),
	'chatConversations.createAnInboundAssistantChatMessage': operation(
		'Create an inbound assistant chat message',
		'destructive',
		z.strictObject({
			body: z.looseObject({
				customerId: z.string().min(1),
				trackingId: z.string().min(1).optional(),
				session: z.string().min(1).optional(),
				body: z.string().min(1).optional(),
				payload: z.string().min(1).optional(),
				inReplyToMessageId: z.string().min(1).optional(),
				assistant: z.string().min(1).optional(),
				dialog: z.string().min(1).optional(),
				node: z.string().min(1).optional(),
				assistantOptions: z.json().optional(),
				lastDeflection: z.json().optional(),
				initialMessages: z.array(z.json()).min(1).optional(),
				attachments: z.array(z.json()).min(1).optional(),
				externalId: z.string().min(1).optional(),
				importedAt: z.string().min(1).optional(),
				createdAt: z.string().min(1).optional(),
				sentAt: z.string().min(1).optional(),
			}),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => ['data'].some((k) => a[k] !== undefined)),
		(a) => ({
			method: 'POST',
			path: `/v2.1/chat/assistant/messages`,
			body: a.body,
		}),
	),
	'chatConversations.createAnInboundChatMessage': operation(
		'Create an inbound chat message',
		'destructive',
		z.strictObject({
			body: z.looseObject({
				customerId: z.string().min(1),
				trackingId: z.string().min(1).optional(),
				session: z.string().min(1).optional(),
				body: z.string().min(1).optional(),
				payload: z.string().min(1).optional(),
				attachments: z.array(z.json()).min(1).optional(),
				initialMessagesUserId: z.string().min(1).optional(),
				initialMessages: z.array(z.json()).min(1).optional(),
				lastDeflection: z.json().optional(),
				externalId: z.string().min(1).optional(),
				importedAt: z.string().min(1).optional(),
				createdAt: z.string().min(1).optional(),
				sentAt: z.string().min(1).optional(),
			}),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => ['data'].some((k) => a[k] !== undefined)),
		(a) => ({ method: 'POST', path: `/v2.1/chat/messages`, body: a.body }),
	),
	'chatConversations.createAnOutboundAgentChatMessage': operation(
		'Create an outbound agent chat message',
		'destructive',
		z.strictObject({
			body: z.looseObject({
				customerId: z.string().min(1),
				from: z.string().min(1),
				trackingId: z.string().min(1).optional(),
				session: z.string().min(1).optional(),
				body: z.string().min(1).optional(),
				attachments: z.array(z.json()).min(1).optional(),
				id: z.string().min(1).optional(),
				brand: z.string().min(1).optional(),
				campaign: z.string().min(1).optional(),
				maybeInitialOutbound: z.boolean().optional(),
				createNewConversation: z.boolean().optional(),
				responseButtons: z.array(z.json()).min(1).optional(),
				messageTemplate: z.json().optional(),
				meta: z.json().optional(),
				auto: z.boolean().optional(),
				externalId: z.string().min(1).optional(),
				importedAt: z.string().min(1).optional(),
				createdAt: z.string().min(1).optional(),
				sentAt: z.string().min(1).optional(),
			}),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => ['data'].some((k) => a[k] !== undefined)),
		(a) => ({
			method: 'POST',
			path: `/v2.1/chat/outbound/messages`,
			body: a.body,
		}),
	),
	'chatConversations.createAnOutboundAssistantChatMessage': operation(
		'Create an outbound assistant chat message',
		'destructive',
		z.strictObject({
			body: z.looseObject({
				customerId: z.string().min(1),
				from: z.string().min(1),
				trackingId: z.string().min(1).optional(),
				session: z.string().min(1).optional(),
				body: z.string().min(1).optional(),
				attachments: z.array(z.json()).min(1).optional(),
				meta: z.json().optional(),
				id: z.string().min(1).optional(),
				brand: z.string().min(1).optional(),
				isOutbound: z.boolean().optional(),
				externalId: z.string().min(1).optional(),
				importedAt: z.string().min(1).optional(),
				createdAt: z.string().min(1).optional(),
				sentAt: z.string().min(1).optional(),
			}),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => ['data'].some((k) => a[k] !== undefined)),
		(a) => ({
			method: 'POST',
			path: `/v2.1/chat/outbound/assistant/messages`,
			body: a.body,
		}),
	),
	'chatConversations.listChatSessions': operation(
		'List chat sessions',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					customerId: z.string().min(1).optional(),
					trackingId: z.string().min(1).optional(),
					active: z.boolean().optional(),
					brandId: z.string().min(1).optional(),
					page: z.int().optional(),
					pageSize: z.int().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z.json().nullish(),
							relationships: z.json().nullish(),
						}),
					)
					.nullish(),
				meta: z.json().nullish(),
				links: z.json().nullish(),
			})
			.refine((a) => ['data', 'meta', 'links'].some((k) => a[k] !== undefined)),
		(a) => ({ method: 'GET', path: `/v2.1/chat/sessions`, query: a.query }),
	),
	'chatConversations.listMessagesForAChatSession': operation(
		'List messages for a chat session',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					page: z.int().optional(),
					pageSize: z.int().optional(),
					fields: z.string().min(1).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z.json().nullish(),
							relationships: z.json().nullish(),
						}),
					)
					.nullish(),
				meta: z.json().nullish(),
				links: z.json().nullish(),
			})
			.refine((a) => ['data', 'meta', 'links'].some((k) => a[k] !== undefined)),
		(a) => ({
			method: 'GET',
			path: `/v2.1/chat/sessions/${encodeURIComponent(String(a['id']))}/messages`,
			query: a.query,
		}),
	),
	'chatConversations.showOrHideAgentAITypingIndicator': operation(
		'Show or hide agent/AI typing indicator',
		'destructive',
		z.strictObject({
			body: z.looseObject({
				customerId: z.string().min(1),
				trackingId: z.string().min(1).optional(),
				from: z.string().min(1),
				session: z.string().min(1),
				typing: z.boolean(),
				ai: z.boolean().optional(),
			}),
		}),
		z.object({ status: z.literal(204) }),
		(a) => ({
			method: 'POST',
			path: `/v2.1/chat/outbound/typing`,
			body: a.body,
			empty: [204],
		}),
	),
	'chatConversations.updateAChatSatisfactionResponse': operation(
		'Update a chat satisfaction response',
		'destructive',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({ include: z.string().min(1).optional() })
				.optional(),
			body: z.looseObject({
				customerId: z.string().min(1),
				trackingId: z.string().min(1).optional(),
				rating: z.int().optional(),
				answers: z.array(z.json()).min(1).optional(),
				submittedAt: z.string().min(1).optional(),
				read: z.boolean().optional(),
			}),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
				included: z.array(z.json()).nullish(),
			})
			.refine((a) => ['data', 'included'].some((k) => a[k] !== undefined)),
		(a) => ({
			method: 'PUT',
			path: `/v2.1/chat/satisfaction-responses/${encodeURIComponent(String(a['id']))}`,
			query: a.query,
			body: a.body,
		}),
	),
	'conversationsTags.appendTagsToConversation': operation(
		'Append tags to conversation',
		'destructive',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.array(z.json()).min(1),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'POST',
			path: `/v1/conversations/${encodeURIComponent(String(a['id']))}/tags`,
			body: a.body,
		}),
	),
	'companiesBulk.bulkBatchUpdateCompanies': operation(
		'Bulk batch update companies',
		'destructive',
		z.strictObject({
			query: z.strictObject({ ids: z.string().min(1).optional() }).optional(),
			body: z
				.array(
					z.looseObject({
						id: z.string(),
						name: z.string().optional(),
						externalId: z.string().optional(),
						avatarUrl: z.string().optional(),
						emails: z.array(z.json()).min(1).optional(),
						phones: z.array(z.json()).min(1).optional(),
						socials: z.array(z.json()).min(1).optional(),
						urls: z.array(z.json()).min(1).optional(),
						domains: z.array(z.json()).min(1).optional(),
						locations: z.array(z.json()).min(1).optional(),
						employeeCount: z.number().optional(),
						tags: z.array(z.json()).min(1).optional(),
						custom: z.json().optional(),
						defaultLang: z.string().optional(),
						deleted: z.boolean().optional(),
						_clientRef: z.string().optional(),
					}),
				)
				.min(1),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'PUT',
			path: `/v1/companies/bulk`,
			query: a.query,
			body: a.body,
		}),
	),
	'conversationsBulk.bulkBatchUpdateConversations': operation(
		'Bulk batch update conversations',
		'destructive',
		z.strictObject({
			query: z
				.strictObject({
					replace: z.boolean().optional(),
					ids: z.string().min(1).optional(),
				})
				.optional(),
			body: z.array(z.json()).min(1),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'PUT',
			path: `/v1/conversations/bulk`,
			query: a.query,
			body: a.body,
		}),
	),
	'customersBulk.bulkBatchUpdateCustomers': operation(
		'Bulk batch update customers',
		'destructive',
		z.strictObject({
			query: z
				.strictObject({
					replace: z.boolean().optional(),
					ids: z.string().min(1).optional(),
				})
				.optional(),
			body: z
				.array(
					z.looseObject({
						id: z.string(),
						name: z.string().optional(),
						company: z.string().optional(),
						externalId: z.string().optional(),
						username: z.string().optional(),
						signedUpAt: z.string().optional(),
						lastActivityAt: z.string().optional(),
						lastCustomerActivityAt: z.string().optional(),
						lastSeenAt: z.string().optional(),
						avatarUrl: z.string().optional(),
						externalIds: z.array(z.json()).min(1).optional(),
						sharedExternalIds: z.array(z.json()).min(1).optional(),
						emails: z.array(z.json()).min(1).optional(),
						sharedEmails: z.array(z.json()).min(1).optional(),
						phones: z.array(z.json()).min(1).optional(),
						sharedPhones: z.array(z.json()).min(1).optional(),
						facebookIds: z.array(z.json()).min(1).optional(),
						socials: z.array(z.json()).min(1).optional(),
						sharedSocials: z.array(z.json()).min(1).optional(),
						urls: z.array(z.json()).min(1).optional(),
						locations: z.array(z.json()).min(1).optional(),
						locale: z.string().optional(),
						timeZone: z.string().optional(),
						tags: z.array(z.json()).min(1).optional(),
						sentiment: z.json().optional(),
						custom: z.json().optional(),
						birthdayAt: z.string().optional(),
						gender: z.string().optional(),
						createdAt: z.string().optional(),
						importedAt: z.string().optional(),
						rev: z.number().optional(),
						defaultLang: z.string().optional(),
						_clientRef: z.string().optional(),
					}),
				)
				.min(1),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'PUT',
			path: `/v1/customers/bulk`,
			query: a.query,
			body: a.body,
		}),
	),
	'kObjectsCustomObjectsBulk.bulkBatchUpdateKObjectsCustomObjects': operation(
		'Bulk batch update KObjects (custom objects)',
		'destructive',
		z.strictObject({
			name: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z
				.array(
					z.looseObject({
						id: z.string(),
						externalId: z.string().optional(),
						title: z.string().optional(),
						description: z.string().optional(),
						images: z.array(z.string()).min(1).optional(),
						icon: z.string().optional(),
						data: z.json().optional(),
						custom: z.json().optional(),
						tags: z.array(z.json()).min(1).optional(),
						createdAt: z.string().optional(),
						importedAt: z.string().optional(),
						rev: z.number().optional(),
						_clientRef: z.string().optional(),
					}),
				)
				.min(1),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'PUT',
			path: `/v1/klasses/${encodeURIComponent(String(a['name']))}/bulk`,
			body: a.body,
		}),
	),
	'messagesBulk.bulkBatchUpdateMessages': operation(
		'Bulk batch update messages',
		'destructive',
		z.strictObject({
			query: z.strictObject({ ids: z.string().min(1).optional() }).optional(),
			body: z
				.array(
					z.looseObject({
						id: z.string(),
						conversation: z.string().optional(),
						externalId: z.string().optional(),
						preview: z.string().optional(),
						subject: z.string().optional(),
						status: z.string().optional(),
						error: z.json().optional(),
						errorAt: z.string().optional(),
						sentAt: z.string().optional(),
						size: z.number().optional(),
						attachments: z.array(z.json()).min(1).optional(),
						meta: z.json().optional(),
						custom: z.json().optional(),
						related: z.string().optional(),
						sentiment: z.json().optional(),
						createdAt: z.string().optional(),
						modifiedAt: z.string().optional(),
						updatedAt: z.string().optional(),
						createdBy: z.string().optional(),
						modifiedBy: z.string().optional(),
						lang: z.string().optional(),
						_clientRef: z.string().optional(),
					}),
				)
				.min(1),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'PUT',
			path: `/v1/messages/bulk`,
			query: a.query,
			body: a.body,
		}),
	),
	'notesBulk.bulkBatchUpdateNotes': operation(
		'Bulk batch update notes',
		'destructive',
		z.strictObject({
			query: z.strictObject({ ids: z.string().min(1).optional() }).optional(),
			body: z
				.array(
					z.looseObject({
						id: z.string(),
						conversation: z.string().optional(),
						externalId: z.string().optional(),
						body: z.string().optional(),
						userMentions: z.array(z.json()).min(1).optional(),
						deleted: z.boolean().optional(),
						attachments: z.array(z.json()).min(1).optional(),
						createdAt: z.string().optional(),
						modifiedAt: z.string().optional(),
						updatedAt: z.string().optional(),
						createdBy: z.string().optional(),
						modifiedBy: z.string().optional(),
						lang: z.string().optional(),
						_clientRef: z.string().optional(),
					}),
				)
				.min(1),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'PUT',
			path: `/v1/notes/bulk`,
			query: a.query,
			body: a.body,
		}),
	),
	'companiesBulk.bulkCreateCompanies': operation(
		'Bulk create companies',
		'destructive',
		z.strictObject({
			body: z
				.array(
					z.looseObject({
						name: z.string(),
						externalId: z.string().optional(),
						avatarUrl: z.string().optional(),
						emails: z.array(z.json()).min(1).optional(),
						phones: z.array(z.json()).min(1).optional(),
						whatsapps: z.array(z.json()).min(1).optional(),
						socials: z.array(z.json()).min(1).optional(),
						urls: z.array(z.json()).min(1).optional(),
						domains: z.array(z.json()).min(1).optional(),
						locations: z.array(z.json()).min(1).optional(),
						employeeCount: z.number().optional(),
						tags: z.array(z.json()).min(1).optional(),
						createdAt: z.string().optional(),
						importedAt: z.string().optional(),
						rev: z.number().optional(),
						custom: z.json().optional(),
						defaultLang: z.string().optional(),
						_clientRef: z.string().optional(),
					}),
				)
				.min(1),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({ method: 'POST', path: `/v1/companies/bulk`, body: a.body }),
	),
	'conversationsBulk.bulkCreateConversations': operation(
		'Bulk create conversations',
		'destructive',
		z.strictObject({
			body: z
				.array(
					z.looseObject({
						id: z.string().optional(),
						customer: z.string(),
						externalId: z.string().optional(),
						name: z.string().optional(),
						status: z.string().optional(),
						priority: z.int().optional(),
						createdAt: z.string().optional(),
						importedAt: z.string().optional(),
						direction: z.string().optional(),
						replyChannel: z.string().optional(),
						tags: z.array(z.json()).min(1).optional(),
						assignedUsers: z.array(z.string()).min(1).optional(),
						assignedTeams: z.array(z.string()).min(1).optional(),
						custom: z.json().optional(),
						defaultLang: z.string().optional(),
						queue: z.json().optional(),
						_clientRef: z.string().optional(),
					}),
				)
				.min(1),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({ method: 'POST', path: `/v1/conversations/bulk`, body: a.body }),
	),
	'customersBulk.bulkCreateCustomers': operation(
		'Bulk create customers',
		'destructive',
		z.strictObject({
			body: z
				.array(
					z.looseObject({
						name: z.string().optional(),
						company: z.string().optional(),
						externalId: z.string().optional(),
						username: z.string().optional(),
						signedUpAt: z.string().optional(),
						lastActivityAt: z.string().optional(),
						lastCustomerActivityAt: z.string().optional(),
						lastSeenAt: z.string().optional(),
						avatarUrl: z.string().optional(),
						externalIds: z.array(z.json()).min(1).optional(),
						sharedExternalIds: z.array(z.json()).min(1).optional(),
						emails: z.array(z.json()).min(1).optional(),
						sharedEmails: z.array(z.json()).min(1).optional(),
						phones: z.array(z.json()).min(1).optional(),
						sharedPhones: z.array(z.json()).min(1).optional(),
						whatsapps: z.array(z.json()).min(1).optional(),
						facebookIds: z.array(z.json()).min(1).optional(),
						instagramIds: z.array(z.json()).min(1).optional(),
						socials: z.array(z.json()).min(1).optional(),
						sharedSocials: z.array(z.json()).min(1).optional(),
						urls: z.array(z.json()).min(1).optional(),
						locations: z.array(z.json()).min(1).optional(),
						locale: z.string().optional(),
						timeZone: z.string().optional(),
						tags: z.array(z.json()).min(1).optional(),
						sentiment: z.json().optional(),
						custom: z.json().optional(),
						birthdayAt: z.string().optional(),
						gender: z.string().optional(),
						createdAt: z.string().optional(),
						importedAt: z.string().optional(),
						rev: z.number().optional(),
						defaultLang: z.string().optional(),
						_clientRef: z.string().optional(),
					}),
				)
				.min(1),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({ method: 'POST', path: `/v1/customers/bulk`, body: a.body }),
	),
	'kObjectsCustomObjectsBulk.bulkCreateKObjectsCustomObjects': operation(
		'Bulk create KObjects (custom objects)',
		'destructive',
		z.strictObject({
			name: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z
				.array(
					z.looseObject({
						customer: z.string().optional(),
						company: z.string().optional(),
						externalId: z.string().optional(),
						title: z.string(),
						description: z.string().optional(),
						images: z.array(z.string()).min(1).optional(),
						icon: z.string().optional(),
						data: z.json().optional(),
						custom: z.json().optional(),
						tags: z.array(z.json()).min(1).optional(),
						createdAt: z.string().optional(),
						importedAt: z.string().optional(),
						_clientRef: z.string().optional(),
					}),
				)
				.min(1),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'POST',
			path: `/v1/klasses/${encodeURIComponent(String(a['name']))}/bulk`,
			body: a.body,
		}),
	),
	'messagesBulk.bulkCreateMessages': operation(
		'Bulk create messages',
		'destructive',
		z.strictObject({
			body: z
				.array(
					z.looseObject({
						id: z.string().optional(),
						externalId: z.string().optional(),
						customer: z.string().optional(),
						conversation: z.string().optional(),
						reference: z.json().optional(),
						channel: z.string(),
						preview: z.string().optional(),
						subject: z.string().optional(),
						direction: z.string().optional(),
						app: z.string(),
						size: z.number().optional(),
						related: z.string().optional(),
						status: z.string().optional(),
						error: z.json().optional(),
						errorAt: z.string().optional(),
						auto: z.boolean().optional(),
						sentAt: z.string().optional(),
						source: z.string().optional(),
						shortcuts: z.array(z.string()).min(1).optional(),
						kbArticles: z.array(z.string()).min(1).optional(),
						attachments: z.json().optional(),
						location: z.json().optional(),
						meta: z.json().optional(),
						custom: z.json().optional(),
						sentiment: z.json().optional(),
						createdAt: z.string().optional(),
						modifiedAt: z.string().optional(),
						createdBy: z.string().optional(),
						modifiedBy: z.string().optional(),
						importedAt: z.string().optional(),
						lang: z.string().optional(),
						queue: z.json().optional(),
						_clientRef: z.string().optional(),
					}),
				)
				.min(1),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({ method: 'POST', path: `/v1/messages/bulk`, body: a.body }),
	),
	'notesBulk.bulkCreateNotes': operation(
		'Bulk create notes',
		'destructive',
		z.strictObject({
			body: z
				.array(
					z.looseObject({
						id: z.string().optional(),
						conversation: z.string(),
						externalId: z.string().optional(),
						body: z.string(),
						userMentions: z.array(z.json()).min(1).optional(),
						attachments: z.array(z.json()).min(1).optional(),
						createdAt: z.string().optional(),
						modifiedAt: z.string().optional(),
						createdBy: z.string().optional(),
						modifiedBy: z.string().optional(),
						importedAt: z.string().optional(),
						lang: z.string().optional(),
						_clientRef: z.string().optional(),
					}),
				)
				.min(1),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({ method: 'POST', path: `/v1/notes/bulk`, body: a.body }),
	),
	'conversationsBulk.bulkDeleteConversations': operation(
		'Bulk delete conversations',
		'destructive',
		z.strictObject({
			query: z.strictObject({ ids: z.string().min(1).optional() }).optional(),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'DELETE',
			path: `/v1/conversations/bulk`,
			query: a.query,
		}),
	),
	'customersBulk.bulkDeleteCustomers': operation(
		'Bulk delete customers',
		'destructive',
		z.strictObject({
			query: z.strictObject({ ids: z.string().min(1).optional() }).optional(),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({ method: 'DELETE', path: `/v1/customers/bulk`, query: a.query }),
	),
	'kObjectsCustomObjectsBulk.bulkDeleteKObjectsCustomObjects': operation(
		'Bulk delete KObjects (custom objects)',
		'destructive',
		z.strictObject({
			name: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'DELETE',
			path: `/v1/klasses/${encodeURIComponent(String(a['name']))}/bulk`,
		}),
	),
	'businessSchedules.createABusinessSchedule': operation(
		'Create a business schedule',
		'write',
		z.strictObject({
			body: z.looseObject({
				name: z.string().min(1),
				hours: z.json(),
				timezone: z.string().min(1),
				default: z.boolean(),
			}),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({ method: 'POST', path: `/v1/schedules`, body: a.body }),
	),
	'companiesHierarchy.createACompanyHierarchyEdge': operation(
		'Create a company hierarchy edge',
		'write',
		z.strictObject({
			body: z.looseObject({
				sourceId: z.string().min(1),
				sourceType: z.string().min(1).optional(),
				targetId: z.string().min(1),
				targetType: z.string().min(1).optional(),
				name: z.string().min(1).optional(),
			}),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({ method: 'POST', path: `/v1/kedge`, body: a.body }),
	),
	'attachments.createAttachment': operation(
		'Create attachment',
		'write',
		z.strictObject({
			body: z.looseObject({
				name: z.string().min(1),
				contentType: z.string().min(1),
				contentLength: z.number(),
				externalUrl: z.string().min(1).optional(),
			}),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
				meta: z.json().nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({ method: 'POST', path: `/v1/attachments`, body: a.body }),
	),
	'brands.createBrand': operation(
		'Create brand',
		'write',
		z.strictObject({
			body: z.looseObject({
				name: z.string().min(1),
				iconUrl: z.string().min(1),
			}),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({ method: 'POST', path: `/v1/brands`, body: a.body }),
	),
	'comments.createCommentOnKObject': operation(
		'Create comment on KObject',
		'destructive',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				body: z.string().min(1),
				importedAt: z.string().min(1).optional(),
				userMentions: z.array(z.json()).min(1).optional(),
				attachments: z.array(z.json()).min(1).optional(),
			}),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'POST',
			path: `/v1/kobjects/${encodeURIComponent(String(a['id']))}/comments`,
			body: a.body,
		}),
	),
	'companies.createCompany': operation(
		'Create company',
		'write',
		z.strictObject({
			body: z.looseObject({
				name: z.string().min(1),
				externalId: z.string().min(1).optional(),
				avatarUrl: z.string().min(1).optional(),
				emails: z.array(z.json()).min(1).optional(),
				phones: z.array(z.json()).min(1).optional(),
				whatsapps: z.array(z.json()).min(1).optional(),
				socials: z.array(z.json()).min(1).optional(),
				urls: z.array(z.json()).min(1).optional(),
				domains: z.array(z.json()).min(1).optional(),
				locations: z.array(z.json()).min(1).optional(),
				employeeCount: z.number().optional(),
				tags: z.array(z.json()).min(1).optional(),
				createdAt: z.string().min(1).optional(),
				importedAt: z.string().min(1).optional(),
				rev: z.number().optional(),
				custom: z.json().optional(),
				defaultLang: z.string().min(1).optional(),
			}),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({ method: 'POST', path: `/v1/companies`, body: a.body }),
	),
	'customersConversations.createConversationForCustomer': operation(
		'Create conversation for customer',
		'destructive',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				id: z.string().min(1).optional(),
				externalId: z.string().min(1).optional(),
				campaign: z.string().min(1).optional(),
				name: z.string().min(1).optional(),
				status: z.string().min(1).optional(),
				priority: z.int().optional(),
				createdAt: z.string().min(1).optional(),
				importedAt: z.string().min(1).optional(),
				direction: z.string().min(1).optional(),
				replyChannel: z.string().min(1).optional(),
				tags: z.array(z.json()).min(1).optional(),
				assignedUsers: z.array(z.string()).min(1).optional(),
				assignedTeams: z.array(z.string()).min(1).optional(),
				custom: z.json().optional(),
				defaultLang: z.string().min(1).optional(),
				queue: z.json().optional(),
			}),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'POST',
			path: `/v1/customers/${encodeURIComponent(String(a['id']))}/conversations`,
			body: a.body,
		}),
	),
	'conversations.createConversation': operation(
		'Create conversation',
		'destructive',
		z.strictObject({
			body: z.looseObject({
				id: z.string().min(1).optional(),
				customer: z.string().min(1),
				externalId: z.string().min(1).optional(),
				name: z.string().min(1).optional(),
				status: z.string().min(1).optional(),
				priority: z.int().optional(),
				createdAt: z.string().min(1).optional(),
				importedAt: z.string().min(1).optional(),
				direction: z.string().min(1).optional(),
				replyChannel: z.string().min(1).optional(),
				tags: z.array(z.json()).min(1).optional(),
				assignedUsers: z.array(z.string()).min(1).optional(),
				assignedTeams: z.array(z.string()).min(1).optional(),
				custom: z.json().optional(),
				defaultLang: z.string().min(1).optional(),
				queue: z.json().optional(),
			}),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({ method: 'POST', path: `/v1/conversations`, body: a.body }),
	),
	'search.createCustomerArchiveSearch': operation(
		'Create customer archive search',
		'write',
		z.strictObject({
			query: z
				.strictObject({
					page: z.int().optional(),
					pageSize: z.int().optional(),
					idsOnly: z.boolean().optional(),
					id: z.string().min(1).optional(),
				})
				.optional(),
			body: z.looseObject({
				queryContext: z.string().min(1).optional(),
				includeDeleted: z.boolean().optional(),
				timeZone: z.string().min(1).optional(),
				and: z.json().optional(),
				or: z.json().optional(),
				not: z.json().optional(),
				sort: z.json().optional(),
			}),
		}),
		z
			.looseObject({
				meta: z.json().nullish(),
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z.json().nullish(),
							relationships: z.json().nullish(),
						}),
					)
					.nullish(),
				links: z.json().nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'POST',
			path: `/v1/customers/archive/search`,
			query: a.query,
			body: a.body,
		}),
	),
	'customersKObjects.createCustomerKObjectCustomObject': operation(
		'Create customer KObject (custom Object)',
		'write',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			name: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				customer: z.string().min(1).optional(),
				company: z.string().min(1).optional(),
				externalId: z.string().min(1).optional(),
				title: z.string().min(1),
				description: z.string().min(1).optional(),
				images: z.array(z.string()).min(1).optional(),
				icon: z.string().min(1).optional(),
				data: z.json().optional(),
				custom: z.json().optional(),
				tags: z.array(z.json()).min(1).optional(),
				createdAt: z.string().min(1).optional(),
				importedAt: z.string().min(1).optional(),
			}),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'POST',
			path: `/v1/customers/${encodeURIComponent(String(a['id']))}/klasses/${encodeURIComponent(String(a['name']))}`,
			body: a.body,
		}),
	),
	'customersMerges.createCustomerMerge': operation(
		'Create customer merge',
		'destructive',
		z.strictObject({
			body: z.looseObject({
				source: z.string().min(1),
				target: z.string().min(1),
			}),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({ method: 'POST', path: `/v1/customers/merges`, body: a.body }),
	),
	'search.createCustomerSearch': operation(
		'Create customer search',
		'write',
		z.strictObject({
			query: z
				.strictObject({
					page: z.int().optional(),
					pageSize: z.int().optional(),
					idsOnly: z.boolean().optional(),
					id: z.string().min(1).optional(),
					withIntelliAggs: z.boolean().optional(),
					trackTotalHits: z.boolean().optional(),
				})
				.optional(),
			body: z.looseObject({
				searchHash: z.string().min(1).optional(),
				queryContext: z.string().min(1).optional(),
				includeDeleted: z.boolean().optional(),
				timeZone: z.string().min(1).optional(),
				and: z.json().optional(),
				or: z.json().optional(),
				not: z.json().optional(),
				sort: z.json().optional(),
				aggs: z.json().optional(),
				fields: z.array(z.json()).min(1).optional(),
			}),
		}),
		z
			.looseObject({
				meta: z.json().nullish(),
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z.json().nullish(),
							relationships: z.json().nullish(),
						}),
					)
					.nullish(),
				links: z.json().nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'POST',
			path: `/v1/customers/search`,
			query: a.query,
			body: a.body,
		}),
	),
	'customers.createCustomer': operation(
		'Create customer',
		'write',
		z.strictObject({
			body: z.looseObject({
				name: z.string().min(1).optional(),
				company: z.string().min(1).optional(),
				externalId: z.string().min(1).optional(),
				username: z.string().min(1).optional(),
				signedUpAt: z.string().min(1).optional(),
				lastActivityAt: z.string().min(1).optional(),
				lastCustomerActivityAt: z.string().min(1).optional(),
				lastSeenAt: z.string().min(1).optional(),
				avatarUrl: z.string().min(1).optional(),
				externalIds: z.array(z.json()).min(1).optional(),
				sharedExternalIds: z.array(z.json()).min(1).optional(),
				emails: z.array(z.json()).min(1).optional(),
				sharedEmails: z.array(z.json()).min(1).optional(),
				phones: z.array(z.json()).min(1).optional(),
				sharedPhones: z.array(z.json()).min(1).optional(),
				whatsapps: z.array(z.json()).min(1).optional(),
				facebookIds: z.array(z.json()).min(1).optional(),
				instagramIds: z.array(z.json()).min(1).optional(),
				socials: z.array(z.json()).min(1).optional(),
				sharedSocials: z.array(z.json()).min(1).optional(),
				urls: z.array(z.json()).min(1).optional(),
				locations: z.array(z.json()).min(1).optional(),
				locale: z.string().min(1).optional(),
				timeZone: z.string().min(1).optional(),
				tags: z.array(z.json()).min(1).optional(),
				sentiment: z.json().optional(),
				custom: z.json().optional(),
				birthdayAt: z.string().min(1).optional(),
				gender: z.string().min(1).optional(),
				createdAt: z.string().min(1).optional(),
				importedAt: z.string().min(1).optional(),
				rev: z.number().optional(),
				defaultLang: z.string().min(1).optional(),
			}),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({ method: 'POST', path: `/v1/customers`, body: a.body }),
	),
	'draftsAttachments.createDraftAttachment': operation(
		'Create draft attachment',
		'write',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				name: z.string().min(1),
				contentType: z.string().min(1),
				contentLength: z.number(),
			}),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'POST',
			path: `/v1/drafts/${encodeURIComponent(String(a['id']))}/attachments`,
			body: a.body,
		}),
	),
	'customersDrafts.createDraftForCustomer': operation(
		'Create draft for customer',
		'destructive',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({ createConversation: z.boolean().optional() })
				.optional(),
			body: z.json(),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'POST',
			path: `/v1/customers/${encodeURIComponent(String(a['id']))}/drafts`,
			query: a.query,
			body: a.body,
		}),
	),
	'forwardsAttachments.createForwardAttachment': operation(
		'Create forward attachment',
		'destructive',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				name: z.string().min(1),
				contentType: z.string().min(1),
				contentLength: z.number(),
			}),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'POST',
			path: `/v1/forwards/${encodeURIComponent(String(a['id']))}/attachments`,
			body: a.body,
		}),
	),
	'conversationsForwards.createForwardByConversation': operation(
		'Create forward by conversation',
		'destructive',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				channel: z.string().min(1),
				app: z.string().min(1).optional(),
				customer: z.string().min(1).optional(),
				status: z.string().min(1).optional(),
				sendAt: z.string().min(1).optional(),
				to: z.array(z.json()).min(1).optional(),
				from: z.json().optional(),
				body: z.string().min(1).optional(),
				subject: z.string().min(1).optional(),
				replyTo: z.string().min(1).optional(),
				template: z.string().min(1).optional(),
				payload: z.json().optional(),
				attachments: z.array(z.json()).min(1).optional(),
			}),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'POST',
			path: `/v1/conversations/${encodeURIComponent(String(a['id']))}/forwards`,
			body: a.body,
		}),
	),
	'klasses.createKlass': operation(
		'Create Klass',
		'write',
		z.strictObject({
			body: z.looseObject({
				name: z.string().min(1),
				displayName: z.string().min(1).optional(),
				icon: z.string().min(1).optional(),
				color: z.string().min(1).optional(),
				jsonSchema: z.json().optional(),
				klassSchema: z.json().optional(),
				mixins: z.array(z.string()).min(1).optional(),
				status: z.json().optional(),
			}),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({ method: 'POST', path: `/v1/klasses`, body: a.body }),
	),
	'kObjectsCustomObjects.createKObject': operation(
		'Create KObject',
		'write',
		z.strictObject({
			name: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				customer: z.string().min(1).optional(),
				company: z.string().min(1).optional(),
				externalId: z.string().min(1).optional(),
				title: z.string().min(1),
				description: z.string().min(1).optional(),
				images: z.array(z.string()).min(1).optional(),
				icon: z.string().min(1).optional(),
				data: z.json().optional(),
				custom: z.json().optional(),
				tags: z.array(z.json()).min(1).optional(),
				createdAt: z.string().min(1).optional(),
				importedAt: z.string().min(1).optional(),
			}),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'POST',
			path: `/v1/klasses/${encodeURIComponent(String(a['name']))}`,
			body: a.body,
		}),
	),
	'media.createMedia': operation(
		'Create media',
		'write',
		z.strictObject({
			body: z.looseObject({
				name: z.string().min(1),
				contentType: z.string().min(1),
				contentLength: z.number(),
			}),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
				meta: z.json().nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({ method: 'POST', path: `/v1/media`, body: a.body }),
	),
	'customersMessages.createMessageByCustomerID': operation(
		'Create message by customer ID',
		'destructive',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				id: z.string().min(1).optional(),
				externalId: z.string().min(1).optional(),
				conversation: z.string().min(1).optional(),
				reference: z.json().optional(),
				channel: z.string().min(1),
				preview: z.string().min(1).optional(),
				subject: z.string().min(1).optional(),
				direction: z.string().min(1).optional(),
				app: z.string().min(1),
				size: z.number().optional(),
				related: z.string().min(1).optional(),
				status: z.string().min(1).optional(),
				error: z.json().optional(),
				errorAt: z.string().min(1).optional(),
				auto: z.boolean().optional(),
				sentAt: z.string().min(1).optional(),
				source: z.string().min(1).optional(),
				shortcuts: z.array(z.string()).min(1).optional(),
				kbArticles: z.array(z.string()).min(1).optional(),
				attachments: z.json().optional(),
				location: z.json().optional(),
				meta: z.json().optional(),
				custom: z.json().optional(),
				sentiment: z.json().optional(),
				createdAt: z.string().min(1).optional(),
				modifiedAt: z.string().min(1).optional(),
				createdBy: z.string().min(1).optional(),
				modifiedBy: z.string().min(1).optional(),
				importedAt: z.string().min(1).optional(),
				lang: z.string().min(1).optional(),
				queue: z.json().optional(),
			}),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'POST',
			path: `/v1/customers/${encodeURIComponent(String(a['id']))}/messages`,
			body: a.body,
		}),
	),
	'conversationsMessages.createMessageFromConversation': operation(
		'Create message from conversation',
		'destructive',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				id: z.string().min(1).optional(),
				externalId: z.string().min(1).optional(),
				customer: z.string().min(1).optional(),
				conversation: z.string().min(1).optional(),
				reference: z.json().optional(),
				channel: z.string().min(1),
				preview: z.string().min(1).optional(),
				subject: z.string().min(1).optional(),
				direction: z.string().min(1).optional(),
				app: z.string().min(1),
				size: z.number().optional(),
				related: z.string().min(1).optional(),
				status: z.string().min(1).optional(),
				error: z.json().optional(),
				errorAt: z.string().min(1).optional(),
				auto: z.boolean().optional(),
				sentAt: z.string().min(1).optional(),
				source: z.string().min(1).optional(),
				shortcuts: z.array(z.string()).min(1).optional(),
				kbArticles: z.array(z.string()).min(1).optional(),
				attachments: z.json().optional(),
				location: z.json().optional(),
				meta: z.json().optional(),
				custom: z.json().optional(),
				sentiment: z.json().optional(),
				createdAt: z.string().min(1).optional(),
				modifiedAt: z.string().min(1).optional(),
				createdBy: z.string().min(1).optional(),
				modifiedBy: z.string().min(1).optional(),
				importedAt: z.string().min(1).optional(),
				lang: z.string().min(1).optional(),
				queue: z.json().optional(),
			}),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'POST',
			path: `/v1/conversations/${encodeURIComponent(String(a['id']))}/messages`,
			body: a.body,
		}),
	),
	'messages.createMessage': operation(
		'Create message',
		'destructive',
		z.strictObject({
			body: z.looseObject({
				id: z.string().min(1).optional(),
				externalId: z.string().min(1).optional(),
				customer: z.string().min(1).optional(),
				conversation: z.string().min(1).optional(),
				reference: z.json().optional(),
				channel: z.string().min(1),
				preview: z.string().min(1).optional(),
				subject: z.string().min(1).optional(),
				direction: z.string().min(1),
				app: z.string().min(1),
				size: z.number().optional(),
				related: z.string().min(1).optional(),
				status: z.string().min(1).optional(),
				error: z.json().optional(),
				errorAt: z.string().min(1).optional(),
				auto: z.boolean().optional(),
				sentAt: z.string().min(1).optional(),
				source: z.string().min(1).optional(),
				shortcuts: z.array(z.string()).min(1).optional(),
				kbArticles: z.array(z.string()).min(1).optional(),
				attachments: z.json().optional(),
				location: z.json().optional(),
				meta: z.json().optional(),
				custom: z.json().optional(),
				sentiment: z.json().optional(),
				createdAt: z.string().min(1).optional(),
				modifiedAt: z.string().min(1).optional(),
				createdBy: z.string().min(1).optional(),
				modifiedBy: z.string().min(1).optional(),
				importedAt: z.string().min(1).optional(),
				lang: z.string().min(1).optional(),
				queue: z.json().optional(),
			}),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({ method: 'POST', path: `/v1/messages`, body: a.body }),
	),
	'notesConversations.createNoteWithinConversation': operation(
		'Create note within conversation',
		'destructive',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				id: z.string().min(1).optional(),
				conversation: z.string().min(1).optional(),
				externalId: z.string().min(1).optional(),
				body: z.string().min(1),
				userMentions: z.array(z.json()).min(1).optional(),
				attachments: z.array(z.json()).min(1).optional(),
				createdAt: z.string().min(1).optional(),
				modifiedAt: z.string().min(1).optional(),
				createdBy: z.string().min(1).optional(),
				modifiedBy: z.string().min(1).optional(),
				importedAt: z.string().min(1).optional(),
				lang: z.string().min(1).optional(),
			}),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'POST',
			path: `/v1/conversations/${encodeURIComponent(String(a['id']))}/notes`,
			body: a.body,
		}),
	),
	'notes.createNote': operation(
		'Create note',
		'destructive',
		z.strictObject({
			body: z.looseObject({
				id: z.string().min(1).optional(),
				externalId: z.string().min(1).optional(),
				body: z.string().min(1),
				userMentions: z.array(z.json()).min(1).optional(),
				createdAt: z.string().min(1).optional(),
				modifiedAt: z.string().min(1).optional(),
				createdBy: z.string().min(1).optional(),
				modifiedBy: z.string().min(1).optional(),
				lang: z.string().min(1).optional(),
			}),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({ method: 'POST', path: `/v1/notes`, body: a.body }),
	),
	'snoozes.createSnooze': operation(
		'Create snooze',
		'write',
		z.strictObject({
			query: z.strictObject({ resource: z.string().min(1) }),
			body: z.looseObject({
				name: z.string().min(1),
				value: z.json(),
				type: z.string().min(1),
				enabled: z.boolean().optional(),
				klassId: z.string().min(1).optional(),
			}),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => ['data'].some((k) => a[k] !== undefined)),
		(a) => ({
			method: 'POST',
			path: `/v1/snoozes`,
			query: a.query,
			body: a.body,
		}),
	),
	'subStatuses.createSubStatus': operation(
		'Create sub-status',
		'write',
		z.strictObject({
			body: z.looseObject({
				label: z.string().min(1),
				description: z.string().min(1).optional(),
				parentStatus: z.string().min(1),
				resourceType: z.string().min(1),
				default: z.boolean().optional(),
			}),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => ['data'].some((k) => a[k] !== undefined)),
		(a) => ({ method: 'POST', path: `/v1/sub-statuses`, body: a.body }),
	),
	'trackingEvents.createTrackingEvent': operation(
		'Create tracking event',
		'destructive',
		z.strictObject({
			body: z.looseObject({
				trackingId: z.string().min(1).optional(),
				sessionId: z.string().min(1).optional(),
				name: z.string().min(1),
				meta: z.json().optional(),
			}),
		}),
		z.object({ status: z.literal(204) }),
		(a) => ({
			method: 'POST',
			path: `/v1/tracking/event`,
			body: a.body,
			empty: [204],
		}),
	),
	'trackingEvents.createTrackingIdentityAndTrackEvent': operation(
		'Create tracking identity and track event',
		'destructive',
		z.strictObject({
			body: z.looseObject({ identity: z.json(), event: z.json() }),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'POST',
			path: `/v1/tracking/identityEvent`,
			body: a.body,
		}),
	),
	'trackingEvents.createTrackingIdentity': operation(
		'Create tracking identity',
		'write',
		z.strictObject({
			body: z.looseObject({
				remember: z.boolean().optional(),
				trackingId: z.string().min(1).optional(),
				sessionId: z.string().min(1).optional(),
				name: z.string().min(1).optional(),
				company: z.string().min(1).optional(),
				externalId: z.string().min(1).optional(),
				username: z.string().min(1).optional(),
				signedUpAt: z.string().min(1).optional(),
				birthdayAt: z.string().min(1).optional(),
				gender: z.string().min(1).optional(),
				locale: z.string().min(1).optional(),
				timeZone: z.string().min(1).optional(),
				email: z.string().min(1).optional(),
				phone: z.string().min(1).optional(),
				location: z.json().optional(),
				tags: z.array(z.string()).min(1).optional(),
				custom: z.json().optional(),
			}),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({ method: 'POST', path: `/v1/tracking/identity`, body: a.body }),
	),
	'businessSchedules.deleteABusinessScheduleByID': operation(
		'Delete a business schedule by ID',
		'destructive',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'DELETE',
			path: `/v1/schedules/${encodeURIComponent(String(a['id']))}`,
		}),
	),
	'companiesHierarchy.deleteACompanyHierarchyEdge': operation(
		'Delete a company hierarchy edge',
		'destructive',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ status: z.literal(204) }),
		(a) => ({
			method: 'DELETE',
			path: `/v1/kedge/${encodeURIComponent(String(a['id']))}`,
			empty: [204],
		}),
	),
	'spam.deleteASpamSender': operation(
		'Delete a spam sender',
		'destructive',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ status: z.literal(204) }),
		(a) => ({
			method: 'DELETE',
			path: `/v1/spam/senders/${encodeURIComponent(String(a['id']))}`,
			empty: [204],
		}),
	),
	'brands.deleteBrandAddressMappingById': operation(
		'Delete brand address mapping by id',
		'destructive',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ status: z.literal(204) }),
		(a) => ({
			method: 'DELETE',
			path: `/v1/brandAddresses/${encodeURIComponent(String(a['id']))}`,
			empty: [204],
		}),
	),
	'brands.deleteBrand': operation(
		'Delete brand',
		'destructive',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ status: z.literal(204) }),
		(a) => ({
			method: 'DELETE',
			path: `/v1/brands/${encodeURIComponent(String(a['id']))}`,
			empty: [204],
		}),
	),
	'commentsAttachments.deleteCommentAttachment': operation(
		'Delete comment attachment',
		'destructive',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			attachmentId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ status: z.literal(204) }),
		(a) => ({
			method: 'DELETE',
			path: `/v1/comments/${encodeURIComponent(String(a['id']))}/attachments/${encodeURIComponent(String(a['attachmentId']))}`,
			empty: [204],
		}),
	),
	'commentsAttachments.deleteCommentAttachments': operation(
		'Delete comment attachments',
		'destructive',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ status: z.literal(204) }),
		(a) => ({
			method: 'DELETE',
			path: `/v1/comments/${encodeURIComponent(String(a['id']))}/attachments`,
			empty: [204],
		}),
	),
	'comments.deleteCommentByID': operation(
		'Delete comment by ID',
		'destructive',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ status: z.literal(204) }),
		(a) => ({
			method: 'DELETE',
			path: `/v1/comments/${encodeURIComponent(String(a['id']))}`,
			empty: [204],
		}),
	),
	'conversations.deleteConversation': operation(
		'Delete conversation',
		'destructive',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ status: z.literal(204) }),
		(a) => ({
			method: 'DELETE',
			path: `/v1/conversations/${encodeURIComponent(String(a['id']))}`,
			empty: [204],
		}),
	),
	'customers.deleteCustomer': operation(
		'Delete customer',
		'destructive',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ status: z.literal(204) }),
		(a) => ({
			method: 'DELETE',
			path: `/v1/customers/${encodeURIComponent(String(a['id']))}`,
			empty: [204],
		}),
	),
	'draftsAttachments.deleteDraftAttachment': operation(
		'Delete draft attachment',
		'destructive',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			attachmentId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ status: z.literal(204) }),
		(a) => ({
			method: 'DELETE',
			path: `/v1/drafts/${encodeURIComponent(String(a['id']))}/attachments/${encodeURIComponent(String(a['attachmentId']))}`,
			empty: [204],
		}),
	),
	'drafts.deleteDraft': operation(
		'Delete draft',
		'destructive',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					force: z.boolean().optional(),
					deleteConversation: z.boolean().optional(),
				})
				.optional(),
		}),
		z.object({ status: z.literal(204) }),
		(a) => ({
			method: 'DELETE',
			path: `/v1/drafts/${encodeURIComponent(String(a['id']))}`,
			query: a.query,
			empty: [204],
		}),
	),
	'forwardsAttachments.deleteForwardAttachment': operation(
		'Delete Forward Attachment',
		'destructive',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			attachmentId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ status: z.literal(204) }),
		(a) => ({
			method: 'DELETE',
			path: `/v1/forwards/${encodeURIComponent(String(a['id']))}/attachments/${encodeURIComponent(String(a['attachmentId']))}`,
			empty: [204],
		}),
	),
	'klasses.deleteKlass': operation(
		'Delete Klass',
		'destructive',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ status: z.literal(204) }),
		(a) => ({
			method: 'DELETE',
			path: `/v1/klasses/${encodeURIComponent(String(a['id']))}`,
			empty: [204],
		}),
	),
	'kObjectsCustomObjects.deleteKObjectCustomObjectByID': operation(
		'Delete KObject (custom object) by ID',
		'destructive',
		z.strictObject({
			name: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ status: z.literal(204) }),
		(a) => ({
			method: 'DELETE',
			path: `/v1/klasses/${encodeURIComponent(String(a['name']))}/${encodeURIComponent(String(a['id']))}`,
			empty: [204],
		}),
	),
	'notes.deleteNoteByID': operation(
		'Delete note by ID',
		'destructive',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ status: z.literal(204) }),
		(a) => ({
			method: 'DELETE',
			path: `/v1/notes/${encodeURIComponent(String(a['id']))}`,
			empty: [204],
		}),
	),
	'snoozes.deleteSnooze': operation(
		'Delete snooze',
		'destructive',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ status: z.literal(204) }),
		(a) => ({
			method: 'DELETE',
			path: `/v1/snoozes/${encodeURIComponent(String(a['id']))}`,
			empty: [204],
		}),
	),
	'subStatuses.deleteSubStatus': operation(
		'Delete sub-status',
		'destructive',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => ['data'].some((k) => a[k] !== undefined)),
		(a) => ({
			method: 'DELETE',
			path: `/v1/sub-statuses/${encodeURIComponent(String(a['id']))}`,
		}),
	),
	'companies.findCompanyKObjectsCustomObjects': operation(
		'Find company KObjects (custom Objects)',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			name: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					page: z.int().optional(),
					pageSize: z.int().optional(),
					sort: z.string().min(1).optional(),
					fromDate: z.string().min(1).optional(),
					fields: z.string().min(1).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				meta: z.json().nullish(),
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z.json().nullish(),
							relationships: z.json().nullish(),
						}),
					)
					.nullish(),
				links: z.json().nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/companies/${encodeURIComponent(String(a['id']))}/klasses/${encodeURIComponent(String(a['name']))}`,
			query: a.query,
		}),
	),
	'customersKObjects.findCustomerKObjectsCustomObjects': operation(
		'Find customer KObjects (custom Objects)',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			name: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					page: z.int().optional(),
					pageSize: z.int().optional(),
					sort: z.string().min(1).optional(),
					fromDate: z.string().min(1).optional(),
					fields: z.string().min(1).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				meta: z.json().nullish(),
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z.json().nullish(),
							relationships: z.json().nullish(),
						}),
					)
					.nullish(),
				links: z.json().nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/customers/${encodeURIComponent(String(a['id']))}/klasses/${encodeURIComponent(String(a['name']))}`,
			query: a.query,
		}),
	),
	'companiesHierarchy.getACompanyHierarchyNode': operation(
		'Get a company hierarchy node',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					name: z.string().min(1).optional(),
					page: z.int().optional(),
					pageSize: z.int().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
				meta: z.json().nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/kedge/${encodeURIComponent(String(a['id']))}`,
			query: a.query,
		}),
	),
	'companiesHierarchy.getACompanySDirectParentEdge': operation(
		"Get a company's direct parent edge",
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z.strictObject({ name: z.string().min(1).optional() }).optional(),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/kedge/${encodeURIComponent(String(a['id']))}/parent`,
			query: a.query,
		}),
	),
	'messages.getAMessageByExternalID': operation(
		'Get a Message by External ID',
		'read',
		z.strictObject({
			externalId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({ include: z.string().min(1).optional() })
				.optional(),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/messages/externalId=${encodeURIComponent(String(a['externalId']))}`,
			query: a.query,
		}),
	),
	'spam.getASpamSenderByID': operation(
		'Get a spam sender by ID',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/spam/senders/${encodeURIComponent(String(a['id']))}`,
		}),
	),
	'businessSchedules.getAllBusinessSchedules': operation(
		'Get all business schedules',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					page: z.int().optional(),
					pageSize: z.int().optional(),
					enabled: z.boolean().optional(),
					include: z.string().min(1).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				meta: z.json().nullish(),
				links: z.json().nullish(),
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z.json().nullish(),
							relationships: z.json().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({ method: 'GET', path: `/v1/schedules`, query: a.query }),
	),
	'resources.getAllCustomerEventsDeprecated': operation(
		'Get all customer events (deprecated)',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				meta: z.json().nullish(),
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z.json().nullish(),
							relationships: z.json().nullish(),
						}),
					)
					.nullish(),
				links: z.json().nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/customers/${encodeURIComponent(String(a['id']))}/events`,
		}),
	),
	'customersEvents.getAllCustomerSessions': operation(
		'Get all customer sessions',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				meta: z.json().nullish(),
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z.json().nullish(),
							relationships: z.json().nullish(),
						}),
					)
					.nullish(),
				links: z.json().nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/customers/${encodeURIComponent(String(a['id']))}/sessions`,
		}),
	),
	'customersDrafts.getAllDraftsForCustomer': operation(
		'Get all drafts for customer',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					page: z.int().optional(),
					pageSize: z.int().optional(),
					include: z.string().min(1).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				meta: z.json().nullish(),
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z.json().nullish(),
							relationships: z.json().nullish(),
						}),
					)
					.nullish(),
				links: z.json().nullish(),
				included: z.array(z.json()).nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/customers/${encodeURIComponent(String(a['id']))}/drafts`,
			query: a.query,
		}),
	),
	'customersEvents.getAllEventsByCustomerForSession': operation(
		'Get all events by customer for session',
		'read',
		z.strictObject({
			customerId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			sessionId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				meta: z.json().nullish(),
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z.json().nullish(),
							relationships: z.json().nullish(),
						}),
					)
					.nullish(),
				links: z.json().nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/customers/${encodeURIComponent(String(a['customerId']))}/sessions/${encodeURIComponent(String(a['sessionId']))}/events`,
		}),
	),
	'conversationsForwards.getAllForwardsByConversation': operation(
		'Get all forwards by conversation',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				meta: z.json().nullish(),
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z.json().nullish(),
							relationships: z.json().nullish(),
						}),
					)
					.nullish(),
				links: z.json().nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/conversations/${encodeURIComponent(String(a['id']))}/forwards`,
		}),
	),
	'attachments.getAttachmentByMessageIDAndAttachmentIDInboundOrOutbound':
		operation(
			'Get attachment by message ID and attachment ID (inbound or outbound)',
			'read',
			z.strictObject({
				message_id: z
					.string()
					.min(1)
					.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
				id: z
					.string()
					.min(1)
					.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			}),
			z
				.looseObject({
					data: z
						.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z.json().nullish(),
							relationships: z.json().nullish(),
						})
						.nullish(),
				})
				.refine((a) => a['data'] != null),
			(a) => ({
				method: 'GET',
				path: `/v1/messages/${encodeURIComponent(String(a['message_id']))}/attachments/${encodeURIComponent(String(a['id']))}`,
			}),
		),
	'attachments.getAttachmentsByIDOutboundOnly': operation(
		'Get attachments by ID [Outbound Only]',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
				meta: z.json().nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/attachments/${encodeURIComponent(String(a['id']))}`,
		}),
	),
	'brands.getBrandByID': operation(
		'Get brand by ID',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({ includeDeleted: z.boolean().optional() })
				.optional(),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/brands/${encodeURIComponent(String(a['id']))}`,
			query: a.query,
		}),
	),
	'brands.getBrandDependents': operation(
		'Get brand dependents',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/brands/${encodeURIComponent(String(a['id']))}/dependents`,
		}),
	),
	'brands.getBrands': operation(
		'Get brands',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					page: z.number().optional(),
					pageSize: z.number().optional(),
					includeDeleted: z.boolean().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				meta: z.json().nullish(),
				links: z.json().nullish(),
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z.json().nullish(),
							relationships: z.json().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({ method: 'GET', path: `/v1/brands`, query: a.query }),
	),
	'bulkOperations.getBulkOperationBatches': operation(
		'Get bulk operation batches',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					page: z.int().optional(),
					sort: z.string().min(1).optional(),
					status: z.string().min(1).optional(),
					completed: z.string().min(1).optional(),
					limit: z.int().optional(),
					pageSize: z.int().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z.json().nullish(),
							relationships: z.json().nullish(),
						}),
					)
					.nullish(),
				meta: z.json().nullish(),
			})
			.refine((a) => ['data', 'meta'].some((k) => a[k] !== undefined)),
		(a) => ({
			method: 'GET',
			path: `/v1/bulk/${encodeURIComponent(String(a['id']))}/batches`,
			query: a.query,
		}),
	),
	'bulkOperations.getBulkOperationByID': operation(
		'Get bulk operation by ID',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					page: z.int().optional(),
					pageSize: z.int().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/bulk/${encodeURIComponent(String(a['id']))}`,
			query: a.query,
		}),
	),
	'businessSchedules.getBusinessScheduleByID': operation(
		'Get business schedule by ID',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({ include: z.string().min(1).optional() })
				.optional(),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
				included: z.array(z.json()).nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/schedules/${encodeURIComponent(String(a['id']))}`,
			query: a.query,
		}),
	),
	'commentsAttachments.getCommentAttachment': operation(
		'Get comment attachment',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			attachmentId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({ redirect: z.literal(false).optional() })
				.optional(),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/comments/${encodeURIComponent(String(a['id']))}/attachments/${encodeURIComponent(String(a['attachmentId']))}`,
			query: a.query,
		}),
	),
	'commentsAttachments.getCommentAttachments': operation(
		'Get comment attachments',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					page: z.int().optional(),
					pageSize: z.int().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				meta: z.json().nullish(),
				data: z.array(z.json()).nullish(),
				links: z.json().nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/comments/${encodeURIComponent(String(a['id']))}/attachments`,
			query: a.query,
		}),
	),
	'comments.getCommentByID': operation(
		'Get comment by ID',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({ include: z.string().min(1).optional() })
				.optional(),
		}),
		z.looseObject({ data: z.union([resource, z.array(resource)]) }),
		(a) => ({
			method: 'GET',
			path: `/v1/comments/${encodeURIComponent(String(a['id']))}`,
			query: a.query,
		}),
	),
	'comments.getCommentsByKObjectID': operation(
		'Get comments by KObject ID',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					page: z.int().optional(),
					pageSize: z.int().optional(),
					sort: z.string().min(1).optional(),
					include: z.string().min(1).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				meta: z.json().nullish(),
				data: z.array(z.json()).nullish(),
				links: z.json().nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/kobjects/${encodeURIComponent(String(a['id']))}/comments`,
			query: a.query,
		}),
	),
	'companies.getCompanies': operation(
		'Get companies',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					page: z.int().optional(),
					pageSize: z.int().optional(),
					externalId: z.string().min(1).optional(),
					filter: z.string().min(1).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				meta: z.json().nullish(),
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z.json().nullish(),
							relationships: z.json().nullish(),
						}),
					)
					.nullish(),
				links: z.json().nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({ method: 'GET', path: `/v1/companies`, query: a.query }),
	),
	'companies.getCompanyByID': operation(
		'Get company by ID',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/companies/${encodeURIComponent(String(a['id']))}`,
		}),
	),
	'conversations.getConversationAttachments': operation(
		'Get conversation attachments',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					page: z.int().optional(),
					pageSize: z.int().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z.json().nullish(),
							relationships: z.json().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/conversations/${encodeURIComponent(String(a['id']))}/attachments`,
			query: a.query,
		}),
	),
	'conversations.getConversationByExternalID': operation(
		'Get conversation by external ID',
		'read',
		z.strictObject({
			externalId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/conversations/externalId=${encodeURIComponent(String(a['externalId']))}`,
		}),
	),
	'conversations.getConversationByID': operation(
		'Get conversation by ID',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({ include: z.string().min(1).optional() })
				.optional(),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/conversations/${encodeURIComponent(String(a['id']))}`,
			query: a.query,
		}),
	),
	'conversations.getConversationEvents': operation(
		'Get conversation events',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					page: z.int().optional(),
					pageSize: z.int().optional(),
					sort: z.string().min(1).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				meta: z.json().nullish(),
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z.json().nullish(),
							relationships: z.json().nullish(),
						}),
					)
					.nullish(),
				links: z.json().nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/conversations/${encodeURIComponent(String(a['id']))}/events`,
			query: a.query,
		}),
	),
	'conversationsTime.getConversationTimeByIds': operation(
		'Get conversation time by ids',
		'read',
		z.strictObject({
			ids: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/conversations/times/${encodeURIComponent(String(a['ids']))}`,
		}),
	),
	'conversationsTime.getConversationTimesByConversation': operation(
		'Get conversation times by conversation',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					page: z.int().optional(),
					pageSize: z.int().optional(),
					sort: z.string().min(1).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				meta: z.json().nullish(),
				links: z.json().nullish(),
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z.json().nullish(),
							relationships: z.json().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/conversations/${encodeURIComponent(String(a['id']))}/times`,
			query: a.query,
		}),
	),
	'customersConversations.getConversationsByCustomer': operation(
		'Get conversations by customer',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					page: z.int().positive().optional(),
					pageSize: z.int().positive().optional(),
				})
				.optional(),
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				meta: z.json().nullish(),
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z.json().nullish(),
							relationships: z.json().nullish(),
						}),
					)
					.nullish(),
				links: z.json().nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			query: a.query,
			method: 'GET',
			path: `/v1/customers/${encodeURIComponent(String(a['id']))}/conversations`,
		}),
	),
	'conversations.getConversations': operation(
		'Get conversations',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					page: z.int().optional(),
					pageSize: z.int().optional(),
					sort: z.string().min(1).optional(),
					populateLinkedConversations: z.boolean().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				meta: z.json().nullish(),
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z.json().nullish(),
							relationships: z.json().nullish(),
						}),
					)
					.nullish(),
				links: z.json().nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({ method: 'GET', path: `/v1/conversations`, query: a.query }),
	),
	'customAttributes.getCustomAttributeMetadata': operation(
		'Get custom attribute metadata',
		'read',
		z.strictObject({
			resource: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					page: z.int().optional(),
					pageSize: z.int().optional(),
					translate: z.string().min(1).optional(),
					include: z.string().min(1).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/metadata/${encodeURIComponent(String(a['resource']))}`,
			query: a.query,
		}),
	),
	'customers.getCustomerByEmail': operation(
		'Get customer by email',
		'read',
		z.strictObject({
			email: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({ include: z.string().min(1).optional() })
				.optional(),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
				included: z.array(z.json()).nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/customers/email=${encodeURIComponent(String(a['email']))}`,
			query: a.query,
		}),
	),
	'customers.getCustomerByExternalID': operation(
		'Get customer by external ID',
		'read',
		z.strictObject({
			externalId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({ include: z.string().min(1).optional() })
				.optional(),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
				included: z.array(z.json()).nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/customers/externalId=${encodeURIComponent(String(a['externalId']))}`,
			query: a.query,
		}),
	),
	'customers.getCustomerByID': operation(
		'Get customer by ID',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({ include: z.string().min(1).optional() })
				.optional(),
		}),
		z.looseObject({ data: z.union([resource, z.array(resource)]) }),
		(a) => ({
			method: 'GET',
			path: `/v1/customers/${encodeURIComponent(String(a['id']))}`,
			query: a.query,
		}),
	),
	'customers.getCustomerByPhoneNumber': operation(
		'Get customer by phone number',
		'read',
		z.strictObject({
			phone: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({ include: z.string().min(1).optional() })
				.optional(),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
				included: z.array(z.json()).nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/customers/phone=${encodeURIComponent(String(a['phone']))}`,
			query: a.query,
		}),
	),
	'customersEvents.getCustomerEvent': operation(
		'Get customer event',
		'read',
		z.strictObject({
			customerId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/customers/${encodeURIComponent(String(a['customerId']))}/events/${encodeURIComponent(String(a['id']))}`,
		}),
	),
	'customersMerges.getCustomerMerge': operation(
		'Get customer merge',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/customers/merges/${encodeURIComponent(String(a['id']))}`,
		}),
	),
	'customersMerges.getCustomerMergesByCustomerID': operation(
		'Get customer merges by customer ID',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					page: z.int().optional(),
					pageSize: z.int().optional(),
					sort: z.string().min(1).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				meta: z.json().nullish(),
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z.json().nullish(),
							relationships: z.json().nullish(),
						}),
					)
					.nullish(),
				links: z.json().nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/customers/${encodeURIComponent(String(a['id']))}/merges`,
			query: a.query,
		}),
	),
	'brands.getDefaultBrand': operation(
		'Get default brand',
		'read',
		z.strictObject({}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({ method: 'GET', path: `/v1/brands/default` }),
	),
	'businessSchedules.getDefaultBusinessSchedule': operation(
		'Get default business schedule',
		'read',
		z.strictObject({
			query: z
				.strictObject({ include: z.string().min(1).optional() })
				.optional(),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
				included: z.array(z.json()).nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({ method: 'GET', path: `/v1/schedules/default`, query: a.query }),
	),
	'draftsAttachments.getDraftAttachment': operation(
		'Get draft attachment',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			attachmentId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/drafts/${encodeURIComponent(String(a['id']))}/attachments/${encodeURIComponent(String(a['attachmentId']))}`,
		}),
	),
	'draftsAttachments.getDraftAttachments': operation(
		'Get draft attachments',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				meta: z.json().nullish(),
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z.json().nullish(),
							relationships: z.json().nullish(),
						}),
					)
					.nullish(),
				links: z.json().nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/drafts/${encodeURIComponent(String(a['id']))}/attachments`,
		}),
	),
	'drafts.getDraftForwardByID': operation(
		'Get draft forward by ID',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({ include: z.string().min(1).optional() })
				.optional(),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/forwards/${encodeURIComponent(String(a['id']))}`,
			query: a.query,
		}),
	),
	'forwardsAttachments.getForwardAttachment': operation(
		'Get forward attachment',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			attachmentId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/forwards/${encodeURIComponent(String(a['id']))}/attachments/${encodeURIComponent(String(a['attachmentId']))}`,
		}),
	),
	'forwardsAttachments.getForwardAttachments': operation(
		'Get forward attachments',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				meta: z.json().nullish(),
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z.json().nullish(),
							relationships: z.json().nullish(),
						}),
					)
					.nullish(),
				links: z.json().nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/forwards/${encodeURIComponent(String(a['id']))}/attachments`,
		}),
	),
	'klasses.getKlassByID': operation(
		'Get Klass by ID',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/klasses/${encodeURIComponent(String(a['id']))}`,
		}),
	),
	'klasses.getKlasses': operation(
		'Get Klasses',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					page: z.int().optional(),
					pageSize: z.int().optional(),
					name: z.string().min(1).optional(),
					status: z.string().min(1).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				meta: z.json().nullish(),
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z.json().nullish(),
							relationships: z.json().nullish(),
						}),
					)
					.nullish(),
				links: z.json().nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({ method: 'GET', path: `/v1/klasses`, query: a.query }),
	),
	'kObjectsCustomObjects.getKObjectByExternalID': operation(
		'Get KObject by external ID',
		'read',
		z.strictObject({
			name: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			externalId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({ getS3DataUrls: z.boolean().optional() })
				.optional(),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/klasses/${encodeURIComponent(String(a['name']))}/externalId=${encodeURIComponent(String(a['externalId']))}`,
			query: a.query,
		}),
	),
	'kObjectsCustomObjects.getKObjectCustomObjectByID': operation(
		'Get KObject (custom object) by ID',
		'read',
		z.strictObject({
			name: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({ getS3DataUrls: z.boolean().optional() })
				.optional(),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/klasses/${encodeURIComponent(String(a['name']))}/${encodeURIComponent(String(a['id']))}`,
			query: a.query,
		}),
	),
	'kObjectsCustomObjects.getKObjectsCustomObjects': operation(
		'Get KObjects (custom objects)',
		'read',
		z.strictObject({
			name: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					page: z.int().optional(),
					pageSize: z.int().optional(),
					sort: z.string().min(1).optional(),
					fromDate: z.string().min(1).optional(),
					fields: z.string().min(1).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				meta: z.json().nullish(),
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z.json().nullish(),
							relationships: z.json().nullish(),
						}),
					)
					.nullish(),
				links: z.json().nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/klasses/${encodeURIComponent(String(a['name']))}`,
			query: a.query,
		}),
	),
	'media.getMediaByID': operation(
		'Get media by ID',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({ redirect: z.literal(false).optional() })
				.optional(),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
				meta: z.json().nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/media/${encodeURIComponent(String(a['id']))}`,
			query: a.query,
		}),
	),
	'messages.getMessageByID': operation(
		'Get message by ID',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({ include: z.string().min(1).optional() })
				.optional(),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/messages/${encodeURIComponent(String(a['id']))}`,
			query: a.query,
		}),
	),
	'conversationsMessages.getMessagesByConversation': operation(
		'Get messages by conversation',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					page: z.int().optional(),
					pageSize: z.int().optional(),
					sort: z.string().min(1).optional(),
					channel: z.string().min(1).optional(),
					include: z.string().min(1).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				meta: z.json().nullish(),
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z.json().nullish(),
							relationships: z.json().nullish(),
						}),
					)
					.nullish(),
				links: z.json().nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/conversations/${encodeURIComponent(String(a['id']))}/messages`,
			query: a.query,
		}),
	),
	'customersMessages.getMessagesByCustomerID': operation(
		'Get messages by customer ID',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					page: z.int().optional(),
					pageSize: z.int().optional(),
					sort: z.string().min(1).optional(),
					channel: z.string().min(1).optional(),
					recentToOrFrom: z.string().min(1).optional(),
					include: z.string().min(1).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				meta: z.json().nullish(),
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z.json().nullish(),
							relationships: z.json().nullish(),
						}),
					)
					.nullish(),
				links: z.json().nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/customers/${encodeURIComponent(String(a['id']))}/messages`,
			query: a.query,
		}),
	),
	'messages.getMessages': operation(
		'Get messages',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					page: z.int().optional(),
					pageSize: z.int().optional(),
					sort: z.string().min(1).optional(),
					include: z.string().min(1).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				meta: z.json().nullish(),
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z.json().nullish(),
							relationships: z.json().nullish(),
						}),
					)
					.nullish(),
				links: z.json().nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({ method: 'GET', path: `/v1/messages`, query: a.query }),
	),
	'notes.getNoteByID': operation(
		'Get note by ID',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({ include: z.string().min(1).optional() })
				.optional(),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/notes/${encodeURIComponent(String(a['id']))}`,
			query: a.query,
		}),
	),
	'conversationsNotes.getNotesByConversation': operation(
		'Get notes by conversation',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					page: z.int().optional(),
					pageSize: z.int().optional(),
					sort: z.string().min(1).optional(),
					include: z.string().min(1).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				meta: z.json().nullish(),
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z.json().nullish(),
							relationships: z.json().nullish(),
						}),
					)
					.nullish(),
				links: z.json().nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/conversations/${encodeURIComponent(String(a['id']))}/notes`,
			query: a.query,
		}),
	),
	'customersNotes.getNotesByCustomerID': operation(
		'Get notes by customer ID',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					page: z.int().optional(),
					pageSize: z.int().optional(),
					include: z.string().min(1).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				meta: z.json().nullish(),
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z.json().nullish(),
							relationships: z.json().nullish(),
						}),
					)
					.nullish(),
				links: z.json().nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/customers/${encodeURIComponent(String(a['id']))}/notes`,
			query: a.query,
		}),
	),
	'notes.getNotes': operation(
		'Get notes',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					page: z.int().optional(),
					pageSize: z.int().optional(),
					sort: z.string().min(1).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				meta: z.json().nullish(),
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z.json().nullish(),
							relationships: z.json().nullish(),
						}),
					)
					.nullish(),
				links: z.json().nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({ method: 'GET', path: `/v1/notes`, query: a.query }),
	),
	'drafts.getOutboundAccounts': operation(
		'Get outbound accounts',
		'read',
		z.strictObject({
			query: z
				.strictObject({ applyOutboundBrandVisibility: z.boolean().optional() })
				.optional(),
		}),
		z
			.looseObject({
				meta: z.json().nullish(),
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z.json().nullish(),
							relationships: z.json().nullish(),
						}),
					)
					.nullish(),
				links: z.json().nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({ method: 'GET', path: `/v1/outboundAccounts`, query: a.query }),
	),
	'satisfaction.getSatisfactionResponse': operation(
		'Get satisfaction response',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/satisfaction-responses/${encodeURIComponent(String(a['id']))}`,
		}),
	),
	'satisfaction.getSatisfactions': operation(
		'Get Satisfactions',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					page: z.number().optional(),
					pageSize: z.number().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				meta: z.json().nullish(),
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z.json().nullish(),
							relationships: z.json().nullish(),
						}),
					)
					.nullish(),
				links: z.json().nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({ method: 'GET', path: `/v1/satisfaction`, query: a.query }),
	),
	'sLAs.getSLAByID': operation(
		'Get SLA by ID',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({ versions: z.string().min(1).optional() })
				.optional(),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
				included: z.json().nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/slas/${encodeURIComponent(String(a['id']))}`,
			query: a.query,
		}),
	),
	'snoozes.getSnoozeByID': operation(
		'Get snooze by ID',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => ['data'].some((k) => a[k] !== undefined)),
		(a) => ({
			method: 'GET',
			path: `/v1/snoozes/${encodeURIComponent(String(a['id']))}`,
		}),
	),
	'snoozes.getSnoozesByKlassID': operation(
		'Get snoozes by klass ID',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z.json().nullish(),
							relationships: z.json().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => ['data'].some((k) => a[k] !== undefined)),
		(a) => ({
			method: 'GET',
			path: `/v1/snoozes/klass/${encodeURIComponent(String(a['id']))}`,
		}),
	),
	'snoozes.getSnoozes': operation(
		'Get snoozes',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					page: z.number().optional(),
					pageSize: z.number().optional(),
					resource: z.string().min(1).optional(),
					klassId: z.string().min(1).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				meta: z.json().nullish(),
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z.json().nullish(),
							relationships: z.json().nullish(),
						}),
					)
					.nullish(),
				links: z.json().nullish(),
			})
			.refine((a) => ['meta', 'data', 'links'].some((k) => a[k] !== undefined)),
		(a) => ({ method: 'GET', path: `/v1/snoozes`, query: a.query }),
	),
	'spam.getSpamSenders': operation(
		'Get spam senders',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					customer: z.string().min(1).optional(),
					includeDeleted: z.boolean().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				meta: z.json().nullish(),
				links: z.json().nullish(),
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z.json().nullish(),
							relationships: z.json().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({ method: 'GET', path: `/v1/spam/senders`, query: a.query }),
	),
	'subStatuses.getSubStatusByID': operation(
		'Get sub-status by ID',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({ data: z.json().nullish() })
			.refine((a) => ['data'].some((k) => a[k] !== undefined)),
		(a) => ({
			method: 'GET',
			path: `/v1/sub-statuses/${encodeURIComponent(String(a['id']))}`,
		}),
	),
	'subStatuses.getSubStatuses': operation(
		'Get sub-statuses',
		'read',
		z.strictObject({
			query: z.strictObject({
				page: z.number().optional(),
				pageSize: z.number().optional(),
				resource: z.string().min(1),
				parentId: z.string().min(1).optional(),
				parentName: z.string().min(1).optional(),
			}),
		}),
		z
			.looseObject({
				meta: z.json().nullish(),
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z.json().nullish(),
							relationships: z.json().nullish(),
						}),
					)
					.nullish(),
				links: z.json().nullish(),
			})
			.refine((a) => ['meta', 'data', 'links'].some((k) => a[k] !== undefined)),
		(a) => ({ method: 'GET', path: `/v1/sub-statuses`, query: a.query }),
	),
	'auditLogs.queryEventsAssociatedWithYourOrganization': operation(
		'Query events associated with your organization',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					count: z.string().min(1).optional(),
					after: z.string().min(1).optional(),
					before: z.string().min(1).optional(),
					'filter[objectType]': z.string().min(1).optional(),
					'filter[objectId]': z.string().min(1).optional(),
					'filter[userId]': z.string().min(1).optional(),
					'filter[include]': z.string().min(1).optional(),
					'filter[start]': z.string().min(1).optional(),
					'filter[end]': z.string().min(1).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z.json().nullish(),
							relationships: z.json().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({ method: 'GET', path: `/v1/audit-logs`, query: a.query }),
	),
	'messages.redactAMessage': operation(
		'Redact a message',
		'destructive',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.json(),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'POST',
			path: `/v1/messages/${encodeURIComponent(String(a['id']))}/redactions`,
			body: a.body,
		}),
	),
	'companiesHierarchy.removeACompanySParent': operation(
		"Remove a company's parent",
		'destructive',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z.strictObject({ name: z.string().min(1).optional() }).optional(),
		}),
		z.object({ status: z.literal(204) }),
		(a) => ({
			method: 'DELETE',
			path: `/v1/kedge/${encodeURIComponent(String(a['id']))}/parent`,
			query: a.query,
			empty: [204],
		}),
	),
	'conversationsTags.removeTagsFromConversation': operation(
		'Remove tags from conversation',
		'destructive',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'DELETE',
			path: `/v1/conversations/${encodeURIComponent(String(a['id']))}/tags`,
		}),
	),
	'companiesHierarchy.setACompanySParent': operation(
		"Set a company's parent",
		'write',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				parentId: z.string().min(1),
				nodeType: z.string().min(1).optional(),
				parentType: z.string().min(1).optional(),
				name: z.string().min(1).optional(),
			}),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'POST',
			path: `/v1/kedge/${encodeURIComponent(String(a['id']))}/parent`,
			body: a.body,
		}),
	),
	'spam.updateASpamSenderByID': operation(
		'Update a spam sender by ID',
		'destructive',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				list: z.string().min(1).optional(),
				deleted: z.boolean().optional(),
			}),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'PUT',
			path: `/v1/spam/senders/${encodeURIComponent(String(a['id']))}`,
			body: a.body,
		}),
	),
	'brands.updateBrand': operation(
		'Update brand',
		'write',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				name: z.string().min(1),
				iconUrl: z.string().min(1),
			}),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'PATCH',
			path: `/v1/brands/${encodeURIComponent(String(a['id']))}`,
			body: a.body,
		}),
	),
	'businessSchedules.updateBusinessScheduleByID': operation(
		'Update business schedule by ID',
		'write',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({ include: z.string().min(1).optional() })
				.optional(),
			body: z.looseObject({
				name: z.string().min(1),
				hours: z.json(),
				timezone: z.string().min(1),
				default: z.boolean(),
			}),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'PUT',
			path: `/v1/schedules/${encodeURIComponent(String(a['id']))}`,
			query: a.query,
			body: a.body,
		}),
	),
	'comments.updateCommentByID': operation(
		'Update comment by ID',
		'destructive',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				customer: z.string().min(1).optional(),
				object: z.string().min(1).optional(),
				body: z.string().min(1).optional(),
				importedAt: z.string().min(1).optional(),
				userMentions: z.array(z.json()).min(1).optional(),
				attachments: z.array(z.json()).min(1).optional(),
				deleted: z.boolean().optional(),
				rev: z.number().optional(),
			}),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'PUT',
			path: `/v1/comments/${encodeURIComponent(String(a['id']))}`,
			body: a.body,
		}),
	),
	'companies.updateCompanyAttributes': operation(
		'Update company attributes',
		'write',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z.strictObject({ replace: z.boolean().optional() }).optional(),
			body: z.looseObject({
				name: z.string().min(1).optional(),
				externalId: z.string().min(1).optional(),
				avatarUrl: z.string().min(1).optional(),
				emails: z.array(z.json()).min(1).optional(),
				phones: z.array(z.json()).min(1).optional(),
				whatsapps: z.array(z.json()).min(1).optional(),
				socials: z.array(z.json()).min(1).optional(),
				urls: z.array(z.json()).min(1).optional(),
				domains: z.array(z.json()).min(1).optional(),
				locations: z.array(z.json()).min(1).optional(),
				employeeCount: z.number().optional(),
				tags: z.array(z.json()).min(1).optional(),
				custom: z.json().optional(),
				defaultLang: z.string().min(1).optional(),
				rev: z.number().optional(),
				deleted: z.boolean().optional(),
			}),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'PUT',
			path: `/v1/companies/${encodeURIComponent(String(a['id']))}`,
			query: a.query,
			body: a.body,
		}),
	),
	'conversations.updateConversationAttributes': operation(
		'Update conversation attributes',
		'destructive',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z.strictObject({ rev: z.int().optional() }).optional(),
			body: z.json(),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'PATCH',
			path: `/v1/conversations/${encodeURIComponent(String(a['id']))}`,
			query: a.query,
			body: a.body,
			headers: Array.isArray(a.body)
				? { 'Content-Type': 'application/json-patch+json' }
				: undefined,
		}),
	),
	'conversations.updateConversation': operation(
		'Update conversation',
		'destructive',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z.strictObject({ replace: z.boolean().optional() }).optional(),
			body: z.json(),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'PUT',
			path: `/v1/conversations/${encodeURIComponent(String(a['id']))}`,
			query: a.query,
			body: a.body,
		}),
	),
	'customAttributes.updateCustomAttributeMetadata': operation(
		'Update custom attribute metadata',
		'write',
		z.strictObject({
			resource: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({ translate: z.string().min(1).optional() })
				.optional(),
			body: z.looseObject({
				standardProperties: z.json().optional(),
				relationships: z.json().optional(),
				properties: z.json().optional(),
				validations: z.array(z.string()).min(1).optional(),
			}),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'PUT',
			path: `/v1/metadata/${encodeURIComponent(String(a['resource']))}`,
			query: a.query,
			body: a.body,
		}),
	),
	'customers.updateCustomerAttributes': operation(
		'Update customer attributes',
		'write',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z.strictObject({ rev: z.number().optional() }).optional(),
			body: z.looseObject({
				name: z.string().min(1).optional(),
				company: z.string().min(1).optional(),
				externalId: z.string().min(1).optional(),
				username: z.string().min(1).optional(),
				signedUpAt: z.string().min(1).optional(),
				lastActivityAt: z.string().min(1).optional(),
				lastCustomerActivityAt: z.string().min(1).optional(),
				lastSeenAt: z.string().min(1).optional(),
				avatarUrl: z.string().min(1).optional(),
				externalIds: z.array(z.json()).min(1).optional(),
				sharedExternalIds: z.array(z.json()).min(1).optional(),
				emails: z.array(z.json()).min(1).optional(),
				sharedEmails: z.array(z.json()).min(1).optional(),
				phones: z.array(z.json()).min(1).optional(),
				sharedPhones: z.array(z.json()).min(1).optional(),
				whatsapps: z.array(z.json()).min(1).optional(),
				facebookIds: z.array(z.json()).min(1).optional(),
				instagramIds: z.array(z.json()).min(1).optional(),
				socials: z.array(z.json()).min(1).optional(),
				sharedSocials: z.array(z.json()).min(1).optional(),
				urls: z.array(z.json()).min(1).optional(),
				locations: z.array(z.json()).min(1).optional(),
				locale: z.string().min(1).optional(),
				timeZone: z.string().min(1).optional(),
				tags: z.array(z.json()).min(1).optional(),
				sentiment: z.json().optional(),
				custom: z.json().optional(),
				birthdayAt: z.string().min(1).optional(),
				gender: z.string().min(1).optional(),
				createdAt: z.string().min(1).optional(),
				importedAt: z.string().min(1).optional(),
				rev: z.number().optional(),
				defaultLang: z.string().min(1).optional(),
			}),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'PATCH',
			path: `/v1/customers/${encodeURIComponent(String(a['id']))}`,
			query: a.query,
			body: a.body,
		}),
	),
	'customers.updateCustomer': operation(
		'Update customer',
		'write',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z.strictObject({ replace: z.boolean().optional() }).optional(),
			body: z.looseObject({
				name: z.string().min(1).optional(),
				company: z.string().min(1).optional(),
				externalId: z.string().min(1).optional(),
				username: z.string().min(1).optional(),
				signedUpAt: z.string().min(1).optional(),
				lastActivityAt: z.string().min(1).optional(),
				lastCustomerActivityAt: z.string().min(1).optional(),
				lastSeenAt: z.string().min(1).optional(),
				avatarUrl: z.string().min(1).optional(),
				externalIds: z.array(z.json()).min(1).optional(),
				sharedExternalIds: z.array(z.json()).min(1).optional(),
				emails: z.array(z.json()).min(1).optional(),
				sharedEmails: z.array(z.json()).min(1).optional(),
				phones: z.array(z.json()).min(1).optional(),
				sharedPhones: z.array(z.json()).min(1).optional(),
				whatsapps: z.array(z.json()).min(1).optional(),
				facebookIds: z.array(z.json()).min(1).optional(),
				instagramIds: z.array(z.json()).min(1).optional(),
				socials: z.array(z.json()).min(1).optional(),
				sharedSocials: z.array(z.json()).min(1).optional(),
				urls: z.array(z.json()).min(1).optional(),
				locations: z.array(z.json()).min(1).optional(),
				locale: z.string().min(1).optional(),
				timeZone: z.string().min(1).optional(),
				tags: z.array(z.json()).min(1).optional(),
				sentiment: z.json().optional(),
				custom: z.json().optional(),
				birthdayAt: z.string().min(1).optional(),
				gender: z.string().min(1).optional(),
				createdAt: z.string().min(1).optional(),
				importedAt: z.string().min(1).optional(),
				rev: z.number().optional(),
				defaultLang: z.string().min(1).optional(),
			}),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'PUT',
			path: `/v1/customers/${encodeURIComponent(String(a['id']))}`,
			query: a.query,
			body: a.body,
		}),
	),
	'drafts.updateDraftForward': operation(
		'Update draft forward',
		'destructive',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z.strictObject({ force: z.boolean().optional() }).optional(),
			body: z.looseObject({
				status: z.string().min(1).optional(),
				sendAt: z.string().min(1).optional(),
				lang: z.string().min(1).optional(),
				to: z.array(z.json()).min(1).optional(),
				from: z.json().optional(),
				body: z.string().min(1).optional(),
				subject: z.string().min(1).optional(),
				replyTo: z.string().min(1).optional(),
				template: z.string().min(1).optional(),
				payload: z.json().optional(),
				attachments: z.array(z.json()).min(1).optional(),
			}),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'PUT',
			path: `/v1/forwards/${encodeURIComponent(String(a['id']))}`,
			query: a.query,
			body: a.body,
		}),
	),
	'drafts.updateDraft': operation(
		'Update draft',
		'destructive',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z.strictObject({ force: z.boolean().optional() }).optional(),
			body: z.json(),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'PUT',
			path: `/v1/drafts/${encodeURIComponent(String(a['id']))}`,
			query: a.query,
			body: a.body,
		}),
	),
	'klasses.updateKlassByID': operation(
		'Update Klass by ID',
		'write',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				displayName: z.string().min(1).optional(),
				icon: z.string().min(1).optional(),
				color: z.string().min(1).optional(),
				jsonSchema: z.json().optional(),
				klassSchema: z.json().optional(),
				mixins: z.array(z.string()).min(1).optional(),
				status: z.json().optional(),
			}),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'PUT',
			path: `/v1/klasses/${encodeURIComponent(String(a['id']))}`,
			body: a.body,
		}),
	),
	'kObjectsCustomObjects.updateKObjectCustomObjectByID': operation(
		'Update KObject (custom object) by ID',
		'write',
		z.strictObject({
			name: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z.strictObject({ replace: z.boolean().optional() }).optional(),
			body: z.looseObject({
				externalId: z.string().min(1).optional(),
				title: z.string().min(1).optional(),
				description: z.string().min(1).optional(),
				images: z.array(z.string()).min(1).optional(),
				icon: z.string().min(1).optional(),
				data: z.json().optional(),
				custom: z.json().optional(),
				tags: z.array(z.json()).min(1).optional(),
				createdAt: z.string().min(1).optional(),
				importedAt: z.string().min(1).optional(),
				rev: z.number().optional(),
			}),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'PUT',
			path: `/v1/klasses/${encodeURIComponent(String(a['name']))}/${encodeURIComponent(String(a['id']))}`,
			query: a.query,
			body: a.body,
		}),
	),
	'media.updateMediaByID': operation(
		'Update media by ID',
		'write',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z.strictObject({ rev: z.int().optional() }).optional(),
			body: z.looseObject({
				name: z.string().min(1).optional(),
				redacted: z.boolean().optional(),
			}),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
				meta: z.json().nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'PUT',
			path: `/v1/media/${encodeURIComponent(String(a['id']))}`,
			query: a.query,
			body: a.body,
		}),
	),
	'messages.updateMessageAttributesByID': operation(
		'Update message attributes by ID',
		'destructive',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				conversation: z.string().min(1).optional(),
				externalId: z.string().min(1).optional(),
				preview: z.string().min(1).optional(),
				subject: z.string().min(1).optional(),
				status: z.string().min(1).optional(),
				error: z.json().optional(),
				errorAt: z.string().min(1).optional(),
				sentAt: z.string().min(1).optional(),
				size: z.number().optional(),
				attachments: z.array(z.json()).min(1).optional(),
				meta: z.json().optional(),
				custom: z.json().optional(),
				related: z.string().min(1).optional(),
				sentiment: z.json().optional(),
				createdAt: z.string().min(1).optional(),
				modifiedAt: z.string().min(1).optional(),
				updatedAt: z.string().min(1).optional(),
				createdBy: z.string().min(1).optional(),
				modifiedBy: z.string().min(1).optional(),
				lang: z.string().min(1).optional(),
			}),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'PATCH',
			path: `/v1/messages/${encodeURIComponent(String(a['id']))}`,
			body: a.body,
		}),
	),
	'messages.updateMessageByID': operation(
		'Update message by ID',
		'destructive',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z.strictObject({ replace: z.boolean().optional() }).optional(),
			body: z.looseObject({
				conversation: z.string().min(1).optional(),
				externalId: z.string().min(1).optional(),
				preview: z.string().min(1).optional(),
				subject: z.string().min(1).optional(),
				status: z.string().min(1).optional(),
				error: z.json().optional(),
				errorAt: z.string().min(1).optional(),
				sentAt: z.string().min(1).optional(),
				size: z.number().optional(),
				attachments: z.array(z.json()).min(1).optional(),
				meta: z.json().optional(),
				custom: z.json().optional(),
				related: z.string().min(1).optional(),
				sentiment: z.json().optional(),
				createdAt: z.string().min(1).optional(),
				modifiedAt: z.string().min(1).optional(),
				updatedAt: z.string().min(1).optional(),
				createdBy: z.string().min(1).optional(),
				spam: z.boolean().optional(),
				modifiedBy: z.string().min(1).optional(),
				lang: z.string().min(1).optional(),
				reactions: z.array(z.json()).min(1).optional(),
			}),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'PUT',
			path: `/v1/messages/${encodeURIComponent(String(a['id']))}`,
			query: a.query,
			body: a.body,
		}),
	),
	'notes.updateNoteAttributesByID': operation(
		'Update note attributes by ID',
		'destructive',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				conversation: z.string().min(1).optional(),
				externalId: z.string().min(1).optional(),
				body: z.string().min(1).optional(),
				userMentions: z.array(z.json()).min(1).optional(),
				deleted: z.boolean().optional(),
				attachments: z.array(z.json()).min(1).optional(),
				createdAt: z.string().min(1).optional(),
				modifiedAt: z.string().min(1).optional(),
				updatedAt: z.string().min(1).optional(),
				createdBy: z.string().min(1).optional(),
				modifiedBy: z.string().min(1).optional(),
				lang: z.string().min(1).optional(),
			}),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'PATCH',
			path: `/v1/notes/${encodeURIComponent(String(a['id']))}`,
			body: a.body,
		}),
	),
	'notes.updateNoteByID': operation(
		'Update note by ID',
		'destructive',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z.strictObject({ replace: z.boolean().optional() }).optional(),
			body: z.looseObject({
				conversation: z.string().min(1),
				externalId: z.string().min(1).optional(),
				body: z.string().min(1),
				userMentions: z.array(z.json()).min(1).optional(),
				deleted: z.boolean().optional(),
				attachments: z.array(z.json()).min(1).optional(),
				createdAt: z.string().min(1).optional(),
				modifiedAt: z.string().min(1).optional(),
				updatedAt: z.string().min(1).optional(),
				createdBy: z.string().min(1).optional(),
				modifiedBy: z.string().min(1).optional(),
				lang: z.string().min(1).optional(),
			}),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'PUT',
			path: `/v1/notes/${encodeURIComponent(String(a['id']))}`,
			query: a.query,
			body: a.body,
		}),
	),
	'attachments.updateOrUpsertAttachment': operation(
		'Update or upsert attachment',
		'write',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				name: z.string().min(1).optional(),
				redacted: z.boolean().optional(),
				contentType: z.string().min(1).optional(),
				contentLength: z.number().optional(),
			}),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
				meta: z.json().nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'PUT',
			path: `/v1/attachments/${encodeURIComponent(String(a['id']))}`,
			body: a.body,
		}),
	),
	'snoozes.updateSnooze': operation(
		'Update snooze',
		'write',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				name: z.string().min(1).optional(),
				value: z.json().optional(),
				enabled: z.boolean().optional(),
			}),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => ['data'].some((k) => a[k] !== undefined)),
		(a) => ({
			method: 'PUT',
			path: `/v1/snoozes/${encodeURIComponent(String(a['id']))}`,
			body: a.body,
		}),
	),
	'subStatuses.updateSubStatus': operation(
		'Update sub-status',
		'write',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				label: z.string().min(1).optional(),
				description: z.string().min(1).optional(),
				default: z.boolean().optional(),
			}),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => ['data'].some((k) => a[k] !== undefined)),
		(a) => ({
			method: 'PUT',
			path: `/v1/sub-statuses/${encodeURIComponent(String(a['id']))}`,
			body: a.body,
		}),
	),
	'spam.upsertSpamSender': operation(
		'Upsert spam sender',
		'destructive',
		z.strictObject({ body: z.json() }),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({ method: 'PUT', path: `/v1/spam/senders`, body: a.body }),
	),
	'conversationsTime.getConversationTimesByConversationV2': operation(
		'Get conversation times by conversation (v2)',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					page: z.int().optional(),
					pageSize: z.int().optional(),
					sort: z.string().min(1).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				meta: z.json().nullish(),
				links: z.json().nullish(),
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z.json().nullish(),
							relationships: z.json().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v2/conversations/${encodeURIComponent(String(a['id']))}/times`,
			query: a.query,
		}),
	),
	'routes.createACategoryRoute': operation(
		'Create a Category Route',
		'write',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				url: z.string().min(1),
				pattern: z.string().min(1).optional(),
				position: z.number().optional(),
			}),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'POST',
			path: `/v1/kb/categories/${encodeURIComponent(String(a['id']))}/routes`,
			body: a.body,
		}),
	),
	'categories.createACategory': operation(
		'Create a Category',
		'write',
		z.strictObject({
			body: z.looseObject({
				parent: z.string().min(1).optional(),
				knowledgeBase: z.string().min(1).optional(),
				langs: z.json().optional(),
				externalId: z.string().min(1).optional(),
				hash: z.string().min(1).optional(),
				positions: z.array(z.string()).min(1).optional(),
				icon: z.string().min(1).optional(),
			}),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({ method: 'POST', path: `/v1/kb/categories`, body: a.body }),
	),
	'forms.createAForm': operation(
		'Create a Form',
		'write',
		z.strictObject({
			body: z.looseObject({
				name: z.string().min(1),
				slug: z.string().min(1).optional(),
				hash: z.string().min(1).optional(),
				body: z.string().min(1).optional(),
				published: z.boolean().optional(),
				snippets: z.array(z.string()).min(1).optional(),
				layout: z.array(z.json()).min(1).optional(),
				components: z.json().optional(),
				layoutV2: z.array(z.json()).min(1).optional(),
				componentsV2: z.json().optional(),
				knowledgeBase: z.string().min(1).optional(),
				advanced: z.boolean().optional(),
				recaptcha: z.boolean().optional(),
				klass: z.string().min(1).optional(),
				channel: z.string().min(1).optional(),
				deflection: z.boolean().optional(),
				formHookEnabled: z.boolean().optional(),
				replyFrom: z.string().min(1).optional(),
			}),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({ method: 'POST', path: `/v1/kb/forms`, body: a.body }),
	),
	'routes.createARoute': operation(
		'Create a Route',
		'write',
		z.strictObject({
			body: z.looseObject({
				url: z.string().min(1),
				routableType: z.string().min(1),
				routableId: z.string().min(1),
				pattern: z.string().min(1).optional(),
				position: z.number().optional(),
			}),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({ method: 'POST', path: `/v1/kb/routes`, body: a.body }),
	),
	'themes.createATheme': operation(
		'Create a Theme',
		'write',
		z.strictObject({
			body: z.looseObject({
				name: z.string().min(1),
				duplicateThemeId: z.string().min(1).optional(),
				duplicateTemplateId: z.string().min(1).optional(),
				status: z.string().min(1).optional(),
			}),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({ method: 'POST', path: `/v3/kb/themes`, body: a.body }),
	),
	'articlesVersioningAndLanguages.createAVersion': operation(
		'Create a Version',
		'write',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			lang: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				title: z.string().min(1).optional(),
				slug: z.string().min(1).optional(),
				tags: z.array(z.json()).min(1).optional(),
				advanced: z.boolean().optional(),
				htmlBody: z.string().min(1).optional(),
				metaDescription: z.string().min(1).optional(),
				metaTitle: z.string().min(1).optional(),
				metaKeywords: z.array(z.json()).min(1).optional(),
			}),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
				included: z.array(z.json()).nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'POST',
			path: `/v1/kb/articles/${encodeURIComponent(String(a['id']))}/versions/${encodeURIComponent(String(a['lang']))}`,
			body: a.body,
		}),
	),
	'articles.createAnArticle': operation(
		'Create an Article',
		'write',
		z.strictObject({
			body: z.looseObject({
				title: z.string().min(1),
				slug: z.string().min(1).optional(),
				hash: z.string().min(1).optional(),
				category: z.string().min(1).optional(),
				categories: z.array(z.json()).min(1).optional(),
				tags: z.array(z.json()).min(1).optional(),
				scope: z.string().min(1).optional(),
				advanced: z.boolean().optional(),
				source: z.string().min(1).optional(),
				externalId: z.string().min(1).optional(),
			}),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
				included: z.array(z.json()).nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({ method: 'POST', path: `/v1/kb/articles`, body: a.body }),
	),
	'categoriesInternal.createAnInternalCategory': operation(
		'Create an Internal Category',
		'write',
		z.strictObject({
			body: z.looseObject({
				parent: z.string().min(1).optional(),
				langs: z.json().optional(),
				externalId: z.string().min(1).optional(),
				hash: z.string().min(1).optional(),
				positions: z.array(z.string()).min(1).optional(),
				icon: z.string().min(1).optional(),
			}),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'POST',
			path: `/v1/kb/internal/categories`,
			body: a.body,
		}),
	),
	'articlesSchedules.createArticleSchedule': operation(
		'Create article schedule',
		'write',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				publishAt: z.string().min(1),
				lang: z.string().min(1),
				tz: z.string().min(1),
			}),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'POST',
			path: `/v1/kb/articles/${encodeURIComponent(String(a['id']))}/schedules`,
			body: a.body,
		}),
	),
	'knowledgeBases.createKnowledgeBase': operation(
		'Create Knowledge Base',
		'write',
		z.strictObject({
			body: z.looseObject({
				name: z.string().min(1),
				brand: z.string().min(1),
				noIndex: z.boolean().optional(),
				theme: z.string().min(1).optional(),
				baseUrl: z.string().min(1).optional(),
				subdomain: z.string().min(1),
				logo: z.string().min(1).optional(),
				favicon: z.string().min(1).optional(),
				homepageTitle: z.string().min(1).optional(),
				includeAllData: z.boolean().optional(),
				defaultLanguage: z.string().min(1).optional(),
				languages: z.json().optional(),
				metaTags: z.array(z.string()).min(1).optional(),
			}),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({ method: 'POST', path: `/v1/kb/knowledge-bases`, body: a.body }),
	),
	'themesThemeFiles.createRevisionThemeFile': operation(
		'Create Revision Theme File',
		'write',
		z.strictObject({
			themeId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			revisionId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				name: z.string().min(1),
				type: z.string().min(1),
				content: z.string().min(1).optional(),
				snippets: z.array(z.string()).min(1).optional(),
			}),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'POST',
			path: `/v3/kb/themes/${encodeURIComponent(String(a['themeId']))}/revisions/${encodeURIComponent(String(a['revisionId']))}/files`,
			body: a.body,
		}),
	),
	'tagsKnowledgeBase.createTag': operation(
		'Create tag',
		'write',
		z.strictObject({
			body: z.looseObject({ name: z.string().min(1).optional() }),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({ method: 'POST', path: `/v3/kb/tags`, body: a.body }),
	),
	'themesDraftsAndRevisions.createThemeDraftRevision': operation(
		'Create Theme Draft Revision',
		'write',
		z.strictObject({
			themeId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.json(),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'POST',
			path: `/v3/kb/themes/${encodeURIComponent(String(a['themeId']))}/revisions/draft`,
			body: a.body,
		}),
	),
	'articlesVersioningAndLanguages.deleteADraftVersion': operation(
		'Delete a Draft Version',
		'destructive',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			lang: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ status: z.literal(204) }),
		(a) => ({
			method: 'DELETE',
			path: `/v1/kb/articles/${encodeURIComponent(String(a['id']))}/versions/${encodeURIComponent(String(a['lang']))}/draft`,
			empty: [204],
		}),
	),
	'articlesSchedules.deleteArticleSchedule': operation(
		'Delete Article Schedule',
		'destructive',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			type: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			lang: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'DELETE',
			path: `/v1/kb/articles/${encodeURIComponent(String(a['id']))}/schedules/${encodeURIComponent(String(a['type']))}/${encodeURIComponent(String(a['lang']))}`,
		}),
	),
	'knowledgeBasesCustomDomains.deleteCustomDomain': operation(
		'Delete Custom Domain',
		'destructive',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			domainId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ status: z.literal(204) }),
		(a) => ({
			method: 'DELETE',
			path: `/v1/kb/knowledge-bases/${encodeURIComponent(String(a['id']))}/domain/${encodeURIComponent(String(a['domainId']))}`,
			empty: [204],
		}),
	),
	'forms.deleteForm': operation(
		'Delete Form',
		'destructive',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ status: z.literal(204) }),
		(a) => ({
			method: 'DELETE',
			path: `/v1/kb/forms/${encodeURIComponent(String(a['id']))}`,
			empty: [204],
		}),
	),
	'themesThemeFiles.deleteRevisionThemeFile': operation(
		'Delete Revision Theme File',
		'destructive',
		z.strictObject({
			themeId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			revisionId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ status: z.literal(204) }),
		(a) => ({
			method: 'DELETE',
			path: `/v3/kb/themes/${encodeURIComponent(String(a['themeId']))}/revisions/${encodeURIComponent(String(a['revisionId']))}/files/${encodeURIComponent(String(a['id']))}`,
			empty: [204],
		}),
	),
	'routes.deleteRouteByID': operation(
		'Delete Route by ID',
		'destructive',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ status: z.literal(204) }),
		(a) => ({
			method: 'DELETE',
			path: `/v1/kb/routes/${encodeURIComponent(String(a['id']))}`,
			empty: [204],
		}),
	),
	'themesDraftsAndRevisions.deleteThemeDraftRevision': operation(
		'Delete Theme Draft Revision',
		'destructive',
		z.strictObject({
			themeId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ status: z.literal(204) }),
		(a) => ({
			method: 'DELETE',
			path: `/v3/kb/themes/${encodeURIComponent(String(a['themeId']))}/revisions/draft`,
			empty: [204],
		}),
	),
	'articlesVersioningAndLanguages.deleteVersionsOfALanguage': operation(
		'Delete Versions of a Language',
		'destructive',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			lang: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ status: z.literal(204) }),
		(a) => ({
			method: 'DELETE',
			path: `/v1/kb/articles/${encodeURIComponent(String(a['id']))}/versions/${encodeURIComponent(String(a['lang']))}`,
			empty: [204],
		}),
	),
	'articles.getArticleByID': operation(
		'Get Article by ID',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({ include: z.string().min(1).optional() })
				.optional(),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/kb/articles/${encodeURIComponent(String(a['id']))}`,
			query: a.query,
		}),
	),
	'articlesVersioningAndLanguages.getArticleVersionByID': operation(
		'Get Article Version by ID',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({ include: z.string().min(1).optional() })
				.optional(),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
				included: z.array(z.json()).nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/kb/versions/${encodeURIComponent(String(a['id']))}`,
			query: a.query,
		}),
	),
	'articlesVersioningAndLanguages.getArticleVersionsByLanguage': operation(
		'Get Article Versions by Language',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			lang: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					page: z.int().optional(),
					pageSize: z.int().optional(),
					withBody: z.string().min(1).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				meta: z.json().nullish(),
				links: z.json().nullish(),
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z.json().nullish(),
							relationships: z.json().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/kb/articles/${encodeURIComponent(String(a['id']))}/versions/${encodeURIComponent(String(a['lang']))}`,
			query: a.query,
		}),
	),
	'articles.getArticles': operation(
		'Get Articles',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					page: z.int().optional(),
					pageSize: z.int().optional(),
					includeLang: z.string().min(1).optional(),
					includeBody: z.boolean().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				meta: z.json().nullish(),
				links: z.json().nullish(),
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z.json().nullish(),
							relationships: z.json().nullish(),
						}),
					)
					.nullish(),
				included: z.array(z.json()).nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({ method: 'GET', path: `/v1/kb/articles`, query: a.query }),
	),
	'categories.getCategories': operation(
		'Get Categories',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					page: z.int().optional(),
					pageSize: z.int().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				meta: z.json().nullish(),
				links: z.json().nullish(),
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z.json().nullish(),
							relationships: z.json().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({ method: 'GET', path: `/v1/kb/categories`, query: a.query }),
	),
	'categories.getCategoryByID': operation(
		'Get Category by ID',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/kb/categories/${encodeURIComponent(String(a['id']))}`,
		}),
	),
	'forms.getFormByID': operation(
		'Get Form by ID',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({ include: z.string().min(1).optional() })
				.optional(),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/kb/forms/${encodeURIComponent(String(a['id']))}`,
			query: a.query,
		}),
	),
	'forms.getForms': operation(
		'Get Forms',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					page: z.int().optional(),
					pageSize: z.int().optional(),
					include: z.string().min(1).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				meta: z.json().nullish(),
				links: z.json().nullish(),
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z.json().nullish(),
							relationships: z.json().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({ method: 'GET', path: `/v1/kb/forms`, query: a.query }),
	),
	'categoriesInternal.getInternalCategories': operation(
		'Get Internal Categories',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					page: z.int().optional(),
					pageSize: z.int().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				meta: z.json().nullish(),
				links: z.json().nullish(),
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z.json().nullish(),
							relationships: z.json().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/kb/internal/categories`,
			query: a.query,
		}),
	),
	'categoriesInternal.getInternalCategoryByID': operation(
		'Get Internal Category by ID',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/kb/internal/categories/${encodeURIComponent(String(a['id']))}`,
		}),
	),
	'knowledgeBases.getKnowledgeBaseByID': operation(
		'Get Knowledge Base by ID',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					include: z.string().min(1).optional(),
					lang: z.string().min(1).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/kb/knowledge-bases/${encodeURIComponent(String(a['id']))}`,
			query: a.query,
		}),
	),
	'routes.getRouteByID': operation(
		'Get Route by ID',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/kb/routes/${encodeURIComponent(String(a['id']))}`,
		}),
	),
	'routes.getRouteByURLPublic': operation(
		'Get Route by URL (Public)',
		'read',
		z.strictObject({ query: z.strictObject({ url: z.string().min(1) }) }),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({ method: 'GET', path: `/v1/kb/route`, query: a.query }),
	),
	'routes.getRoutesByArticleID': operation(
		'Get Routes by Article ID',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					page: z.int().optional(),
					pageSize: z.int().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				meta: z.json().nullish(),
				links: z.json().nullish(),
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z.json().nullish(),
							relationships: z.json().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/kb/articles/${encodeURIComponent(String(a['id']))}/routes`,
			query: a.query,
		}),
	),
	'routes.getRoutesByCategoryID': operation(
		'Get Routes by Category ID',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					page: z.int().optional(),
					pageSize: z.int().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				meta: z.json().nullish(),
				links: z.json().nullish(),
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z.json().nullish(),
							relationships: z.json().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/kb/categories/${encodeURIComponent(String(a['id']))}/routes`,
			query: a.query,
		}),
	),
	'routes.getRoutes': operation(
		'Get Routes',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					page: z.int().optional(),
					pageSize: z.int().optional(),
					url: z.string().min(1).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				meta: z.json().nullish(),
				links: z.json().nullish(),
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z.json().nullish(),
							relationships: z.json().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({ method: 'GET', path: `/v1/kb/routes`, query: a.query }),
	),
	'tagsKnowledgeBase.getTagsByID': operation(
		'Get Tags by ID',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					page: z.int().optional(),
					pageSize: z.int().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v3/kb/tags/${encodeURIComponent(String(a['id']))}`,
			query: a.query,
		}),
	),
	'tagsKnowledgeBase.getTags': operation(
		'Get tags',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					page: z.int().optional(),
					pageSize: z.int().optional(),
					name: z.string().min(1).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				meta: z.json().nullish(),
				links: z.json().nullish(),
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z.json().nullish(),
							relationships: z.json().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({ method: 'GET', path: `/v3/kb/tags`, query: a.query }),
	),
	'templates.getTemplatesByID': operation(
		'Get Templates by ID',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v3/kb/templates/${encodeURIComponent(String(a['id']))}`,
		}),
	),
	'templates.getTemplates': operation(
		'Get Templates',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					page: z.int().optional(),
					pageSize: z.int().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				meta: z.json().nullish(),
				links: z.json().nullish(),
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z.json().nullish(),
							relationships: z.json().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({ method: 'GET', path: `/v3/kb/templates`, query: a.query }),
	),
	'themesThemeFiles.getThemeFileByRevision': operation(
		'Get Theme File by Revision',
		'read',
		z.strictObject({
			themeId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			revisionId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v3/kb/themes/${encodeURIComponent(String(a['themeId']))}/revisions/${encodeURIComponent(String(a['revisionId']))}/files/${encodeURIComponent(String(a['id']))}`,
		}),
	),
	'themesThemeFiles.getThemeFilesByRevision': operation(
		'Get Theme Files by Revision',
		'read',
		z.strictObject({
			themeId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			revisionId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					page: z.int().optional(),
					pageSize: z.int().optional(),
					include: z.string().min(1).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				meta: z.json().nullish(),
				links: z.json().nullish(),
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z.json().nullish(),
							relationships: z.json().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v3/kb/themes/${encodeURIComponent(String(a['themeId']))}/revisions/${encodeURIComponent(String(a['revisionId']))}/files`,
			query: a.query,
		}),
	),
	'themesDraftsAndRevisions.getThemeRevisionByID': operation(
		'Get Theme Revision by ID',
		'read',
		z.strictObject({
			themeId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({ include: z.string().min(1).optional() })
				.optional(),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
				included: z.array(z.json()).nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v3/kb/themes/${encodeURIComponent(String(a['themeId']))}/revisions/${encodeURIComponent(String(a['id']))}`,
			query: a.query,
		}),
	),
	'themesDraftsAndRevisions.getThemeRevisions': operation(
		'Get Theme Revisions',
		'read',
		z.strictObject({
			themeId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z.json().nullish(),
							relationships: z.json().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v3/kb/themes/${encodeURIComponent(String(a['themeId']))}/revisions`,
		}),
	),
	'themes.getThemesByID': operation(
		'Get Themes by ID',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({ include: z.string().min(1).optional() })
				.optional(),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v3/kb/themes/${encodeURIComponent(String(a['id']))}`,
			query: a.query,
		}),
	),
	'themes.getThemes': operation(
		'Get Themes',
		'read',
		z.strictObject({}),
		z
			.looseObject({
				meta: z.json().nullish(),
				links: z.json().nullish(),
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z.json().nullish(),
							relationships: z.json().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({ method: 'GET', path: `/v3/kb/themes` }),
	),
	'articles.searchArticles': operation(
		'Search Articles',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					term: z.string().min(1).optional(),
					lang: z.string().min(1).optional(),
					scope: z.string().min(1).optional(),
					index: z.string().min(1).optional(),
					page: z.int().optional(),
					pageSize: z.int().optional(),
					searchFields: z.string().min(1).optional(),
					knowledgeBaseId: z.string().min(1).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				meta: z.json().nullish(),
				links: z.json().nullish(),
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z.json().nullish(),
							relationships: z.json().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({ method: 'GET', path: `/v1/kb/articles/search`, query: a.query }),
	),
	'articlesVersioningAndLanguages.updateADraftVersion': operation(
		'Update a Draft Version',
		'write',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			lang: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				publishedAt: z.string().min(1).optional(),
				markOthersOutOfDate: z.boolean().optional(),
				title: z.string().min(1).optional(),
				slug: z.string().min(1).optional(),
				advanced: z.boolean().optional(),
				tags: z.array(z.json()).min(1).optional(),
				htmlBody: z.string().min(1).optional(),
				metaDescription: z.string().min(1).optional(),
				metaTitle: z.string().min(1).optional(),
				metaKeywords: z.array(z.json()).min(1).optional(),
				accessTeams: z.array(z.string()).min(1).optional(),
				accessUsers: z.array(z.string()).min(1).optional(),
			}),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
				included: z.array(z.json()).nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'PUT',
			path: `/v1/kb/articles/${encodeURIComponent(String(a['id']))}/versions/${encodeURIComponent(String(a['lang']))}/draft`,
			body: a.body,
		}),
	),
	'articlesSchedules.updateArticleSchedule': operation(
		'Update Article Schedule',
		'write',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			type: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			lang: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				publishAt: z.string().min(1),
				tz: z.string().min(1),
			}),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'PUT',
			path: `/v1/kb/articles/${encodeURIComponent(String(a['id']))}/schedules/${encodeURIComponent(String(a['type']))}/${encodeURIComponent(String(a['lang']))}`,
			body: a.body,
		}),
	),
	'articles.updateArticle': operation(
		'Update Article',
		'write',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				category: z.string().min(1).optional(),
				categories: z.array(z.json()).min(1).optional(),
				knowledgeBases: z.array(z.json()).min(1).optional(),
				tags: z.array(z.json()).min(1).optional(),
				scope: z.string().min(1).optional(),
				published: z.boolean().optional(),
				externalId: z.string().min(1).optional(),
				deleted: z.boolean().optional(),
				status: z.string().min(1).optional(),
			}),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'PUT',
			path: `/v1/kb/articles/${encodeURIComponent(String(a['id']))}`,
			body: a.body,
		}),
	),
	'categories.updateCategory': operation(
		'Update Category',
		'write',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				parent: z.string().min(1).optional(),
				langs: z.json().optional(),
				deleted: z.boolean().optional(),
				externalId: z.string().min(1).optional(),
				positions: z.array(z.string()).min(1).optional(),
				categoryPositions: z.array(z.string()).min(1).optional(),
				icon: z.string().min(1).optional(),
			}),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'PUT',
			path: `/v1/kb/categories/${encodeURIComponent(String(a['id']))}`,
			body: a.body,
		}),
	),
	'forms.updateForm': operation(
		'Update Form',
		'write',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				name: z.string().min(1).optional(),
				slug: z.string().min(1).optional(),
				body: z.string().min(1).optional(),
				published: z.boolean().optional(),
				snippets: z.array(z.string()).min(1).optional(),
				layout: z.array(z.json()).min(1).optional(),
				components: z.json().optional(),
				layoutV2: z.array(z.json()).min(1).optional(),
				componentsV2: z.json().optional(),
				knowledgeBase: z.string().min(1).optional(),
				advanced: z.boolean().optional(),
				recaptcha: z.boolean().optional(),
				klass: z.string().min(1).optional(),
				channel: z.string().min(1).optional(),
				deflection: z.boolean().optional(),
				formHookEnabled: z.boolean().optional(),
				replyFrom: z.string().min(1).optional(),
			}),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'PUT',
			path: `/v1/kb/forms/${encodeURIComponent(String(a['id']))}`,
			body: a.body,
		}),
	),
	'knowledgeBases.updateKnowledgeBase': operation(
		'Update Knowledge Base',
		'write',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				name: z.string().min(1).optional(),
				noIndex: z.boolean().optional(),
				logo: z.string().min(1).optional(),
				favicon: z.string().min(1).optional(),
				theme: z.string().min(1).optional(),
				baseUrl: z.string().min(1).optional(),
				homepageTitle: z.string().min(1).optional(),
				includeAllData: z.boolean().optional(),
				defaultLanguage: z.string().min(1).optional(),
				languages: z.json().optional(),
				metaTags: z.array(z.string()).min(1).optional(),
			}),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'PATCH',
			path: `/v1/kb/knowledge-bases/${encodeURIComponent(String(a['id']))}`,
			body: a.body,
		}),
	),
	'articlesVersioningAndLanguages.updateLatestPublishedArticleVersion':
		operation(
			'Update Latest Published Article Version',
			'destructive',
			z.strictObject({
				id: z
					.string()
					.min(1)
					.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
				lang: z
					.string()
					.min(1)
					.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
				body: z.looseObject({
					outdated: z.boolean().optional(),
					status: z.string().min(1).optional(),
				}),
			}),
			z
				.looseObject({
					data: z
						.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z.json().nullish(),
							relationships: z.json().nullish(),
						})
						.nullish(),
					included: z.array(z.json()).nullish(),
				})
				.refine((a) => a['data'] != null),
			(a) => ({
				method: 'PUT',
				path: `/v1/kb/articles/${encodeURIComponent(String(a['id']))}/versions/${encodeURIComponent(String(a['lang']))}/latest`,
				body: a.body,
			}),
		),
	'themesThemeFiles.updateRevisionThemeFile': operation(
		'Update Revision Theme File',
		'write',
		z.strictObject({
			themeId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			revisionId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				name: z.string().min(1),
				type: z.string().min(1),
				content: z.string().min(1).optional(),
				snippets: z.array(z.string()).min(1).optional(),
			}),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'PUT',
			path: `/v3/kb/themes/${encodeURIComponent(String(a['themeId']))}/revisions/${encodeURIComponent(String(a['revisionId']))}/files/${encodeURIComponent(String(a['id']))}`,
			body: a.body,
		}),
	),
	'routes.updateRoute': operation(
		'Update Route',
		'write',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				url: z.string().min(1).optional(),
				routableType: z.string().min(1).optional(),
				routableId: z.string().min(1).optional(),
				pattern: z.string().min(1).optional(),
				position: z.number().optional(),
			}),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'PUT',
			path: `/v1/kb/routes/${encodeURIComponent(String(a['id']))}`,
			body: a.body,
		}),
	),
	'tagsKnowledgeBase.updateTagByID': operation(
		'Update Tag by ID.',
		'write',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({ name: z.string().min(1).optional() }),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'PATCH',
			path: `/v3/kb/tags/${encodeURIComponent(String(a['id']))}`,
			body: a.body,
		}),
	),
	'themesDraftsAndRevisions.updateThemeDraftRevision': operation(
		'Update Theme Draft Revision',
		'write',
		z.strictObject({
			themeId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.json(),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'PUT',
			path: `/v3/kb/themes/${encodeURIComponent(String(a['themeId']))}/revisions/draft`,
			body: a.body,
		}),
	),
	'queueRules.createQueueRule': operation(
		'Create queue rule',
		'write',
		z.strictObject({
			body: z.looseObject({
				name: z.string().min(1).optional(),
				description: z.string().min(1).optional(),
				queueKey: z.string().min(1).optional(),
				queue: z.string().min(1).optional(),
				criteria: z.json().optional(),
				enabled: z.boolean().optional(),
			}),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({ method: 'POST', path: `/v1/routing/queue-rules`, body: a.body }),
	),
	'queues.createQueue': operation(
		'Create queue',
		'write',
		z.strictObject({
			body: z.looseObject({
				name: z.string().min(1),
				key: z.string().min(1).optional(),
				displayName: z.string().min(1).optional(),
				description: z.string().min(1).optional(),
				itemSize: z.int().optional(),
				priority: z.int().optional(),
				restrictTransfersByUsers: z.boolean().optional(),
			}),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({ method: 'POST', path: `/v1/routing/queues`, body: a.body }),
	),
	'routingUserStatuses.createRoutingUserStatus': operation(
		'Create routing user status',
		'destructive',
		z.strictObject({
			body: z.looseObject({
				name: z.string().min(1),
				description: z.string().min(1).optional(),
				externalId: z.string().min(1).optional(),
				enabled: z.boolean().optional(),
				statusType: z.string().min(1),
				selectable: z.boolean().optional(),
			}),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({ method: 'POST', path: `/v1/routing/statuses`, body: a.body }),
	),
	'workItems.createWorkItem': operation(
		'Create work item',
		'write',
		z.strictObject({
			body: z.looseObject({
				resource: z.json(),
				channel: z.string().min(1).optional(),
				createdAt: z.string().min(1).optional(),
				queue: z.json().optional(),
				assignedTo: z.string().min(1).optional(),
			}),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({ method: 'POST', path: `/v1/routing/work-items`, body: a.body }),
	),
	'queueRules.deleteQueueRule': operation(
		'Delete queue rule',
		'destructive',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ status: z.literal(204) }),
		(a) => ({
			method: 'DELETE',
			path: `/v1/routing/queue-rules/${encodeURIComponent(String(a['id']))}`,
			empty: [204],
		}),
	),
	'teamRoutingSettings.getAllTeamRoutingSettings': operation(
		'Get all team routing settings',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					page: z.int().optional(),
					pageSize: z.int().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				meta: z.json().nullish(),
				links: z.json().nullish(),
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z.json().nullish(),
							relationships: z.json().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({ method: 'GET', path: `/v1/routing/settings`, query: a.query }),
	),
	'teamRoutingSettings.getCurrentUserSTeamRoutingSettings': operation(
		"Get current user's team routing settings",
		'read',
		z.strictObject({
			query: z
				.strictObject({
					page: z.int().optional(),
					pageSize: z.int().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				meta: z.json().nullish(),
				links: z.json().nullish(),
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z.json().nullish(),
							relationships: z.json().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/routing/users/current/settings`,
			query: a.query,
		}),
	),
	'workSessionsCurrent.getCurrentWorkSessionByUserID': operation(
		'Get current work session by user ID',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({ statusType: z.string().min(1).optional() })
				.optional(),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/routing/users/${encodeURIComponent(String(a['id']))}/work-sessions/current`,
			query: a.query,
		}),
	),
	'workSessionsCurrent.getCurrentWorkSession': operation(
		'Get current work session',
		'read',
		z.strictObject({}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({ method: 'GET', path: `/v1/routing/work-sessions/current` }),
	),
	'workItems.getNextWorkItemInAQueue': operation(
		'Get next work item in a queue',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/routing/queues/${encodeURIComponent(String(a['id']))}/work-items/next`,
		}),
	),
	'queueRules.getQueueCriteria': operation(
		'Get queue criteria',
		'read',
		z.strictObject({}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({ method: 'GET', path: `/v1/routing/queue-rules-criteria` }),
	),
	'queueRules.getQueueRule': operation(
		'Get queue rule',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/routing/queue-rules/${encodeURIComponent(String(a['id']))}`,
		}),
	),
	'queueRules.getQueueRules': operation(
		'Get queue rules',
		'read',
		z.strictObject({
			query: z.strictObject({ enabled: z.boolean().optional() }).optional(),
		}),
		z
			.looseObject({
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z.json().nullish(),
							relationships: z.json().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({ method: 'GET', path: `/v1/routing/queue-rules`, query: a.query }),
	),
	'queues.getQueue': operation(
		'Get queue',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/routing/queues/${encodeURIComponent(String(a['id']))}`,
		}),
	),
	'queues.getQueues': operation(
		'Get queues',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					page: z.int().optional(),
					pageSize: z.int().optional(),
					system: z.boolean().optional(),
					key: z.string().min(1).optional(),
					all: z.boolean().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				meta: z.json().nullish(),
				links: z.json().nullish(),
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z.json().nullish(),
							relationships: z.json().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({ method: 'GET', path: `/v1/routing/queues`, query: a.query }),
	),
	'routingUserStatuses.getRoutingUserStatus': operation(
		'Get routing user status',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/routing/statuses/${encodeURIComponent(String(a['id']))}`,
		}),
	),
	'routingUserStatuses.getRoutingUserStatuses': operation(
		'Get routing user statuses',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					page: z.int().optional(),
					pageSize: z.int().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				meta: z.json().nullish(),
				links: z.json().nullish(),
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z.json().nullish(),
							relationships: z.json().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({ method: 'GET', path: `/v1/routing/statuses`, query: a.query }),
	),
	'teamRoutingSettings.getTeamRoutingSettings': operation(
		'Get team routing settings',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/routing/settings/${encodeURIComponent(String(a['id']))}`,
		}),
	),
	'workItems.getWorkItem': operation(
		'Get work item',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/routing/work-items/${encodeURIComponent(String(a['id']))}`,
		}),
	),
	'workItems.getWorkItemsByConversation': operation(
		'Get work items by conversation',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					page: z.int().optional(),
					pageSize: z.int().optional(),
					status: z.string().min(1).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				meta: z.json().nullish(),
				links: z.json().nullish(),
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z.json().nullish(),
							relationships: z.json().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/routing/conversations/${encodeURIComponent(String(a['id']))}/work-items`,
			query: a.query,
		}),
	),
	'workSessionsBySessionID.getWorkItemsByWorkSession': operation(
		'Get work items By work session',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z.json().nullish(),
							relationships: z.json().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/routing/work-sessions/${encodeURIComponent(String(a['id']))}/work-items`,
		}),
	),
	'workItems.getWorkItemsInAQueue': operation(
		'Get work items in a queue',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					page: z.int().optional(),
					pageSize: z.int().optional(),
					sort: z.string().min(1).optional(),
					status: z.string().min(1).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				meta: z.json().nullish(),
				links: z.json().nullish(),
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z.json().nullish(),
							relationships: z.json().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/routing/queues/${encodeURIComponent(String(a['id']))}/work-items`,
			query: a.query,
		}),
	),
	'workSessionsCurrent.getWorkItemsInCurrentWorkSession': operation(
		'Get work items in current work session',
		'read',
		z.strictObject({}),
		z
			.looseObject({
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z.json().nullish(),
							relationships: z.json().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/routing/work-sessions/current/work-items`,
		}),
	),
	'workItems.getWorkItems': operation(
		'Get work items',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					page: z.int().optional(),
					pageSize: z.int().optional(),
					sort: z.string().min(1).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				meta: z.json().nullish(),
				links: z.json().nullish(),
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z.json().nullish(),
							relationships: z.json().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({ method: 'GET', path: `/v1/routing/work-items`, query: a.query }),
	),
	'workSessionsBySessionID.getWorkSessionByID': operation(
		'Get work session by ID',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/routing/work-sessions/${encodeURIComponent(String(a['id']))}`,
		}),
	),
	'workSessions.getWorkSessionsByQueueID': operation(
		'Get work sessions by queue ID',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					page: z.int().optional(),
					pageSize: z.int().optional(),
					routable: z.boolean().optional(),
					statusType: z.string().min(1).optional(),
					channel: z.string().min(1).optional(),
					app: z.string().min(1).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				meta: z.json().nullish(),
				links: z.json().nullish(),
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z.json().nullish(),
							relationships: z.json().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/routing/queues/${encodeURIComponent(String(a['id']))}/work-sessions`,
			query: a.query,
		}),
	),
	'workSessions.getWorkSessionsByUserID': operation(
		'Get work sessions by user ID',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					page: z.int().optional(),
					pageSize: z.int().optional(),
					statusType: z.string().min(1).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				meta: z.json().nullish(),
				links: z.json().nullish(),
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z.json().nullish(),
							relationships: z.json().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/routing/users/${encodeURIComponent(String(a['id']))}/work-sessions`,
			query: a.query,
		}),
	),
	'workSessions.getWorkSessions': operation(
		'Get work sessions',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					user: z.boolean().optional(),
					active: z.boolean().optional(),
					statusType: z.string().min(1).optional(),
					page: z.int().optional(),
					pageSize: z.int().optional(),
					sort: z.string().min(1).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				meta: z.json().nullish(),
				links: z.json().nullish(),
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z.json().nullish(),
							relationships: z.json().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/routing/work-sessions`,
			query: a.query,
		}),
	),
	'metrics.queueMetrics': operation(
		'Queue metrics',
		'read',
		z.strictObject({
			ids: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z.strictObject({ rangeFrom: z.int().optional() }).optional(),
		}),
		z
			.looseObject({
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z.json().nullish(),
							relationships: z.json().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/chat/queues/metrics/${encodeURIComponent(String(a['ids']))}`,
			query: a.query,
		}),
	),
	'workSessionsCurrent.updateCurrentWorkSession': operation(
		'Update current work session',
		'write',
		z.strictObject({
			body: z.looseObject({
				status: z.string().min(1),
				team: z.string().min(1).optional(),
				channelAvailability: z.string().min(1).optional(),
			}),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'PUT',
			path: `/v1/routing/work-sessions/current`,
			body: a.body,
		}),
	),
	'queues.updateQueueByID': operation(
		'Update queue by ID',
		'write',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				name: z.string().min(1),
				key: z.string().min(1).optional(),
				displayName: z.string().min(1).optional(),
				description: z.string().min(1).optional(),
				itemSize: z.int().optional(),
				priority: z.int().optional(),
				restrictTransfersByUsers: z.boolean().optional(),
			}),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'PUT',
			path: `/v1/routing/queues/${encodeURIComponent(String(a['id']))}`,
			body: a.body,
		}),
	),
	'queueRules.updateQueueRuleOrder': operation(
		'Update queue rule order',
		'write',
		z.strictObject({
			body: z.looseObject({ rules: z.array(z.string()).min(1) }),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'PUT',
			path: `/v1/routing/queue-rules/order`,
			body: a.body,
		}),
	),
	'queueRules.updateQueueRule': operation(
		'Update queue rule',
		'write',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				name: z.string().min(1).optional(),
				description: z.string().min(1).optional(),
				queueKey: z.string().min(1).optional(),
				queue: z.string().min(1).optional(),
				criteria: z.json().optional(),
				enabled: z.boolean().optional(),
			}),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'PUT',
			path: `/v1/routing/queue-rules/${encodeURIComponent(String(a['id']))}`,
			body: a.body,
		}),
	),
	'routingUserStatuses.updateRoutingUserStatus': operation(
		'Update routing user status',
		'destructive',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				name: z.string().min(1).optional(),
				description: z.string().min(1).optional(),
				externalId: z.string().min(1).optional(),
				enabled: z.boolean().optional(),
			}),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'PUT',
			path: `/v1/routing/statuses/${encodeURIComponent(String(a['id']))}`,
			body: a.body,
		}),
	),
	'teamRoutingSettings.updateTeamRoutingSettings': operation(
		'Update team routing settings',
		'write',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				queues: z.array(z.string()).min(1).optional(),
				externalQueues: z.array(z.string()).min(1).optional(),
				enabled: z.boolean().optional(),
				workItemCapacity: z.int().optional(),
				capacity: z.json().optional(),
			}),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'PUT',
			path: `/v1/routing/settings/${encodeURIComponent(String(a['id']))}`,
			body: a.body,
		}),
	),
	'workItems.updateWorkItem': operation(
		'Update work item',
		'write',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				queue: z.json().optional(),
				routed: z.json().optional(),
				accepted: z.json().optional(),
				status: z.string().min(1).optional(),
				paused: z.boolean().optional(),
				assignedTo: z.json().optional(),
				rev: z.int(),
				resource: z.json().optional(),
			}),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'PUT',
			path: `/v1/routing/work-items/${encodeURIComponent(String(a['id']))}`,
			body: a.body,
		}),
	),
	'workSessionsBySessionID.updateWorkSessionByID': operation(
		'Update work session by ID',
		'write',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				status: z.string().min(1),
				team: z.string().min(1).optional(),
				rev: z.int().optional(),
				channelAvailability: z.string().min(1).optional(),
			}),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'PUT',
			path: `/v1/routing/work-sessions/${encodeURIComponent(String(a['id']))}`,
			body: a.body,
		}),
	),
	'satisfactionSurveys.createASatisfactionSurvey': operation(
		'Create a satisfaction survey',
		'write',
		z.strictObject({
			body: z.looseObject({
				name: z.string().min(1).optional(),
				description: z.string().min(1).optional(),
				subjectOverride: z.string().min(1).optional(),
				from: z.json().optional(),
				enabled: z.boolean().optional(),
				delayTime: z.int().optional(),
				formType: z.string().min(1),
				channel: z.string().min(1).optional(),
				scale: z.json(),
				introduction: z.string().min(1).optional(),
				ratingPrompt: z.string().min(1).optional(),
				questions: z.array(z.json()).min(1).optional(),
				criteria: z.json().optional(),
				template: z.string().min(1).optional(),
			}),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({ method: 'POST', path: `/v1/satisfaction`, body: a.body }),
	),
	'shortcutsCategories.createAShortcutCategory': operation(
		'Create a shortcut category',
		'write',
		z.strictObject({
			body: z.looseObject({
				name: z.string().min(1),
				parent: z.string().min(1).optional(),
			}),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({ method: 'POST', path: `/v1/shortcuts/categories`, body: a.body }),
	),
	'shortcuts.createAShortcut': operation(
		'Create a shortcut',
		'write',
		z.strictObject({
			body: z.looseObject({
				name: z.string().min(1),
				parent: z.string().min(1).optional(),
				draft: z.json().optional(),
				payload: z.json().optional(),
				accessTeams: z.array(z.string()).min(1).optional(),
				accessUsers: z.array(z.string()).min(1).optional(),
				conversation: z.json().optional(),
			}),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({ method: 'POST', path: `/v1/shortcuts`, body: a.body }),
	),
	'snoozes.createASnooze': operation(
		'Create a snooze',
		'write',
		z.strictObject({
			body: z.looseObject({
				name: z.string().min(1),
				value: z.json(),
				type: z.string().min(1),
				enabled: z.boolean().optional(),
			}),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({ method: 'POST', path: `/v1/snoozes`, body: a.body }),
	),
	'searchFilters.createSavedSearch': operation(
		'Create Saved Search',
		'write',
		z.strictObject({
			body: z.looseObject({
				name: z.string().min(1),
				data: z.json(),
				icon: z.string().min(1).optional(),
				badgeColor: z.string().min(1).optional(),
				showBadge: z.boolean().optional(),
				position: z.number().optional(),
				routing: z.json().optional(),
				defaultVisibility: z.string().min(1).optional(),
				userVisibilities: z.array(z.json()).min(1).optional(),
				teamVisibilities: z.array(z.json()).min(1).optional(),
				private: z.boolean().optional(),
				accessTeams: z.array(z.string()).min(1).optional(),
				accessUsers: z.array(z.string()).min(1).optional(),
				externalId: z.string().min(1).optional(),
				timeZone: z.string().min(1).optional(),
				folderId: z.string().min(1).optional(),
			}),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({ method: 'POST', path: `/v1/customers/searches`, body: a.body }),
	),
	'searchFiltersFolders.createSearchFolder': operation(
		'Create search folder',
		'write',
		z.strictObject({ body: z.looseObject({ name: z.string().min(1) }) }),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'POST',
			path: `/v1/customers/searches/folders`,
			body: a.body,
		}),
	),
	'snippets.createSnippet': operation(
		'Create snippet',
		'write',
		z.strictObject({
			body: z.looseObject({
				name: z.string().min(1),
				category: z.string().min(1).optional(),
				description: z.string().min(1).optional(),
				source: z.string().min(1).optional(),
				langs: z.json().optional(),
			}),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({ method: 'POST', path: `/v1/snippets`, body: a.body }),
	),
	'shortcutsCategories.deleteAShortcutCategory': operation(
		'Delete a shortcut category',
		'destructive',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ status: z.literal(204) }),
		(a) => ({
			method: 'DELETE',
			path: `/v1/shortcuts/categories/${encodeURIComponent(String(a['id']))}`,
			empty: [204],
		}),
	),
	'shortcuts.deleteAShortcut': operation(
		'Delete a shortcut',
		'destructive',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ status: z.literal(204) }),
		(a) => ({
			method: 'DELETE',
			path: `/v1/shortcuts/${encodeURIComponent(String(a['id']))}`,
			empty: [204],
		}),
	),
	'notifications.deleteNotifications': operation(
		'Delete notifications',
		'destructive',
		z.strictObject({}),
		z.object({ status: z.literal(204) }),
		(a) => ({ method: 'DELETE', path: `/v1/notifications`, empty: [204] }),
	),
	'searchFiltersPinned.deletePinnedSearchByID': operation(
		'Delete pinned search by ID',
		'destructive',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ status: z.literal(204) }),
		(a) => ({
			method: 'DELETE',
			path: `/v1/customers/searches/pinned/${encodeURIComponent(String(a['id']))}`,
			empty: [204],
		}),
	),
	'searchFilters.deleteSearchByID': operation(
		'Delete search by ID',
		'destructive',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ status: z.literal(204) }),
		(a) => ({
			method: 'DELETE',
			path: `/v1/customers/searches/${encodeURIComponent(String(a['id']))}`,
			empty: [204],
		}),
	),
	'searchFiltersFolders.deleteSearchFolderByID': operation(
		'Delete search folder by ID',
		'destructive',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ status: z.literal(204) }),
		(a) => ({
			method: 'DELETE',
			path: `/v1/customers/searches/folders/${encodeURIComponent(String(a['id']))}`,
			empty: [204],
		}),
	),
	'snoozes.settingsAndConfigurationsDeleteSnooze': operation(
		'Delete snooze',
		'destructive',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ status: z.literal(204) }),
		(a) => ({
			method: 'DELETE',
			path: `/v1/snoozes/${encodeURIComponent(String(a['id']))}`,
			empty: [204],
		}),
	),
	'settings.getASetting': operation(
		'Get a setting',
		'read',
		z.strictObject({
			app: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			category: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			name: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({ fields: z.string().min(1).optional() })
				.optional(),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/settings/${encodeURIComponent(String(a['app']))}/${encodeURIComponent(String(a['category']))}/${encodeURIComponent(String(a['name']))}`,
			query: a.query,
		}),
	),
	'shortcutsCategories.getAShortcutCategory': operation(
		'Get a shortcut category',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/shortcuts/categories/${encodeURIComponent(String(a['id']))}`,
		}),
	),
	'shortcuts.getAShortcut': operation(
		'Get a shortcut',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					translate: z.string().min(1).optional(),
					deleted: z.string().min(1).optional(),
					lang: z.string().min(1).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/shortcuts/${encodeURIComponent(String(a['id']))}`,
			query: a.query,
		}),
	),
	'searchFiltersPinned.getAllPinnedSearches': operation(
		'Get all pinned searches',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					page: z.int().optional(),
					pageSize: z.int().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				meta: z.json().nullish(),
				links: z.json().nullish(),
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z.json().nullish(),
							relationships: z.json().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/customers/searches/pinned`,
			query: a.query,
		}),
	),
	'searchFilters.getAllSearches': operation(
		'Get all searches',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					page: z.int().optional(),
					pageSize: z.int().optional(),
					filter: z.string().min(1).optional(),
					sort: z.string().min(1).optional(),
					count: z.boolean().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				meta: z.json().nullish(),
				links: z.json().nullish(),
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z.json().nullish(),
							relationships: z.json().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({ method: 'GET', path: `/v1/customers/searches`, query: a.query }),
	),
	'shortcuts.getAllShortcuts': operation(
		'Get all shortcuts',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					page: z.int().optional(),
					pageSize: z.int().optional(),
					translate: z.string().min(1).optional(),
					deleted: z.string().min(1).optional(),
					name: z.string().min(1).optional(),
					appCreated: z.boolean().optional(),
					tagId: z.string().min(1).optional(),
					lang: z.string().min(1).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				meta: z.json().nullish(),
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z.json().nullish(),
							relationships: z.json().nullish(),
						}),
					)
					.nullish(),
				links: z.json().nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({ method: 'GET', path: `/v1/shortcuts`, query: a.query }),
	),
	'snoozes.getAllSnoozes': operation(
		'Get all snoozes',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					resource: z.string().min(1).optional(),
					parentId: z.string().min(1).optional(),
					parentName: z.string().min(1).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z.json().nullish(),
							relationships: z.json().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({ method: 'GET', path: `/v1/snoozes`, query: a.query }),
	),
	'chatSettings.getChatSettings': operation(
		'Get chat settings',
		'read',
		z.strictObject({}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({ method: 'GET', path: `/v1/chat/settings` }),
	),
	'notificationsSettings.getNotificationSettingsForCurrentUser': operation(
		'Get notification settings for current user',
		'read',
		z.strictObject({}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/notifications/users/current/settings`,
		}),
	),
	'notificationsLogs.getNotificationsLogsSettings': operation(
		'Get notifications logs settings',
		'read',
		z.strictObject({}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({ method: 'GET', path: `/v1/notifications/logs/settings` }),
	),
	'notifications.getNotifications': operation(
		'Get notifications',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					page: z.int().optional(),
					pageSize: z.int().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				meta: z.json().nullish(),
				links: z.json().nullish(),
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z.json().nullish(),
							relationships: z.json().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({ method: 'GET', path: `/v1/notifications`, query: a.query }),
	),
	'searchFilters.getSavedSearchByID': operation(
		'Get saved search by ID',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					count: z.boolean().optional(),
					filter: z.string().min(1).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/customers/searches/${encodeURIComponent(String(a['id']))}`,
			query: a.query,
		}),
	),
	'searchFilters.getSchemaForSearches': operation(
		'Get schema for searches',
		'read',
		z.strictObject({}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({ method: 'GET', path: `/v1/customers/searches/schema` }),
	),
	'searchFilters.getSearchPositions': operation(
		'Get search positions',
		'read',
		z.strictObject({
			query: z
				.strictObject({ filter: z.string().min(1).optional() })
				.optional(),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/customers/searches/positions`,
			query: a.query,
		}),
	),
	'settings.getSettings': operation(
		'Get settings',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					app: z.string().min(1).optional(),
					category: z.string().min(1).optional(),
					fields: z.string().min(1).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z.json().nullish(),
							relationships: z.json().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({ method: 'GET', path: `/v1/settings`, query: a.query }),
	),
	'shortcutsCategories.getShortcutCategories': operation(
		'Get shortcut categories',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					page: z.int().optional(),
					pageSize: z.int().optional(),
					translate: z.string().min(1).optional(),
					lang: z.string().min(1).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				meta: z.json().nullish(),
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z.json().nullish(),
							relationships: z.json().nullish(),
						}),
					)
					.nullish(),
				links: z.json().nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/shortcuts/categories`,
			query: a.query,
		}),
	),
	'snippets.getSnippetByIDOrKey': operation(
		'Get snippet by ID or key',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					fields: z.string().min(1).optional(),
					lang: z.string().min(1).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/snippets/${encodeURIComponent(String(a['id']))}`,
			query: a.query,
		}),
	),
	'snippets.getSnippets': operation(
		'Get snippets',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					page: z.int().optional(),
					pageSize: z.int().optional(),
					lang: z.string().min(1).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				meta: z.json().nullish(),
				links: z.json().nullish(),
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z.json().nullish(),
							relationships: z.json().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({ method: 'GET', path: `/v1/snippets`, query: a.query }),
	),
	'snoozes.settingsAndConfigurationsGetSnoozeById': operation(
		'Get snooze by ID',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/snoozes/${encodeURIComponent(String(a['id']))}`,
		}),
	),
	'settingsSpecificUser.getSpecificUserSettingForCurrentUser': operation(
		'Get specific user setting for current user',
		'read',
		z.strictObject({
			app: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			category: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			name: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({ fields: z.string().min(1).optional() })
				.optional(),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/users/current/settings/${encodeURIComponent(String(a['app']))}/${encodeURIComponent(String(a['category']))}/${encodeURIComponent(String(a['name']))}`,
			query: a.query,
		}),
	),
	'settingsSpecificUser.getSpecificUserSetting': operation(
		'Get specific user setting',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			app: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			category: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			name: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({ fields: z.string().min(1).optional() })
				.optional(),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/users/${encodeURIComponent(String(a['id']))}/settings/${encodeURIComponent(String(a['app']))}/${encodeURIComponent(String(a['category']))}/${encodeURIComponent(String(a['name']))}`,
			query: a.query,
		}),
	),
	'settings.getTheChannelAvailabilityModeSetting': operation(
		'Get the channel availability mode setting',
		'read',
		z.strictObject({
			query: z
				.strictObject({ fields: z.string().min(1).optional() })
				.optional(),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/settings/routing/general/channelAvailabilityMode`,
			query: a.query,
		}),
	),
	'settings.getUserSettingsForCurrentUser': operation(
		'Get user settings for current user',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					app: z.string().min(1).optional(),
					category: z.string().min(1).optional(),
					fields: z.string().min(1).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z.json().nullish(),
							relationships: z.json().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/users/current/settings`,
			query: a.query,
		}),
	),
	'settings.getUserSettings': operation(
		'Get user settings',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					app: z.string().min(1).optional(),
					category: z.string().min(1).optional(),
					fields: z.string().min(1).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z.json().nullish(),
							relationships: z.json().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/users/${encodeURIComponent(String(a['id']))}/settings`,
			query: a.query,
		}),
	),
	'snippets.patchSnippet': operation(
		'Patch snippet',
		'write',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				name: z.string().min(1).optional(),
				app: z.string().min(1).optional(),
				category: z.string().min(1).optional(),
				description: z.string().min(1).optional(),
				langs: z.json().optional(),
			}),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'PATCH',
			path: `/v1/snippets/${encodeURIComponent(String(a['id']))}`,
			body: a.body,
		}),
	),
	'searchFiltersPinned.pinSearch': operation(
		'Pin search',
		'write',
		z.strictObject({ body: z.looseObject({ search: z.string().min(1) }) }),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'POST',
			path: `/v1/customers/searches/pinned`,
			body: a.body,
		}),
	),
	'chatSettings.setChatSettings': operation(
		'Set chat settings',
		'destructive',
		z.strictObject({
			body: z.looseObject({
				teamName: z.string().min(1).optional(),
				teamIconUrl: z.string().min(1).optional(),
				greeting: z.string().min(1).optional(),
				autoreply: z.string().min(1).optional(),
				embedIconUrl: z.string().min(1).optional(),
				embedIconColor: z.string().min(1).optional(),
				fallbackFromEmail: z.string().min(1).optional(),
				offhoursDisplay: z.string().min(1).optional(),
				offhoursMessage: z.string().min(1).optional(),
				offhoursImageUrl: z.string().min(1).optional(),
				volumeControl: z.json().optional(),
				singleSessionChat: z.boolean().optional(),
				closableChat: z.boolean().optional(),
				noHistory: z.boolean().optional(),
				activeForm: z.string().min(1).optional(),
				domainCriteria: z.json().optional(),
				enabled: z.boolean().optional(),
				showBrandingIdentifier: z.boolean().optional(),
				showTypingIndicatorWeb: z.boolean().optional(),
				showTypingIndicatorCustomerWeb: z.boolean().optional(),
			}),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({ method: 'PATCH', path: `/v1/chat/settings`, body: a.body }),
	),
	'satisfactionSurveys.updateASatisfactionSurvey': operation(
		'Update a satisfaction survey',
		'write',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				name: z.string().min(1).optional(),
				description: z.string().min(1).optional(),
				subjectOverride: z.string().min(1).optional(),
				from: z.json().optional(),
				channel: z.string().min(1).optional(),
				enabled: z.boolean().optional(),
				delayTime: z.int().optional(),
				formType: z.string().min(1).optional(),
				scale: z.json().optional(),
				introduction: z.string().min(1).optional(),
				ratingPrompt: z.string().min(1).optional(),
				questions: z.array(z.json()).min(1).optional(),
				criteria: z.json().optional(),
				template: z.string().min(1).optional(),
			}),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'PUT',
			path: `/v1/satisfaction/${encodeURIComponent(String(a['id']))}`,
			body: a.body,
		}),
	),
	'settings.updateASetting': operation(
		'Update a setting',
		'write',
		z.strictObject({
			app: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			category: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			name: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({ value: z.string().min(1) }),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'PUT',
			path: `/v1/settings/${encodeURIComponent(String(a['app']))}/${encodeURIComponent(String(a['category']))}/${encodeURIComponent(String(a['name']))}`,
			body: a.body,
		}),
	),
	'shortcutsCategories.updateAShortcutCategory': operation(
		'Update a shortcut category',
		'write',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				name: z.string().min(1).optional(),
				parent: z.string().min(1).optional(),
			}),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'PUT',
			path: `/v1/shortcuts/categories/${encodeURIComponent(String(a['id']))}`,
			body: a.body,
		}),
	),
	'shortcuts.updateAShortcut': operation(
		'Update a shortcut',
		'write',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				name: z.string().min(1).optional(),
				parent: z.string().min(1).optional(),
				draft: z.json().optional(),
				payload: z.json().optional(),
				accessTeams: z.array(z.string()).min(1).optional(),
				accessUsers: z.array(z.string()).min(1).optional(),
				conversation: z.json().optional(),
				deleted: z.boolean().optional(),
			}),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'PUT',
			path: `/v1/shortcuts/${encodeURIComponent(String(a['id']))}`,
			body: a.body,
		}),
	),
	'notificationsSettings.updateNotificationSettingsForCurrentUser': operation(
		'Update notification settings for current user',
		'destructive',
		z.strictObject({
			body: z.looseObject({
				notify_kustomer_conversation_firstmessagein: z.json().optional(),
				notify_kustomer_conversation_messagein: z.json().optional(),
				notify_kustomer_conversation_assign_message_create: z.json().optional(),
				notify_kustomer_conversation_assign_message_create_by_app: z
					.json()
					.optional(),
				notify_kustomer_customer_follow_message_create: z.json().optional(),
				notify_kustomer_customer_follow_message_create_by_app: z
					.json()
					.optional(),
				notify_kustomer_message_create: z.json().optional(),
				notify_kustomer_conversation_firstmessagein_by_app: z.json().optional(),
				notify_kustomer_conversation_messagein_by_app: z.json().optional(),
				notify_kustomer_message_create_by_app: z.json().optional(),
				notify_kustomer_conversation_assign: z.json().optional(),
				notify_kustomer_conversation_assistant_transfer: z.json().optional(),
				notify_kustomer_conversation_unsnooze: z.json().optional(),
				notify_kustomer_note_create: z.json().optional(),
				notify_kustomer_note_mention: z.json().optional(),
				notify_kustomer_note_mention_team: z.json().optional(),
				notify_kustomer_kobject_create: z.json().optional(),
				notify_kustomer_kobject_update: z.json().optional(),
				notify_kustomer_kobject_unsnooze: z.json().optional(),
				notify_kustomer_kobject_assigned_user: z.json().optional(),
				notify_kustomer_message_send_error: z.json().optional(),
				notify_kustomer_app_facebook_access_token_reauth_warning: z
					.json()
					.optional(),
				notify_kustomer_app_instagram_access_token_reauth_warning: z
					.json()
					.optional(),
				notify_kustomer_bulk_complete: z.json().optional(),
				'notify_kustomer_available-app-version_notify': z.json().optional(),
				'notify_kustomer_installed-app_create': z.json().optional(),
				notify_kustomer_channels_email_domain_verified: z.json().optional(),
				notify_kustomer_storage_metrics_notifications_create: z
					.json()
					.optional(),
			}),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'PUT',
			path: `/v1/notifications/users/current/settings`,
			body: a.body,
		}),
	),
	'notificationsLogs.updateNotificationsLogsSettings': operation(
		'Update notifications logs settings',
		'write',
		z.strictObject({
			body: z.looseObject({ emails: z.array(z.string()).min(1).optional() }),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'PUT',
			path: `/v1/notifications/logs/settings`,
			body: a.body,
		}),
	),
	'notifications.updateNotifications': operation(
		'Update notifications',
		'write',
		z.strictObject({ body: z.looseObject({ status: z.string().min(1) }) }),
		z.object({ status: z.literal(204) }),
		(a) => ({
			method: 'PUT',
			path: `/v1/notifications`,
			body: a.body,
			empty: [204],
		}),
	),
	'satisfactionSurveys.updateSatisfactionSurveyOrder': operation(
		'Update satisfaction survey order',
		'write',
		z.strictObject({
			body: z.looseObject({ satisfactionForms: z.array(z.string()).min(1) }),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({ method: 'PUT', path: `/v1/satisfaction/order`, body: a.body }),
	),
	'searchFilters.updateSearchByID': operation(
		'Update search by ID',
		'write',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				name: z.string().min(1).optional(),
				data: z.json().optional(),
				icon: z.string().min(1).optional(),
				badgeColor: z.string().min(1).optional(),
				showBadge: z.boolean().optional(),
				position: z.number().optional(),
				routing: z.json().optional(),
				deleted: z.boolean().optional(),
				defaultVisibility: z.string().min(1).optional(),
				userVisibilities: z.array(z.json()).min(1).optional(),
				teamVisibilities: z.array(z.json()).min(1).optional(),
				private: z.boolean().optional(),
				accessTeams: z.array(z.string()).min(1).optional(),
				accessUsers: z.array(z.string()).min(1).optional(),
				externalId: z.string().min(1).optional(),
				timeZone: z.string().min(1).optional(),
				folderId: z.string().min(1).optional(),
			}),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'PUT',
			path: `/v1/customers/searches/${encodeURIComponent(String(a['id']))}`,
			body: a.body,
		}),
	),
	'searchFiltersFolders.updateSearchFolderByID': operation(
		'Update search folder by ID',
		'write',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({ name: z.string().min(1) }),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'PUT',
			path: `/v1/customers/searches/folders/${encodeURIComponent(String(a['id']))}`,
			body: a.body,
		}),
	),
	'searchFilters.updateSearchPositions': operation(
		'Update search positions',
		'write',
		z.strictObject({
			body: z.looseObject({
				positions: z.array(z.json()).min(1),
				rev: z.number().optional(),
			}),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'PUT',
			path: `/v1/customers/searches/positions`,
			body: a.body,
		}),
	),
	'snippets.updateSnippet': operation(
		'Update snippet',
		'write',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				name: z.string().min(1).optional(),
				app: z.string().min(1).optional(),
				category: z.string().min(1).optional(),
				description: z.string().min(1).optional(),
				langs: z.json().optional(),
				deleted: z.boolean().optional(),
			}),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'PUT',
			path: `/v1/snippets/${encodeURIComponent(String(a['id']))}`,
			body: a.body,
		}),
	),
	'snoozes.updateSnoozeByID': operation(
		'Update snooze by ID',
		'write',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({
				name: z.string().min(1).optional(),
				value: z.json().optional(),
				type: z.string().min(1).optional(),
				enabled: z.boolean().optional(),
			}),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'PUT',
			path: `/v1/snoozes/${encodeURIComponent(String(a['id']))}`,
			body: a.body,
		}),
	),
	'settingsSpecificUser.updateSpecificUserSettingForCurrentUser': operation(
		'Update specific user setting for current user',
		'destructive',
		z.strictObject({
			app: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			category: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			name: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({ value: z.string().min(1) }),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'PUT',
			path: `/v1/users/current/settings/${encodeURIComponent(String(a['app']))}/${encodeURIComponent(String(a['category']))}/${encodeURIComponent(String(a['name']))}`,
			body: a.body,
		}),
	),
	'settingsSpecificUser.updateSpecificUserSetting': operation(
		'Update specific user setting',
		'destructive',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			app: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			category: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			name: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({ value: z.string().min(1) }),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'PUT',
			path: `/v1/users/${encodeURIComponent(String(a['id']))}/settings/${encodeURIComponent(String(a['app']))}/${encodeURIComponent(String(a['category']))}/${encodeURIComponent(String(a['name']))}`,
			body: a.body,
		}),
	),
	'settings.updateTheChannelAvailabilityModeSetting': operation(
		'Update the channel availability mode setting',
		'write',
		z.strictObject({ body: z.looseObject({ value: z.boolean() }) }),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'PUT',
			path: `/v1/settings/routing/general/channelAvailabilityMode`,
			body: a.body,
		}),
	),
	'voiceRecordings.updateAVoiceRecording': operation(
		'Update a voice recording',
		'destructive',
		z.strictObject({
			accountId: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			recordingSid: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z.looseObject({ status: z.string().min(1) }),
		}),
		z
			.looseObject({ status: z.string().nullish() })
			.refine((a) => a['status'] != null),
		(a) => ({
			method: 'PATCH',
			path: `/v1/twilio/voice/accounts/${encodeURIComponent(String(a['accountId']))}/recordings/${encodeURIComponent(String(a['recordingSid']))}`,
			body: a.body,
		}),
	),
	'workflowVariables.createAWorkflowVariableForAWorkflow': operation(
		'Create a workflow variable for a workflow',
		'destructive',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z
				.looseObject({
					name: z.string().min(1),
					value: z.string().min(1),
					type: z.string().min(1),
				})
				.optional(),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'POST',
			path: `/v1/workflows/${encodeURIComponent(String(a['id']))}/variables`,
			body: a.body,
		}),
	),
	'workflows.createAWorkflow': operation(
		'Create a workflow',
		'destructive',
		z.strictObject({
			body: z
				.looseObject({
					name: z.string().min(1),
					replaces: z.string().min(1).optional(),
					description: z.string().min(1).optional(),
					meta: z.json().optional(),
					trigger: z.json().optional(),
					steps: z.array(z.json()).min(1).optional(),
					enabled: z.boolean().optional(),
					logging: z.boolean().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({ method: 'POST', path: `/v1/workflows`, body: a.body }),
	),
	'workflowVariables.deleteAWorkflowVariable': operation(
		'Delete a workflow variable',
		'destructive',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z.object({ status: z.literal(204) }),
		(a) => ({
			method: 'DELETE',
			path: `/v1/workflow-variables/${encodeURIComponent(String(a['id']))}`,
			empty: [204],
		}),
	),
	'workflows.getAWorkflowBasedOnTheID': operation(
		'Get a workflow based on the ID',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/workflows/${encodeURIComponent(String(a['id']))}`,
		}),
	),
	'workflowVariables.getAWorkflowVariable': operation(
		'Get a workflow variable',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/workflow-variables/${encodeURIComponent(String(a['id']))}`,
		}),
	),
	'workflowVariables.getAllVariablesForAWorkflow': operation(
		'Get all variables for a workflow',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					page: z.number().optional(),
					pageSize: z.number().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				meta: z.json().nullish(),
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z.json().nullish(),
							relationships: z.json().nullish(),
						}),
					)
					.nullish(),
				links: z.json().nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/workflows/${encodeURIComponent(String(a['id']))}/variables`,
			query: a.query,
		}),
	),
	'workflowProcessesErrors.getProcessesErrorsByWorkflow': operation(
		'Get processes (errors) by workflow',
		'read',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			query: z
				.strictObject({
					createdAtFrom: z.string().min(1).optional(),
					createdAtTo: z.string().min(1).optional(),
					page: z.number().optional(),
					pageSize: z.number().optional(),
					sort: z.string().min(1).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				meta: z.json().nullish(),
				links: z.json().nullish(),
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z.json().nullish(),
							relationships: z.json().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'GET',
			path: `/v1/workflows/${encodeURIComponent(String(a['id']))}/processes`,
			query: a.query,
		}),
	),
	'workflows.getWorkflows': operation(
		'Get workflows',
		'read',
		z.strictObject({
			query: z
				.strictObject({
					page: z.number().optional(),
					pageSize: z.number().optional(),
					enabled: z.boolean().optional(),
					eventName: z.string().min(1).optional(),
					callable: z.boolean().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				meta: z.json().nullish(),
				data: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							type: z.string().nullish(),
							attributes: z.json().nullish(),
							relationships: z.json().nullish(),
						}),
					)
					.nullish(),
				links: z.json().nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({ method: 'GET', path: `/v1/workflows`, query: a.query }),
	),
	'workflows.updateAWorkflowBasedOnTheID': operation(
		'Update a workflow based on the ID',
		'destructive',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z
				.looseObject({
					name: z.string().min(1).optional(),
					replaces: z.string().min(1).optional(),
					description: z.string().min(1).optional(),
					meta: z.json().optional(),
					trigger: z.json().optional(),
					steps: z.array(z.json()).min(1).optional(),
					enabled: z.boolean().optional(),
					logging: z.boolean().optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'PUT',
			path: `/v1/workflows/${encodeURIComponent(String(a['id']))}`,
			body: a.body,
		}),
	),
	'workflowVariables.updateAWorkflowVariable': operation(
		'Update a workflow variable',
		'destructive',
		z.strictObject({
			id: z
				.string()
				.min(1)
				.regex(/^(?!\.{1,2}$)[^/\\?#%]+$/),
			body: z
				.looseObject({
					name: z.string().min(1).optional(),
					value: z.string().min(1).optional(),
					type: z.string().min(1).optional(),
				})
				.optional(),
		}),
		z
			.looseObject({
				data: z
					.looseObject({
						id: z.string().nullish(),
						type: z.string().nullish(),
						attributes: z.json().nullish(),
						relationships: z.json().nullish(),
					})
					.nullish(),
			})
			.refine((a) => a['data'] != null),
		(a) => ({
			method: 'PUT',
			path: `/v1/workflow-variables/${encodeURIComponent(String(a['id']))}`,
			body: a.body,
		}),
	),
};
export const kustomerEndpoints = {
	customers: {
		getCustomers: operations['customers.getCustomers'].endpoint,
		createCustomer: operations['customers.createCustomer'].endpoint,
		deleteCustomer: operations['customers.deleteCustomer'].endpoint,
		getCustomerByEmail: operations['customers.getCustomerByEmail'].endpoint,
		getCustomerByExternalID:
			operations['customers.getCustomerByExternalID'].endpoint,
		getCustomerByID: operations['customers.getCustomerByID'].endpoint,
		getCustomerByPhoneNumber:
			operations['customers.getCustomerByPhoneNumber'].endpoint,
		updateCustomerAttributes:
			operations['customers.updateCustomerAttributes'].endpoint,
		updateCustomer: operations['customers.updateCustomer'].endpoint,
	},
	teams: {
		addTeamMember: operations['teams.addTeamMember'].endpoint,
		createTeam: operations['teams.createTeam'].endpoint,
		getAUserSTeams: operations['teams.getAUserSTeams'].endpoint,
		getTeams: operations['teams.getTeams'].endpoint,
		removeTeamMember: operations['teams.removeTeamMember'].endpoint,
	},
	roleGroups: {
		createARoleGroup: operations['roleGroups.createARoleGroup'].endpoint,
		deleteARoleGroup: operations['roleGroups.deleteARoleGroup'].endpoint,
		getARoleGroupByID: operations['roleGroups.getARoleGroupByID'].endpoint,
		getAllRoleGroups: operations['roleGroups.getAllRoleGroups'].endpoint,
		updateARoleGroup: operations['roleGroups.updateARoleGroup'].endpoint,
	},
	users: {
		createInviteNewUser: operations['users.createInviteNewUser'].endpoint,
		getCurrentUser: operations['users.getCurrentUser'].endpoint,
		getUsers: operations['users.getUsers'].endpoint,
		updateCurrentUser: operations['users.updateCurrentUser'].endpoint,
	},
	teamsByID: {
		deleteTeam: operations['teamsByID.deleteTeam'].endpoint,
		getTeamByID: operations['teamsByID.getTeamByID'].endpoint,
		updateTeamAttributes: operations['teamsByID.updateTeamAttributes'].endpoint,
		updateTeamByID: operations['teamsByID.updateTeamByID'].endpoint,
	},
	usersByID: {
		getMultipleUsersByIDs:
			operations['usersByID.getMultipleUsersByIDs'].endpoint,
		getUserByID: operations['usersByID.getUserByID'].endpoint,
		updateUserByID: operations['usersByID.updateUserByID'].endpoint,
	},
	summaries: {
		batchGetAISummariesByResourceIDs:
			operations['summaries.batchGetAISummariesByResourceIDs'].endpoint,
		getAISummaryByResourceID:
			operations['summaries.getAISummaryByResourceID'].endpoint,
	},
	evaluationTestCases: {
		createAnEvaluationTestCase:
			operations['evaluationTestCases.createAnEvaluationTestCase'].endpoint,
		deleteAnEvaluationTestCase:
			operations['evaluationTestCases.deleteAnEvaluationTestCase'].endpoint,
		getEvaluationTestCaseByID:
			operations['evaluationTestCases.getEvaluationTestCaseByID'].endpoint,
		listEvaluationTestCases:
			operations['evaluationTestCases.listEvaluationTestCases'].endpoint,
		updateAnEvaluationTestCase:
			operations['evaluationTestCases.updateAnEvaluationTestCase'].endpoint,
	},
	evaluations: {
		createAnEvaluation: operations['evaluations.createAnEvaluation'].endpoint,
		deleteAnEvaluation: operations['evaluations.deleteAnEvaluation'].endpoint,
		getEvaluationByID: operations['evaluations.getEvaluationByID'].endpoint,
		listEvaluationsForAnAutomation:
			operations['evaluations.listEvaluationsForAnAutomation'].endpoint,
		runAnEvaluation: operations['evaluations.runAnEvaluation'].endpoint,
		updateAnEvaluation: operations['evaluations.updateAnEvaluation'].endpoint,
	},
	automations: {
		getAIAutomationByID: operations['automations.getAIAutomationByID'].endpoint,
		listAIAutomations: operations['automations.listAIAutomations'].endpoint,
	},
	evaluationRuns: {
		getEvaluationRunByID:
			operations['evaluationRuns.getEvaluationRunByID'].endpoint,
		listEvaluationRuns:
			operations['evaluationRuns.listEvaluationRuns'].endpoint,
	},
	evaluationTestCaseResults: {
		getTestCaseResultByID:
			operations['evaluationTestCaseResults.getTestCaseResultByID'].endpoint,
		listEvaluationTestCaseResults:
			operations['evaluationTestCaseResults.listEvaluationTestCaseResults']
				.endpoint,
	},
	cards: {
		createACard: operations['cards.createACard'].endpoint,
		deleteACard: operations['cards.deleteACard'].endpoint,
		getCard: operations['cards.getCard'].endpoint,
		getCards: operations['cards.getCards'].endpoint,
		installACard: operations['cards.installACard'].endpoint,
		updateACard: operations['cards.updateACard'].endpoint,
	},
	hooksEmailHooks: {
		createEmailHook: operations['hooksEmailHooks.createEmailHook'].endpoint,
		getAnEmailHookByID:
			operations['hooksEmailHooks.getAnEmailHookByID'].endpoint,
		getEmailHookTransactions:
			operations['hooksEmailHooks.getEmailHookTransactions'].endpoint,
		getEmailHooks: operations['hooksEmailHooks.getEmailHooks'].endpoint,
		updateEmailHook: operations['hooksEmailHooks.updateEmailHook'].endpoint,
	},
	hooksFormHooks: {
		createFormHookOrgTransaction:
			operations['hooksFormHooks.createFormHookOrgTransaction'].endpoint,
		createFormHookTransaction:
			operations['hooksFormHooks.createFormHookTransaction'].endpoint,
		createFormHook: operations['hooksFormHooks.createFormHook'].endpoint,
		getAFormHookByID: operations['hooksFormHooks.getAFormHookByID'].endpoint,
		gETFormHookTransactions:
			operations['hooksFormHooks.gETFormHookTransactions'].endpoint,
		getFormHooks: operations['hooksFormHooks.getFormHooks'].endpoint,
		updateFormHook: operations['hooksFormHooks.updateFormHook'].endpoint,
	},
	outboundWebHooks: {
		createOutboundWebhook:
			operations['outboundWebHooks.createOutboundWebhook'].endpoint,
		deleteOutboundWebhook:
			operations['outboundWebHooks.deleteOutboundWebhook'].endpoint,
		getOutboundWebhook:
			operations['outboundWebHooks.getOutboundWebhook'].endpoint,
		listOutboundWebhooks:
			operations['outboundWebHooks.listOutboundWebhooks'].endpoint,
		listSubscribableEvents:
			operations['outboundWebHooks.listSubscribableEvents'].endpoint,
		updateOutboundWebhook:
			operations['outboundWebHooks.updateOutboundWebhook'].endpoint,
	},
	hooksWebHooks: {
		createWebHookTransaction:
			operations['hooksWebHooks.createWebHookTransaction'].endpoint,
		createWebHook: operations['hooksWebHooks.createWebHook'].endpoint,
		getAWebHookByID: operations['hooksWebHooks.getAWebHookByID'].endpoint,
		getWebHookTransactions:
			operations['hooksWebHooks.getWebHookTransactions'].endpoint,
		getWebHooks: operations['hooksWebHooks.getWebHooks'].endpoint,
		updateWebHook: operations['hooksWebHooks.updateWebHook'].endpoint,
	},
	apps: {
		getAvailableApp: operations['apps.getAvailableApp'].endpoint,
		getAvailableApps: operations['apps.getAvailableApps'].endpoint,
		getInstalledAppsBySpecificVersion:
			operations['apps.getInstalledAppsBySpecificVersion'].endpoint,
		getInstalledApps: operations['apps.getInstalledApps'].endpoint,
	},
	kViewsKlassViews: {
		getKViewsByResource:
			operations['kViewsKlassViews.getKViewsByResource'].endpoint,
		getKViews: operations['kViewsKlassViews.getKViews'].endpoint,
		updateKView: operations['kViewsKlassViews.updateKView'].endpoint,
		updateKViewsOrder:
			operations['kViewsKlassViews.updateKViewsOrder'].endpoint,
	},
	outboundWebHooksTransactions: {
		listTransactionsForWebhook:
			operations['outboundWebHooksTransactions.listTransactionsForWebhook']
				.endpoint,
		listTransactions:
			operations['outboundWebHooksTransactions.listTransactions'].endpoint,
	},
	chatConversations: {
		createAChatSessionViaHandoff:
			operations['chatConversations.createAChatSessionViaHandoff'].endpoint,
		createAChatSession:
			operations['chatConversations.createAChatSession'].endpoint,
		createAnInboundAssistantChatMessage:
			operations['chatConversations.createAnInboundAssistantChatMessage']
				.endpoint,
		createAnInboundChatMessage:
			operations['chatConversations.createAnInboundChatMessage'].endpoint,
		createAnOutboundAgentChatMessage:
			operations['chatConversations.createAnOutboundAgentChatMessage'].endpoint,
		createAnOutboundAssistantChatMessage:
			operations['chatConversations.createAnOutboundAssistantChatMessage']
				.endpoint,
		listChatSessions: operations['chatConversations.listChatSessions'].endpoint,
		listMessagesForAChatSession:
			operations['chatConversations.listMessagesForAChatSession'].endpoint,
		showOrHideAgentAITypingIndicator:
			operations['chatConversations.showOrHideAgentAITypingIndicator'].endpoint,
		updateAChatSatisfactionResponse:
			operations['chatConversations.updateAChatSatisfactionResponse'].endpoint,
	},
	conversationsTags: {
		appendTagsToConversation:
			operations['conversationsTags.appendTagsToConversation'].endpoint,
		removeTagsFromConversation:
			operations['conversationsTags.removeTagsFromConversation'].endpoint,
	},
	companiesBulk: {
		bulkBatchUpdateCompanies:
			operations['companiesBulk.bulkBatchUpdateCompanies'].endpoint,
		bulkCreateCompanies:
			operations['companiesBulk.bulkCreateCompanies'].endpoint,
	},
	conversationsBulk: {
		bulkBatchUpdateConversations:
			operations['conversationsBulk.bulkBatchUpdateConversations'].endpoint,
		bulkCreateConversations:
			operations['conversationsBulk.bulkCreateConversations'].endpoint,
		bulkDeleteConversations:
			operations['conversationsBulk.bulkDeleteConversations'].endpoint,
	},
	customersBulk: {
		bulkBatchUpdateCustomers:
			operations['customersBulk.bulkBatchUpdateCustomers'].endpoint,
		bulkCreateCustomers:
			operations['customersBulk.bulkCreateCustomers'].endpoint,
		bulkDeleteCustomers:
			operations['customersBulk.bulkDeleteCustomers'].endpoint,
	},
	kObjectsCustomObjectsBulk: {
		bulkBatchUpdateKObjectsCustomObjects:
			operations[
				'kObjectsCustomObjectsBulk.bulkBatchUpdateKObjectsCustomObjects'
			].endpoint,
		bulkCreateKObjectsCustomObjects:
			operations['kObjectsCustomObjectsBulk.bulkCreateKObjectsCustomObjects']
				.endpoint,
		bulkDeleteKObjectsCustomObjects:
			operations['kObjectsCustomObjectsBulk.bulkDeleteKObjectsCustomObjects']
				.endpoint,
	},
	messagesBulk: {
		bulkBatchUpdateMessages:
			operations['messagesBulk.bulkBatchUpdateMessages'].endpoint,
		bulkCreateMessages: operations['messagesBulk.bulkCreateMessages'].endpoint,
	},
	notesBulk: {
		bulkBatchUpdateNotes: operations['notesBulk.bulkBatchUpdateNotes'].endpoint,
		bulkCreateNotes: operations['notesBulk.bulkCreateNotes'].endpoint,
	},
	businessSchedules: {
		createABusinessSchedule:
			operations['businessSchedules.createABusinessSchedule'].endpoint,
		deleteABusinessScheduleByID:
			operations['businessSchedules.deleteABusinessScheduleByID'].endpoint,
		getAllBusinessSchedules:
			operations['businessSchedules.getAllBusinessSchedules'].endpoint,
		getBusinessScheduleByID:
			operations['businessSchedules.getBusinessScheduleByID'].endpoint,
		getDefaultBusinessSchedule:
			operations['businessSchedules.getDefaultBusinessSchedule'].endpoint,
		updateBusinessScheduleByID:
			operations['businessSchedules.updateBusinessScheduleByID'].endpoint,
	},
	companiesHierarchy: {
		createACompanyHierarchyEdge:
			operations['companiesHierarchy.createACompanyHierarchyEdge'].endpoint,
		deleteACompanyHierarchyEdge:
			operations['companiesHierarchy.deleteACompanyHierarchyEdge'].endpoint,
		getACompanyHierarchyNode:
			operations['companiesHierarchy.getACompanyHierarchyNode'].endpoint,
		getACompanySDirectParentEdge:
			operations['companiesHierarchy.getACompanySDirectParentEdge'].endpoint,
		removeACompanySParent:
			operations['companiesHierarchy.removeACompanySParent'].endpoint,
		setACompanySParent:
			operations['companiesHierarchy.setACompanySParent'].endpoint,
	},
	attachments: {
		createAttachment: operations['attachments.createAttachment'].endpoint,
		getAttachmentByMessageIDAndAttachmentIDInboundOrOutbound:
			operations[
				'attachments.getAttachmentByMessageIDAndAttachmentIDInboundOrOutbound'
			].endpoint,
		getAttachmentsByIDOutboundOnly:
			operations['attachments.getAttachmentsByIDOutboundOnly'].endpoint,
		updateOrUpsertAttachment:
			operations['attachments.updateOrUpsertAttachment'].endpoint,
	},
	brands: {
		createBrand: operations['brands.createBrand'].endpoint,
		deleteBrandAddressMappingById:
			operations['brands.deleteBrandAddressMappingById'].endpoint,
		deleteBrand: operations['brands.deleteBrand'].endpoint,
		getBrandByID: operations['brands.getBrandByID'].endpoint,
		getBrandDependents: operations['brands.getBrandDependents'].endpoint,
		getBrands: operations['brands.getBrands'].endpoint,
		getDefaultBrand: operations['brands.getDefaultBrand'].endpoint,
		updateBrand: operations['brands.updateBrand'].endpoint,
	},
	comments: {
		createCommentOnKObject:
			operations['comments.createCommentOnKObject'].endpoint,
		deleteCommentByID: operations['comments.deleteCommentByID'].endpoint,
		getCommentByID: operations['comments.getCommentByID'].endpoint,
		getCommentsByKObjectID:
			operations['comments.getCommentsByKObjectID'].endpoint,
		updateCommentByID: operations['comments.updateCommentByID'].endpoint,
	},
	companies: {
		createCompany: operations['companies.createCompany'].endpoint,
		findCompanyKObjectsCustomObjects:
			operations['companies.findCompanyKObjectsCustomObjects'].endpoint,
		getCompanies: operations['companies.getCompanies'].endpoint,
		getCompanyByID: operations['companies.getCompanyByID'].endpoint,
		updateCompanyAttributes:
			operations['companies.updateCompanyAttributes'].endpoint,
	},
	customersConversations: {
		createConversationForCustomer:
			operations['customersConversations.createConversationForCustomer']
				.endpoint,
		getConversationsByCustomer:
			operations['customersConversations.getConversationsByCustomer'].endpoint,
	},
	conversations: {
		createConversation: operations['conversations.createConversation'].endpoint,
		deleteConversation: operations['conversations.deleteConversation'].endpoint,
		getConversationAttachments:
			operations['conversations.getConversationAttachments'].endpoint,
		getConversationByExternalID:
			operations['conversations.getConversationByExternalID'].endpoint,
		getConversationByID:
			operations['conversations.getConversationByID'].endpoint,
		getConversationEvents:
			operations['conversations.getConversationEvents'].endpoint,
		getConversations: operations['conversations.getConversations'].endpoint,
		updateConversationAttributes:
			operations['conversations.updateConversationAttributes'].endpoint,
		updateConversation: operations['conversations.updateConversation'].endpoint,
	},
	search: {
		createCustomerArchiveSearch:
			operations['search.createCustomerArchiveSearch'].endpoint,
		createCustomerSearch: operations['search.createCustomerSearch'].endpoint,
	},
	customersKObjects: {
		createCustomerKObjectCustomObject:
			operations['customersKObjects.createCustomerKObjectCustomObject']
				.endpoint,
		findCustomerKObjectsCustomObjects:
			operations['customersKObjects.findCustomerKObjectsCustomObjects']
				.endpoint,
	},
	customersMerges: {
		createCustomerMerge:
			operations['customersMerges.createCustomerMerge'].endpoint,
		getCustomerMerge: operations['customersMerges.getCustomerMerge'].endpoint,
		getCustomerMergesByCustomerID:
			operations['customersMerges.getCustomerMergesByCustomerID'].endpoint,
	},
	draftsAttachments: {
		createDraftAttachment:
			operations['draftsAttachments.createDraftAttachment'].endpoint,
		deleteDraftAttachment:
			operations['draftsAttachments.deleteDraftAttachment'].endpoint,
		getDraftAttachment:
			operations['draftsAttachments.getDraftAttachment'].endpoint,
		getDraftAttachments:
			operations['draftsAttachments.getDraftAttachments'].endpoint,
	},
	customersDrafts: {
		createDraftForCustomer:
			operations['customersDrafts.createDraftForCustomer'].endpoint,
		getAllDraftsForCustomer:
			operations['customersDrafts.getAllDraftsForCustomer'].endpoint,
	},
	forwardsAttachments: {
		createForwardAttachment:
			operations['forwardsAttachments.createForwardAttachment'].endpoint,
		deleteForwardAttachment:
			operations['forwardsAttachments.deleteForwardAttachment'].endpoint,
		getForwardAttachment:
			operations['forwardsAttachments.getForwardAttachment'].endpoint,
		getForwardAttachments:
			operations['forwardsAttachments.getForwardAttachments'].endpoint,
	},
	conversationsForwards: {
		createForwardByConversation:
			operations['conversationsForwards.createForwardByConversation'].endpoint,
		getAllForwardsByConversation:
			operations['conversationsForwards.getAllForwardsByConversation'].endpoint,
	},
	klasses: {
		createKlass: operations['klasses.createKlass'].endpoint,
		deleteKlass: operations['klasses.deleteKlass'].endpoint,
		getKlassByID: operations['klasses.getKlassByID'].endpoint,
		getKlasses: operations['klasses.getKlasses'].endpoint,
		updateKlassByID: operations['klasses.updateKlassByID'].endpoint,
	},
	kObjectsCustomObjects: {
		createKObject: operations['kObjectsCustomObjects.createKObject'].endpoint,
		deleteKObjectCustomObjectByID:
			operations['kObjectsCustomObjects.deleteKObjectCustomObjectByID']
				.endpoint,
		getKObjectByExternalID:
			operations['kObjectsCustomObjects.getKObjectByExternalID'].endpoint,
		getKObjectCustomObjectByID:
			operations['kObjectsCustomObjects.getKObjectCustomObjectByID'].endpoint,
		getKObjectsCustomObjects:
			operations['kObjectsCustomObjects.getKObjectsCustomObjects'].endpoint,
		updateKObjectCustomObjectByID:
			operations['kObjectsCustomObjects.updateKObjectCustomObjectByID']
				.endpoint,
	},
	media: {
		createMedia: operations['media.createMedia'].endpoint,
		getMediaByID: operations['media.getMediaByID'].endpoint,
		updateMediaByID: operations['media.updateMediaByID'].endpoint,
	},
	customersMessages: {
		createMessageByCustomerID:
			operations['customersMessages.createMessageByCustomerID'].endpoint,
		getMessagesByCustomerID:
			operations['customersMessages.getMessagesByCustomerID'].endpoint,
	},
	conversationsMessages: {
		createMessageFromConversation:
			operations['conversationsMessages.createMessageFromConversation']
				.endpoint,
		getMessagesByConversation:
			operations['conversationsMessages.getMessagesByConversation'].endpoint,
	},
	messages: {
		createMessage: operations['messages.createMessage'].endpoint,
		getAMessageByExternalID:
			operations['messages.getAMessageByExternalID'].endpoint,
		getMessageByID: operations['messages.getMessageByID'].endpoint,
		getMessages: operations['messages.getMessages'].endpoint,
		redactAMessage: operations['messages.redactAMessage'].endpoint,
		updateMessageAttributesByID:
			operations['messages.updateMessageAttributesByID'].endpoint,
		updateMessageByID: operations['messages.updateMessageByID'].endpoint,
	},
	notesConversations: {
		createNoteWithinConversation:
			operations['notesConversations.createNoteWithinConversation'].endpoint,
	},
	notes: {
		createNote: operations['notes.createNote'].endpoint,
		deleteNoteByID: operations['notes.deleteNoteByID'].endpoint,
		getNoteByID: operations['notes.getNoteByID'].endpoint,
		getNotes: operations['notes.getNotes'].endpoint,
		updateNoteAttributesByID:
			operations['notes.updateNoteAttributesByID'].endpoint,
		updateNoteByID: operations['notes.updateNoteByID'].endpoint,
	},
	snoozes: {
		createSnooze: operations['snoozes.createSnooze'].endpoint,
		deleteSnooze: operations['snoozes.deleteSnooze'].endpoint,
		getSnoozeByID: operations['snoozes.getSnoozeByID'].endpoint,
		getSnoozesByKlassID: operations['snoozes.getSnoozesByKlassID'].endpoint,
		getSnoozes: operations['snoozes.getSnoozes'].endpoint,
		updateSnooze: operations['snoozes.updateSnooze'].endpoint,
		createASnooze: operations['snoozes.createASnooze'].endpoint,
		settingsAndConfigurationsDeleteSnooze:
			operations['snoozes.settingsAndConfigurationsDeleteSnooze'].endpoint,
		getAllSnoozes: operations['snoozes.getAllSnoozes'].endpoint,
		settingsAndConfigurationsGetSnoozeById:
			operations['snoozes.settingsAndConfigurationsGetSnoozeById'].endpoint,
		updateSnoozeByID: operations['snoozes.updateSnoozeByID'].endpoint,
	},
	subStatuses: {
		createSubStatus: operations['subStatuses.createSubStatus'].endpoint,
		deleteSubStatus: operations['subStatuses.deleteSubStatus'].endpoint,
		getSubStatusByID: operations['subStatuses.getSubStatusByID'].endpoint,
		getSubStatuses: operations['subStatuses.getSubStatuses'].endpoint,
		updateSubStatus: operations['subStatuses.updateSubStatus'].endpoint,
	},
	trackingEvents: {
		createTrackingEvent:
			operations['trackingEvents.createTrackingEvent'].endpoint,
		createTrackingIdentityAndTrackEvent:
			operations['trackingEvents.createTrackingIdentityAndTrackEvent'].endpoint,
		createTrackingIdentity:
			operations['trackingEvents.createTrackingIdentity'].endpoint,
	},
	spam: {
		deleteASpamSender: operations['spam.deleteASpamSender'].endpoint,
		getASpamSenderByID: operations['spam.getASpamSenderByID'].endpoint,
		getSpamSenders: operations['spam.getSpamSenders'].endpoint,
		updateASpamSenderByID: operations['spam.updateASpamSenderByID'].endpoint,
		upsertSpamSender: operations['spam.upsertSpamSender'].endpoint,
	},
	commentsAttachments: {
		deleteCommentAttachment:
			operations['commentsAttachments.deleteCommentAttachment'].endpoint,
		deleteCommentAttachments:
			operations['commentsAttachments.deleteCommentAttachments'].endpoint,
		getCommentAttachment:
			operations['commentsAttachments.getCommentAttachment'].endpoint,
		getCommentAttachments:
			operations['commentsAttachments.getCommentAttachments'].endpoint,
	},
	drafts: {
		deleteDraft: operations['drafts.deleteDraft'].endpoint,
		getDraftForwardByID: operations['drafts.getDraftForwardByID'].endpoint,
		getOutboundAccounts: operations['drafts.getOutboundAccounts'].endpoint,
		updateDraftForward: operations['drafts.updateDraftForward'].endpoint,
		updateDraft: operations['drafts.updateDraft'].endpoint,
	},
	resources: {
		getAllCustomerEventsDeprecated:
			operations['resources.getAllCustomerEventsDeprecated'].endpoint,
	},
	customersEvents: {
		getAllCustomerSessions:
			operations['customersEvents.getAllCustomerSessions'].endpoint,
		getAllEventsByCustomerForSession:
			operations['customersEvents.getAllEventsByCustomerForSession'].endpoint,
		getCustomerEvent: operations['customersEvents.getCustomerEvent'].endpoint,
	},
	bulkOperations: {
		getBulkOperationBatches:
			operations['bulkOperations.getBulkOperationBatches'].endpoint,
		getBulkOperationByID:
			operations['bulkOperations.getBulkOperationByID'].endpoint,
	},
	conversationsTime: {
		getConversationTimeByIds:
			operations['conversationsTime.getConversationTimeByIds'].endpoint,
		getConversationTimesByConversation:
			operations['conversationsTime.getConversationTimesByConversation']
				.endpoint,
		getConversationTimesByConversationV2:
			operations['conversationsTime.getConversationTimesByConversationV2']
				.endpoint,
	},
	customAttributes: {
		getCustomAttributeMetadata:
			operations['customAttributes.getCustomAttributeMetadata'].endpoint,
		updateCustomAttributeMetadata:
			operations['customAttributes.updateCustomAttributeMetadata'].endpoint,
	},
	conversationsNotes: {
		getNotesByConversation:
			operations['conversationsNotes.getNotesByConversation'].endpoint,
	},
	customersNotes: {
		getNotesByCustomerID:
			operations['customersNotes.getNotesByCustomerID'].endpoint,
	},
	satisfaction: {
		getSatisfactionResponse:
			operations['satisfaction.getSatisfactionResponse'].endpoint,
		getSatisfactions: operations['satisfaction.getSatisfactions'].endpoint,
	},
	sLAs: { getSLAByID: operations['sLAs.getSLAByID'].endpoint },
	auditLogs: {
		queryEventsAssociatedWithYourOrganization:
			operations['auditLogs.queryEventsAssociatedWithYourOrganization']
				.endpoint,
	},
	routes: {
		createACategoryRoute: operations['routes.createACategoryRoute'].endpoint,
		createARoute: operations['routes.createARoute'].endpoint,
		deleteRouteByID: operations['routes.deleteRouteByID'].endpoint,
		getRouteByID: operations['routes.getRouteByID'].endpoint,
		getRouteByURLPublic: operations['routes.getRouteByURLPublic'].endpoint,
		getRoutesByArticleID: operations['routes.getRoutesByArticleID'].endpoint,
		getRoutesByCategoryID: operations['routes.getRoutesByCategoryID'].endpoint,
		getRoutes: operations['routes.getRoutes'].endpoint,
		updateRoute: operations['routes.updateRoute'].endpoint,
	},
	categories: {
		createACategory: operations['categories.createACategory'].endpoint,
		getCategories: operations['categories.getCategories'].endpoint,
		getCategoryByID: operations['categories.getCategoryByID'].endpoint,
		updateCategory: operations['categories.updateCategory'].endpoint,
	},
	forms: {
		createAForm: operations['forms.createAForm'].endpoint,
		deleteForm: operations['forms.deleteForm'].endpoint,
		getFormByID: operations['forms.getFormByID'].endpoint,
		getForms: operations['forms.getForms'].endpoint,
		updateForm: operations['forms.updateForm'].endpoint,
	},
	themes: {
		createATheme: operations['themes.createATheme'].endpoint,
		getThemesByID: operations['themes.getThemesByID'].endpoint,
		getThemes: operations['themes.getThemes'].endpoint,
	},
	articlesVersioningAndLanguages: {
		createAVersion:
			operations['articlesVersioningAndLanguages.createAVersion'].endpoint,
		deleteADraftVersion:
			operations['articlesVersioningAndLanguages.deleteADraftVersion'].endpoint,
		deleteVersionsOfALanguage:
			operations['articlesVersioningAndLanguages.deleteVersionsOfALanguage']
				.endpoint,
		getArticleVersionByID:
			operations['articlesVersioningAndLanguages.getArticleVersionByID']
				.endpoint,
		getArticleVersionsByLanguage:
			operations['articlesVersioningAndLanguages.getArticleVersionsByLanguage']
				.endpoint,
		updateADraftVersion:
			operations['articlesVersioningAndLanguages.updateADraftVersion'].endpoint,
		updateLatestPublishedArticleVersion:
			operations[
				'articlesVersioningAndLanguages.updateLatestPublishedArticleVersion'
			].endpoint,
	},
	articles: {
		createAnArticle: operations['articles.createAnArticle'].endpoint,
		getArticleByID: operations['articles.getArticleByID'].endpoint,
		getArticles: operations['articles.getArticles'].endpoint,
		searchArticles: operations['articles.searchArticles'].endpoint,
		updateArticle: operations['articles.updateArticle'].endpoint,
	},
	categoriesInternal: {
		createAnInternalCategory:
			operations['categoriesInternal.createAnInternalCategory'].endpoint,
		getInternalCategories:
			operations['categoriesInternal.getInternalCategories'].endpoint,
		getInternalCategoryByID:
			operations['categoriesInternal.getInternalCategoryByID'].endpoint,
	},
	articlesSchedules: {
		createArticleSchedule:
			operations['articlesSchedules.createArticleSchedule'].endpoint,
		deleteArticleSchedule:
			operations['articlesSchedules.deleteArticleSchedule'].endpoint,
		updateArticleSchedule:
			operations['articlesSchedules.updateArticleSchedule'].endpoint,
	},
	knowledgeBases: {
		createKnowledgeBase:
			operations['knowledgeBases.createKnowledgeBase'].endpoint,
		getKnowledgeBaseByID:
			operations['knowledgeBases.getKnowledgeBaseByID'].endpoint,
		updateKnowledgeBase:
			operations['knowledgeBases.updateKnowledgeBase'].endpoint,
	},
	themesThemeFiles: {
		createRevisionThemeFile:
			operations['themesThemeFiles.createRevisionThemeFile'].endpoint,
		deleteRevisionThemeFile:
			operations['themesThemeFiles.deleteRevisionThemeFile'].endpoint,
		getThemeFileByRevision:
			operations['themesThemeFiles.getThemeFileByRevision'].endpoint,
		getThemeFilesByRevision:
			operations['themesThemeFiles.getThemeFilesByRevision'].endpoint,
		updateRevisionThemeFile:
			operations['themesThemeFiles.updateRevisionThemeFile'].endpoint,
	},
	tagsKnowledgeBase: {
		createTag: operations['tagsKnowledgeBase.createTag'].endpoint,
		getTagsByID: operations['tagsKnowledgeBase.getTagsByID'].endpoint,
		getTags: operations['tagsKnowledgeBase.getTags'].endpoint,
		updateTagByID: operations['tagsKnowledgeBase.updateTagByID'].endpoint,
	},
	themesDraftsAndRevisions: {
		createThemeDraftRevision:
			operations['themesDraftsAndRevisions.createThemeDraftRevision'].endpoint,
		deleteThemeDraftRevision:
			operations['themesDraftsAndRevisions.deleteThemeDraftRevision'].endpoint,
		getThemeRevisionByID:
			operations['themesDraftsAndRevisions.getThemeRevisionByID'].endpoint,
		getThemeRevisions:
			operations['themesDraftsAndRevisions.getThemeRevisions'].endpoint,
		updateThemeDraftRevision:
			operations['themesDraftsAndRevisions.updateThemeDraftRevision'].endpoint,
	},
	knowledgeBasesCustomDomains: {
		deleteCustomDomain:
			operations['knowledgeBasesCustomDomains.deleteCustomDomain'].endpoint,
	},
	templates: {
		getTemplatesByID: operations['templates.getTemplatesByID'].endpoint,
		getTemplates: operations['templates.getTemplates'].endpoint,
	},
	queueRules: {
		createQueueRule: operations['queueRules.createQueueRule'].endpoint,
		deleteQueueRule: operations['queueRules.deleteQueueRule'].endpoint,
		getQueueCriteria: operations['queueRules.getQueueCriteria'].endpoint,
		getQueueRule: operations['queueRules.getQueueRule'].endpoint,
		getQueueRules: operations['queueRules.getQueueRules'].endpoint,
		updateQueueRuleOrder:
			operations['queueRules.updateQueueRuleOrder'].endpoint,
		updateQueueRule: operations['queueRules.updateQueueRule'].endpoint,
	},
	queues: {
		createQueue: operations['queues.createQueue'].endpoint,
		getQueue: operations['queues.getQueue'].endpoint,
		getQueues: operations['queues.getQueues'].endpoint,
		updateQueueByID: operations['queues.updateQueueByID'].endpoint,
	},
	routingUserStatuses: {
		createRoutingUserStatus:
			operations['routingUserStatuses.createRoutingUserStatus'].endpoint,
		getRoutingUserStatus:
			operations['routingUserStatuses.getRoutingUserStatus'].endpoint,
		getRoutingUserStatuses:
			operations['routingUserStatuses.getRoutingUserStatuses'].endpoint,
		updateRoutingUserStatus:
			operations['routingUserStatuses.updateRoutingUserStatus'].endpoint,
	},
	workItems: {
		createWorkItem: operations['workItems.createWorkItem'].endpoint,
		getNextWorkItemInAQueue:
			operations['workItems.getNextWorkItemInAQueue'].endpoint,
		getWorkItem: operations['workItems.getWorkItem'].endpoint,
		getWorkItemsByConversation:
			operations['workItems.getWorkItemsByConversation'].endpoint,
		getWorkItemsInAQueue: operations['workItems.getWorkItemsInAQueue'].endpoint,
		getWorkItems: operations['workItems.getWorkItems'].endpoint,
		updateWorkItem: operations['workItems.updateWorkItem'].endpoint,
	},
	teamRoutingSettings: {
		getAllTeamRoutingSettings:
			operations['teamRoutingSettings.getAllTeamRoutingSettings'].endpoint,
		getCurrentUserSTeamRoutingSettings:
			operations['teamRoutingSettings.getCurrentUserSTeamRoutingSettings']
				.endpoint,
		getTeamRoutingSettings:
			operations['teamRoutingSettings.getTeamRoutingSettings'].endpoint,
		updateTeamRoutingSettings:
			operations['teamRoutingSettings.updateTeamRoutingSettings'].endpoint,
	},
	workSessionsCurrent: {
		getCurrentWorkSessionByUserID:
			operations['workSessionsCurrent.getCurrentWorkSessionByUserID'].endpoint,
		getCurrentWorkSession:
			operations['workSessionsCurrent.getCurrentWorkSession'].endpoint,
		getWorkItemsInCurrentWorkSession:
			operations['workSessionsCurrent.getWorkItemsInCurrentWorkSession']
				.endpoint,
		updateCurrentWorkSession:
			operations['workSessionsCurrent.updateCurrentWorkSession'].endpoint,
	},
	workSessionsBySessionID: {
		getWorkItemsByWorkSession:
			operations['workSessionsBySessionID.getWorkItemsByWorkSession'].endpoint,
		getWorkSessionByID:
			operations['workSessionsBySessionID.getWorkSessionByID'].endpoint,
		updateWorkSessionByID:
			operations['workSessionsBySessionID.updateWorkSessionByID'].endpoint,
	},
	workSessions: {
		getWorkSessionsByQueueID:
			operations['workSessions.getWorkSessionsByQueueID'].endpoint,
		getWorkSessionsByUserID:
			operations['workSessions.getWorkSessionsByUserID'].endpoint,
		getWorkSessions: operations['workSessions.getWorkSessions'].endpoint,
	},
	metrics: { queueMetrics: operations['metrics.queueMetrics'].endpoint },
	satisfactionSurveys: {
		createASatisfactionSurvey:
			operations['satisfactionSurveys.createASatisfactionSurvey'].endpoint,
		updateASatisfactionSurvey:
			operations['satisfactionSurveys.updateASatisfactionSurvey'].endpoint,
		updateSatisfactionSurveyOrder:
			operations['satisfactionSurveys.updateSatisfactionSurveyOrder'].endpoint,
	},
	shortcutsCategories: {
		createAShortcutCategory:
			operations['shortcutsCategories.createAShortcutCategory'].endpoint,
		deleteAShortcutCategory:
			operations['shortcutsCategories.deleteAShortcutCategory'].endpoint,
		getAShortcutCategory:
			operations['shortcutsCategories.getAShortcutCategory'].endpoint,
		getShortcutCategories:
			operations['shortcutsCategories.getShortcutCategories'].endpoint,
		updateAShortcutCategory:
			operations['shortcutsCategories.updateAShortcutCategory'].endpoint,
	},
	shortcuts: {
		createAShortcut: operations['shortcuts.createAShortcut'].endpoint,
		deleteAShortcut: operations['shortcuts.deleteAShortcut'].endpoint,
		getAShortcut: operations['shortcuts.getAShortcut'].endpoint,
		getAllShortcuts: operations['shortcuts.getAllShortcuts'].endpoint,
		updateAShortcut: operations['shortcuts.updateAShortcut'].endpoint,
	},
	searchFilters: {
		createSavedSearch: operations['searchFilters.createSavedSearch'].endpoint,
		deleteSearchByID: operations['searchFilters.deleteSearchByID'].endpoint,
		getAllSearches: operations['searchFilters.getAllSearches'].endpoint,
		getSavedSearchByID: operations['searchFilters.getSavedSearchByID'].endpoint,
		getSchemaForSearches:
			operations['searchFilters.getSchemaForSearches'].endpoint,
		getSearchPositions: operations['searchFilters.getSearchPositions'].endpoint,
		updateSearchByID: operations['searchFilters.updateSearchByID'].endpoint,
		updateSearchPositions:
			operations['searchFilters.updateSearchPositions'].endpoint,
	},
	searchFiltersFolders: {
		createSearchFolder:
			operations['searchFiltersFolders.createSearchFolder'].endpoint,
		deleteSearchFolderByID:
			operations['searchFiltersFolders.deleteSearchFolderByID'].endpoint,
		updateSearchFolderByID:
			operations['searchFiltersFolders.updateSearchFolderByID'].endpoint,
	},
	snippets: {
		createSnippet: operations['snippets.createSnippet'].endpoint,
		getSnippetByIDOrKey: operations['snippets.getSnippetByIDOrKey'].endpoint,
		getSnippets: operations['snippets.getSnippets'].endpoint,
		patchSnippet: operations['snippets.patchSnippet'].endpoint,
		updateSnippet: operations['snippets.updateSnippet'].endpoint,
	},
	notifications: {
		deleteNotifications:
			operations['notifications.deleteNotifications'].endpoint,
		getNotifications: operations['notifications.getNotifications'].endpoint,
		updateNotifications:
			operations['notifications.updateNotifications'].endpoint,
	},
	searchFiltersPinned: {
		deletePinnedSearchByID:
			operations['searchFiltersPinned.deletePinnedSearchByID'].endpoint,
		getAllPinnedSearches:
			operations['searchFiltersPinned.getAllPinnedSearches'].endpoint,
		pinSearch: operations['searchFiltersPinned.pinSearch'].endpoint,
	},
	settings: {
		getASetting: operations['settings.getASetting'].endpoint,
		getSettings: operations['settings.getSettings'].endpoint,
		getTheChannelAvailabilityModeSetting:
			operations['settings.getTheChannelAvailabilityModeSetting'].endpoint,
		getUserSettingsForCurrentUser:
			operations['settings.getUserSettingsForCurrentUser'].endpoint,
		getUserSettings: operations['settings.getUserSettings'].endpoint,
		updateASetting: operations['settings.updateASetting'].endpoint,
		updateTheChannelAvailabilityModeSetting:
			operations['settings.updateTheChannelAvailabilityModeSetting'].endpoint,
	},
	chatSettings: {
		getChatSettings: operations['chatSettings.getChatSettings'].endpoint,
		setChatSettings: operations['chatSettings.setChatSettings'].endpoint,
	},
	notificationsSettings: {
		getNotificationSettingsForCurrentUser:
			operations['notificationsSettings.getNotificationSettingsForCurrentUser']
				.endpoint,
		updateNotificationSettingsForCurrentUser:
			operations[
				'notificationsSettings.updateNotificationSettingsForCurrentUser'
			].endpoint,
	},
	notificationsLogs: {
		getNotificationsLogsSettings:
			operations['notificationsLogs.getNotificationsLogsSettings'].endpoint,
		updateNotificationsLogsSettings:
			operations['notificationsLogs.updateNotificationsLogsSettings'].endpoint,
	},
	settingsSpecificUser: {
		getSpecificUserSettingForCurrentUser:
			operations['settingsSpecificUser.getSpecificUserSettingForCurrentUser']
				.endpoint,
		getSpecificUserSetting:
			operations['settingsSpecificUser.getSpecificUserSetting'].endpoint,
		updateSpecificUserSettingForCurrentUser:
			operations['settingsSpecificUser.updateSpecificUserSettingForCurrentUser']
				.endpoint,
		updateSpecificUserSetting:
			operations['settingsSpecificUser.updateSpecificUserSetting'].endpoint,
	},
	voiceRecordings: {
		updateAVoiceRecording:
			operations['voiceRecordings.updateAVoiceRecording'].endpoint,
	},
	workflowVariables: {
		createAWorkflowVariableForAWorkflow:
			operations['workflowVariables.createAWorkflowVariableForAWorkflow']
				.endpoint,
		deleteAWorkflowVariable:
			operations['workflowVariables.deleteAWorkflowVariable'].endpoint,
		getAWorkflowVariable:
			operations['workflowVariables.getAWorkflowVariable'].endpoint,
		getAllVariablesForAWorkflow:
			operations['workflowVariables.getAllVariablesForAWorkflow'].endpoint,
		updateAWorkflowVariable:
			operations['workflowVariables.updateAWorkflowVariable'].endpoint,
	},
	workflows: {
		createAWorkflow: operations['workflows.createAWorkflow'].endpoint,
		getAWorkflowBasedOnTheID:
			operations['workflows.getAWorkflowBasedOnTheID'].endpoint,
		getWorkflows: operations['workflows.getWorkflows'].endpoint,
		updateAWorkflowBasedOnTheID:
			operations['workflows.updateAWorkflowBasedOnTheID'].endpoint,
	},
	workflowProcessesErrors: {
		getProcessesErrorsByWorkflow:
			operations['workflowProcessesErrors.getProcessesErrorsByWorkflow']
				.endpoint,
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
export const kustomerEndpointSchemas = selectOperations(
	({ input, output }) => ({
		input,
		output,
	}),
);
export const kustomerEndpointMeta = selectOperations(
	({ riskLevel, description }) => ({
		riskLevel,
		description,
	}),
);

export const kustomerEndpointInputSchemas = selectOperations(
	({ input }) => input,
);
export const kustomerEndpointOutputSchemas = selectOperations(
	({ output }) => output,
);
