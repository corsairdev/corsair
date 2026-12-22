// Contracts from https://docs.bugcrowd.com/api/1.4.1/
import { z } from 'zod';

const pathId = z
	.string()
	.trim()
	.min(1)
	.max(512)
	.refine(
		(s) => s !== '.' && s !== '..' && !/[\\/\u0000-\u001f\u007f]/.test(s),
	);
const numeric = z.union([
	z.number(),
	z.string().regex(/^-?\d+(?:\.\d+)?(?:e[+-]?\d+)?$/i),
]);
const resource = z.looseObject({
	id: z.string().nullish(),
	type: z.string(),
	attributes: z
		.looseObject({
			body: z.string().nullish(),
			priority: numeric.nullish(),
			title: z.string().nullish(),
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
	'organizations.get': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		'fields[organization]': z.string().min(1).optional(),
		'fields[program]': z.string().min(1).optional(),
		'fields[target]': z.string().min(1).optional(),
		include: z.string().min(1).optional(),
	}),
	'organizations.listMembers': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		include: z.string().min(1).optional(),
		'fields[organization_member]': z.string().min(1).optional(),
		'fields[member_access_grant]': z.string().min(1).optional(),
		'page[limit]': z.number().int().min(0).max(100).optional(),
		'page[offset]': z.number().int().nonnegative().optional(),
	}),
	'organizations.listProgramRoles': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		'fields[organization_program_role]': z.string().min(1).optional(),
		'filter[user_id]': z.string().min(1).optional(),
		'filter[program_id]': z.string().min(1).optional(),
		'page[limit]': z.number().int().min(0).max(100).optional(),
		'page[offset]': z.number().int().nonnegative().optional(),
	}),
	'organizations.createProgramRole': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			data: z.strictObject({
				type: z.enum(['program_role']),
				attributes: z.strictObject({
					role: z.enum(['admin', 'analyst', 'viewer']),
				}),
				relationships: z.strictObject({
					program: z.strictObject({
						data: z.strictObject({
							id: z.string().min(1),
							type: z.enum(['program']),
						}),
					}),
					user: z.strictObject({
						data: z.strictObject({
							id: z.string().min(1),
							type: z.enum(['user']),
						}),
					}),
				}),
			}),
		}),
	}),
	'organizations.deleteProgramRole': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		program_role_id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'organizations.getMember': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		member_id: z.union([pathId, z.number().int().nonnegative()]),
		'fields[organization_member]': z.string().min(1).optional(),
		'fields[member_access_grant]': z.string().min(1).optional(),
		include: z.string().min(1).optional(),
	}),
	'organizations.deleteMember': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		member_id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'organizations.updateMemberRole': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		member_id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			data: z.strictObject({
				type: z.enum(['organization_member']),
				attributes: z.strictObject({
					role: z.enum([
						'owner',
						'org_admin',
						'member',
						'test_operator',
						'asset_owner',
						'asset_viewer',
						'admin',
						'analyst',
						'viewer',
					]),
				}),
			}),
		}),
	}),
	'organizations.list': z.strictObject({
		'fields[organization]': z.string().min(1).optional(),
		'fields[program]': z.string().min(1).optional(),
		'fields[target]': z.string().min(1).optional(),
		'page[limit]': z.number().int().min(0).max(100).optional(),
		'page[offset]': z.number().int().nonnegative().optional(),
		include: z.string().min(1).optional(),
		sort: z.string().min(1).optional(),
	}),
	'teams.create': z.strictObject({
		body: z.strictObject({
			data: z.strictObject({
				type: z.enum(['team']),
				attributes: z.strictObject({
					name: z.string().min(1),
					description: z.string().min(1),
				}),
				relationships: z.strictObject({
					organization: z.strictObject({
						data: z.strictObject({
							id: z.string().min(1),
							type: z.enum(['organization']),
						}),
					}),
				}),
			}),
		}),
	}),
	'teams.list': z.strictObject({
		include: z.string().min(1).optional(),
		'fields[team]': z.string().min(1).optional(),
		'fields[role]': z.string().min(1).optional(),
		'fields[team_member]': z.string().min(1).optional(),
		'page[limit]': z.number().int().min(0).max(100).optional(),
		'page[offset]': z.number().int().nonnegative().optional(),
	}),
	'teams.get': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		include: z.string().min(1).optional(),
		'fields[team]': z.string().min(1).optional(),
		'fields[role]': z.string().min(1).optional(),
		'fields[team_member]': z.string().min(1).optional(),
	}),
	'teams.delete': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'teams.getMember': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		member_id: z.union([pathId, z.number().int().nonnegative()]),
		include: z.string().min(1).optional(),
		'fields[team_member]': z.string().min(1).optional(),
		'fields[member_access_grant]': z.string().min(1).optional(),
		'page[limit]': z.number().int().min(0).max(100).optional(),
		'page[offset]': z.number().int().nonnegative().optional(),
	}),
	'teams.deleteMember': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		member_id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'teams.listMembers': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		include: z.string().min(1).optional(),
		'fields[team_member]': z.string().min(1).optional(),
		'fields[member_access_grant]': z.string().min(1).optional(),
		'page[limit]': z.number().int().min(0).max(100).optional(),
		'page[offset]': z.number().int().nonnegative().optional(),
	}),
	'teams.createMember': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			data: z.strictObject({
				type: z.enum(['team_member']),
				attributes: z.record(z.string(), z.unknown()),
				relationships: z.strictObject({
					user: z.strictObject({
						data: z.strictObject({
							id: z.string().min(1),
							type: z.enum(['user']),
						}),
					}),
				}),
			}),
		}),
	}),
	'teams.createRole': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			data: z.strictObject({
				type: z.enum(['team_role']),
				attributes: z.strictObject({
					role: z.enum(['admin', 'analyst', 'viewer']),
				}),
				relationships: z.strictObject({
					program: z.strictObject({
						data: z.strictObject({
							id: z.string().min(1),
							type: z.enum(['program']),
						}),
					}),
				}),
			}),
		}),
	}),
	'teams.deleteRole': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		role_id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'authorizationLogs.list': z.strictObject({
		'fields[authorization_log]': z.string().min(1).optional(),
		'filter[organization_id]': z.string().min(1).optional(),
		'filter[start_date]': z.string().min(1),
		'filter[end_date]': z.string().min(1),
	}),
	'disclosureRequests.list': z.strictObject({
		'fields[disclosure_request]': z.string().min(1).optional(),
		'filter[status]': z.string().min(1).optional(),
	}),
	'engagements.list': z.strictObject({
		'fields[engagement]': z.string().min(1).optional(),
		'fields[engagement_brief]': z.string().min(1).optional(),
		include: z.string().min(1).optional(),
		'fields[reward_range]': z.string().min(1).optional(),
		'fields[submission]': z.string().min(1).optional(),
		'fields[target_group]': z.string().min(1).optional(),
		'fields[target]': z.string().min(1).optional(),
		'page[limit]': z.number().int().min(0).max(100).optional(),
		'page[offset]': z.number().int().nonnegative().optional(),
		sort: z.string().min(1).optional(),
	}),
	'engagements.get': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		'fields[engagement]': z.string().min(1).optional(),
		'fields[engagement_brief]': z.string().min(1).optional(),
		include: z.string().min(1).optional(),
		'fields[reward_range]': z.string().min(1).optional(),
		'fields[submission]': z.string().min(1).optional(),
		'fields[target_group]': z.string().min(1).optional(),
		'fields[target]': z.string().min(1).optional(),
	}),
	'engagements.listBriefs': z.strictObject({
		engagement_id: z.union([pathId, z.number().int().nonnegative()]),
		'fields[engagement_brief]': z.string().min(1).optional(),
		'page[limit]': z.number().int().min(0).max(100).optional(),
		'page[offset]': z.number().int().nonnegative().optional(),
	}),
	'engagementBriefs.get': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		'fields[engagement_brief]': z.string().min(1).optional(),
	}),
	'authenticationLogs.list': z.strictObject({
		'fields[authentication_log]': z.string().min(1).optional(),
		'filter[organization_id]': z.string().min(1).optional(),
		'page[limit]': z.number().int().min(0).max(100).optional(),
		'page[offset]': z.number().int().nonnegative().optional(),
		'filter[start_date]': z.string().min(1),
		'filter[end_date]': z.string().min(1),
	}),
	'programs.list': z.strictObject({
		'fields[organization]': z.string().min(1).optional(),
		'fields[program]': z.string().min(1).optional(),
		'fields[submission]': z.string().min(1).optional(),
		'fields[engagement]': z.string().min(1).optional(),
		'page[limit]': z.number().int().min(0).max(100).optional(),
		'page[offset]': z.number().int().nonnegative().optional(),
		include: z.string().min(1).optional(),
		'filter[organization_id]': z.string().min(1).optional(),
		sort: z.string().min(1).optional(),
	}),
	'programs.get': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		'fields[organization]': z.string().min(1).optional(),
		'fields[program]': z.string().min(1).optional(),
		'fields[submission]': z.string().min(1).optional(),
		'fields[engagement]': z.string().min(1).optional(),
		include: z.string().min(1).optional(),
	}),
	'submissions.listComments': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		include: z.string().min(1).optional(),
		'fields[submission_comment]': z.string().min(1).optional(),
		'fields[identity]': z.string().min(1).optional(),
		'fields[file_attachment]': z.string().min(1).optional(),
		'page[limit]': z.number().int().min(0).max(100).optional(),
		'page[offset]': z.number().int().nonnegative().optional(),
		'filter[visibility_scope]': z.string().min(1).optional(),
	}),
	'submissions.listActivities': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		include: z.string().min(1).optional(),
		'fields[submission_activity]': z.string().min(1).optional(),
		'fields[identity]': z.string().min(1).optional(),
		'fields[submission_activity_event]': z.string().min(1).optional(),
		'page[limit]': z.number().int().min(0).max(100).optional(),
		'page[offset]': z.number().int().nonnegative().optional(),
		'filter[key]': z.string().min(1).optional(),
	}),
	'submissions.get': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		'fields[activity]': z.string().min(1).optional(),
		'fields[blocker]': z.string().min(1).optional(),
		'fields[researcher_request_response]': z.string().min(1).optional(),
		'fields[claim_ticket]': z.string().min(1).optional(),
		'fields[comment]': z.string().min(1).optional(),
		'fields[cvss_vector]': z.string().min(1).optional(),
		'fields[engagement]': z.string().min(1).optional(),
		'fields[engagement_brief]': z.string().min(1).optional(),
		'fields[target_group]': z.string().min(1).optional(),
		'fields[external_issue]': z.string().min(1).optional(),
		'fields[file_attachment]': z.string().min(1).optional(),
		'fields[identity]': z.string().min(1).optional(),
		'fields[monetary_reward]': z.string().min(1).optional(),
		'fields[organization]': z.string().min(1).optional(),
		'fields[payment]': z.string().min(1).optional(),
		'fields[program]': z.string().min(1).optional(),
		'fields[submission]': z.string().min(1).optional(),
		'fields[target]': z.string().min(1).optional(),
		'fields[event]': z.string().min(1).optional(),
		include: z.string().min(1).optional(),
	}),
	'submissions.update': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			data: z.strictObject({
				type: z.enum(['submission']),
				attributes: z
					.strictObject({
						bug_url: z.string().min(1).optional().nullable(),
						custom_fields: z.record(z.string(), z.unknown()).optional(),
						http_request: z.string().min(1).optional().nullable(),
						remediation_advice: z.string().min(1).optional().nullable(),
						severity: z.number().int().min(1).max(5).nullish(),
						state: z
							.enum([
								'new',
								'out_of_scope',
								'not_applicable',
								'not_reproducible',
								'triaged',
								'unresolved',
								'resolved',
								'informational',
							])
							.optional(),
						title: z.string().min(1).optional(),
						cvss_string: z.string().min(1).optional().nullable(),
						vrt_id: z.string().min(1).optional().nullable(),
						vulnerability_references: z.string().min(1).optional().nullable(),
					})
					.optional(),
				relationships: z
					.strictObject({
						assignee: z
							.strictObject({
								data: z
									.strictObject({
										id: z.string().min(1),
										type: z.enum(['identity']),
									})
									.nullable(),
							})
							.optional(),
						assignees: z
							.strictObject({
								data: z
									.array(
										z.strictObject({
											id: z.union([pathId, z.number().int().nonnegative()]),
											type: z.literal('identity'),
										}),
									)
									.max(20)
									.nullable(),
							})
							.nullish(),
						cvss_vector: z
							.strictObject({
								data: z.strictObject({
									id: z.string().min(1),
									type: z.enum(['cvss_vector']),
								}),
							})
							.optional(),
						duplicate_of: z
							.strictObject({
								data: z
									.strictObject({
										id: z.string().min(1),
										type: z.enum(['submission']),
									})
									.nullable(),
							})
							.optional(),
					})
					.optional(),
			}),
		}),
	}),
	'submissions.search': z.strictObject({
		body: z.strictObject({
			filter: z
				.strictObject({
					assignees: z.array(z.string().min(1)).optional(),
					assignee: z.array(z.string().min(1)).optional(),
					engagement: z.array(z.string().min(1)).optional(),
					blocked_by: z
						.array(
							z.enum([
								'present',
								'none',
								'bugcrowd-operations',
								'customer',
								'researcher',
							]),
						)
						.optional(),
					duplicate: z.boolean().optional(),
					payments: z.array(z.enum(['none', 'present'])).optional(),
					points: z.array(z.enum(['none', 'present'])).optional(),
					program: z.array(z.string().min(1)).optional(),
					researcher: z.array(z.string().min(1)).optional(),
					retest: z
						.array(
							z.enum([
								'pending',
								'completed',
								'patched',
								'failed',
								'present',
								'none',
							]),
						)
						.optional(),
					search: z.string().min(1).optional(),
					severity: z.array(z.number().int().min(1).max(5)).optional(),
					source: z
						.array(
							z.enum([
								'api',
								'csv',
								'platform',
								'qualys',
								'external_form',
								'email',
								'jira',
								'customer_source',
							]),
						)
						.optional(),
					state: z
						.array(
							z.enum([
								'new',
								'out-of-scope',
								'not-applicable',
								'not-reproducible',
								'triaged',
								'unresolved',
								'resolved',
								'informational',
							]),
						)
						.optional(),
					submitted: z.string().min(1).optional(),
					target: z.array(z.string().min(1)).optional(),
					target_type: z
						.array(
							z.enum([
								'website',
								'api',
								'ios',
								'android',
								'iot',
								'hardware',
								'network',
								'other',
								'ip_address',
								'collection',
							]),
						)
						.optional(),
					updated: z.string().min(1).optional(),
					last_activity_feed_item_created_at: z.string().min(1).optional(),
					vrt: z.string().min(1).optional(),
				})
				.optional(),
			sort: z
				.array(
					z.enum([
						'submitted-asc',
						'submitted-desc',
						'severity-asc',
						'severity-desc',
						'updated-asc',
						'updated-desc',
					]),
				)
				.optional(),
			page: z
				.strictObject({
					limit: z.number().int().min(0).max(100).optional(),
					offset: z.number().int().min(0).optional(),
				})
				.optional(),
			include: z
				.array(
					z.enum([
						'activities',
						'activities.actor',
						'activities.event',
						'active_blocker',
						'active_researcher_request_response',
						'assignee',
						'assignees',
						'claim_ticket',
						'comments',
						'comments.author',
						'comments.file_attachments',
						'cvss_vector',
						'duplicates',
						'duplicate_of',
						'external_issues',
						'file_attachments',
						'monetary_rewards',
						'monetary_rewards.payments',
						'program',
						'program.organization',
						'engagement',
						'engagement_brief',
						'engagement_brief.engagement_brief_target_groups',
						'researcher',
						'target',
					]),
				)
				.optional(),
			fields: z
				.strictObject({
					activity: z
						.array(
							z.enum([
								'created_at',
								'key',
								'actor',
								'event',
								'program',
								'submission',
							]),
						)
						.optional(),
					blocker: z
						.array(z.enum(['unblocked_at', 'blocked_by', 'reason', 'resource']))
						.optional(),
					researcher_request_response: z
						.array(
							z.enum([
								'reason',
								'requested_to',
								'description',
								'created_at',
								'replied_at',
							]),
						)
						.optional(),
					claim_ticket: z
						.array(
							z.enum([
								'claimed_at',
								'expires_at',
								'status',
								'token',
								'claim_url',
								'submissions',
							]),
						)
						.optional(),
					comment: z
						.array(
							z.enum([
								'body',
								'created_at',
								'visibility_scope',
								'author',
								'file_attachments',
							]),
						)
						.optional(),
					cvss_vector: z
						.array(
							z.enum([
								'attack_complexity',
								'attack_requirements',
								'attack_vector',
								'authorization_scope',
								'availability_impact',
								'confidentiality_impact',
								'integrity_impact',
								'privileges_required',
								'score',
								'subsequent_availability',
								'subsequent_confidentiality',
								'subsequent_integrity',
								'user_interaction',
								'version',
								'vulnerable_availability',
								'vulnerable_confidentiality',
								'vulnerable_integrity',
							]),
						)
						.optional(),
					engagement: z
						.array(
							z.enum([
								'id',
								'cancellation_reason',
								'code',
								'ends_at',
								'expected_completed_at',
								'last_transition_at',
								'paused_reason',
								'starts_at',
								'state',
								'created_at',
								'updated_at',
								'engagement_type',
								'engagement_brief',
								'bounty',
								'submissions',
							]),
						)
						.optional(),
					engagement_brief: z
						.array(
							z.enum([
								'id',
								'additional_information',
								'collaboration_enabled',
								'coordinated_disclosure',
								'crowdstream_visible',
								'description',
								'name',
								'safe_harbor_status',
								'share_known_issues',
								'tagline',
								'targets_overview',
								'engagement',
								'engagement_brief_target_groups',
							]),
						)
						.optional(),
					target_group: z
						.array(
							z.enum([
								'name',
								'description',
								'in_scope',
								'reward_range',
								'engagement_brief',
								'targets',
							]),
						)
						.optional(),
					external_issue: z
						.array(
							z.enum(['remote_id', 'remote_url', 'integration', 'resource']),
						)
						.optional(),
					file_attachment: z
						.array(
							z.enum([
								'file_name',
								'file_size',
								'file_type',
								's3_signed_url',
								'download_url',
								'parent',
							]),
						)
						.optional(),
					identity: z
						.array(z.enum(['name', 'email', 'staff', 'user_id']))
						.optional(),
					monetary_reward: z
						.array(
							z.enum([
								'amount_cents',
								'cancellation_comment',
								'cancellation_reason',
								'cancelled_at',
								'comment',
								'created_at',
								'reason',
								'rewarded_at',
								'formatted_amount',
								'cancelled',
								'submission',
								'rewarded_by',
								'cancelled_by',
								'payments',
								'funding_pool',
							]),
						)
						.optional(),
					organization: z
						.array(z.enum(['name', 'programs', 'targets']))
						.optional(),
					payment: z
						.array(
							z.enum([
								'amount_cents',
								'created_at',
								'remitted_at',
								'monetary_reward',
								'researcher',
							]),
						)
						.optional(),
					program: z
						.array(
							z.enum([
								'code',
								'name',
								'organization',
								'engagements',
								'submissions',
							]),
						)
						.optional(),
					submission: z
						.array(
							z.enum([
								'bug_url',
								'custom_fields',
								'description',
								'duplicate',
								'extra_info',
								'http_request',
								'last_activity_feed_item_created_at',
								'last_transitioned_to_informational_at',
								'last_transitioned_to_not_applicable_at',
								'last_transitioned_to_not_reproducible_at',
								'last_transitioned_to_out_of_scope_at',
								'last_transitioned_to_resolved_at',
								'last_transitioned_to_triaged_at',
								'last_transitioned_to_unresolved_at',
								'remediation_advice',
								'severity',
								'source',
								'state',
								'submitted_at',
								'title',
								'vrt_id',
								'vrt_version',
								'vulnerability_references',
								'active_blocker',
								'active_researcher_request_response',
								'activities',
								'assignee',
								'assignees',
								'claim_ticket',
								'comments',
								'cvss_vector',
								'duplicate_of',
								'duplicates',
								'engagement',
								'engagement_brief',
								'external_issues',
								'file_attachments',
								'monetary_rewards',
								'program',
								'researcher',
								'target',
							]),
						)
						.optional(),
					target: z
						.array(z.enum(['name', 'category', 'organization', 'submissions']))
						.optional(),
					event: z
						.array(z.enum(['created_at', 'key', 'data', 'resource', 'actor']))
						.optional(),
				})
				.optional(),
		}),
	}),
	'submissions.list': z.strictObject({
		'fields[activity]': z.string().min(1).optional(),
		'fields[blocker]': z.string().min(1).optional(),
		'fields[researcher_request_response]': z.string().min(1).optional(),
		'fields[claim_ticket]': z.string().min(1).optional(),
		'fields[comment]': z.string().min(1).optional(),
		'fields[cvss_vector]': z.string().min(1).optional(),
		'fields[engagement]': z.string().min(1).optional(),
		'fields[engagement_brief]': z.string().min(1).optional(),
		'fields[target_group]': z.string().min(1).optional(),
		'fields[external_issue]': z.string().min(1).optional(),
		'fields[file_attachment]': z.string().min(1).optional(),
		'fields[identity]': z.string().min(1).optional(),
		'fields[monetary_reward]': z.string().min(1).optional(),
		'fields[organization]': z.string().min(1).optional(),
		'fields[payment]': z.string().min(1).optional(),
		'fields[program]': z.string().min(1).optional(),
		'fields[submission]': z.string().min(1).optional(),
		'fields[target]': z.string().min(1).optional(),
		'page[limit]': z.number().int().min(0).max(100).optional(),
		'page[offset]': z.number().int().nonnegative().optional(),
		'fields[event]': z.string().min(1).optional(),
		include: z.string().min(1).optional(),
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
	'submissions.create': z.strictObject({
		body: z.strictObject({
			data: z.strictObject({
				type: z.enum(['submission']),
				attributes: z.strictObject({
					bug_url: z.string().min(1).optional().nullable(),
					custom_fields: z.record(z.string(), z.unknown()).optional(),
					description: z.string().min(1),
					extra_info: z.string().min(1).optional().nullable(),
					http_request: z.string().min(1).optional().nullable(),
					researcher_email: z.string().min(1).optional().nullable(),
					severity: z.number().int().min(1).max(5).nullish(),
					state: z
						.enum([
							'new',
							'out_of_scope',
							'not_applicable',
							'not_reproducible',
							'triaged',
							'unresolved',
							'resolved',
							'informational',
						])
						.optional(),
					submitted_at: z.string().min(1).optional(),
					title: z.string().min(1),
					cvss_string: z.string().min(1).optional().nullable(),
					vrt_id: z.string().min(1).optional().nullable(),
				}),
				relationships: z.strictObject({
					program: z.strictObject({
						data: z.strictObject({
							id: z.string().min(1),
							type: z.enum(['program']),
						}),
					}),
					engagement: z
						.strictObject({
							data: z.strictObject({
								id: z.string().min(1),
								type: z.enum(['engagement']),
							}),
						})
						.optional(),
					target: z
						.strictObject({
							data: z.strictObject({
								id: z.string().min(1),
								type: z.enum(['target']),
							}),
						})
						.optional(),
				}),
			}),
		}),
	}),
	'accessInvitations.list': z.strictObject({
		'fields[access_invitation]': z.string().min(1).optional(),
		'page[limit]': z.number().int().min(0).max(100).optional(),
		'page[offset]': z.number().int().nonnegative().optional(),
		'filter[organization_id]': z.string().min(1).optional(),
		include: z.string().min(1).optional(),
		'fields[resource_role]': z.string().min(1).optional(),
		'fields[identity]': z.string().min(1).optional(),
		'filter[grantee_email]': z.string().min(1).optional(),
	}),
	'accessInvitations.create': z.strictObject({
		body: z.strictObject({
			data: z.strictObject({
				type: z.enum(['access_invitation']),
				attributes: z.strictObject({ grantee_email: z.string().min(1) }),
				relationships: z.strictObject({
					organization: z.strictObject({
						data: z.strictObject({
							type: z.enum(['organization']),
							id: z.string().min(1),
						}),
					}),
				}),
			}),
			included: z.array(
				z.strictObject({
					type: z.enum(['resource_role']),
					attributes: z.strictObject({
						role: z.enum([
							'owner',
							'org_admin',
							'member',
							'test_operator',
							'asset_owner',
							'asset_viewer',
							'admin',
							'analyst',
							'viewer',
						]),
					}),
					relationships: z.strictObject({
						resource: z.strictObject({
							data: z.strictObject({
								type: z.enum(['organization', 'program']),
								id: z.string().min(1),
							}),
						}),
					}),
				}),
			),
		}),
	}),
	'accessInvitations.delete': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'programs.archiveTarget': z.strictObject({
		program_id: z.union([pathId, z.number().int().nonnegative()]),
		id: z.union([pathId, z.number().int().nonnegative()]),
		override_engagement_validation: z.string().min(1).optional(),
	}),
	'programs.unarchiveTarget': z.strictObject({
		program_id: z.union([pathId, z.number().int().nonnegative()]),
		id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'programs.updateTarget': z.strictObject({
		program_id: z.union([pathId, z.number().int().nonnegative()]),
		id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			data: z.strictObject({
				type: z.enum(['program_target']),
				attributes: z
					.strictObject({
						name: z.string().min(1).optional(),
						category: z
							.enum([
								'website',
								'api',
								'ios',
								'android',
								'iot',
								'hardware',
								'network',
								'other',
								'ip_address',
								'collection',
							])
							.optional(),
						url_location: z.string().min(1).optional().nullable(),
						description: z.string().min(1).optional().nullable(),
					})
					.optional(),
				relationships: z
					.strictObject({
						tags: z
							.strictObject({
								data: z.array(
									z.strictObject({
										id: z.string().min(1),
										type: z.enum(['tag']),
									}),
								),
							})
							.optional(),
					})
					.optional(),
			}),
		}),
	}),
	'programs.listTargets': z.strictObject({
		program_id: z.union([pathId, z.number().int().nonnegative()]),
		'page[limit]': z.number().int().min(0).max(100).optional(),
		'page[offset]': z.number().int().nonnegative().optional(),
		'filter[category]': z.string().min(1).optional(),
		'filter[priority]': z.string().min(1).optional(),
		'filter[coverage]': z.string().min(1).optional(),
		'filter[status]': z.string().min(1).optional(),
		'filter[search]': z.string().min(1).optional(),
		sort: z.string().min(1).optional(),
	}),
	'programs.createTarget': z.strictObject({
		program_id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			data: z.strictObject({
				type: z.enum(['program_target']),
				attributes: z.strictObject({
					name: z.string().min(1),
					category: z.enum([
						'website',
						'api',
						'ios',
						'android',
						'iot',
						'hardware',
						'network',
						'other',
						'ip_address',
						'collection',
					]),
					url_location: z.string().min(1).optional().nullable(),
					description: z.string().min(1).optional().nullable(),
				}),
				relationships: z
					.strictObject({
						tags: z
							.strictObject({
								data: z.array(
									z.strictObject({
										id: z.string().min(1),
										type: z.enum(['tag']),
									}),
								),
							})
							.optional(),
					})
					.optional(),
			}),
		}),
	}),
	'targetGroups.create': z.strictObject({
		body: z.strictObject({
			data: z.strictObject({
				type: z.enum(['target_group']),
				attributes: z.strictObject({
					name: z.string().min(1),
					description: z.string().min(1).optional().nullable(),
					in_scope: z.boolean(),
				}),
				relationships: z.strictObject({
					engagement: z.strictObject({
						data: z.strictObject({
							id: z.string().min(1),
							type: z.enum(['engagement']),
						}),
					}),
				}),
			}),
		}),
	}),
	'targetGroups.update': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			data: z.strictObject({
				type: z.enum(['target_group']),
				attributes: z
					.strictObject({
						name: z.string().min(1).optional(),
						description: z.string().min(1).optional().nullable(),
						in_scope: z.boolean().optional(),
					})
					.optional(),
			}),
		}),
	}),
	'targetGroups.delete': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'targetGroups.createTarget': z.strictObject({
		target_group_id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			data: z.strictObject({
				type: z.enum(['target']),
				attributes: z.strictObject({
					name: z.string().min(1),
					category: z.enum([
						'website',
						'api',
						'ios',
						'android',
						'iot',
						'hardware',
						'network',
						'other',
						'ip_address',
						'collection',
					]),
					url_location: z.string().min(1).optional().nullable(),
					description: z.string().min(1).optional().nullable(),
					tags: z.array(z.string().min(1)).optional(),
				}),
			}),
		}),
	}),
	'targetGroups.updateTarget': z.strictObject({
		target_group_id: z.union([pathId, z.number().int().nonnegative()]),
		target_id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			data: z.strictObject({
				type: z.enum(['target']),
				attributes: z
					.strictObject({
						name: z.string().min(1).optional(),
						category: z
							.enum([
								'website',
								'api',
								'ios',
								'android',
								'iot',
								'hardware',
								'network',
								'other',
								'ip_address',
								'collection',
							])
							.optional(),
						url_location: z.string().min(1).optional().nullable(),
						description: z.string().min(1).optional().nullable(),
						tags: z.array(z.string().min(1)).optional(),
					})
					.optional(),
			}),
		}),
	}),
	'targetGroups.deleteTarget': z.strictObject({
		target_group_id: z.union([pathId, z.number().int().nonnegative()]),
		target_id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'engagements.listTargets': z.strictObject({
		engagement_id: z.union([pathId, z.number().int().nonnegative()]),
		'page[limit]': z.number().int().min(0).max(100).optional(),
		'page[offset]': z.number().int().nonnegative().optional(),
	}),
	'targets.create': z.strictObject({
		body: z.strictObject({
			data: z.strictObject({
				type: z.enum(['target']),
				attributes: z.strictObject({
					name: z.string().min(1),
					category: z.enum([
						'website',
						'api',
						'ios',
						'android',
						'iot',
						'hardware',
						'network',
						'other',
						'ip_address',
						'collection',
					]),
					description: z.string().min(1).optional(),
					uri: z.string().min(1).optional(),
					ip_address: z.string().min(1).optional(),
				}),
				relationships: z.strictObject({
					organization: z.strictObject({
						data: z.strictObject({
							id: z.string().min(1),
							type: z.enum(['organization']),
						}),
					}),
					tags: z
						.strictObject({
							data: z.array(
								z.strictObject({
									id: z.string().min(1),
									type: z.enum(['tag']),
								}),
							),
						})
						.optional(),
				}),
			}),
		}),
	}),
	'targets.list': z.strictObject({
		'fields[organization]': z.string().min(1).optional(),
		'fields[target]': z.string().min(1).optional(),
		'page[limit]': z.number().int().min(0).max(100).optional(),
		'page[offset]': z.number().int().nonnegative().optional(),
		'filter[organization_id]': z.string().min(1).optional(),
		include: z.string().min(1).optional(),
	}),
	'targets.get': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		'fields[target]': z.string().min(1).optional(),
	}),
	'targets.delete': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'targets.update': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			data: z.strictObject({
				type: z.enum(['target']),
				attributes: z
					.strictObject({
						name: z.string().min(1).optional(),
						category: z
							.enum([
								'website',
								'api',
								'ios',
								'android',
								'iot',
								'hardware',
								'network',
								'other',
								'ip_address',
								'collection',
							])
							.optional(),
						description: z.string().min(1).optional(),
						uri: z.string().min(1).optional(),
						ip_address: z.string().min(1).optional(),
					})
					.optional(),
				relationships: z
					.strictObject({
						tags: z
							.strictObject({
								data: z.array(
									z.strictObject({
										id: z.string().min(1),
										type: z.enum(['tag']),
									}),
								),
							})
							.optional(),
					})
					.optional(),
			}),
		}),
	}),
	'monetaryRewards.get': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		'fields[identity]': z.string().min(1).optional(),
		'fields[monetary_reward]': z.string().min(1).optional(),
		'fields[payment]': z.string().min(1).optional(),
		'fields[submission]': z.string().min(1).optional(),
		'fields[funding_pool]': z.string().min(1).optional(),
		include: z.string().min(1).optional(),
	}),
	'monetaryRewards.update': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			data: z.strictObject({
				type: z.enum(['monetary_reward']),
				attributes: z.strictObject({
					cancelled: z.boolean(),
					cancellation_comment: z.string().min(1).optional(),
					cancellation_reason: z.enum([
						'amount_incorrect',
						'bounty_incorrect',
						'expired',
						'handled_outside_platform',
						'other',
						'researcher_incorrect',
					]),
				}),
			}),
		}),
	}),
	'monetaryRewards.create': z.strictObject({
		body: z.strictObject({
			data: z.strictObject({
				type: z.enum(['monetary_reward']),
				attributes: z
					.strictObject({
						amount_cents: z.number().int().min(1),
						comment: z.string().min(1).optional().nullable(),
					})
					.optional(),
				relationships: z
					.strictObject({
						submission: z.strictObject({
							data: z.strictObject({
								id: z.string().min(1),
								type: z.enum(['submission']),
							}),
						}),
					})
					.optional(),
			}),
		}),
	}),
	'comments.create': z.strictObject({
		body: z.strictObject({
			data: z.strictObject({
				type: z.enum(['comment']),
				attributes: z.strictObject({
					body: z.string().min(1),
					visibility_scope: z.enum([
						'everyone',
						'bugcrowd_and_researcher',
						'bugcrowd_and_customer',
						'customer',
						'bugcrowd',
					]),
				}),
				relationships: z.strictObject({
					submission: z.strictObject({
						data: z.strictObject({
							type: z.enum(['submission']),
							id: z.string().min(1),
						}),
					}),
				}),
			}),
		}),
	}),
	'claimTickets.create': z.strictObject({
		body: z.strictObject({
			data: z.strictObject({
				type: z.literal('claim_ticket'),
				attributes: z.strictObject({}).optional(),
				relationships: z.strictObject({
					submissions: z.strictObject({
						data: z
							.array(
								z.strictObject({ type: z.literal('submission'), id: pathId }),
							)
							.length(1),
					}),
				}),
			}),
		}),
	}),
};
export const bugcrowdEndpointOutputSchemas = {
	'organizations.get': item,
	'organizations.listMembers': z.union([page, z.strictObject({})]),
	'organizations.listProgramRoles': z.union([page, z.strictObject({})]),
	'organizations.createProgramRole': item,
	'organizations.deleteProgramRole': z.null(),
	'organizations.getMember': item,
	'organizations.deleteMember': z.null(),
	'organizations.updateMemberRole': item,
	'organizations.list': z.union([page, z.strictObject({})]),
	'teams.create': item,
	'teams.list': z.union([page, z.strictObject({})]),
	'teams.get': item,
	'teams.delete': z.null(),
	'teams.getMember': item,
	'teams.deleteMember': z.null(),
	'teams.listMembers': z.union([page, z.strictObject({})]),
	'teams.createMember': item,
	'teams.createRole': item,
	'teams.deleteRole': z.null(),
	'authorizationLogs.list': z.union([page, z.strictObject({})]),
	'disclosureRequests.list': z.union([page, z.strictObject({})]),
	'engagements.list': z.union([page, z.strictObject({})]),
	'engagements.get': item,
	'engagements.listBriefs': z.union([page, z.strictObject({})]),
	'engagementBriefs.get': item,
	'authenticationLogs.list': z.union([page, z.strictObject({})]),
	'programs.list': z.union([page, z.strictObject({})]),
	'programs.get': item,
	'submissions.listComments': z.union([page, z.strictObject({})]),
	'submissions.listActivities': z.union([page, z.strictObject({})]),
	'submissions.get': item,
	'submissions.update': item,
	'submissions.search': z.union([page, z.strictObject({})]),
	'submissions.list': z.union([page, z.strictObject({})]),
	'submissions.create': item,
	'accessInvitations.list': z.union([page, z.strictObject({})]),
	'accessInvitations.create': item,
	'accessInvitations.delete': z.null(),
	'programs.archiveTarget': z.null(),
	'programs.unarchiveTarget': z.null(),
	'programs.updateTarget': item,
	'programs.listTargets': z.union([page, z.strictObject({})]),
	'programs.createTarget': item,
	'targetGroups.create': item,
	'targetGroups.update': item,
	'targetGroups.delete': z.null(),
	'targetGroups.createTarget': item,
	'targetGroups.updateTarget': item,
	'targetGroups.deleteTarget': z.null(),
	'engagements.listTargets': z.union([page, z.strictObject({})]),
	'targets.create': item,
	'targets.list': z.union([page, z.strictObject({})]),
	'targets.get': item,
	'targets.delete': z.null(),
	'targets.update': item,
	'monetaryRewards.get': item,
	'monetaryRewards.update': item,
	'monetaryRewards.create': item,
	'comments.create': item,
	'claimTickets.create': item,
};
