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
const binaryFile = z.strictObject({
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
const download = z.object({
	contentBase64: z.string().min(1),
	contentType: z.string(),
});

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
		'filter[custom_fields][]': z
			.array(z.strictObject({ id__eq: z.string(), value__eq: z.string() }))
			.optional(),
		sort: z.string().min(1).optional(),
		'page[number]': z.number().int().optional(),
		'page[size]': z.number().int().optional(),
	}),
	'reports.get': z.strictObject({ id: pathId }),
	'activities.getActivity': z.strictObject({ id: pathId }),
	'activities.queryActivities': z.strictObject({
		handle: z.string().min(1),
		report_id: z.number().int().optional(),
		updated_at_after: z.string().min(1).optional(),
		'filter[type][]': z.array(z.string().min(1)).optional(),
		sort: z.string().min(1).optional(),
		order: z.string().min(1).optional(),
		'page[number]': z.number().int().optional(),
		'page[size]': z.number().int().optional(),
	}),
	'analytics.getAnalyticsData': z.strictObject({
		key: z.string().min(1),
		interval: z.string().min(1),
		start_at: z.string().min(1),
		end_at: z.string().min(1),
		team_id: z.string().min(1).optional(),
		organization_id: z.string().min(1),
	}),
	'email.sendEmail': z.strictObject({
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
		id: pathId,
		'page[number]': z.number().int().optional(),
		'page[size]': z.number().int().optional(),
	}),
	'organizations.getPendingInvitations': z.strictObject({
		organization_id: pathId,
		'page[number]': z.number().int().optional(),
		'page[size]': z.number().int().optional(),
	}),
	'organizations.createAnInvitation': z.strictObject({
		organization_id: pathId,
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
		organization_id: pathId,
		id: pathId,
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
	'organizations.createGroup': z.strictObject({
		organization_id: pathId,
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
		organization_id: pathId,
		id: pathId,
	}),
	'organizations.updateMember': z.strictObject({
		organization_id: pathId,
		id: pathId,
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
	'programs.getAllowedReporterActivities': z.strictObject({
		id: pathId,
		allowed_reporter_id: pathId,
		'page[number]': z.number().int().optional(),
		'page[size]': z.number().int().optional(),
	}),
	'programs.getAllowedReporterUsernameHistory': z.strictObject({
		id: pathId,
		allowed_reporter_id: pathId,
	}),
	'programs.getAllowedReportersHistory': z.strictObject({
		id: pathId,
		'page[number]': z.number().int().optional(),
		'page[size]': z.number().int().optional(),
		sort: z.string().min(1).optional(),
		order: z.string().min(1).optional(),
	}),
	'programs.getAuditLog': z.strictObject({
		id: pathId,
		'page[number]': z.number().int().optional(),
		'page[size]': z.number().int().optional(),
	}),
	'programs.getYourProgramsBalance': z.strictObject({ id: pathId }),
	'programs.getPaymentTransactions': z.strictObject({
		id: pathId,
		month: z.number().int().optional(),
		year: z.number().int().optional(),
		'page[number]': z.number().int().optional(),
		'page[size]': z.number().int().optional(),
	}),
	'programs.awardBounty': z.strictObject({
		id: pathId,
		body: z.looseObject({
			data: z.looseObject({
				type: z.string(),
				attributes: z.looseObject({
					recipient: z.string().optional(),
					recipient_id: z.string().optional(),
					amount: z.number().int(),
					reference: z.string(),
					title: z.string(),
					currency: z.string(),
					severity_rating: z.string().optional(),
				}),
			}),
		}),
	}),
	'programs.createCampaign': z.strictObject({
		id: pathId,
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
					bounty_pool_limit: z.number().int().optional(),
					start_date: z.string(),
					end_date: z.string(),
					structured_scope_ids: z.array(z.number().int()).optional(),
					bounty_table_row_id: z.number().int().optional(),
				}),
			}),
		}),
	}),
	'programs.getCampaign': z.strictObject({ program_id: pathId, id: pathId }),
	'programs.updateCampaign': z.strictObject({
		program_id: pathId,
		id: pathId,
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
					bounty_table_row_id: z.number().int().optional(),
				}),
			}),
		}),
	}),
	'programs.launchCampaign': z.strictObject({ program_id: pathId, id: pathId }),
	'programs.endCampaignPrematurely': z.strictObject({
		program_id: pathId,
		id: pathId,
	}),
	'programs.createACveRequest': z.strictObject({
		id: pathId,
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
	'programs.getAllCveRequests': z.strictObject({ id: pathId }),
	'programs.getHackerInvitations': z.strictObject({
		id: pathId,
		'page[number]': z.number().int().optional(),
		'page[size]': z.number().int().optional(),
	}),
	'programs.inviteHackersToProgram': z.strictObject({
		id: pathId,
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
		id: pathId,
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
		id: pathId,
		body: z.strictObject({ file: binaryFile }),
	}),
	'programs.updatePolicy': z.strictObject({
		id: pathId,
		body: z.looseObject({
			data: z.looseObject({
				type: z.string(),
				attributes: z.looseObject({ policy: z.string() }),
			}),
		}),
	}),
	'programs.getScopeExclusions': z.strictObject({ id: pathId }),
	'programs.createScopeExclusion': z.strictObject({
		id: pathId,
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
		program_id: pathId,
		id: pathId,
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
		id: pathId,
		'page[number]': z.number().int().optional(),
		'page[size]': z.number().int().optional(),
	}),
	'programs.markSwagAsSent': z.strictObject({
		program_id: pathId,
		id: pathId,
		body: z.record(z.string(), z.unknown()),
	}),
	'programs.sendMessagesToHackers': z.strictObject({
		id: pathId,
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
	'programs.getIntegrations': z.strictObject({ id: pathId }),
	'programs.getWeaknesses': z.strictObject({
		id: pathId,
		'page[number]': z.number().int().optional(),
		'page[size]': z.number().int().optional(),
	}),
	'assets.importAssetsWithCsvFile': z.strictObject({
		organization_id: pathId,
		body: z.strictObject({ file: binaryFile }),
	}),
	'assets.retrieveAnAssetsImport': z.strictObject({
		organization_id: pathId,
		asset_import_id: pathId,
	}),
	'assets.attachScreenshotToAsset': z.strictObject({
		organization_id: pathId,
		body: z.strictObject({ file: binaryFile, asset_id: z.number().int() }),
	}),
	'assets.getAllAssetTagCategories': z.strictObject({
		organization_id: pathId,
		'page[number]': z.number().int().optional(),
		'page[size]': z.number().int().optional(),
	}),
	'assets.createAssetTagCategory': z.strictObject({
		organization_id: pathId,
		body: z.looseObject({
			data: z.looseObject({
				type: z.string(),
				attributes: z.looseObject({ name: z.string() }),
			}),
		}),
	}),
	'assets.getAllAssetTags': z.strictObject({
		organization_id: pathId,
		'page[number]': z.number().int().optional(),
		'page[size]': z.number().int().optional(),
	}),
	'assets.createAssetTag': z.strictObject({
		organization_id: pathId,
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
	'assets.listAssetPorts': z.strictObject({
		organization_id: pathId,
		asset_id: pathId,
	}),
	'assets.createAssetPort': z.strictObject({
		organization_id: pathId,
		asset_id: pathId,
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
	'assets.addAssetToScope': z.strictObject({
		organization_id: pathId,
		asset_id: pathId,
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
	'assets.updateAssetScope': z.strictObject({
		organization_id: pathId,
		asset_id: pathId,
		id: pathId,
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
	'assets.archiveAssetScopes': z.strictObject({
		organization_id: pathId,
		asset_id: pathId,
		body: z.looseObject({
			data: z.array(
				z.looseObject({
					id: z.number().int().optional(),
					type: z.string().optional(),
				}),
			),
		}),
	}),
	'assets.getAsset': z.strictObject({
		organization_id: pathId,
		asset_id: pathId,
	}),
	'assets.updateAsset': z.strictObject({
		organization_id: pathId,
		asset_id: pathId,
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
	'assets.getAllAssets': z.strictObject({
		organization_id: pathId,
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
	'assets.createAsset': z.strictObject({
		organization_id: pathId,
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
	'assets.archiveAssets': z.strictObject({
		organization_id: pathId,
		body: z.looseObject({
			data: z.array(
				z.looseObject({
					id: z.number().int().optional(),
					type: z.string().optional(),
				}),
			),
		}),
	}),
	'automations.getAllAutomations': z.strictObject({
		organization_id: pathId,
		'page[number]': z.number().int().optional(),
		'page[size]': z.number().int().optional(),
	}),
	'automations.getAutomation': z.strictObject({
		organization_id: pathId,
		automation_id: pathId,
	}),
	'automations.getAllAutomationRuns': z.strictObject({
		organization_id: pathId,
		automation_id: pathId,
		'filter[status]': z.string().min(1).optional(),
		'page[number]': z.number().int().optional(),
		'page[size]': z.number().int().optional(),
	}),
	'automations.getAutomationRun': z.strictObject({
		organization_id: pathId,
		automation_id: pathId,
		run_id: pathId,
	}),
	'findings.getAllWorkboards': z.strictObject({
		organization_id: pathId,
		'page[size]': z.number().int().optional(),
		'page[after]': z.string().min(1).optional(),
	}),
	'findings.createWorkboard': z.strictObject({
		organization_id: pathId,
		body: z.looseObject({
			data: z.looseObject({ attributes: z.looseObject({ name: z.string() }) }),
		}),
	}),
	'findings.getWorkboard': z.strictObject({
		organization_id: pathId,
		id: pathId,
	}),
	'findings.updateWorkboard': z.strictObject({
		organization_id: pathId,
		id: pathId,
		body: z.looseObject({
			data: z.looseObject({ attributes: z.looseObject({ name: z.string() }) }),
		}),
	}),
	'findings.deleteWorkboard': z.strictObject({
		organization_id: pathId,
		id: pathId,
	}),
	'findings.getAllViews': z.strictObject({
		organization_id: pathId,
		workboard_id: pathId,
		'page[size]': z.number().int().optional(),
		'page[after]': z.string().min(1).optional(),
	}),
	'findings.createView': z.strictObject({
		organization_id: pathId,
		workboard_id: pathId,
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
		organization_id: pathId,
		workboard_id: pathId,
		id: pathId,
	}),
	'findings.updateView': z.strictObject({
		organization_id: pathId,
		workboard_id: pathId,
		id: pathId,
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
		organization_id: pathId,
		workboard_id: pathId,
		id: pathId,
	}),
	'findings.getViewReports': z.strictObject({
		organization_id: pathId,
		workboard_id: pathId,
		view_id: pathId,
		'page[size]': z.number().int().optional(),
		'page[number]': z.number().int().optional(),
	}),
	'reports.createComment': z.strictObject({
		id: pathId,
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
		id: pathId,
		body: z.looseObject({
			data: z.looseObject({
				id: z.number().int().optional(),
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
		id: pathId,
		body: z.looseObject({
			data: z.looseObject({
				message: z.string(),
				amount: z.number().int().optional(),
				bonus_amount: z.number().int().optional(),
			}),
		}),
	}),
	'reports.markAsIneligibleForBounty': z.strictObject({
		id: pathId,
		body: z.looseObject({ data: z.looseObject({ type: z.string() }) }),
	}),
	'reports.listBountySuggestions': z.strictObject({ id: pathId }),
	'reports.createBountySuggestion': z.strictObject({
		id: pathId,
		body: z.looseObject({
			data: z.looseObject({
				message: z.string(),
				amount: z.number().int().optional(),
				bonus_amount: z.number().int().optional(),
			}),
		}),
	}),
	'reports.closeComments': z.strictObject({
		id: pathId,
		body: z.looseObject({ data: z.looseObject({ type: z.string() }) }),
	}),
	'reports.manageCustomFieldValues': z.strictObject({
		id: pathId,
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
		id: pathId,
		body: z.looseObject({
			data: z.looseObject({
				type: z.string(),
				attributes: z.looseObject({ cve_ids: z.array(z.string()) }),
			}),
		}),
	}),
	'reports.updateDisclosureRequest': z.strictObject({
		id: pathId,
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
		id: pathId,
		body: z.looseObject({
			data: z.looseObject({
				attributes: z
					.looseObject({ message: z.string().optional() })
					.optional(),
			}),
		}),
	}),
	'reports.updateInboxes': z.strictObject({
		id: pathId,
		body: z.looseObject({
			data: z.looseObject({
				organization_inbox_ids: z.array(z.number().int()),
			}),
		}),
	}),
	'reports.addParticipant': z.strictObject({
		id: pathId,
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
		id: pathId,
		pdf_type: z.string().min(1).optional(),
	}),
	'reports.redactReport': z.strictObject({
		id: pathId,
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
		id: pathId,
		body: z.looseObject({
			data: z.looseObject({
				attributes: z.looseObject({ integration_id: z.string() }),
			}),
		}),
	}),
	'reports.removeEscalation': z.strictObject({ id: pathId }),
	'reports.updateReportTags': z.strictObject({
		id: pathId,
		body: z.looseObject({
			data: z.looseObject({
				type: z.string(),
				attributes: z.looseObject({ report_tags: z.array(z.string()) }),
			}),
		}),
	}),
	'reports.requestRetest': z.strictObject({
		id: pathId,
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
		id: pathId,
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
		id: pathId,
		body: z.looseObject({
			data: z.looseObject({
				type: z.string(),
				attributes: z.looseObject({ message: z.string() }).optional(),
			}),
		}),
	}),
	'reports.cancelRetest': z.strictObject({
		id: pathId,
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
		id: pathId,
		body: z.looseObject({
			data: z.looseObject({
				type: z.string(),
				attributes: z.looseObject({
					rating: z.string().optional(),
					attack_vector: z.string().optional(),
					attack_complexity: z.string().optional(),
					attack_requirements: z.string().optional(),
					privileges_required: z.string().optional(),
					user_interaction: z.string().optional(),
					scope: z.string().optional(),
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
		id: pathId,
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
		id: pathId,
		body: z.looseObject({
			data: z.looseObject({
				type: z.string(),
				attributes: z.looseObject({ structured_scope_id: z.number().int() }),
			}),
		}),
	}),
	'reports.addSummary': z.strictObject({
		id: pathId,
		body: z.looseObject({
			data: z.looseObject({
				type: z.string(),
				attributes: z.looseObject({ content: z.string() }),
			}),
		}),
	}),
	'reports.awardSwag': z.strictObject({
		id: pathId,
		body: z.looseObject({ data: z.looseObject({ message: z.string() }) }),
	}),
	'reports.updateTitle': z.strictObject({
		id: pathId,
		body: z.looseObject({
			data: z.looseObject({
				type: z.string(),
				attributes: z.looseObject({ title: z.string() }),
			}),
		}),
	}),
	'reports.transferReport': z.strictObject({
		id: pathId,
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
		id: pathId,
		body: z.looseObject({
			data: z.looseObject({
				type: z.string(),
				attributes: z.looseObject({ weakness_id: z.number().int() }),
			}),
		}),
	}),
	'reports.createReport': z.strictObject({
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
		id: pathId,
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
	'users.getUser': z.strictObject({ username: pathId }),
	'users.getUserById': z.strictObject({ id: pathId }),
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
	'activities.getActivity': resultItem,
	'activities.queryActivities': resultPage,
	'analytics.getAnalyticsData': z.array(entity),
	'email.sendEmail': resultItem,
	'organizations.getAuditLog': resultPage,
	'organizations.getPendingInvitations': resultPage,
	'organizations.createAnInvitation': resultItem,
	'organizations.updateGroup': resultItem,
	'organizations.createGroup': resultItem,
	'organizations.removeMember': resultItem,
	'organizations.updateMember': resultItem,
	'programs.getAllowedReporterActivities': resultPage,
	'programs.getAllowedReporterUsernameHistory': resultItem,
	'programs.getAllowedReportersHistory': resultPage,
	'programs.getAuditLog': resultItem,
	'programs.getYourProgramsBalance': resultItem,
	'programs.getPaymentTransactions': z.looseObject({ id: z.unknown() }),
	'programs.awardBounty': resultItem,
	'programs.createCampaign': resource,
	'programs.getCampaign': resource,
	'programs.updateCampaign': resource,
	'programs.launchCampaign': resource,
	'programs.endCampaignPrematurely': resource,
	'programs.createACveRequest': resource,
	'programs.getAllCveRequests': resource,
	'programs.getHackerInvitations': resultPage,
	'programs.inviteHackersToProgram': resultItem,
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
	'assets.importAssetsWithCsvFile': resultItem,
	'assets.retrieveAnAssetsImport': resultItem,
	'assets.attachScreenshotToAsset': resource,
	'assets.getAllAssetTagCategories': resultPage,
	'assets.createAssetTagCategory': resource,
	'assets.getAllAssetTags': resultPage,
	'assets.createAssetTag': resultItem,
	'assets.listAssetPorts': resultPage,
	'assets.createAssetPort': resultItem,
	'assets.addAssetToScope': resultPage,
	'assets.updateAssetScope': resultItem,
	'assets.archiveAssetScopes': resultPage,
	'assets.getAsset': resultItem,
	'assets.updateAsset': resource,
	'assets.getAllAssets': resultPage,
	'assets.createAsset': resource,
	'assets.archiveAssets': resultPage,
	'automations.getAllAutomations': resultPage,
	'automations.getAutomation': resultItem,
	'automations.getAllAutomationRuns': resultPage,
	'automations.getAutomationRun': resultItem,
	'findings.getAllWorkboards': resultPage,
	'findings.createWorkboard': resultItem,
	'findings.getWorkboard': resultItem,
	'findings.updateWorkboard': resultItem,
	'findings.deleteWorkboard': resultItem,
	'findings.getAllViews': resultPage,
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
	'reports.listBountySuggestions': resource,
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
	'reports.updateReportTags': resource,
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
	'reports.createReport': resource,
	'reports.updateReference': z.looseObject({ relationships: z.unknown() }),
	'users.getUser': z.looseObject({ id: z.unknown() }),
	'users.getUserById': z.looseObject({ id: z.unknown() }),
};
