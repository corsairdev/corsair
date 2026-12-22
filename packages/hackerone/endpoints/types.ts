// Contracts from https://api.hackerone.com/customer-resources/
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
	id: z.union([z.string(), z.number()]).nullish(),
	type: z.string(),
	attributes: z
		.looseObject({
			title: z.string().nullish(),
			vulnerability_information: z.string().nullish(),
			impact: z.string().nullish(),
			message: z.string().nullish(),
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

import { FileInputSchema, FileOutputSchema } from 'corsair/http';

const inlineFile = z.strictObject({
	fileName: z
		.string()
		.min(1)
		.max(255)
		.regex(/^[^\r\n/\\]+$/),
	contentType: z.string().regex(/^[\w.+-]+\/[\w.+-]+$/),
	contentBase64: z
		.string()
		.min(4)
		.max(32 * 1024 * 1024)
		.base64(),
});
const binaryFile = z.union([inlineFile, FileInputSchema]);
const download = FileOutputSchema;

const entity = z.looseObject({
	id: z.union([z.string(), z.number()]).nullish(),
	type: z.string().nullish(),
	attributes: z.record(z.string(), z.unknown()).nullish(),
});
const resultPage = z.looseObject({
	data: z.array(entity),
	links: z.record(z.string(), z.unknown()).nullish(),
});
const resultItem = z.looseObject({ data: entity.nullable() });

export const hackeroneEndpointInputSchemas = {
	'organizations.list': z.strictObject({
		'page[number]': z.number().int().optional(),
		'page[size]': z.number().int().optional(),
	}),
	'organizations.listEligibilitySettings': z.strictObject({
		organization_id: z.union([pathId, z.number().int().nonnegative()]),
		'page[number]': z.number().int().optional(),
		'page[size]': z.number().int().optional(),
	}),
	'organizations.getEligibilitySetting': z.strictObject({
		organization_id: z.union([pathId, z.number().int().nonnegative()]),
		id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'organizations.listInboxes': z.strictObject({
		organization_id: z.union([pathId, z.number().int().nonnegative()]),
		'page[number]': z.number().int().optional(),
		'page[size]': z.number().int().optional(),
	}),
	'organizations.getGroup': z.strictObject({
		organization_id: z.union([pathId, z.number().int().nonnegative()]),
		id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'organizations.listGroups': z.strictObject({
		organization_id: z.union([pathId, z.number().int().nonnegative()]),
		'page[number]': z.number().int().optional(),
		'page[size]': z.number().int().optional(),
	}),
	'organizations.listMembers': z.strictObject({
		organization_id: z.union([pathId, z.number().int().nonnegative()]),
		'page[number]': z.number().int().optional(),
		'page[size]': z.number().int().optional(),
	}),
	'organizations.getMember': z.strictObject({
		organization_id: z.union([pathId, z.number().int().nonnegative()]),
		id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'organizations.listPrograms': z.strictObject({
		organization_id: z.union([pathId, z.number().int().nonnegative()]),
		'page[number]': z.number().int().optional(),
		'page[size]': z.number().int().optional(),
	}),
	'programs.list': z.strictObject({
		'page[number]': z.number().int().optional(),
		'page[size]': z.number().int().optional(),
	}),
	'programs.listAllowedReporters': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		'page[number]': z.number().int().optional(),
		'page[size]': z.number().int().optional(),
	}),
	'programs.getBountyTable': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'programs.listCampaigns': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		'page[number]': z.number().int().optional(),
		'page[size]': z.number().int().optional(),
	}),
	'programs.listCommonResponses': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		'page[number]': z.number().int().optional(),
		'page[size]': z.number().int().optional(),
	}),
	'programs.listMembers': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		'filter[exclude_system_users]': z.boolean().optional(),
		'page[number]': z.number().int().optional(),
		'page[size]': z.number().int().optional(),
	}),
	'programs.listReporters': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		'page[number]': z.number().int().optional(),
		'page[size]': z.number().int().optional(),
	}),
	'programs.listSwag': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		'page[number]': z.number().int().optional(),
		'page[size]': z.number().int().optional(),
	}),
	'programs.listThanks': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		'page[number]': z.number().int().optional(),
		'page[size]': z.number().int().optional(),
	}),
	'programs.listTriageReviews': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		'page[number]': z.number().int().optional(),
		'page[size]': z.number().int().optional(),
	}),
	'programs.get': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
	}),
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
		'filter[custom_fields][]': z
			.array(z.strictObject({ id__eq: z.string(), value__eq: z.string() }))
			.optional(),
		sort: z.string().min(1).optional(),
		'page[number]': z.number().int().optional(),
		'page[size]': z.number().int().optional(),
	}),
	'reports.get': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'activities.get': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'activities.query': z.strictObject({
		handle: z.string().min(1),
		report_id: z.number().int().optional(),
		updated_at_after: z.string().min(1).optional(),
		'filter[type][]': z.array(z.string().min(1)).optional(),
		sort: z.string().min(1).optional(),
		order: z.string().min(1).optional(),
		'page[number]': z.number().int().optional(),
		'page[size]': z.number().int().optional(),
	}),
	'analytics.get': z.strictObject({
		key: z.string().min(1),
		interval: z.string().min(1),
		start_at: z.string().min(1),
		end_at: z.string().min(1),
		team_id: z.string().min(1).optional(),
		organization_id: z.string().min(1),
	}),
	'email.send': z.strictObject({
		body: z.looseObject({
			data: z.looseObject({
				type: z.string(),
				attributes: z.looseObject({
					email: z.string(),
					subject: z.string(),
					markdown_content: z.string(),
				}),
			}),
		}),
	}),
	'organizations.getAuditLog': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		'page[number]': z.number().int().optional(),
		'page[size]': z.number().int().optional(),
	}),
	'organizations.getPendingInvitations': z.strictObject({
		organization_id: z.union([pathId, z.number().int().nonnegative()]),
		'page[number]': z.number().int().optional(),
		'page[size]': z.number().int().optional(),
	}),
	'organizations.invite': z.strictObject({
		organization_id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.looseObject({
			data: z.looseObject({
				type: z.string(),
				attributes: z.looseObject({
					email: z.string(),
					organization_member_group_ids: z.array(z.number().int()).optional(),
					organization_admin: z.boolean().optional(),
					notify: z.boolean().optional(),
				}),
			}),
		}),
	}),
	'organizations.updateGroup': z.strictObject({
		organization_id: z.union([pathId, z.number().int().nonnegative()]),
		id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.looseObject({
			data: z.looseObject({
				type: z.string(),
				attributes: z.looseObject({
					name: z.string().optional(),
					eligibility_setting_id: z.number().int().optional(),
					permissions: z.array(z.string()).optional(),
				}),
				relationships: z
					.looseObject({
						organization_members: z
							.looseObject({
								data: z.array(
									z.looseObject({
										id: z
											.union([z.number().int(), z.string().regex(/^\d+$/)])
											.optional(),
										type: z.string(),
									}),
								),
							})
							.optional(),
						programs: z
							.looseObject({
								data: z.array(
									z.looseObject({
										id: z
											.union([z.number().int(), z.string().regex(/^\d+$/)])
											.optional(),
										type: z.string(),
									}),
								),
							})
							.optional(),
						inboxes: z
							.looseObject({
								data: z.array(
									z.looseObject({
										id: z
											.union([z.number().int(), z.string().regex(/^\d+$/)])
											.optional(),
										type: z.string(),
									}),
								),
							})
							.optional(),
					})
					.optional(),
			}),
		}),
	}),
	'organizations.createGroup': z.strictObject({
		organization_id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.looseObject({
			data: z.looseObject({
				type: z.string(),
				attributes: z.looseObject({
					name: z.string(),
					permissions: z.array(z.string()),
					eligibility_setting_id: z.number().int().optional(),
				}),
				relationships: z
					.looseObject({
						organization_members: z
							.looseObject({
								data: z.array(
									z.looseObject({
										id: z.number().int().optional(),
										type: z.string(),
									}),
								),
							})
							.optional(),
						programs: z
							.looseObject({
								data: z.array(
									z.looseObject({
										id: z.number().int().optional(),
										type: z.string(),
									}),
								),
							})
							.optional(),
						inboxes: z
							.looseObject({
								data: z.array(
									z.looseObject({
										id: z.number().int().optional(),
										type: z.string(),
									}),
								),
							})
							.optional(),
					})
					.optional(),
			}),
		}),
	}),
	'organizations.removeMember': z.strictObject({
		organization_id: z.union([pathId, z.number().int().nonnegative()]),
		id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'organizations.updateMember': z.strictObject({
		organization_id: z.union([pathId, z.number().int().nonnegative()]),
		id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.looseObject({
			data: z.looseObject({
				type: z.string(),
				attributes: z.looseObject({
					organization_admin: z.boolean().optional(),
				}),
				relationships: z
					.looseObject({
						organization_member_groups: z
							.looseObject({
								data: z.array(
									z.looseObject({
										id: z
											.union([z.number().int(), z.string().regex(/^\d+$/)])
											.optional(),
										type: z.string(),
									}),
								),
							})
							.optional(),
					})
					.optional(),
			}),
		}),
	}),
	'programs.getAllowedReporterActivities': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		allowed_reporter_id: z.union([pathId, z.number().int().nonnegative()]),
		'page[number]': z.number().int().optional(),
		'page[size]': z.number().int().optional(),
	}),
	'programs.getAllowedReporterUsernameHistory': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		allowed_reporter_id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'programs.getAllowedReportersHistory': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		'page[number]': z.number().int().optional(),
		'page[size]': z.number().int().optional(),
		sort: z.string().min(1).optional(),
		order: z.string().min(1).optional(),
	}),
	'programs.getAuditLog': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		'page[number]': z.number().int().optional(),
		'page[size]': z.number().int().optional(),
	}),
	'programs.getBalance': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'programs.getPaymentTransactions': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		month: z.number().int().optional(),
		year: z.number().int().optional(),
		'page[number]': z.number().int().optional(),
		'page[size]': z.number().int().optional(),
	}),
	'programs.awardBounty': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.looseObject({
			data: z.looseObject({
				type: z.string(),
				attributes: z.looseObject({
					recipient: z.string().optional(),
					recipient_id: z.string().optional(),
					amount: z.number().nonnegative(),
					reference: z.string(),
					title: z.string(),
					currency: z.string(),
					severity_rating: z.string().optional(),
				}),
			}),
		}),
	}),
	'programs.createCampaign': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.looseObject({
			data: z.looseObject({
				type: z.string(),
				attributes: z.looseObject({
					campaign_type: z.string(),
					campaign_objective_id: z.number().int(),
					researchers_information: z.string().optional(),
					critical: z.number(),
					high: z.number(),
					medium: z.number().optional(),
					low: z.number().optional(),
					bounty_pool_limit: z.number().int().nullish(),
					start_date: z.string(),
					end_date: z.string(),
					structured_scope_ids: z.array(z.number().int()).optional(),
					bounty_table_row_id: z.number().int().nullish(),
				}),
			}),
		}),
	}),
	'programs.getCampaign': z.strictObject({
		program_id: z.union([pathId, z.number().int().nonnegative()]),
		id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'programs.updateCampaign': z.strictObject({
		program_id: z.union([pathId, z.number().int().nonnegative()]),
		id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.looseObject({
			data: z.looseObject({
				type: z.string(),
				attributes: z.looseObject({
					researchers_information: z.string().optional(),
					critical: z.number().optional(),
					high: z.number().optional(),
					medium: z.number().optional(),
					low: z.number().optional(),
					start_date: z.string(),
					end_date: z.string(),
					structured_scope_ids: z.array(z.number().int()).optional(),
					bounty_table_row_id: z.number().int().nullish(),
				}),
			}),
		}),
	}),
	'programs.launchCampaign': z.strictObject({
		program_id: z.union([pathId, z.number().int().nonnegative()]),
		id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'programs.endCampaignPrematurely': z.strictObject({
		program_id: z.union([pathId, z.number().int().nonnegative()]),
		id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'programs.createCveRequest': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.looseObject({
			data: z.looseObject({
				type: z.string(),
				attributes: z.looseObject({
					team_handle: z.string(),
					versions: z.array(
						z.looseObject({
							vendor: z.string(),
							product: z.string(),
							func: z.string(),
							version: z.string(),
							versionUpperBound: z.string().optional(),
							versionType: z.string(),
							affected: z.boolean(),
						}),
					),
					metrics: z.array(z.looseObject({ vectorString: z.string() })),
					credits: z
						.array(
							z.looseObject({
								lang: z.string(),
								value: z.string(),
								type: z.string(),
							}),
						)
						.optional(),
					weakness_id: z.number().int(),
					description: z.string(),
					workaround: z.string().optional(),
					vulnerability_discovered_at: z.string(),
				}),
			}),
		}),
	}),
	'programs.listCveRequests': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'programs.getHackerInvitations': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		'page[number]': z.number().int().optional(),
		'page[size]': z.number().int().optional(),
	}),
	'programs.inviteHackers': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.looseObject({
			data: z.looseObject({
				type: z.string(),
				attributes: z.looseObject({
					usernames: z.array(z.string()).optional(),
					email_addresses: z.array(z.string()).optional(),
					message: z.string(),
					context: z.string(),
					bcc_me: z.boolean().optional(),
				}),
			}),
		}),
	}),
	'programs.notifyExternalPlatform': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.looseObject({
			data: z.looseObject({
				type: z.string(),
				attributes: z.looseObject({
					message: z.string(),
					targets: z.array(z.string()),
					integration_id: z.string(),
				}),
			}),
		}),
	}),
	'programs.uploadPolicyAttachments': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({ file: binaryFile }),
	}),
	'programs.updatePolicy': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.looseObject({
			data: z.looseObject({
				type: z.string(),
				attributes: z.looseObject({ policy: z.string() }),
			}),
		}),
	}),
	'programs.getScopeExclusions': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'programs.createScopeExclusion': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.looseObject({
			data: z.looseObject({
				type: z.string(),
				attributes: z.looseObject({
					category: z.string().optional(),
					details: z.string().optional(),
				}),
			}),
		}),
	}),
	'programs.updateScopeExclusion': z.strictObject({
		program_id: z.union([pathId, z.number().int().nonnegative()]),
		id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.looseObject({
			data: z.looseObject({
				type: z.string(),
				attributes: z.looseObject({
					category: z.string().optional(),
					details: z.string().optional(),
				}),
			}),
		}),
	}),
	'programs.getStructuredScopes': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		'page[number]': z.number().int().optional(),
		'page[size]': z.number().int().optional(),
	}),
	'programs.markSwagAsSent': z.strictObject({
		program_id: z.union([pathId, z.number().int().nonnegative()]),
		id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({}).default({}),
	}),
	'programs.sendMessagesToHackers': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.looseObject({
			data: z.looseObject({
				type: z.string(),
				attributes: z.looseObject({
					message: z.string(),
					subject: z.string().optional(),
					reply_to_address: z.string().optional(),
					send_me_copy: z.boolean().optional(),
					recipients: z.string().optional(),
					message_invited_hackers: z.boolean().optional(),
					message_top_hackers: z.boolean().optional(),
					message_participating_hackers: z.boolean().optional(),
					message_bounty_claimed_hackers: z.boolean().optional(),
				}),
			}),
		}),
	}),
	'programs.getIntegrations': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'programs.getWeaknesses': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		'page[number]': z.number().int().optional(),
		'page[size]': z.number().int().optional(),
	}),
	'assets.importCsv': z.strictObject({
		organization_id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({ file: binaryFile }),
	}),
	'assets.getImport': z.strictObject({
		organization_id: z.union([pathId, z.number().int().nonnegative()]),
		asset_import_id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'assets.attachScreenshot': z.strictObject({
		organization_id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({ file: binaryFile, asset_id: z.number().int() }),
	}),
	'assets.listTagCategories': z.strictObject({
		organization_id: z.union([pathId, z.number().int().nonnegative()]),
		'page[number]': z.number().int().optional(),
		'page[size]': z.number().int().optional(),
	}),
	'assets.createTagCategory': z.strictObject({
		organization_id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.looseObject({
			data: z.looseObject({
				type: z.string(),
				attributes: z.looseObject({ name: z.string() }),
			}),
		}),
	}),
	'assets.listTags': z.strictObject({
		organization_id: z.union([pathId, z.number().int().nonnegative()]),
		'page[number]': z.number().int().optional(),
		'page[size]': z.number().int().optional(),
	}),
	'assets.createTag': z.strictObject({
		organization_id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.looseObject({
			data: z.looseObject({
				type: z.string(),
				attributes: z.looseObject({
					category_id: z.number().int(),
					name: z.string(),
				}),
			}),
		}),
	}),
	'assets.listPorts': z.strictObject({
		organization_id: z.union([pathId, z.number().int().nonnegative()]),
		asset_id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'assets.createPort': z.strictObject({
		organization_id: z.union([pathId, z.number().int().nonnegative()]),
		asset_id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.looseObject({
			data: z.looseObject({
				type: z.string(),
				attributes: z.looseObject({
					port: z.number().int(),
					protocol: z.string().optional(),
				}),
			}),
		}),
	}),
	'assets.addToScope': z.strictObject({
		organization_id: z.union([pathId, z.number().int().nonnegative()]),
		asset_id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.looseObject({
			data: z.looseObject({
				type: z.string(),
				attributes: z.looseObject({
					eligible_for_submission: z.boolean(),
					eligible_for_bounty: z.boolean(),
					instruction: z.string().optional(),
					notify_subscribers_on_changes: z.boolean().optional(),
				}),
				relationships: z.looseObject({
					programs: z.looseObject({
						data: z.array(
							z.looseObject({
								id: z.number().int().optional(),
								type: z.string(),
							}),
						),
					}),
				}),
			}),
		}),
	}),
	'assets.updateScope': z.strictObject({
		organization_id: z.union([pathId, z.number().int().nonnegative()]),
		asset_id: z.union([pathId, z.number().int().nonnegative()]),
		id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.looseObject({
			data: z.looseObject({
				type: z.string(),
				attributes: z.looseObject({
					eligible_for_submission: z.boolean().optional(),
					eligible_for_bounty: z.boolean().optional(),
					instruction: z.string().optional(),
					notify_subscribers_of_changes: z.boolean().optional(),
				}),
			}),
		}),
	}),
	'assets.archiveScopes': z.strictObject({
		organization_id: z.union([pathId, z.number().int().nonnegative()]),
		asset_id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.looseObject({
			data: z.array(
				z.looseObject({
					id: z.number().int().optional(),
					type: z.string().optional(),
				}),
			),
		}),
	}),
	'assets.get': z.strictObject({
		organization_id: z.union([pathId, z.number().int().nonnegative()]),
		asset_id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'assets.update': z.strictObject({
		organization_id: z.union([pathId, z.number().int().nonnegative()]),
		asset_id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.looseObject({
			data: z.looseObject({
				type: z.string(),
				attributes: z.looseObject({
					description: z.string().optional(),
					max_severity: z.string().optional(),
					confidentiality_requirement: z.string().optional(),
					integrity_requirement: z.string().optional(),
					availability_requirement: z.string().optional(),
					reference: z.string().optional(),
				}),
				relationships: z
					.looseObject({
						asset_tags: z
							.looseObject({
								data: z.array(
									z.looseObject({ id: z.number().int().optional() }),
								),
							})
							.optional(),
					})
					.optional(),
			}),
		}),
	}),
	'assets.list': z.strictObject({
		organization_id: z.union([pathId, z.number().int().nonnegative()]),
		'filter[asset_tag_ids][]': z.array(z.number().int()).optional(),
		'filter[asset_types][]': z.array(z.string().min(1)).optional(),
		'filter[coverage]': z.string().min(1).optional(),
		'filter[identifier]': z.string().min(1).optional(),
		'filter[state][]': z.array(z.string().min(1)).optional(),
		'filter[archived]': z.boolean().optional(),
		'filter[id__gt]': z.number().int().optional(),
		'filter[created_at__gt]': z.string().min(1).optional(),
		'filter[created_at__lt]': z.string().min(1).optional(),
		'page[number]': z.number().int().optional(),
		'page[size]': z.number().int().optional(),
	}),
	'assets.create': z.strictObject({
		organization_id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.looseObject({
			data: z.looseObject({
				type: z.string(),
				attributes: z.looseObject({
					asset_type: z.string(),
					identifier: z.string(),
					description: z.string().optional(),
					max_severity: z.string().optional(),
					confidentiality_requirement: z.string().optional(),
					integrity_requirement: z.string().optional(),
					availability_requirement: z.string().optional(),
					reference: z.string().optional(),
				}),
				relationships: z
					.looseObject({
						asset_tags: z
							.looseObject({
								data: z.array(
									z.looseObject({ id: z.number().int().optional() }),
								),
							})
							.optional(),
					})
					.optional(),
			}),
		}),
	}),
	'assets.archive': z.strictObject({
		organization_id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.looseObject({
			data: z.array(
				z.looseObject({
					id: z.number().int().optional(),
					type: z.string().optional(),
				}),
			),
		}),
	}),
	'automations.list': z.strictObject({
		organization_id: z.union([pathId, z.number().int().nonnegative()]),
		'page[number]': z.number().int().optional(),
		'page[size]': z.number().int().optional(),
	}),
	'automations.get': z.strictObject({
		organization_id: z.union([pathId, z.number().int().nonnegative()]),
		automation_id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'automations.listRuns': z.strictObject({
		organization_id: z.union([pathId, z.number().int().nonnegative()]),
		automation_id: z.union([pathId, z.number().int().nonnegative()]),
		'filter[status]': z.string().min(1).optional(),
		'page[number]': z.number().int().optional(),
		'page[size]': z.number().int().optional(),
	}),
	'automations.getRun': z.strictObject({
		organization_id: z.union([pathId, z.number().int().nonnegative()]),
		automation_id: z.union([pathId, z.number().int().nonnegative()]),
		run_id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'findings.listWorkboards': z.strictObject({
		organization_id: z.union([pathId, z.number().int().nonnegative()]),
		'page[size]': z.number().int().optional(),
		'page[after]': z.string().min(1).optional(),
	}),
	'findings.createWorkboard': z.strictObject({
		organization_id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.looseObject({
			data: z.looseObject({ attributes: z.looseObject({ name: z.string() }) }),
		}),
	}),
	'findings.getWorkboard': z.strictObject({
		organization_id: z.union([pathId, z.number().int().nonnegative()]),
		id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'findings.updateWorkboard': z.strictObject({
		organization_id: z.union([pathId, z.number().int().nonnegative()]),
		id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.looseObject({
			data: z.looseObject({ attributes: z.looseObject({ name: z.string() }) }),
		}),
	}),
	'findings.deleteWorkboard': z.strictObject({
		organization_id: z.union([pathId, z.number().int().nonnegative()]),
		id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'findings.listViews': z.strictObject({
		organization_id: z.union([pathId, z.number().int().nonnegative()]),
		workboard_id: z.union([pathId, z.number().int().nonnegative()]),
		'page[size]': z.number().int().optional(),
		'page[after]': z.string().min(1).optional(),
	}),
	'findings.createView': z.strictObject({
		organization_id: z.union([pathId, z.number().int().nonnegative()]),
		workboard_id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.looseObject({
			data: z.looseObject({
				attributes: z.looseObject({
					name: z.string(),
					query: z.string().optional(),
					sort: z
						.looseObject({
							field: z.string().optional(),
							direction: z.string().optional(),
						})
						.optional(),
					columns: z.array(z.string()).optional(),
				}),
			}),
		}),
	}),
	'findings.getView': z.strictObject({
		organization_id: z.union([pathId, z.number().int().nonnegative()]),
		workboard_id: z.union([pathId, z.number().int().nonnegative()]),
		id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'findings.updateView': z.strictObject({
		organization_id: z.union([pathId, z.number().int().nonnegative()]),
		workboard_id: z.union([pathId, z.number().int().nonnegative()]),
		id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.looseObject({
			data: z.looseObject({
				attributes: z.looseObject({
					query: z.string().optional(),
					sort: z
						.looseObject({
							field: z.string().optional(),
							direction: z.string().optional(),
						})
						.optional(),
					columns: z.array(z.string()).optional(),
				}),
			}),
		}),
	}),
	'findings.deleteView': z.strictObject({
		organization_id: z.union([pathId, z.number().int().nonnegative()]),
		workboard_id: z.union([pathId, z.number().int().nonnegative()]),
		id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'findings.getViewReports': z.strictObject({
		organization_id: z.union([pathId, z.number().int().nonnegative()]),
		workboard_id: z.union([pathId, z.number().int().nonnegative()]),
		view_id: z.union([pathId, z.number().int().nonnegative()]),
		'page[size]': z.number().int().optional(),
		'page[number]': z.number().int().optional(),
	}),
	'reports.createComment': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.looseObject({
			data: z.looseObject({
				type: z.string(),
				attributes: z.looseObject({
					message: z.string(),
					internal: z.boolean(),
					attachment_ids: z.array(z.number().int()).optional(),
				}),
			}),
		}),
	}),
	'reports.updateAssignee': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.looseObject({
			data: z.looseObject({
				id: z.union([z.number().int(), z.string().regex(/^\d+$/)]).optional(),
				type: z.string(),
				attributes: z
					.looseObject({ message: z.string().optional() })
					.optional(),
			}),
		}),
	}),
	'reports.uploadAttachments': z.strictObject({
		body: z.strictObject({ file: binaryFile }),
	}),
	'reports.awardBounty': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.looseObject({
			data: z.looseObject({
				message: z.string(),
				amount: z.number().nonnegative().optional(),
				bonus_amount: z.number().nonnegative().optional(),
			}),
		}),
	}),
	'reports.markAsIneligibleForBounty': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.looseObject({ data: z.looseObject({ type: z.string() }) }),
	}),
	'reports.listBountySuggestions': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'reports.createBountySuggestion': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.looseObject({
			data: z.looseObject({
				message: z.string(),
				amount: z.number().int().optional(),
				bonus_amount: z.number().int().optional(),
			}),
		}),
	}),
	'reports.closeComments': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.looseObject({ data: z.looseObject({ type: z.string() }) }),
	}),
	'reports.manageCustomFieldValues': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.looseObject({
			data: z.looseObject({
				attributes: z.looseObject({
					custom_field_attribute_id: z.number().int(),
					value: z.string().optional(),
				}),
			}),
		}),
	}),
	'reports.updateCves': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.looseObject({
			data: z.looseObject({
				type: z.string(),
				attributes: z.looseObject({ cve_ids: z.array(z.string()) }),
			}),
		}),
	}),
	'reports.updateDisclosureRequest': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.looseObject({
			data: z.looseObject({
				attributes: z.looseObject({
					substate: z.string(),
					message: z.string().optional(),
				}),
			}),
		}),
	}),
	'reports.cancelDisclosureRequest': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.looseObject({
			data: z.looseObject({
				attributes: z
					.looseObject({ message: z.string().optional() })
					.optional(),
			}),
		}),
	}),
	'reports.updateInboxes': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.looseObject({
			data: z.looseObject({
				organization_inbox_ids: z.array(z.number().int()),
			}),
		}),
	}),
	'reports.addParticipant': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.looseObject({
			data: z.looseObject({
				type: z.string(),
				attributes: z.looseObject({
					email: z.string().optional(),
					username: z.string().optional(),
				}),
			}),
		}),
	}),
	'reports.generatePdf': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		pdf_type: z.string().min(1).optional(),
	}),
	'reports.redactReport': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.looseObject({
			data: z.looseObject({
				type: z.string(),
				attributes: z.looseObject({
					string_to_redact: z.string(),
					include_internal: z.boolean().optional(),
				}),
			}),
		}),
	}),
	'reports.escalateReport': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.looseObject({
			data: z.looseObject({
				attributes: z.looseObject({ integration_id: z.string() }),
			}),
		}),
	}),
	'reports.removeEscalation': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'reports.updateTags': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.looseObject({
			data: z.looseObject({
				type: z.string(),
				attributes: z.looseObject({ report_tags: z.array(z.string()) }),
			}),
		}),
	}),
	'reports.requestRetest': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.looseObject({
			data: z.looseObject({
				type: z.string(),
				attributes: z
					.looseObject({
						message: z.string().optional(),
						retest_award_amount: z.number().optional(),
					})
					.optional(),
			}),
		}),
	}),
	'reports.approveRetest': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.looseObject({
			data: z.looseObject({
				type: z.string(),
				attributes: z
					.looseObject({
						message: z.string().optional(),
						award_amount: z.number().optional(),
					})
					.optional(),
			}),
		}),
	}),
	'reports.rejectRetest': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.looseObject({
			data: z.looseObject({
				type: z.string(),
				attributes: z.looseObject({ message: z.string() }).optional(),
			}),
		}),
	}),
	'reports.cancelRetest': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.looseObject({
			data: z.looseObject({
				type: z.string(),
				attributes: z
					.looseObject({ message: z.string().optional() })
					.optional(),
			}),
		}),
	}),
	'reports.updateSeverity': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.looseObject({
			data: z.looseObject({
				type: z.string(),
				attributes: z.looseObject({
					rating: z.string().optional(),
					attack_vector: z.string().nullish(),
					attack_complexity: z.string().optional(),
					attack_requirements: z.string().optional(),
					privileges_required: z.string().optional(),
					user_interaction: z.string().optional(),
					scope: z.string().nullish(),
					confidentiality: z.string().optional(),
					integrity: z.string().optional(),
					availability: z.string().optional(),
					vulnerable_confidentiality: z.string().optional(),
					vulnerable_integrity: z.string().optional(),
					vulnerable_availability: z.string().optional(),
					subsequent_confidentiality: z.string().optional(),
					subsequent_integrity: z.string().optional(),
					subsequent_availability: z.string().optional(),
					calculation_method: z.string().optional(),
					message: z.string().optional(),
					override_max_severity: z.boolean().optional(),
				}),
			}),
		}),
	}),
	'reports.changeState': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.looseObject({
			data: z.looseObject({
				type: z.string(),
				attributes: z.looseObject({
					message: z.string(),
					state: z.string(),
					original_report_id: z.number().int().optional(),
					attachment_ids: z.array(z.number().int()).optional(),
				}),
			}),
		}),
	}),
	'reports.updateStructuredScope': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.looseObject({
			data: z.looseObject({
				type: z.string(),
				attributes: z.looseObject({ structured_scope_id: z.number().int() }),
			}),
		}),
	}),
	'reports.addSummary': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.looseObject({
			data: z.looseObject({
				type: z.string(),
				attributes: z.looseObject({ content: z.string() }),
			}),
		}),
	}),
	'reports.awardSwag': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.looseObject({ data: z.looseObject({ message: z.string() }) }),
	}),
	'reports.updateTitle': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.looseObject({
			data: z.looseObject({
				type: z.string(),
				attributes: z.looseObject({ title: z.string() }),
			}),
		}),
	}),
	'reports.transferReport': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.looseObject({
			data: z.looseObject({
				type: z.string(),
				attributes: z.looseObject({
					target_team_id: z.number().int(),
					no_notifications: z.boolean().optional(),
				}),
			}),
		}),
	}),
	'reports.updateWeakness': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.looseObject({
			data: z.looseObject({
				type: z.string(),
				attributes: z.looseObject({ weakness_id: z.number().int() }),
			}),
		}),
	}),
	'reports.create': z.strictObject({
		body: z.looseObject({
			data: z.looseObject({
				type: z.string(),
				attributes: z.looseObject({
					team_handle: z.string(),
					title: z.string(),
					vulnerability_information: z.string(),
					impact: z.string(),
					severity_rating: z.string().optional(),
					weakness_id: z.number().int().optional(),
					structured_scope_id: z.number().int().optional(),
					source: z.string(),
					attachment_ids: z.array(z.number().int()).optional(),
				}),
			}),
		}),
	}),
	'reports.updateReference': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.looseObject({
			data: z.looseObject({
				type: z.string(),
				attributes: z.looseObject({
					reference: z.string(),
					message: z.string().optional(),
				}),
			}),
		}),
	}),
	'users.getByUsername': z.strictObject({ username: pathId }),
	'users.getById': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'programs.deleteScopeExclusion': z.strictObject({
		program_id: z.union([pathId, z.number().int().nonnegative()]),
		id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'reports.deleteAttachments': z.strictObject({
		report_id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'assets.deletePort': z.strictObject({
		organization_id: z.union([pathId, z.number().int().nonnegative()]),
		asset_id: z.union([pathId, z.number().int().nonnegative()]),
		id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'assets.getScannerSettings': z.strictObject({
		organization_id: z.union([pathId, z.number().int().nonnegative()]),
		asset_id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'assets.disableScanner': z.strictObject({
		organization_id: z.union([pathId, z.number().int().nonnegative()]),
		asset_id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			data: z.strictObject({
				type: z.literal('asset_scanner_profile'),
				attributes: z.strictObject({ enabled: z.literal(false) }),
			}),
		}),
	}),
	'assets.getReachability': z.strictObject({
		organization_id: z.union([pathId, z.number().int().nonnegative()]),
		asset_id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'automations.create': z.strictObject({
		organization_id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.looseObject({
			data: z.looseObject({
				type: z.string(),
				attributes: z.looseObject({
					title: z.string(),
					code: z.string(),
					template_identifier: z.string(),
					config: z.record(z.string(), z.unknown()).optional(),
					events: z.array(z.string()).optional(),
					enabled: z.boolean().optional(),
					run_once_per_report: z.boolean().optional(),
				}),
			}),
		}),
	}),
	'automations.update': z.strictObject({
		organization_id: z.union([pathId, z.number().int().nonnegative()]),
		automation_id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.looseObject({
			data: z.looseObject({
				type: z.string(),
				attributes: z
					.looseObject({
						title: z.string().optional(),
						code: z.string().optional(),
						config: z.record(z.string(), z.unknown()).optional(),
						events: z.array(z.string()).optional(),
						enabled: z.boolean().optional(),
						run_once_per_report: z.boolean().optional(),
					})
					.optional(),
			}),
		}),
	}),
	'automations.run': z.strictObject({
		organization_id: z.union([pathId, z.number().int().nonnegative()]),
		automation_id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.looseObject({
			data: z.looseObject({
				type: z.string(),
				attributes: z
					.looseObject({ activity_database_id: z.number().int().optional() })
					.optional(),
			}),
		}),
	}),
	'automations.getRunLogs': z.strictObject({
		organization_id: z.union([pathId, z.number().int().nonnegative()]),
		automation_id: z.union([pathId, z.number().int().nonnegative()]),
		run_id: z.union([pathId, z.number().int().nonnegative()]),
	}),
};
export const hackeroneEndpointOutputSchemas = {
	'organizations.list': z.union([page, z.strictObject({})]),
	'organizations.listEligibilitySettings': z.union([page, z.strictObject({})]),
	'organizations.getEligibilitySetting': item,
	'organizations.listInboxes': z.union([page, z.strictObject({})]),
	'organizations.getGroup': item,
	'organizations.listGroups': z.union([page, z.strictObject({})]),
	'organizations.listMembers': z.union([page, z.strictObject({})]),
	'organizations.getMember': item,
	'organizations.listPrograms': z.union([page, z.strictObject({})]),
	'programs.list': z.union([page, z.strictObject({})]),
	'programs.listAllowedReporters': z.union([page, z.strictObject({})]),
	'programs.getBountyTable': item,
	'programs.listCampaigns': z.union([page, z.strictObject({})]),
	'programs.listCommonResponses': z.union([
		z.looseObject({
			data: z.array(
				z.looseObject({
					id: z.string(),
					attributes: z.looseObject({ title: z.string().nullish() }),
				}),
			),
		}),
		z.strictObject({}),
	]),
	'programs.listMembers': z.union([page, z.strictObject({})]),
	'programs.listReporters': z.union([page, z.strictObject({})]),
	'programs.listSwag': z.union([page, z.strictObject({})]),
	'programs.listThanks': z.union([page, z.strictObject({})]),
	'programs.listTriageReviews': z.union([page, z.strictObject({})]),
	'programs.get': item,
	'reports.list': z.union([page, z.strictObject({})]),
	'reports.get': item,
	'activities.get': resultItem,
	'activities.query': z.union([resultPage, z.strictObject({})]),
	'analytics.get': z.array(entity),
	'email.send': resultItem,
	'organizations.getAuditLog': resultPage,
	'organizations.getPendingInvitations': resultPage,
	'organizations.invite': resultItem,
	'organizations.updateGroup': resultItem,
	'organizations.createGroup': resultItem,
	'organizations.removeMember': resultItem,
	'organizations.updateMember': resultItem,
	'programs.getAllowedReporterActivities': resultPage,
	'programs.getAllowedReporterUsernameHistory': resultItem,
	'programs.getAllowedReportersHistory': resultPage,
	'programs.getAuditLog': resultItem,
	'programs.getBalance': resultItem,
	'programs.getPaymentTransactions': z.looseObject({ id: z.unknown() }),
	'programs.awardBounty': resultItem,
	'programs.createCampaign': resource,
	'programs.getCampaign': resource,
	'programs.updateCampaign': resource,
	'programs.launchCampaign': resource,
	'programs.endCampaignPrematurely': resource,
	'programs.createCveRequest': resource,
	'programs.listCveRequests': z.union([resource, z.strictObject({})]),
	'programs.getHackerInvitations': resultPage,
	'programs.inviteHackers': resultItem,
	'programs.notifyExternalPlatform': resultItem,
	'programs.uploadPolicyAttachments': resource,
	'programs.updatePolicy': resultItem,
	'programs.getScopeExclusions': resultPage,
	'programs.createScopeExclusion': resultItem,
	'programs.updateScopeExclusion': resultItem,
	'programs.getStructuredScopes': resultPage,
	'programs.markSwagAsSent': resultItem,
	'programs.sendMessagesToHackers': resource,
	'programs.getIntegrations': resultPage,
	'programs.getWeaknesses': resultPage,
	'assets.importCsv': resultItem,
	'assets.getImport': resultItem,
	'assets.attachScreenshot': resource,
	'assets.listTagCategories': z.union([resultPage, z.strictObject({})]),
	'assets.createTagCategory': resource,
	'assets.listTags': z.union([resultPage, z.strictObject({})]),
	'assets.createTag': resultItem,
	'assets.listPorts': z.union([resultPage, z.strictObject({})]),
	'assets.createPort': resultItem,
	'assets.addToScope': resultPage,
	'assets.updateScope': resultItem,
	'assets.archiveScopes': resultPage,
	'assets.get': resultItem,
	'assets.update': resource,
	'assets.list': z.union([resultPage, z.strictObject({})]),
	'assets.create': resource,
	'assets.archive': resultPage,
	'automations.list': z.union([resultPage, z.strictObject({})]),
	'automations.get': resultItem,
	'automations.listRuns': z.union([resultPage, z.strictObject({})]),
	'automations.getRun': resultItem,
	'findings.listWorkboards': z.union([resultPage, z.strictObject({})]),
	'findings.createWorkboard': resultItem,
	'findings.getWorkboard': resultItem,
	'findings.updateWorkboard': resultItem,
	'findings.deleteWorkboard': resultItem,
	'findings.listViews': z.union([resultPage, z.strictObject({})]),
	'findings.createView': resultItem,
	'findings.getView': resultItem,
	'findings.updateView': resultItem,
	'findings.deleteView': resultItem,
	'findings.getViewReports': resultPage,
	'reports.createComment': resultItem,
	'reports.updateAssignee': resource,
	'reports.uploadAttachments': resource,
	'reports.awardBounty': resource,
	'reports.markAsIneligibleForBounty': resource,
	'reports.listBountySuggestions': z.union([resource, z.strictObject({})]),
	'reports.createBountySuggestion': resource,
	'reports.closeComments': resource,
	'reports.manageCustomFieldValues': resource,
	'reports.updateCves': resource,
	'reports.updateDisclosureRequest': resource,
	'reports.cancelDisclosureRequest': resource,
	'reports.updateInboxes': resource,
	'reports.addParticipant': resource,
	'reports.generatePdf': download,
	'reports.redactReport': resource,
	'reports.escalateReport': resultItem,
	'reports.removeEscalation': resultItem,
	'reports.updateTags': resource,
	'reports.requestRetest': resource,
	'reports.approveRetest': resource,
	'reports.rejectRetest': resource,
	'reports.cancelRetest': resource,
	'reports.updateSeverity': resource,
	'reports.changeState': resource,
	'reports.updateStructuredScope': resource,
	'reports.addSummary': resource,
	'reports.awardSwag': resource,
	'reports.updateTitle': resultItem,
	'reports.transferReport': z.looseObject({ was_successful: z.unknown() }),
	'reports.updateWeakness': resource,
	'reports.create': resource,
	'reports.updateReference': z.looseObject({ relationships: z.unknown() }),
	'users.getByUsername': z.looseObject({ id: z.unknown() }),
	'users.getById': z.looseObject({ id: z.unknown() }),
	'programs.deleteScopeExclusion': z.null(),
	'reports.deleteAttachments': z.null(),
	'assets.deletePort': z.null(),
	'assets.getScannerSettings': resultItem,
	'assets.disableScanner': resultItem,
	'assets.getReachability': resultItem,
	'automations.create': resultItem,
	'automations.update': resultItem,
	'automations.run': resultItem,
	'automations.getRunLogs': resultItem,
};
