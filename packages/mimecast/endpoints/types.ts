// Contracts from https://developer.services.mimecast.com/api-overview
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
const pagination = z.strictObject({
	pageSize: z.number().int().positive().optional(),
	pageToken: z.string().min(1).optional(),
});
const meta = z.strictObject({ pagination });
const responseMeta = z.looseObject({
	pagination: z
		.looseObject({ next: z.string().nullish(), previous: z.string().nullish() })
		.nullish(),
});

export const mimecastEndpointInputSchemas = {
	'account.getAccount': z.strictObject({}),
	'account.getDashboardNotifications': z.strictObject({
		body: z.strictObject({
			data: z
				.array(z.strictObject({ accountCode: z.string().min(1) }))
				.length(1),
			meta: meta.optional(),
		}),
	}),
	'audit.getAuditEvents': z.strictObject({
		body: z.strictObject({
			data: z
				.array(
					z.strictObject({
						categories: z.array(z.unknown()).optional(),
						endDateTime: z.string().min(1),
						query: z.string().min(1).optional(),
						startDateTime: z.string().min(1),
					}),
				)
				.length(1),
			meta: meta.optional(),
		}),
	}),
	'audit.getCategories': z.strictObject({}),
	'gateway.getHeldReleaseLogs': z.strictObject({
		body: z.strictObject({
			data: z
				.array(
					z.strictObject({
						end: z.string().min(1).optional(),
						filterBy: z
							.array(
								z.strictObject({
									fieldName: z.string().min(1).optional(),
									value: z.string().min(1).optional(),
								}),
							)
							.optional(),
						searchBy: z
							.strictObject({
								fieldName: z.string().min(1).optional(),
								value: z.string().min(1).optional(),
							})
							.optional(),
						start: z.string().min(1).optional(),
					}),
				)
				.length(1),
			meta: meta.optional(),
		}),
	}),
	'gateway.getRejections': z.strictObject({
		body: z.strictObject({
			data: z
				.array(
					z.strictObject({
						admin: z.boolean().optional(),
						end: z.string().min(1).optional(),
						mailbox: z.string().min(1).optional(),
						searchBy: z
							.strictObject({
								fieldName: z.string().min(1).optional(),
								value: z.string().min(1).optional(),
							})
							.optional(),
						start: z.string().min(1).optional(),
					}),
				)
				.length(1),
			meta: meta.optional(),
		}),
	}),
	'domain.getInternalDomain': z.strictObject({
		body: z.strictObject({
			data: z.array(z.strictObject({ domain: z.string().min(1) })).length(1),
			meta: meta.optional(),
		}),
	}),
	'domain.getPendingDomain': z.strictObject({
		body: z.strictObject({
			data: z.array(z.strictObject({ domain: z.string().min(1) })).length(1),
			meta: meta.optional(),
		}),
	}),
	'domain.getProvisionStatus': z.strictObject({
		body: z.strictObject({
			data: z.array(z.strictObject({ domain: z.string().min(1) })).length(1),
			meta: meta.optional(),
		}),
	}),
	'directory.findGroups': z.strictObject({
		body: z.strictObject({
			data: z
				.array(
					z.strictObject({
						query: z.string().min(1).optional(),
						source: z.enum(['ldap', 'cloud']).optional(),
					}),
				)
				.length(1),
			meta: meta.optional(),
		}),
	}),
	'directory.getGroupMembers': z.strictObject({
		body: z.strictObject({
			data: z.array(z.strictObject({ id: z.string().min(1) })).length(1),
			meta: meta.optional(),
		}),
	}),
	'user.findDelegateUsers': z.strictObject({
		body: z.strictObject({
			data: z
				.array(z.strictObject({ primaryAddress: z.string().min(1) }))
				.length(1),
			meta: meta.optional(),
		}),
	}),
	'user.getAliases': z.strictObject({
		body: z.strictObject({
			data: z
				.array(z.strictObject({ emailAddress: z.string().min(1) }))
				.length(1),
			meta: meta.optional(),
		}),
	}),
	'user.getImportStatus': z.strictObject({}),
	'user.getInternalUsers': z.strictObject({
		body: z.strictObject({
			data: z
				.array(z.strictObject({ domain: z.string().min(1).optional() }))
				.length(1),
			meta: meta.optional(),
		}),
	}),
	'company.getPerformanceDetails': z.strictObject({
		body: z.strictObject({
			data: z
				.array(
					z.strictObject({
						attributeIds: z.array(z.unknown()).optional(),
						filterBy: z
							.array(
								z.strictObject({
									fieldName: z.string().min(1).optional(),
									value: z.string().min(1).optional(),
								}),
							)
							.optional(),
						includeUserDetails: z.boolean().optional(),
						searchBy: z
							.array(
								z.strictObject({
									attributeId: z.string().min(1).optional(),
									fieldName: z.string().min(1).optional(),
									value: z.record(z.string(), z.unknown()).optional(),
								}),
							)
							.optional(),
					}),
				)
				.length(1),
			meta: meta.optional(),
		}),
	}),
	'company.getPerformanceSummary': z.strictObject({}),
	'company.getSafeScoreDetails': z.strictObject({
		body: z.strictObject({
			data: z
				.array(
					z.strictObject({
						attributeIds: z.array(z.unknown()).optional(),
						filterBy: z
							.array(
								z.strictObject({
									fieldName: z.string().min(1).optional(),
									value: z.string().min(1).optional(),
								}),
							)
							.optional(),
						searchBy: z
							.array(
								z.strictObject({
									attributeId: z.string().min(1).optional(),
									fieldName: z.string().min(1).optional(),
									value: z.record(z.string(), z.unknown()).optional(),
								}),
							)
							.optional(),
					}),
				)
				.length(1),
			meta: meta.optional(),
		}),
	}),
	'company.getSafeScoreSummary': z.strictObject({}),
	'campaign.getCampaign': z.strictObject({
		body: z.strictObject({
			data: z.array(z.strictObject({ id: z.string().min(1) })).length(1),
			meta: meta.optional(),
		}),
	}),
	'queue.getQueue': z.strictObject({}),
	'user.getTrainingDetails': z.strictObject({}),
	'email.getEmailQueues': z.strictObject({
		body: z.strictObject({
			data: z
				.array(
					z.strictObject({ end: z.string().min(1), start: z.string().min(1) }),
				)
				.length(1),
			meta: meta.optional(),
		}),
	}),
	'gateway.getHoldSummaryList': z.strictObject({}),
	'byoThreatIntelligence.getBatches': z.strictObject({
		body: z.strictObject({
			data: z
				.array(
					z.strictObject({
						order: z.enum(['asc', 'desc']).optional(),
						sortBy: z.enum(['CREATE_TIME']).optional(),
					}),
				)
				.length(1),
			meta: meta.optional(),
		}),
	}),
	'byoThreatIntelligence.getQuota': z.strictObject({}),
	'remediation.findIncidents': z.strictObject({
		body: z.strictObject({
			data: z
				.array(
					z.strictObject({
						end: z.string().min(1).optional(),
						filterBy: z
							.array(
								z.strictObject({
									fieldName: z.string().min(1).optional(),
									value: z.string().min(1).optional(),
								}),
							)
							.optional(),
						searchBy: z
							.strictObject({
								fieldName: z.string().min(1).optional(),
								value: z.string().min(1).optional(),
							})
							.optional(),
						start: z.string().min(1).optional(),
					}),
				)
				.length(1),
			meta: meta.optional(),
		}),
	}),
	'remediation.getIncident': z.strictObject({
		body: z.strictObject({
			data: z.array(z.strictObject({ id: z.string().min(1) })).length(1),
			meta: meta.optional(),
		}),
	}),
};
export const mimecastEndpointOutputSchemas = {
	'account.getAccount': z.looseObject({
		data: z.array(
			z.looseObject({
				accountCode: z.string().optional().nullable(),
				accountName: z.string().optional().nullable(),
				adminEmail: z.string().optional().nullable(),
				adminSessionTimeout: numeric.optional().nullable(),
				archive: z.boolean().optional().nullable(),
				automatedSegmentPurge: z.boolean().optional().nullable(),
				contactEmail: z.string().optional().nullable(),
				contactName: z.string().optional().nullable(),
				contentAdministratorDefaultView: z.string().optional().nullable(),
				cybergraphV2Enabled: z.boolean().optional().nullable(),
				databaseCode: z.string().optional().nullable(),
				domain: z.string().optional().nullable(),
				exgestAllowExtraction: z.boolean().optional().nullable(),
				exgestAllowQuery: z.boolean().optional().nullable(),
				exportApi: z.boolean().optional().nullable(),
				expressAccount: z.boolean().optional().nullable(),
				gateway: z.boolean().optional().nullable(),
				mailPlatform: z.string().optional().nullable(),
				maxRetention: numeric.optional().nullable(),
				maxRetentionConfirmed: z.boolean().optional().nullable(),
				mimecastId: z.string().optional().nullable(),
				minRetentionEnabled: z.boolean().optional().nullable(),
				packages: z.array(z.unknown()).optional().nullable(),
				passphrase: z.string().optional().nullable(),
				policyInheritance: z.boolean().optional().nullable(),
				region: z.string().optional().nullable(),
				searchReason: z.boolean().optional().nullable(),
				supportCode: z.string().optional().nullable(),
				telephone: z.string().optional().nullable(),
				type: z.string().optional().nullable(),
				userCount: numeric.optional().nullable(),
			}),
		),
		fail: z.array(z.never()).max(0),
		meta: responseMeta.nullish(),
	}),
	'account.getDashboardNotifications': z.looseObject({
		data: z.array(
			z.looseObject({
				notifications: z
					.array(z.record(z.string(), z.unknown()))
					.optional()
					.nullable(),
			}),
		),
		fail: z.array(z.never()).max(0),
		meta: responseMeta.nullish(),
	}),
	'audit.getAuditEvents': z.looseObject({
		data: z.array(
			z.looseObject({
				auditType: z.string().optional().nullable(),
				category: z.string().optional().nullable(),
				eventInfo: z.string().optional().nullable(),
				eventTime: z.string().optional().nullable(),
				id: z.string().optional().nullable(),
			}),
		),
		fail: z.array(z.never()).max(0),
		meta: responseMeta.nullish(),
	}),
	'audit.getCategories': z.looseObject({
		data: z.array(
			z.looseObject({
				categories: z
					.array(z.record(z.string(), z.unknown()))
					.optional()
					.nullable(),
			}),
		),
		fail: z.array(z.never()).max(0),
		meta: responseMeta.nullish(),
	}),
	'gateway.getHeldReleaseLogs': z.looseObject({
		data: z.array(
			z.looseObject({
				heldReleaseLogs: z
					.array(z.record(z.string(), z.unknown()))
					.optional()
					.nullable(),
			}),
		),
		fail: z.array(z.never()).max(0),
		meta: responseMeta.nullish(),
	}),
	'gateway.getRejections': z.looseObject({
		data: z.array(
			z.looseObject({
				rejections: z
					.array(z.record(z.string(), z.unknown()))
					.optional()
					.nullable(),
			}),
		),
		fail: z.array(z.never()).max(0),
		meta: responseMeta.nullish(),
	}),
	'domain.getInternalDomain': z.looseObject({
		data: z.array(
			z.looseObject({
				domain: z.string().optional().nullable(),
				id: z.string().optional().nullable(),
				inboundType: z.string().optional().nullable(),
				local: z.boolean().optional().nullable(),
				sendOnly: z.boolean().optional().nullable(),
			}),
		),
		fail: z.array(z.never()).max(0),
		meta: responseMeta.nullish(),
	}),
	'domain.getPendingDomain': z.looseObject({
		data: z.array(
			z.looseObject({
				created: z.string().optional().nullable(),
				domain: z.string().optional().nullable(),
				expiry: z.string().optional().nullable(),
				id: z.string().optional().nullable(),
			}),
		),
		fail: z.array(z.never()).max(0),
		meta: responseMeta.nullish(),
	}),
	'domain.getProvisionStatus': z.looseObject({
		data: z.array(
			z.looseObject({
				domain: z.string().optional().nullable(),
				managed: z.boolean().optional().nullable(),
				provisioned: z.boolean().optional().nullable(),
			}),
		),
		fail: z.array(z.never()).max(0),
		meta: responseMeta.nullish(),
	}),
	'directory.findGroups': z.looseObject({
		data: z.array(
			z.looseObject({
				folders: z
					.array(z.record(z.string(), z.unknown()))
					.optional()
					.nullable(),
				query: z.string().optional().nullable(),
				source: z.string().optional().nullable(),
			}),
		),
		fail: z.array(z.never()).max(0),
		meta: responseMeta.nullish(),
	}),
	'directory.getGroupMembers': z.looseObject({
		data: z.array(
			z.looseObject({
				groupMembers: z
					.array(z.record(z.string(), z.unknown()))
					.optional()
					.nullable(),
			}),
		),
		fail: z.array(z.never()).max(0),
		meta: responseMeta.nullish(),
	}),
	'user.findDelegateUsers': z.looseObject({
		data: z.array(
			z.looseObject({
				delegateUsers: z
					.array(z.record(z.string(), z.unknown()))
					.optional()
					.nullable(),
			}),
		),
		fail: z.array(z.never()).max(0),
		meta: responseMeta.nullish(),
	}),
	'user.getAliases': z.looseObject({
		data: z.array(
			z.looseObject({
				aliases: z
					.array(z.record(z.string(), z.unknown()))
					.optional()
					.nullable(),
				emailAddress: z.string().optional().nullable(),
			}),
		),
		fail: z.array(z.never()).max(0),
		meta: responseMeta.nullish(),
	}),
	'user.getImportStatus': z.looseObject({
		data: z.array(
			z.looseObject({
				allowAddressMigration: z.boolean().optional().nullable(),
				clearGroup: z.boolean().optional().nullable(),
				created: z.string().optional().nullable(),
				id: z.string().optional().nullable(),
				importer: z.string().optional().nullable(),
				notifyEmailAddress: z.string().optional().nullable(),
				reportFile: z.string().optional().nullable(),
				sourceFile: z.string().optional().nullable(),
				status: z.string().optional().nullable(),
				successfulImportedUsers: numeric.optional().nullable(),
				totalUsers: numeric.optional().nullable(),
			}),
		),
		fail: z.array(z.never()).max(0),
		meta: responseMeta.nullish(),
	}),
	'user.getInternalUsers': z.looseObject({
		data: z.array(
			z.looseObject({
				userCount: numeric.optional().nullable(),
				users: z.array(z.record(z.string(), z.unknown())).optional().nullable(),
			}),
		),
		fail: z.array(z.never()).max(0),
		meta: responseMeta.nullish(),
	}),
	'company.getPerformanceDetails': z.looseObject({
		data: z.array(
			z.looseObject({
				userId: z.string().optional().nullable(),
				userState: z.string().optional().nullable(),
				department: z.string().optional().nullable(),
				email: z.string().optional().nullable(),
				name: z.string().optional().nullable(),
				numCorrect: numeric.optional().nullable(),
				numIncorrect: numeric.optional().nullable(),
				numNotWatched: numeric.optional().nullable(),
				userDetails: z
					.array(z.record(z.string(), z.unknown()))
					.optional()
					.nullable(),
			}),
		),
		fail: z.array(z.never()).max(0),
		meta: responseMeta.nullish(),
	}),
	'company.getPerformanceSummary': z.looseObject({
		data: z.array(
			z.looseObject({
				departmentCompletionStats: z
					.array(z.record(z.string(), z.unknown()))
					.optional()
					.nullable(),
				numFourOrMoreIncorrect: numeric.optional().nullable(),
				numOneIncorrect: numeric.optional().nullable(),
				numParticipating: numeric.optional().nullable(),
				numThreeIncorrect: numeric.optional().nullable(),
				numTwoIncorrect: numeric.optional().nullable(),
				numVideosNotWatched: numeric.optional().nullable(),
				numVideosSent: numeric.optional().nullable(),
				numZeroIncorrect: numeric.optional().nullable(),
			}),
		),
		fail: z.array(z.never()).max(0),
		meta: responseMeta.nullish(),
	}),
	'company.getSafeScoreDetails': z.looseObject({
		data: z.array(
			z.looseObject({
				department: z.string().optional().nullable(),
				emailAddress: z.string().optional().nullable(),
				engagement: z.string().optional().nullable(),
				humanError: z.string().optional().nullable(),
				knowledge: z.string().optional().nullable(),
				name: z.string().optional().nullable(),
				risk: z.string().optional().nullable(),
				sentiment: z.string().optional().nullable(),
				userState: z.string().optional().nullable(),
			}),
		),
		fail: z.array(z.never()).max(0),
		meta: responseMeta.nullish(),
	}),
	'company.getSafeScoreSummary': z.looseObject({
		data: z.array(
			z.looseObject({
				scoreCounts: z.record(z.string(), z.unknown()).optional().nullable(),
			}),
		),
		fail: z.array(z.never()).max(0),
		meta: responseMeta.nullish(),
	}),
	'campaign.getCampaign': z.looseObject({
		data: z.array(
			z.looseObject({
				group: z
					.looseObject({
						description: z.string().optional().nullable(),
						folderCount: numeric.optional().nullable(),
						folders: z
							.array(z.record(z.string(), z.unknown()))
							.optional()
							.nullable(),
						id: z.string().optional().nullable(),
						parentId: z.string().optional().nullable(),
						source: z.string().optional().nullable(),
						userCount: numeric.optional().nullable(),
					})
					.optional()
					.nullable(),
				groups: z
					.array(z.record(z.string(), z.unknown()))
					.optional()
					.nullable(),
				id: z.string().optional().nullable(),
				launchDate: z.string().optional().nullable(),
				locale: z.string().optional().nullable(),
				name: z.string().optional().nullable(),
				landingPage: z
					.looseObject({
						id: z.string().optional().nullable(),
						name: z.string().optional().nullable(),
					})
					.optional()
					.nullable(),
				numClicked: numeric.optional().nullable(),
				numScanned: numeric.optional().nullable(),
				numClickedScanned: numeric.optional().nullable(),
				numOpened: numeric.optional().nullable(),
				numSent: numeric.optional().nullable(),
				numSubmitted: numeric.optional().nullable(),
				numReported: numeric.optional().nullable(),
				numErrors: numeric.optional().nullable(),
				numAttachmentOpened: numeric.optional().nullable(),
				states: z.record(z.string(), z.unknown()).optional().nullable(),
				sender: z
					.looseObject({ email: z.string(), name: z.string() })
					.optional()
					.nullable(),
				templates: z
					.array(z.record(z.string(), z.unknown()))
					.optional()
					.nullable(),
				timeSlotSelected: z.string().optional().nullable(),
				locked: z.boolean().optional().nullable(),
				deactivated: z.boolean().optional().nullable(),
				duration: numeric.optional().nullable(),
				trackingDurationDays: numeric.optional().nullable(),
				testCampaign: z.boolean().optional().nullable(),
				dmi: z.boolean().optional().nullable(),
				educational: z.boolean().optional().nullable(),
			}),
		),
		fail: z.array(z.never()).max(0),
		meta: responseMeta.nullish(),
	}),
	'queue.getQueue': z.looseObject({
		data: z.array(
			z.looseObject({
				assignToNewUsers: z.boolean().optional().nullable(),
				customTranslations: z
					.array(z.record(z.string(), z.unknown()))
					.optional()
					.nullable(),
				customAnswer: z
					.looseObject({
						answerNumber: numeric.optional().nullable(),
						correctAnswer: z.string().optional().nullable(),
						safetyTip: z.string().optional().nullable(),
					})
					.optional()
					.nullable(),
				customContentId: z.string().optional().nullable(),
				customGifs: z
					.looseObject({ correctGif: z.string(), incorrectGif: z.string() })
					.optional()
					.nullable(),
				emailCustomized: z.boolean().optional().nullable(),
				emailMsg: z
					.looseObject({ body: z.string(), subject: z.string() })
					.optional()
					.nullable(),
				id: z.string().optional().nullable(),
				launchDate: z.string().optional().nullable(),
				locked: z.boolean().optional().nullable(),
				numCompleted: numeric.optional().nullable(),
				numSent: numeric.optional().nullable(),
				optionSpread: z.unknown().optional().nullable(),
				title: z
					.looseObject({
						correctAnswer: numeric.optional().nullable(),
						defaultGifs: z
							.looseObject({ correctGif: z.string(), incorrectGif: z.string() })
							.optional()
							.nullable(),
						id: z.string().optional().nullable(),
						supportedLanguages: z.array(z.string()).optional().nullable(),
						title: z.string().optional().nullable(),
					})
					.optional()
					.nullable(),
			}),
		),
		fail: z.array(z.never()).max(0),
		meta: responseMeta.nullish(),
	}),
	'user.getTrainingDetails': z.looseObject({
		data: z.array(
			z.looseObject({
				meritBadge: z.record(z.string(), z.unknown()).optional().nullable(),
				needEngagement: z.boolean().optional().nullable(),
				trainings: z
					.array(z.record(z.string(), z.unknown()))
					.optional()
					.nullable(),
			}),
		),
		fail: z.array(z.never()).max(0),
		meta: responseMeta.nullish(),
	}),
	'email.getEmailQueues': z.looseObject({
		data: z.array(
			z.looseObject({
				inboundEmailQueue: z
					.array(z.record(z.string(), z.unknown()))
					.optional()
					.nullable(),
				outboundEmailQueue: z
					.array(z.record(z.string(), z.unknown()))
					.optional()
					.nullable(),
			}),
		),
		fail: z.array(z.never()).max(0),
		meta: responseMeta.nullish(),
	}),
	'gateway.getHoldSummaryList': z.looseObject({
		data: z.array(
			z.looseObject({
				numberOfItems: numeric.optional().nullable(),
				policyInfo: z.string().optional().nullable(),
			}),
		),
		fail: z.array(z.never()).max(0),
		meta: responseMeta.nullish(),
	}),
	'byoThreatIntelligence.getBatches': z.looseObject({
		data: z.array(
			z.looseObject({
				batchIdToken: z.string().optional().nullable(),
				completionTime: z.string().optional().nullable(),
				createTime: z.string().optional().nullable(),
				hashCount: numeric.optional().nullable(),
				operationType: z.string().optional().nullable(),
				status: z.string().optional().nullable(),
			}),
		),
		fail: z.array(z.never()).max(0),
		meta: responseMeta.nullish(),
	}),
	'byoThreatIntelligence.getQuota': z.looseObject({
		data: z.array(
			z.looseObject({
				availableQuota: numeric.optional().nullable(),
				consumedQuota: numeric.optional().nullable(),
			}),
		),
		fail: z.array(z.never()).max(0),
		meta: responseMeta.nullish(),
	}),
	'remediation.findIncidents': z.looseObject({
		data: z.array(
			z.looseObject({
				incidents: z
					.array(z.looseObject({ id: z.string() }))
					.optional()
					.nullable(),
			}),
		),
		fail: z.array(z.never()).max(0),
		meta: responseMeta.nullish(),
	}),
	'remediation.getIncident': z.looseObject({
		data: z.array(
			z.looseObject({
				code: z.string().optional().nullable(),
				create: z.string().optional().nullable(),
				excluded: numeric.optional().nullable(),
				failed: numeric.optional().nullable(),
				id: z.string(),
				identified: numeric.optional().nullable(),
				modified: z.string().optional().nullable(),
				reason: z.string().optional().nullable(),
				restored: numeric.optional().nullable(),
				searchCriteria: z
					.looseObject({
						end: z.string().optional().nullable(),
						fileHash: z.string().optional().nullable(),
						from: z.string().optional().nullable(),
						messageId: z.string().optional().nullable(),
						messageIds: z.array(z.string()).optional().nullable(),
						restoreCode: z.string().optional().nullable(),
						start: z.string().optional().nullable(),
						to: z.string().optional().nullable(),
						unremediateCode: z.string().optional().nullable(),
					})
					.optional()
					.nullable(),
				successful: numeric.optional().nullable(),
				type: z.string().optional().nullable(),
			}),
		),
		fail: z.array(z.never()).max(0),
		meta: responseMeta.nullish(),
	}),
};
