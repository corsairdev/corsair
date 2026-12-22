// Contracts from https://developer.services.mimecast.com/api-overview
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

const failures = z
	.array(z.object({ ids: z.array(z.string()), codes: z.array(z.string()) }))
	.optional();

export const mimecastEndpointInputSchemas = {
	'account.get': z.strictObject({}),
	'account.getDashboardNotifications': z.strictObject({
		body: z.strictObject({
			data: z
				.array(z.strictObject({ accountCode: z.string().min(1) }))
				.length(1),
			meta: meta.optional(),
		}),
	}),
	// The provider leaves nested values open, so the schema preserves fields with no documented type.
	'audit.getEvents': z.strictObject({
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
	'user.getImportStatus': z.strictObject({
		body: z.strictObject({
			data: z
				.array(z.strictObject({ id: pathId }))
				.min(1)
				.max(10),
		}),
	}),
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
	'campaign.get': z.strictObject({
		body: z.strictObject({
			data: z.array(z.strictObject({ id: z.string().min(1) })).length(1),
			meta: meta.optional(),
		}),
	}),
	'queue.get': z.strictObject({}),
	'user.getTrainingDetails': z.strictObject({}),
	'email.getQueues': z.strictObject({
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
	'gateway.findProcessingMessages': z.strictObject({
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
						sortBy: z.enum(['createTime']).optional(),
						sortOrder: z.enum(['asc', 'desc']).optional(),
						start: z.string().min(1).optional(),
						type: z.enum(['processing', 'bulk_processing']).optional(),
					}),
				)
				.min(1),
			meta: meta.optional(),
		}),
	}),
	'gateway.findHeldMessages': z.strictObject({
		body: z.strictObject({
			data: z
				.array(
					z.strictObject({
						admin: z.boolean().optional(),
						end: z.string().min(1).optional(),
						filterBy: z
							.array(
								z.strictObject({
									fieldName: z.string().min(1).optional(),
									value: z.string().min(1).optional(),
								}),
							)
							.optional(),
						mailbox: z.string().min(1).optional(),
						searchBy: z
							.array(
								z.strictObject({
									fieldName: z.string().min(1).optional(),
									value: z.string().min(1).optional(),
								}),
							)
							.optional(),
						start: z.string().min(1).optional(),
					}),
				)
				.min(1),
			meta: meta.optional(),
		}),
	}),
	'gateway.reject': z.strictObject({
		body: z.strictObject({
			data: z
				.array(
					z.strictObject({
						ids: z.array(z.string().min(1)).min(1),
						message: z.string().min(1).optional(),
						notify: z.boolean().optional(),
						reasonType: z
							.enum([
								'MESSAGE CONTAINS UNDESIRABLE CONTENT',
								'MESSAGE CONTAINS CONFIDENTIAL INFORMATION',
								'REVIEWER DISAPPROVES OF CONTENT',
								'INAPPROPRIATE COMMUNICATION',
								'MESSAGE GOES AGAINST EMAIL POLICIES',
							])
							.optional(),
					}),
				)
				.min(1),
			meta: meta.optional(),
		}),
	}),
	'gateway.release': z.strictObject({
		body: z.strictObject({
			data: z.array(z.strictObject({ id: z.string().min(1) })).min(1),
			meta: meta.optional(),
		}),
	}),
	'managedsender.permitOrBlockSender': z.strictObject({
		body: z.strictObject({
			data: z
				.array(
					z.strictObject({
						action: z.string().min(1).optional(),
						sender: z.string().min(1),
						to: z.string().min(1),
					}),
				)
				.min(1),
			meta: meta.optional(),
		}),
	}),
	'messageFinder.getMessageInfo': z.strictObject({
		body: z.strictObject({
			data: z.array(z.strictObject({ id: z.string().min(1) })).min(1),
			meta: meta.optional(),
		}),
	}),
	'messageFinder.search': z.strictObject({
		body: z.strictObject({
			data: z
				.array(
					z.strictObject({
						advancedTrackAndTraceOptions: z
							.strictObject({
								from: z.string().min(1).optional(),
								senderIP: z.string().min(1).optional(),
								subject: z.string().min(1).optional(),
								to: z.string().min(1).optional(),
								url: z.string().min(1).optional(),
							})
							.optional(),
						attachments: z.boolean().optional(),
						end: z.string().min(1).optional(),
						messageId: z.string().min(1).optional(),
						route: z
							.array(
								z.enum(['all', 'internal', 'outbound', 'inbound', 'external']),
							)
							.optional(),
						searchReason: z.string().min(1).optional(),
						start: z.string().min(1).optional(),
						status: z
							.array(
								z.enum([
									'processing',
									'delivery',
									'system',
									'held',
									'accepted',
									'bulk_processing',
									'bulk_delivery',
									'bounced',
									'deferred',
									'rejected',
									'archived',
								]),
							)
							.optional(),
					}),
				)
				.min(1),
			meta: meta.optional(),
		}),
	}),
	'ttp.decodeUrl': z.strictObject({
		body: z.strictObject({
			data: z.array(z.strictObject({ url: z.string().min(1) })).min(1),
			meta: meta.optional(),
		}),
	}),
	'file.upload': z.strictObject({ body: binaryFile }),
	'gateway.downloadFile': z.strictObject({
		body: z.strictObject({
			data: z.array(z.strictObject({ id: z.string().min(1) })).min(1),
			meta: meta.optional(),
		}),
	}),
	'email.send': z.strictObject({
		body: z.strictObject({
			data: z
				.array(
					z.strictObject({
						attachments: z
							.array(
								z.strictObject({
									content: z.string().min(1).optional(),
									contentDisposition: z.string().min(1).optional(),
									contentId: z.string().min(1).optional(),
									contentTransferEncoding: z.string().min(1).optional(),
									contentType: z.string().min(1).optional(),
									extraHeaders: z
										.array(
											z.strictObject({
												name: z.string().min(1).optional(),
												value: z.string().min(1).optional(),
											}),
										)
										.optional(),
									filename: z.string().min(1).optional(),
									id: z.string().min(1).optional(),
									size: z.number().int(),
								}),
							)
							.optional(),
						bcc: z
							.array(
								z.strictObject({
									displayableName: z.string().min(1).optional(),
									emailAddress: z.string().min(1),
								}),
							)
							.optional(),
						cc: z
							.array(
								z.strictObject({
									displayableName: z.string().min(1).optional(),
									emailAddress: z.string().min(1),
								}),
							)
							.optional(),
						extraHeaders: z
							.array(
								z.strictObject({
									name: z.string().min(1).optional(),
									value: z.string().min(1).optional(),
								}),
							)
							.optional(),
						from: z
							.strictObject({
								displayableName: z.string().min(1).optional(),
								emailAddress: z.string().min(1),
							})
							.optional(),
						htmlBody: z
							.strictObject({
								charset: z.string().min(1).optional(),
								content: z.string().min(1).optional(),
								contentDisposition: z.string().min(1).optional(),
								contentTransferEncoding: z.string().min(1).optional(),
								contentType: z.string().min(1).optional(),
								extraHeaders: z
									.array(
										z.strictObject({
											name: z.string().min(1).optional(),
											value: z.string().min(1).optional(),
										}),
									)
									.optional(),
								id: z.string().min(1).optional(),
							})
							.optional(),
						inReplyTo: z.string().min(1).optional(),
						plainBody: z
							.strictObject({
								charset: z.string().min(1).optional(),
								content: z.string().min(1).optional(),
								contentDisposition: z.string().min(1).optional(),
								contentTransferEncoding: z.string().min(1).optional(),
								contentType: z.string().min(1).optional(),
								extraHeaders: z
									.array(
										z.strictObject({
											name: z.string().min(1).optional(),
											value: z.string().min(1).optional(),
										}),
									)
									.optional(),
								id: z.string().min(1).optional(),
							})
							.optional(),
						subject: z.string().min(1),
						to: z.array(
							z.strictObject({
								displayableName: z.string().min(1).optional(),
								emailAddress: z.string().min(1),
							}),
						),
					}),
				)
				.min(1),
			meta: meta.optional(),
		}),
	}),
	'email.getGatewayDetails': z.strictObject({}),
	'email.updateGatewayDetails': z.strictObject({
		body: z.strictObject({
			outboundEnabled: z.boolean().optional(),
			outboundIpAddresses: z.array(z.string().min(1)).optional(),
			mailPlatform: z
				.strictObject({
					google: z.boolean().optional(),
					m365: z.boolean().optional(),
					onPremisesExchange: z.boolean().optional(),
					other: z.boolean().optional(),
				})
				.optional(),
		}),
	}),
	'email.updateProtectionMode': z.strictObject({
		body: z.strictObject({ mode: z.enum(['gateway', 'gatewayless']) }),
	}),
	'email.getOutboundIpAddresses': z.strictObject({}),
	'email.updateOutboundIpAddresses': z.strictObject({
		body: z.strictObject({
			outboundIpAddresses: z.array(z.string().min(1)).optional(),
		}),
	}),
	'email.deleteOutboundIpAddresses': z.strictObject({}),
	'journaling.listServices': z.strictObject({}),
	'journaling.createServices': z.strictObject({
		body: z.strictObject({
			description: z.string().min(1),
			enabled: z.boolean().optional(),
			messageFormat: z.enum(['standard_eml', 'exchange_env']).optional(),
			removeJournalHeaders: z.boolean().optional(),
			journalNonInternalAddresses: z.boolean().optional(),
			journalUnknownInternalAddresses: z.boolean().optional(),
			smtpJournalingConnection: z.strictObject({
				emailAddress: z.string().min(1),
				ipRanges: z.array(z.string().min(1)).optional(),
				usesAuthentication: z.boolean().optional(),
				password: z.string().min(1).optional(),
				usesTls: z.boolean().optional(),
				prefersClearText: z.boolean().optional(),
				extendedDeduplication: z.boolean().optional(),
				deliveryWaitAttempts: z.number().min(0).optional(),
				inactivityTimeout: z.number().min(180).max(960).optional(),
				processInitialDelay: z.number().min(0).optional(),
			}),
			pop3JournalingConnection: z.strictObject({
				emailAddress: z.string().min(1),
				mailbox: z.string().min(1),
				password: z.string().min(1),
				host: z.string().min(1),
				port: z.number().min(1).max(65535).optional(),
				usesPOP3S: z.boolean().optional(),
				encryptionIsRelaxed: z.boolean().optional(),
				detailedLoggingIsEnabled: z.boolean().optional(),
			}),
		}),
	}),
	'journaling.getService': z.strictObject({
		journaling_id: z.union([z.number().int(), z.string().regex(/^\d+$/)]),
	}),
	'journaling.updateServices': z.strictObject({
		journaling_id: z.union([z.number().int(), z.string().regex(/^\d+$/)]),
		body: z
			.strictObject({
				description: z.string().min(1).optional(),
				enabled: z.boolean().optional(),
				messageFormat: z.enum(['standard_eml', 'exchange_env']).optional(),
				removeJournalHeaders: z.boolean().optional(),
				journalNonInternalAddresses: z.boolean().optional(),
				journalUnknownInternalAddresses: z.boolean().optional(),
				transferProtocol: z.enum(['pop3', 'smtp']).optional(),
				smtpJournalingConnection: z
					.strictObject({
						emailAddress: z.string().min(1).optional(),
						ipRanges: z.array(z.string().min(1)).optional(),
						useAuthentication: z.boolean().optional(),
						password: z.string().min(1).optional(),
						useTls: z.boolean().optional(),
						preferClearText: z.boolean().optional(),
						extendedDeduplication: z.boolean().optional(),
						deliveryWaitAttempts: z.number().min(0).optional(),
						inactivityTimeout: z.number().min(180).max(960).optional(),
						processInitialDelay: z.number().min(0).optional(),
					})
					.optional(),
				pop3JournalingConnection: z
					.strictObject({
						emailAddress: z.string().min(1).optional(),
						mailbox: z.string().min(1).optional(),
						password: z.string().min(1).optional(),
						host: z.string().min(1).optional(),
						port: z.number().min(1).max(65535).optional(),
						usePop3: z.boolean().optional(),
						relaxedEncryption: z.boolean().optional(),
						detailedLogging: z.boolean().optional(),
					})
					.optional(),
			})
			.optional(),
	}),
	'journaling.deleteServices': z.strictObject({
		journaling_id: z.union([z.number().int(), z.string().regex(/^\d+$/)]),
	}),
	'policy.createAddressAlterationSet': z.strictObject({
		body: z.strictObject({
			data: z
				.array(
					z.strictObject({
						description: z.string().min(1),
						parentId: z.string().min(1).optional(),
					}),
				)
				.min(1),
			meta: meta.optional(),
		}),
	}),
	'policy.createAddressAlterationDefinition': z.strictObject({
		body: z.strictObject({
			data: z
				.array(
					z.strictObject({
						addressAlterations: z.array(
							z.strictObject({
								addressType: z.enum([
									'all',
									'envelope_from',
									'envelope_to',
									'from',
									'reply_to',
									'to_cc_bcc',
									'sender',
								]),
								newAddress: z.string().min(1),
								originalAddress: z.string().min(1),
								routing: z.enum(['all', 'inbound', 'outbound']),
							}),
						),
						folderId: z.string().min(1).optional(),
					}),
				)
				.min(1),
			meta: meta.optional(),
		}),
	}),
	'policy.createAddressAlterationPolicy': z.strictObject({
		body: z.strictObject({
			data: z
				.array(
					z.strictObject({
						addressAlterationSetId: z.string().min(1),
						policy: z.strictObject({
							bidirectional: z.boolean().optional(),
							comment: z.string().min(1).optional(),
							conditions: z
								.strictObject({ sourceIPs: z.array(z.unknown()).optional() })
								.optional(),
							description: z.string().min(1).optional(),
							enabled: z.boolean().optional(),
							enforced: z.boolean().optional(),
							from: z
								.strictObject({
									attribute: z
										.strictObject({
											id: z.string().min(1).optional(),
											name: z.string().min(1).optional(),
											value: z.string().min(1).optional(),
										})
										.optional(),
									emailAddress: z.string().min(1).optional(),
									emailDomain: z.string().min(1).optional(),
									groupId: z.string().min(1).optional(),
									type: z
										.enum([
											'everyone',
											'internal_addresses',
											'external_addresses',
											'email_domain',
											'profile_group',
											'address_attribute_value',
											'individual_email_address',
										])
										.optional(),
								})
								.optional(),
							fromDate: z.string().min(1).optional(),
							fromEternal: z.boolean().optional(),
							fromPart: z
								.enum(['envelope_from', 'header_from', 'both'])
								.optional(),
							override: z.boolean().optional(),
							to: z
								.strictObject({
									attribute: z
										.strictObject({
											id: z.string().min(1).optional(),
											name: z.string().min(1).optional(),
											value: z.string().min(1).optional(),
										})
										.optional(),
									emailAddress: z.string().min(1).optional(),
									emailDomain: z.string().min(1).optional(),
									groupId: z.string().min(1).optional(),
									type: z
										.enum([
											'everyone',
											'internal_addresses',
											'external_addresses',
											'email_domain',
											'profile_group',
											'address_attribute_value',
											'individual_email_address',
										])
										.optional(),
								})
								.optional(),
							toDate: z.string().min(1).optional(),
							toEternal: z.boolean().optional(),
						}),
					}),
				)
				.min(1),
			meta: meta.optional(),
		}),
	}),
	'policy.deleteAddressAlterationDefinition': z.strictObject({
		body: z.strictObject({
			data: z.array(z.strictObject({ id: z.string().min(1) })).min(1),
			meta: meta.optional(),
		}),
	}),
	'policy.deleteAddressAlterationPolicy': z.strictObject({
		body: z.strictObject({
			data: z.array(z.strictObject({ id: z.string().min(1) })).min(1),
			meta: meta.optional(),
		}),
	}),
	'policy.getAddressAlterationSet': z.strictObject({
		body: z.strictObject({
			data: z.array(
				z.strictObject({
					depth: z.number().int().optional(),
					folderId: z.string().min(1),
				}),
			),
			meta: meta.optional(),
		}),
	}),
	'policy.getAddressAlterationDefinition': z.strictObject({
		body: z.strictObject({
			data: z
				.array(
					z.strictObject({
						folderId: z.string().min(1).optional(),
						newAddress: z.string().min(1).optional(),
						originalAddress: z.string().min(1).optional(),
						routing: z.enum(['all', 'inbound', 'outbound']).optional(),
					}),
				)
				.min(1),
			meta: meta.optional(),
		}),
	}),
	'policy.getAddressAlterationPolicy': z.strictObject({
		body: z.strictObject({
			data: z.array(z.strictObject({ id: z.string().min(1) })),
			meta: meta.optional(),
		}),
	}),
	'policy.updateAddressAlterationPolicy': z.strictObject({
		body: z.strictObject({
			data: z
				.array(
					z.strictObject({
						addressAlterationSetId: z.string().min(1).optional(),
						id: z.string().min(1),
						policy: z
							.strictObject({
								bidirectional: z.boolean().optional(),
								comment: z.string().min(1).optional(),
								conditions: z
									.strictObject({ sourceIPs: z.array(z.unknown()).optional() })
									.optional(),
								description: z.string().min(1).optional(),
								enabled: z.boolean().optional(),
								enforced: z.boolean().optional(),
								from: z
									.strictObject({
										attribute: z
											.strictObject({
												id: z.string().min(1).optional(),
												name: z.string().min(1).optional(),
												value: z.string().min(1).optional(),
											})
											.optional(),
										emailAddress: z.string().min(1).optional(),
										emailDomain: z.string().min(1).optional(),
										groupId: z.string().min(1).optional(),
										type: z
											.enum([
												'everyone',
												'internal_addresses',
												'external_addresses',
												'email_domain',
												'profile_group',
												'address_attribute_value',
												'individual_email_address',
											])
											.optional(),
									})
									.optional(),
								fromDate: z.string().min(1).optional(),
								fromEternal: z.boolean().optional(),
								fromPart: z
									.enum(['envelope_from', 'header_from', 'both'])
									.optional(),
								override: z.boolean().optional(),
								to: z
									.strictObject({
										attribute: z
											.strictObject({
												id: z.string().min(1).optional(),
												name: z.string().min(1).optional(),
												value: z.string().min(1).optional(),
											})
											.optional(),
										emailAddress: z.string().min(1).optional(),
										emailDomain: z.string().min(1).optional(),
										groupId: z.string().min(1).optional(),
										type: z
											.enum([
												'everyone',
												'internal_addresses',
												'external_addresses',
												'email_domain',
												'profile_group',
												'address_attribute_value',
												'individual_email_address',
											])
											.optional(),
									})
									.optional(),
								toDate: z.string().min(1).optional(),
								toEternal: z.boolean().optional(),
							})
							.optional(),
					}),
				)
				.min(1),
			meta: meta.optional(),
		}),
	}),
	'policy.createUrlAllowlistPolicyWithTargets': z.strictObject({
		body: z.strictObject({
			data: z
				.array(
					z.strictObject({
						description: z.string().min(1),
						policies: z.array(
							z.strictObject({
								bidirectional: z.boolean().optional(),
								comment: z.string().min(1).optional(),
								conditions: z
									.strictObject({
										hostnames: z.array(z.unknown()).optional(),
										sourceIPs: z.array(z.unknown()).optional(),
										spfDomains: z.array(z.unknown()).optional(),
									})
									.optional(),
								description: z.string().min(1).optional(),
								enabled: z.boolean().optional(),
								enforced: z.boolean().optional(),
								from: z
									.strictObject({
										attribute: z
											.strictObject({
												id: z.string().min(1).optional(),
												name: z.string().min(1).optional(),
												value: z.string().min(1).optional(),
											})
											.optional(),
										emailAddress: z.string().min(1).optional(),
										emailDomain: z.string().min(1).optional(),
										groupId: z.string().min(1).optional(),
										type: z
											.enum([
												'everyone',
												'internal_addresses',
												'external_addresses',
												'email_domain',
												'profile_group',
												'address_attribute_value',
												'individual_email_address',
												'free_mail_domains',
												'header_display_name',
												'web_device_group',
												'web_device',
											])
											.optional(),
									})
									.optional(),
								fromDate: z.string().min(1).optional(),
								fromEternal: z.boolean().optional(),
								fromPart: z
									.enum(['envelope_from', 'header_from', 'both'])
									.optional(),
								override: z.boolean().optional(),
								to: z
									.strictObject({
										attribute: z
											.strictObject({
												id: z.string().min(1).optional(),
												name: z.string().min(1).optional(),
												value: z.string().min(1).optional(),
											})
											.optional(),
										emailAddress: z.string().min(1).optional(),
										emailDomain: z.string().min(1).optional(),
										groupId: z.string().min(1).optional(),
										type: z
											.enum([
												'everyone',
												'internal_addresses',
												'external_addresses',
												'email_domain',
												'profile_group',
												'address_attribute_value',
												'individual_email_address',
												'free_mail_domains',
												'header_display_name',
												'web_device_group',
												'web_device',
											])
											.optional(),
									})
									.optional(),
								toDate: z.string().min(1).optional(),
								toEternal: z.boolean().optional(),
							}),
						),
						urls: z.array(
							z.strictObject({
								action: z.enum(['allow', 'block']),
								id: z.string().min(1).optional(),
								type: z.enum(['url', 'domain']),
								value: z.string().min(1),
							}),
						),
					}),
				)
				.min(1),
			meta: meta.optional(),
		}),
	}),
	'policy.deleteUrlAllowlistPolicyWithTargets': z.strictObject({
		body: z.strictObject({
			data: z.array(z.strictObject({ id: z.string().min(1) })).min(1),
			meta: meta.optional(),
		}),
	}),
	'policy.getUrlAllowlistPolicyWithTargets': z.strictObject({
		body: z.strictObject({
			data: z.array(z.strictObject({ id: z.string().min(1) })).min(1),
			meta: meta.optional(),
		}),
	}),
	'policy.updateUrlAllowlistPolicyWithTargets': z.strictObject({
		body: z.strictObject({
			data: z
				.array(
					z.strictObject({
						description: z.string().min(1).optional(),
						id: z.string().min(1),
						policies: z.array(
							z.strictObject({
								bidirectional: z.boolean().optional(),
								comment: z.string().min(1).optional(),
								conditions: z
									.strictObject({
										hostnames: z.array(z.unknown()).optional(),
										sourceIPs: z.array(z.unknown()).optional(),
										spfDomains: z.array(z.unknown()).optional(),
									})
									.optional(),
								description: z.string().min(1).optional(),
								enabled: z.boolean().optional(),
								enforced: z.boolean().optional(),
								from: z
									.strictObject({
										attribute: z
											.strictObject({
												id: z.string().min(1).optional(),
												name: z.string().min(1).optional(),
												value: z.string().min(1).optional(),
											})
											.optional(),
										emailAddress: z.string().min(1).optional(),
										emailDomain: z.string().min(1).optional(),
										groupId: z.string().min(1).optional(),
										type: z
											.enum([
												'everyone',
												'internal_addresses',
												'external_addresses',
												'email_domain',
												'profile_group',
												'address_attribute_value',
												'individual_email_address',
												'free_mail_domains',
												'header_display_name',
												'web_device_group',
												'web_device',
											])
											.optional(),
									})
									.optional(),
								fromDate: z.string().min(1).optional(),
								fromEternal: z.boolean().optional(),
								fromPart: z
									.enum(['envelope_from', 'header_from', 'both'])
									.optional(),
								id: z.string().min(1).optional(),
								override: z.boolean().optional(),
								to: z
									.strictObject({
										attribute: z
											.strictObject({
												id: z.string().min(1).optional(),
												name: z.string().min(1).optional(),
												value: z.string().min(1).optional(),
											})
											.optional(),
										emailAddress: z.string().min(1).optional(),
										emailDomain: z.string().min(1).optional(),
										groupId: z.string().min(1).optional(),
										type: z
											.enum([
												'everyone',
												'internal_addresses',
												'external_addresses',
												'email_domain',
												'profile_group',
												'address_attribute_value',
												'individual_email_address',
												'free_mail_domains',
												'header_display_name',
												'web_device_group',
												'web_device',
											])
											.optional(),
									})
									.optional(),
								toDate: z.string().min(1).optional(),
								toEternal: z.boolean().optional(),
							}),
						),
						urls: z
							.array(
								z.strictObject({
									action: z.enum(['allow', 'block']),
									id: z.string().min(1).optional(),
									type: z.enum(['url', 'domain']),
									value: z.string().min(1),
								}),
							)
							.optional(),
					}),
				)
				.min(1),
			meta: meta.optional(),
		}),
	}),
	'ttp.createManagedUrl': z.strictObject({
		body: z.strictObject({
			data: z
				.array(
					z.strictObject({
						action: z.enum(['block', 'permit']),
						comment: z.string().min(1).optional(),
						disableLogClick: z.boolean().optional(),
						disableRewrite: z.boolean().optional(),
						disableUserAwareness: z.boolean().optional(),
						matchType: z.enum(['unknown', 'explicit', 'domain']).optional(),
						url: z.string().min(1),
					}),
				)
				.min(1),
			meta: meta.optional(),
		}),
	}),
	'ttp.deleteManagedUrl': z.strictObject({
		body: z.strictObject({
			data: z
				.array(z.strictObject({ id: z.string().min(1).optional() }))
				.min(1)
				.optional(),
		}),
	}),
	'ttp.listManagedUrls': z.strictObject({
		body: z.strictObject({
			data: z.array(
				z.strictObject({
					domainOrComment: z.string().min(1).optional(),
					domainOrUrl: z.string().min(1).optional(),
					exactMatch: z.boolean().optional(),
					filterBy: z
						.array(
							z.strictObject({
								fieldName: z.string().min(1).optional(),
								value: z.string().min(1).optional(),
							}),
						)
						.optional(),
					sortByUrl: z.boolean().optional(),
					sortOrder: z.enum(['asc', 'desc']).optional(),
				}),
			),
			meta: meta.optional(),
		}),
	}),
	'policyManagement.listGreylistingPolicies': z.strictObject({
		pageSize: z.number().int().min(1).max(100).optional(),
		pageToken: z.string().min(1).optional(),
	}),
	'policyManagement.createGreylistingPolicies': z.strictObject({
		body: z.strictObject({
			description: z.string().min(1),
			option: z.enum(['no_action', 'apply']),
			from: z.strictObject({
				type: z
					.enum([
						'everyone',
						'internal_addresses',
						'external_addresses',
						'email_domain',
						'profile_group',
						'address_attribute_value',
						'individual_email_address',
					])
					.optional(),
				groupId: z.unknown().optional(),
				domain: z.string().min(1).optional(),
				emailAddress: z.string().min(1).optional(),
				attribute: z
					.strictObject({
						id: z.string().min(1).optional(),
						value: z.string().min(1).optional(),
					})
					.optional(),
			}),
			to: z.strictObject({
				type: z
					.enum([
						'everyone',
						'internal_addresses',
						'external_addresses',
						'email_domain',
						'profile_group',
						'address_attribute_value',
						'individual_email_address',
					])
					.optional(),
				groupId: z.unknown().optional(),
				domain: z.string().min(1).optional(),
				emailAddress: z.string().min(1).optional(),
				attribute: z
					.strictObject({
						id: z.string().min(1).optional(),
						value: z.string().min(1).optional(),
					})
					.optional(),
			}),
			enabled: z.boolean().optional(),
			fromDate: z.string().min(1).optional(),
			toDate: z.string().min(1).optional(),
			fromEternal: z.boolean().optional(),
			toEternal: z.boolean().optional(),
			override: z.boolean().optional(),
			bidirectional: z.boolean().optional(),
			sourceIPs: z.array(z.string().min(1)).optional(),
		}),
	}),
	'policyManagement.getGreylistingPolicies': z.strictObject({
		policy_id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'policyManagement.updateGreylistingPolicies': z.strictObject({
		policy_id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			description: z.string().min(1).optional(),
			option: z.enum(['no_action', 'apply']).optional(),
			from: z
				.strictObject({
					type: z
						.enum([
							'everyone',
							'internal_addresses',
							'external_addresses',
							'email_domain',
							'profile_group',
							'address_attribute_value',
							'individual_email_address',
						])
						.optional(),
					groupId: z.unknown().optional(),
					domain: z.string().min(1).optional(),
					emailAddress: z.string().min(1).optional(),
					attribute: z
						.strictObject({
							id: z.string().min(1).optional(),
							value: z.string().min(1).optional(),
						})
						.optional(),
				})
				.optional(),
			to: z
				.strictObject({
					type: z
						.enum([
							'everyone',
							'internal_addresses',
							'external_addresses',
							'email_domain',
							'profile_group',
							'address_attribute_value',
							'individual_email_address',
						])
						.optional(),
					groupId: z.unknown().optional(),
					domain: z.string().min(1).optional(),
					emailAddress: z.string().min(1).optional(),
					attribute: z
						.strictObject({
							id: z.string().min(1).optional(),
							value: z.string().min(1).optional(),
						})
						.optional(),
				})
				.optional(),
			enabled: z.boolean().optional(),
			fromDate: z.string().min(1).optional(),
			toDate: z.string().min(1).optional(),
			fromEternal: z.boolean().optional(),
			toEternal: z.boolean().optional(),
			override: z.boolean().optional(),
			bidirectional: z.boolean().optional(),
			sourceIPs: z.array(z.string().min(1)).optional(),
		}),
	}),
	'policyManagement.deleteGreylistingPolicies': z.strictObject({
		policy_id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'policyManagement.listDeliveryRoutePolicies': z.strictObject({
		pageSize: z.number().int().min(1).max(100).optional(),
		pageToken: z.string().min(1).optional(),
	}),
	'policyManagement.createDeliveryRoutePolicies': z.strictObject({
		body: z.strictObject({
			description: z.string().min(1),
			definitionId: z.string().min(1).optional(),
			fromPart: z.enum(['envelope_from', 'header_from', 'both']),
			from: z.strictObject({
				type: z
					.enum([
						'everyone',
						'internal_addresses',
						'external_addresses',
						'email_domain',
						'profile_group',
						'address_attribute_value',
						'individual_email_address',
					])
					.optional(),
				groupId: z.unknown().optional(),
				domain: z.string().min(1).optional(),
				emailAddress: z.string().min(1).optional(),
				attribute: z
					.strictObject({
						id: z.string().min(1).optional(),
						value: z.string().min(1).optional(),
					})
					.optional(),
			}),
			to: z.strictObject({
				type: z
					.enum([
						'everyone',
						'internal_addresses',
						'external_addresses',
						'email_domain',
						'profile_group',
						'address_attribute_value',
						'individual_email_address',
					])
					.optional(),
				groupId: z.unknown().optional(),
				domain: z.string().min(1).optional(),
				emailAddress: z.string().min(1).optional(),
				attribute: z
					.strictObject({
						id: z.string().min(1).optional(),
						value: z.string().min(1).optional(),
					})
					.optional(),
			}),
			enabled: z.boolean().optional(),
			enforced: z.boolean().optional(),
			fromDate: z.string().min(1).optional(),
			toDate: z.string().min(1).optional(),
			fromEternal: z.boolean().optional(),
			toEternal: z.boolean().optional(),
			override: z.boolean().optional(),
			bidirectional: z.boolean().optional(),
			sourceIPs: z.array(z.string().min(1)).optional(),
		}),
	}),
	'policyManagement.getDeliveryRoutePolicies': z.strictObject({
		policy_id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'policyManagement.updateDeliveryRoutePolicies': z.strictObject({
		policy_id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			description: z.string().min(1).optional(),
			definitionId: z.string().min(1).optional(),
			fromPart: z.enum(['envelope_from', 'header_from', 'both']).optional(),
			from: z
				.strictObject({
					type: z
						.enum([
							'everyone',
							'internal_addresses',
							'external_addresses',
							'email_domain',
							'profile_group',
							'address_attribute_value',
							'individual_email_address',
						])
						.optional(),
					groupId: z.unknown().optional(),
					domain: z.string().min(1).optional(),
					emailAddress: z.string().min(1).optional(),
					attribute: z
						.strictObject({
							id: z.string().min(1).optional(),
							value: z.string().min(1).optional(),
						})
						.optional(),
				})
				.optional(),
			to: z
				.strictObject({
					type: z
						.enum([
							'everyone',
							'internal_addresses',
							'external_addresses',
							'email_domain',
							'profile_group',
							'address_attribute_value',
							'individual_email_address',
						])
						.optional(),
					groupId: z.unknown().optional(),
					domain: z.string().min(1).optional(),
					emailAddress: z.string().min(1).optional(),
					attribute: z
						.strictObject({
							id: z.string().min(1).optional(),
							value: z.string().min(1).optional(),
						})
						.optional(),
				})
				.optional(),
			enabled: z.boolean().optional(),
			enforced: z.boolean().optional(),
			fromDate: z.string().min(1).optional(),
			toDate: z.string().min(1).optional(),
			fromEternal: z.boolean().optional(),
			toEternal: z.boolean().optional(),
			override: z.boolean().optional(),
			bidirectional: z.boolean().optional(),
			sourceIPs: z.array(z.string().min(1)).optional(),
		}),
	}),
	'policyManagement.deleteDeliveryRoutePolicies': z.strictObject({
		policy_id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'policyManagement.verifyDeliveryRoute': z.strictObject({
		body: z.strictObject({
			hostname: z.string().min(1),
			port: z.number().int().min(1).max(65535),
			relaxedTls: z.boolean().optional(),
			checkExternalAccess: z.boolean().optional(),
			recipientEmailAddress: z.string().min(1).optional(),
		}),
	}),
	'policyManagement.listDeliveryRouteDefinitions': z.strictObject({
		pageSize: z.number().int().min(1).max(100).optional(),
		pageToken: z.string().min(1).optional(),
	}),
	'policyManagement.createDeliveryRouteDefinitions': z.strictObject({
		body: z.strictObject({
			description: z.string().min(1),
			hostname: z.string().min(1),
			port: z.number().min(1).max(65535),
			smtpAuthentication: z
				.strictObject({
					authMechanisms: z.array(
						z.enum(['ntlm', 'digest_md5', 'cram_md5', 'plain', 'login']),
					),
					username: z.string().min(1),
					password: z.string().min(1),
					domain: z.string().min(1).optional(),
				})
				.optional(),
			alternateRouteId: z.string().min(1).optional(),
		}),
	}),
	'policyManagement.getDeliveryRouteDefinitions': z.strictObject({
		definition_id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'policyManagement.updateDeliveryRouteDefinitions': z.strictObject({
		definition_id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			description: z.string().min(1).optional(),
			hostname: z.string().min(1).optional(),
			port: z.number().min(1).max(65535).optional(),
			smtpAuthentication: z
				.strictObject({
					authMechanisms: z.array(
						z.enum(['ntlm', 'digest_md5', 'cram_md5', 'plain', 'login']),
					),
					username: z.string().min(1),
					password: z.string().min(1),
					domain: z.string().min(1).optional(),
				})
				.optional(),
			alternateRouteId: z.string().min(1).optional(),
		}),
	}),
	'policyManagement.deleteDeliveryRouteDefinitions': z.strictObject({
		definition_id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'policyManagement.listAntiSpoofingPolicies': z.strictObject({
		pageSize: z.number().int().min(1).max(100).optional(),
		pageToken: z.string().min(1).optional(),
	}),
	'policyManagement.createAntiSpoofingPolicies': z.strictObject({
		body: z.strictObject({
			description: z.string().min(1),
			option: z.enum(['no_action', 'apply', 'apply_non_mimecast']),
			fromPart: z.enum(['envelope_from', 'header_from', 'both']),
			from: z.strictObject({
				type: z
					.enum([
						'everyone',
						'internal_addresses',
						'external_addresses',
						'email_domain',
						'profile_group',
						'address_attribute_value',
						'individual_email_address',
					])
					.optional(),
				groupId: z.unknown().optional(),
				domain: z.string().min(1).optional(),
				emailAddress: z.string().min(1).optional(),
				attribute: z
					.strictObject({
						id: z.string().min(1).optional(),
						value: z.string().min(1).optional(),
					})
					.optional(),
			}),
			to: z.strictObject({
				type: z
					.enum([
						'everyone',
						'internal_addresses',
						'external_addresses',
						'email_domain',
						'profile_group',
						'address_attribute_value',
						'individual_email_address',
					])
					.optional(),
				groupId: z.unknown().optional(),
				domain: z.string().min(1).optional(),
				emailAddress: z.string().min(1).optional(),
				attribute: z
					.strictObject({
						id: z.string().min(1).optional(),
						value: z.string().min(1).optional(),
					})
					.optional(),
			}),
			enabled: z.boolean().optional(),
			enforced: z.boolean().optional(),
			fromDateTime: z.string().min(1).optional(),
			toDateTime: z.string().min(1).optional(),
			fromEternal: z.boolean().optional(),
			toEternal: z.boolean().optional(),
			override: z.boolean().optional(),
			bidirectional: z.boolean().optional(),
			sourceIPs: z.array(z.string().min(1)).optional(),
			hostnames: z.array(z.string().min(1)).optional(),
		}),
	}),
	'policyManagement.getAntiSpoofingPolicies': z.strictObject({
		policy_id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'policyManagement.updateAntiSpoofingPolicies': z.strictObject({
		policy_id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			description: z.string().min(1).optional(),
			option: z.enum(['no_action', 'apply', 'apply_non_mimecast']).optional(),
			fromPart: z.enum(['envelope_from', 'header_from', 'both']).optional(),
			from: z
				.strictObject({
					type: z
						.enum([
							'everyone',
							'internal_addresses',
							'external_addresses',
							'email_domain',
							'profile_group',
							'address_attribute_value',
							'individual_email_address',
						])
						.optional(),
					groupId: z.unknown().optional(),
					domain: z.string().min(1).optional(),
					emailAddress: z.string().min(1).optional(),
					attribute: z
						.strictObject({
							id: z.string().min(1).optional(),
							value: z.string().min(1).optional(),
						})
						.optional(),
				})
				.optional(),
			to: z
				.strictObject({
					type: z
						.enum([
							'everyone',
							'internal_addresses',
							'external_addresses',
							'email_domain',
							'profile_group',
							'address_attribute_value',
							'individual_email_address',
						])
						.optional(),
					groupId: z.unknown().optional(),
					domain: z.string().min(1).optional(),
					emailAddress: z.string().min(1).optional(),
					attribute: z
						.strictObject({
							id: z.string().min(1).optional(),
							value: z.string().min(1).optional(),
						})
						.optional(),
				})
				.optional(),
			enabled: z.boolean().optional(),
			fromDateTime: z.string().min(1).optional(),
			toDateTime: z.string().min(1).optional(),
			fromEternal: z.boolean().optional(),
			toEternal: z.boolean().optional(),
			override: z.boolean().optional(),
			bidirectional: z.boolean().optional(),
			sourceIPs: z.array(z.string().min(1)).optional(),
			hostnames: z.array(z.string().min(1)).optional(),
		}),
	}),
	'policyManagement.deleteAntiSpoofingPolicies': z.strictObject({
		policy_id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'policyManagement.listAntiSpoofingBypassPolicies': z.strictObject({
		pageSize: z.number().int().min(1).max(100).optional(),
		pageToken: z.string().min(1).optional(),
	}),
	'policyManagement.createAntiSpoofingBypassPolicies': z.strictObject({
		body: z.strictObject({
			description: z.string().min(1),
			option: z.enum(['disable_bypass', 'enable_bypass']),
			from: z.strictObject({
				type: z
					.enum([
						'everyone',
						'internal_addresses',
						'external_addresses',
						'email_domain',
						'profile_group',
						'address_attribute_value',
						'individual_email_address',
					])
					.optional(),
				groupId: z.unknown().optional(),
				domain: z.string().min(1).optional(),
				emailAddress: z.string().min(1).optional(),
				attribute: z
					.strictObject({
						id: z.string().min(1).optional(),
						value: z.string().min(1).optional(),
					})
					.optional(),
			}),
			to: z.strictObject({
				type: z
					.enum([
						'everyone',
						'internal_addresses',
						'external_addresses',
						'email_domain',
						'profile_group',
						'address_attribute_value',
						'individual_email_address',
					])
					.optional(),
				groupId: z.unknown().optional(),
				domain: z.string().min(1).optional(),
				emailAddress: z.string().min(1).optional(),
				attribute: z
					.strictObject({
						id: z.string().min(1).optional(),
						value: z.string().min(1).optional(),
					})
					.optional(),
			}),
			enabled: z.boolean().optional(),
			enforced: z.boolean().optional(),
			fromDateTime: z.string().min(1).optional(),
			toDateTime: z.string().min(1).optional(),
			fromEternal: z.boolean().optional(),
			toEternal: z.boolean().optional(),
			override: z.boolean().optional(),
			bidirectional: z.boolean().optional(),
			spfDomains: z.array(z.string().min(1)),
		}),
	}),
	'policyManagement.getAntiSpoofingBypassPolicies': z.strictObject({
		policy_id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'policyManagement.updateAntiSpoofingBypassPolicies': z.strictObject({
		policy_id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			description: z.string().min(1).optional(),
			option: z.enum(['disable_bypass', 'enable_bypass']).optional(),
			fromPart: z.enum(['both']).optional(),
			from: z
				.strictObject({
					type: z
						.enum([
							'everyone',
							'internal_addresses',
							'external_addresses',
							'email_domain',
							'profile_group',
							'address_attribute_value',
							'individual_email_address',
						])
						.optional(),
					groupId: z.unknown().optional(),
					domain: z.string().min(1).optional(),
					emailAddress: z.string().min(1).optional(),
					attribute: z
						.strictObject({
							id: z.string().min(1).optional(),
							value: z.string().min(1).optional(),
						})
						.optional(),
				})
				.optional(),
			to: z
				.strictObject({
					type: z
						.enum([
							'everyone',
							'internal_addresses',
							'external_addresses',
							'email_domain',
							'profile_group',
							'address_attribute_value',
							'individual_email_address',
						])
						.optional(),
					groupId: z.unknown().optional(),
					domain: z.string().min(1).optional(),
					emailAddress: z.string().min(1).optional(),
					attribute: z
						.strictObject({
							id: z.string().min(1).optional(),
							value: z.string().min(1).optional(),
						})
						.optional(),
				})
				.optional(),
			enabled: z.boolean().optional(),
			fromDateTime: z.string().min(1).optional(),
			toDateTime: z.string().min(1).optional(),
			fromEternal: z.boolean().optional(),
			toEternal: z.boolean().optional(),
			override: z.boolean().optional(),
			bidirectional: z.boolean().optional(),
			spfDomains: z.array(z.string().min(1)).optional(),
		}),
	}),
	'policyManagement.deleteAntiSpoofingBypassPolicies': z.strictObject({
		policy_id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'policyManagement.listDnsAuthenticationOutboundDefinitions': z.strictObject({
		pageSize: z.number().int().min(1).max(100).optional(),
		pageToken: z.string().min(1).optional(),
	}),
	'policyManagement.createDnsAuthenticationOutboundDefinitions': z.strictObject(
		{
			body: z.strictObject({
				description: z.string().min(1),
				domain: z.string().min(1),
				selector: z.string().min(1).optional(),
				signDkim: z.boolean().optional(),
				keyLength: numeric.optional(),
			}),
		},
	),
	'policyManagement.getDnsAuthenticationOutboundDefinitions': z.strictObject({
		definition_id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'policyManagement.updateDnsAuthenticationOutboundDefinitions': z.strictObject(
		{
			definition_id: z.union([pathId, z.number().int().nonnegative()]),
			body: z.strictObject({
				description: z.string().min(1).optional(),
				signDkim: z.boolean().optional(),
			}),
		},
	),
	'policyManagement.deleteDnsAuthenticationOutboundDefinitions': z.strictObject(
		{ definition_id: z.union([pathId, z.number().int().nonnegative()]) },
	),
	'policyManagement.verifyOutboundDnsAuthentication': z.strictObject({
		definition_id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'policyManagement.listDnsAuthenticationOutboundPolicies': z.strictObject({
		pageSize: z.number().int().min(1).max(100).optional(),
		pageToken: z.string().min(1).optional(),
	}),
	'policyManagement.createDnsAuthenticationOutboundPolicies': z.strictObject({
		body: z.strictObject({
			description: z.string().min(1),
			definitionId: z.string().min(1).optional(),
			fromPart: z.enum(['envelope_from', 'header_from', 'both']),
			from: z.strictObject({
				type: z
					.enum([
						'everyone',
						'internal_addresses',
						'external_addresses',
						'email_domain',
						'profile_group',
						'address_attribute_value',
						'individual_email_address',
					])
					.optional(),
				groupId: z.unknown().optional(),
				domain: z.string().min(1).optional(),
				emailAddress: z.string().min(1).optional(),
				attribute: z
					.strictObject({
						id: z.string().min(1).optional(),
						value: z.string().min(1).optional(),
					})
					.optional(),
			}),
			to: z.strictObject({
				type: z
					.enum([
						'everyone',
						'internal_addresses',
						'external_addresses',
						'email_domain',
						'profile_group',
						'address_attribute_value',
						'individual_email_address',
					])
					.optional(),
				groupId: z.unknown().optional(),
				domain: z.string().min(1).optional(),
				emailAddress: z.string().min(1).optional(),
				attribute: z
					.strictObject({
						id: z.string().min(1).optional(),
						value: z.string().min(1).optional(),
					})
					.optional(),
			}),
			enabled: z.boolean().optional(),
			fromDateTime: z.string().min(1).optional(),
			toDateTime: z.string().min(1).optional(),
			fromEternal: z.boolean().optional(),
			toEternal: z.boolean().optional(),
			override: z.boolean().optional(),
			bidirectional: z.boolean().optional(),
			sourceIPs: z.array(z.string().min(1)).optional(),
		}),
	}),
	'policyManagement.getDnsAuthenticationOutboundPolicies': z.strictObject({
		policy_id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'policyManagement.updateDnsAuthenticationOutboundPolicies': z.strictObject({
		policy_id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			description: z.string().min(1).optional(),
			definitionId: z.string().min(1).optional(),
			fromPart: z.enum(['envelope_from', 'header_from', 'both']).optional(),
			from: z
				.strictObject({
					type: z
						.enum([
							'everyone',
							'internal_addresses',
							'external_addresses',
							'email_domain',
							'profile_group',
							'address_attribute_value',
							'individual_email_address',
						])
						.optional(),
					groupId: z.unknown().optional(),
					domain: z.string().min(1).optional(),
					emailAddress: z.string().min(1).optional(),
					attribute: z
						.strictObject({
							id: z.string().min(1).optional(),
							value: z.string().min(1).optional(),
						})
						.optional(),
				})
				.optional(),
			to: z
				.strictObject({
					type: z
						.enum([
							'everyone',
							'internal_addresses',
							'external_addresses',
							'email_domain',
							'profile_group',
							'address_attribute_value',
							'individual_email_address',
						])
						.optional(),
					groupId: z.unknown().optional(),
					domain: z.string().min(1).optional(),
					emailAddress: z.string().min(1).optional(),
					attribute: z
						.strictObject({
							id: z.string().min(1).optional(),
							value: z.string().min(1).optional(),
						})
						.optional(),
				})
				.optional(),
			enabled: z.boolean().optional(),
			fromDateTime: z.string().min(1).optional(),
			toDateTime: z.string().min(1).optional(),
			fromEternal: z.boolean().optional(),
			toEternal: z.boolean().optional(),
			override: z.boolean().optional(),
			bidirectional: z.boolean().optional(),
			sourceIPs: z.array(z.string().min(1)).optional(),
		}),
	}),
	'policyManagement.deleteDnsAuthenticationOutboundPolicies': z.strictObject({
		policy_id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'policyManagement.listBlockedSendersPolicies': z.strictObject({
		pageSize: z.number().int().min(1).max(100).optional(),
		pageToken: z.string().min(1).optional(),
	}),
	'policyManagement.createBlockedSendersPolicies': z.strictObject({
		body: z.strictObject({
			description: z.string().min(1),
			option: z.enum(['no_action', 'block_sender']),
			fromPart: z.enum(['envelope_from', 'header_from', 'both']),
			from: z.strictObject({
				type: z
					.enum([
						'everyone',
						'internal_addresses',
						'external_addresses',
						'email_domain',
						'profile_group',
						'address_attribute_value',
						'individual_email_address',
					])
					.optional(),
				groupId: z.unknown().optional(),
				domain: z.string().min(1).optional(),
				emailAddress: z.string().min(1).optional(),
				attribute: z
					.strictObject({
						id: z.string().min(1).optional(),
						value: z.string().min(1).optional(),
					})
					.optional(),
			}),
			to: z.strictObject({
				type: z
					.enum([
						'everyone',
						'internal_addresses',
						'external_addresses',
						'email_domain',
						'profile_group',
						'address_attribute_value',
						'individual_email_address',
					])
					.optional(),
				groupId: z.unknown().optional(),
				domain: z.string().min(1).optional(),
				emailAddress: z.string().min(1).optional(),
				attribute: z
					.strictObject({
						id: z.string().min(1).optional(),
						value: z.string().min(1).optional(),
					})
					.optional(),
			}),
			enabled: z.boolean().optional(),
			enforced: z.boolean().optional(),
			fromDateTime: z.string().min(1).optional(),
			toDateTime: z.string().min(1).optional(),
			fromEternal: z.boolean().optional(),
			toEternal: z.boolean().optional(),
			override: z.boolean().optional(),
			bidirectional: z.boolean().optional(),
			sourceIPs: z.array(z.string().min(1)).optional(),
		}),
	}),
	'policyManagement.getBlockedSendersPolicies': z.strictObject({
		policy_id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'policyManagement.updateBlockedSendersPolicies': z.strictObject({
		policy_id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			description: z.string().min(1).optional(),
			option: z.enum(['no_action', 'block_sender']).optional(),
			fromPart: z.enum(['envelope_from', 'header_from', 'both']).optional(),
			from: z
				.strictObject({
					type: z
						.enum([
							'everyone',
							'internal_addresses',
							'external_addresses',
							'email_domain',
							'profile_group',
							'address_attribute_value',
							'individual_email_address',
						])
						.optional(),
					groupId: z.unknown().optional(),
					domain: z.string().min(1).optional(),
					emailAddress: z.string().min(1).optional(),
					attribute: z
						.strictObject({
							id: z.string().min(1).optional(),
							value: z.string().min(1).optional(),
						})
						.optional(),
				})
				.optional(),
			to: z
				.strictObject({
					type: z
						.enum([
							'everyone',
							'internal_addresses',
							'external_addresses',
							'email_domain',
							'profile_group',
							'address_attribute_value',
							'individual_email_address',
						])
						.optional(),
					groupId: z.unknown().optional(),
					domain: z.string().min(1).optional(),
					emailAddress: z.string().min(1).optional(),
					attribute: z
						.strictObject({
							id: z.string().min(1).optional(),
							value: z.string().min(1).optional(),
						})
						.optional(),
				})
				.optional(),
			enabled: z.boolean().optional(),
			fromDateTime: z.string().min(1).optional(),
			toDateTime: z.string().min(1).optional(),
			fromEternal: z.boolean().optional(),
			toEternal: z.boolean().optional(),
			override: z.boolean().optional(),
			bidirectional: z.boolean().optional(),
			sourceIPs: z.array(z.string().min(1)).optional(),
		}),
	}),
	'policyManagement.deleteBlockedSendersPolicies': z.strictObject({
		policy_id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'archive.getMessageDetail': z.strictObject({
		body: z.strictObject({
			data: z.array(z.strictObject({ id: z.string().min(1) })).min(1),
			meta: meta.optional(),
		}),
	}),
	'archive.getMessageList': z.strictObject({
		body: z.strictObject({
			data: z
				.array(
					z.strictObject({
						end: z.string().min(1).optional(),
						includeAliases: z.boolean().optional(),
						includeDelegates: z.boolean().optional(),
						mailbox: z.string().min(1).optional(),
						start: z.string().min(1).optional(),
						view: z.enum(['INBOX', 'SENT']).optional(),
					}),
				)
				.min(1),
			meta: meta.optional(),
		}),
	}),
	'archive.search': z.strictObject({
		body: z.strictObject({
			data: z
				.array(
					z.strictObject({
						admin: z.boolean().optional(),
						query: z.string().min(1),
					}),
				)
				.min(1),
			meta: meta.optional(),
		}),
	}),
	'archive.getMessagePart': z.strictObject({
		body: z.strictObject({
			data: z
				.array(
					z.strictObject({
						context: z.enum(['DELIVERED', 'RECEIVED']),
						extractFromHtml: z.boolean().optional(),
						id: z.string().min(1),
						mailbox: z.string().min(1).optional(),
						stripDangerous: z.boolean().optional(),
						stripImg: z.boolean().optional(),
						stripStyles: z.boolean().optional(),
						transposeInlineCID: z.boolean().optional(),
						type: z.enum([
							'HTML',
							'PLAIN',
							'RFC822',
							'TRANSMISSION_MESSAGE_BODY',
						]),
					}),
				)
				.min(1),
			meta: meta.optional(),
		}),
	}),
	'archive.getFile': z.strictObject({
		body: z.strictObject({
			data: z.array(z.strictObject({ id: z.string().min(1) })).min(1),
			meta: meta.optional(),
		}),
	}),
	'dataretention.addMessagesToSmartTag': z.strictObject({
		smartTagId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({ messageIds: z.array(z.string().min(1)).min(1) }),
	}),
	'dataretention.updateMessageVisibility': z.strictObject({
		body: z.strictObject({
			visible: z.boolean(),
			messageIds: z.array(z.string().min(1)).min(1),
		}),
	}),
	'dataretention.searchMessagesInSmartTag': z.strictObject({
		smartTagId: z.union([pathId, z.number().int().nonnegative()]),
		pageSize: z.string().min(1).optional(),
		pageToken: z.string().min(1).optional(),
		body: z.strictObject({
			startDateTime: z.string().min(1).optional(),
			endDateTime: z.string().min(1).optional(),
		}),
	}),
	'dataretention.getSmartTags': z.strictObject({
		pageSize: z.string().min(1).optional(),
		pageToken: z.string().min(1).optional(),
	}),
	'dataretention.updateRetentionAdjustment': z.strictObject({
		body: z.strictObject({
			messageIds: z.array(z.string().min(1)).min(1),
			retainDays: z.number().int(),
		}),
	}),
	'byoThreatIntelligence.createBatch': z.strictObject({
		body: z.strictObject({
			data: z
				.array(
					z.strictObject({
						hashList: z.array(
							z.strictObject({
								description: z.string().min(1).optional(),
								hash: z.string().min(1),
								provider: z.string().min(1).optional(),
							}),
						),
						operationType: z.enum(['BLOCK', 'DELETE', 'ALLOW']),
					}),
				)
				.min(1),
			meta: meta.optional(),
		}),
	}),
	'byoThreatIntelligence.deleteBatch': z.strictObject({
		body: z.strictObject({
			data: z.array(z.strictObject({ id: z.string().min(1) })).min(1),
			meta: meta.optional(),
		}),
	}),
	'ttp.createRemediation': z.strictObject({
		body: z.strictObject({
			data: z
				.array(
					z.strictObject({
						end: z.string().min(1).optional(),
						messageIds: z.array(z.string().min(1)).optional(),
						reason: z.string().min(1),
						searchBy: z.enum(['hash', 'message_ids', 'url']),
						start: z.string().min(1).optional(),
						hash: z.string().min(1).optional(),
						url: z.string().min(1).optional(),
					}),
				)
				.min(1),
			meta: meta.optional(),
		}),
	}),
	'ttp.searchHash': z.strictObject({
		body: z.strictObject({
			data: z.array(z.strictObject({ hashes: z.array(z.unknown()) })).min(1),
			meta: meta.optional(),
		}),
	}),
	'ttp.getFeed': z.strictObject({
		body: z.strictObject({
			data: z
				.array(
					z.strictObject({
						compress: z.boolean().optional(),
						end: z.string().min(1).optional(),
						feedType: z.enum(['malware_customer', 'malware_grid']).optional(),
						fileType: z.enum(['csv', 'stix']).optional(),
						start: z.string().min(1).optional(),
						token: z.string().min(1).optional(),
					}),
				)
				.min(1)
				.optional(),
		}),
	}),
	'attribute.findAttributeTypes': z.strictObject({
		body: z.strictObject({
			data: z.array(
				z.strictObject({
					filterBy: z
						.strictObject({
							fieldName: z.string().min(1).optional(),
							value: z.record(z.string(), z.unknown()).optional(),
						})
						.optional(),
					searchBy: z
						.strictObject({
							fieldName: z.string().min(1).optional(),
							value: z.record(z.string(), z.unknown()).optional(),
						})
						.optional(),
				}),
			),
			meta: meta.optional(),
		}),
	}),
	'user.addDelegateUser': z.strictObject({
		body: z.strictObject({
			data: z
				.array(
					z.strictObject({
						delegateAddress: z.string().min(1),
						primaryAddress: z.string().min(1),
					}),
				)
				.min(1),
			meta: meta.optional(),
		}),
	}),
	'user.addToPurgeList': z.strictObject({
		body: z.strictObject({
			data: z
				.array(z.strictObject({ emailAddresses: z.array(z.unknown()) }))
				.min(1),
			meta: meta.optional(),
		}),
	}),
	'user.getAttributes': z.strictObject({
		body: z.strictObject({
			data: z.array(z.strictObject({ emailAddress: z.string().min(1) })),
			meta: meta.optional(),
		}),
	}),
	'user.getMostUsedContacts': z.strictObject({}),
	'user.importUsers': z.strictObject({
		body: z
			.strictObject({
				file: binaryFile,
				fileType: z.enum(['csv', 'xls', 'xlsx']),
				groupId: pathId.optional(),
				clearGroup: z.boolean().optional(),
				allowAddressMigration: z.boolean().optional(),
				notifyEmailAddress: z.string().optional(),
			})
			.refine((v) => !v.clearGroup || !!v.groupId),
	}),
	'user.removeAlias': z.strictObject({
		body: z.strictObject({
			data: z
				.array(
					z.strictObject({
						alias: z.string().min(1),
						aliasFor: z.string().min(1),
					}),
				)
				.min(1),
			meta: meta.optional(),
		}),
	}),
	'user.removeDelegateUser': z.strictObject({
		body: z.strictObject({
			data: z.array(z.strictObject({ id: z.string().min(1) })).min(1),
			meta: meta.optional(),
		}),
	}),
	'user.removeFromPurgeList': z.strictObject({
		body: z.strictObject({
			data: z
				.array(z.strictObject({ emailAddresses: z.array(z.unknown()) }))
				.min(1),
			meta: meta.optional(),
		}),
	}),
	'user.updateAlias': z.strictObject({
		body: z.strictObject({
			data: z
				.array(
					z.strictObject({
						alias: z.string().min(1),
						aliasFor: z.string().min(1),
					}),
				)
				.min(1),
			meta: meta.optional(),
		}),
	}),
	'user.updateAttributes': z.strictObject({
		body: z.strictObject({
			data: z
				.array(
					z.strictObject({
						attributes: z.array(
							z.strictObject({
								id: z.string().min(1).optional(),
								value: z.string().min(1).optional(),
							}),
						),
						emailAddress: z.string().min(1),
					}),
				)
				.min(1),
			meta: meta.optional(),
		}),
	}),
	'user.update': z.strictObject({
		body: z.strictObject({
			data: z
				.array(
					z.strictObject({
						accountDisabled: z.boolean().optional(),
						accountLocked: z.boolean().optional(),
						allowPop: z.boolean().optional(),
						allowSmtp: z.boolean().optional(),
						archiveStartDate: z.string().min(1).optional(),
						emailAddress: z.string().min(1),
						forcePasswordChange: z.boolean().optional(),
						name: z.string().min(1).optional(),
						password: z.string().min(1).optional(),
						passwordNeverExpires: z.boolean().optional(),
					}),
				)
				.min(1),
			meta: meta.optional(),
		}),
	}),
	'user.getUsers': z.strictObject({
		emailAddress: z.string().min(1).optional(),
		domain: z.string().min(1).optional(),
		includeAliases: z.boolean().optional(),
		pageSize: z.number().int().min(1).max(100).optional(),
		pageToken: z.string().min(1).optional(),
	}),
	'user.createUsers': z.strictObject({
		body: z.strictObject({
			accountCode: z.string().min(1).optional(),
			emailAddress: z.string().min(1),
			name: z.string().min(1).optional(),
			password: z.string().min(1).optional(),
			forcePasswordChange: z.boolean().optional(),
		}),
	}),
	'authz.listRoles': z.strictObject({
		pageSize: z.number().int().min(1).max(100).optional(),
		pageToken: z.string().min(1).optional(),
		name: z.string().min(1).optional(),
		fields: z.array(z.string().min(1)).optional(),
		orderBy: z.array(z.string().min(1)).optional(),
	}),
	'authz.createRoles': z.strictObject({
		body: z.strictObject({
			name: z.string().min(1),
			description: z.string().min(1),
			securitySettings: z
				.strictObject({
					manageApplicationRoles: z.boolean(),
					manageApplicationAndProtectedRoles: z.boolean(),
				})
				.optional(),
			accessRights: z
				.strictObject({ permissions: z.array(z.string().min(1)) })
				.optional(),
		}),
	}),
	'authz.getRolesExport': z.strictObject({
		format: z.enum(['csv']).optional(),
		header: z.boolean().optional(),
		charset: z.string().min(1).optional(),
		fields: z.array(z.string().min(1)).optional(),
		orderBy: z.array(z.string().min(1)).optional(),
	}),
	'authz.getRolesTemplate': z.strictObject({}),
	'authz.getRole': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'authz.updateRoles': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			name: z.string().min(1).optional(),
			description: z.string().min(1).optional(),
			securitySettings: z
				.strictObject({
					manageApplicationRoles: z.boolean(),
					manageApplicationAndProtectedRoles: z.boolean(),
				})
				.optional(),
			accessRights: z
				.strictObject({ permissions: z.array(z.string().min(1)) })
				.optional(),
		}),
	}),
	'authz.deleteRoles': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'authz.createRolesCopy': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			name: z.string().min(1),
			description: z.string().min(1),
		}),
	}),
	'authz.listRolesPrincipals': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		pageSize: z.number().int().min(1).max(100).optional(),
		pageToken: z.string().min(1).optional(),
		name: z.string().min(1).optional(),
		nameExact: z.string().min(1).optional(),
		email: z.string().min(1).optional(),
		emailExact: z.string().min(1).optional(),
		operator: z.enum(['and', 'or']).optional(),
		fields: z.array(z.string().min(1)).optional(),
		orderBy: z.array(z.string().min(1)).optional(),
	}),
	'authz.createRolesPrincipals': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.array(z.string().min(1)).min(1),
	}),
	'authz.deleteRolesPrincipals': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.array(z.string().min(1)).min(1),
	}),
	'authz.getRolesPrincipalsExport': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		format: z.enum(['csv']).optional(),
		header: z.boolean().optional(),
		charset: z.string().min(1).optional(),
		fields: z.array(z.string().min(1)).optional(),
		orderBy: z.array(z.string().min(1)).optional(),
	}),
	'authz.getPrincipals': z.strictObject({
		pageSize: z.number().int().min(1).max(100).optional(),
		pageToken: z.string().min(1).optional(),
		name: z.string().min(1).optional(),
		nameExact: z.string().min(1).optional(),
		email: z.string().min(1).optional(),
		emailExact: z.string().min(1).optional(),
		operator: z.enum(['and', 'or']).optional(),
		active: z.boolean().optional(),
		fields: z.array(z.string().min(1)).optional(),
		orderBy: z.array(z.string().min(1)).optional(),
	}),
	'authz.getPrincipalsExport': z.strictObject({
		format: z.enum(['csv']).optional(),
		header: z.boolean().optional(),
		charset: z.string().min(1).optional(),
		fields: z.array(z.string().min(1)).optional(),
		orderBy: z.array(z.string().min(1)).optional(),
	}),
	'directory.getAttributeTypes': z.strictObject({
		origin: z.enum(['directory', 'local']).optional(),
		pageSize: z.number().int().min(1).max(1000).optional(),
		pageToken: z.string().min(1).optional(),
		includeCount: z.boolean().optional(),
	}),
	'directory.listGroups': z.strictObject({
		origin: z.enum(['directory', 'local']).optional(),
		displayNameLike: z.string().min(1).optional(),
		uniqueId: z.array(z.string().min(1)).optional(),
		parentGroupId: z.string().min(1).optional(),
		includeMemberCount: z.enum(['all']).optional(),
		pageToken: z.string().min(1).optional(),
		pageSize: z.number().int().positive().optional(),
	}),
	'directory.createGroups': z.strictObject({
		body: z.strictObject({
			parentId: z.string().min(1).optional(),
			displayName: z.string().min(1).optional(),
		}),
	}),
	'directory.getGroup': z.strictObject({
		groupId: z.union([pathId, z.number().int().nonnegative()]),
		includeMemberCount: z.enum(['all']).optional(),
	}),
	'directory.updateGroups': z.strictObject({
		groupId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			displayName: z.string().min(1).optional(),
			parentId: z.string().min(1).optional().nullable(),
		}),
	}),
	'directory.deleteGroups': z.strictObject({
		groupId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'directory.getGroupsChildren': z.strictObject({
		groupId: z.union([pathId, z.number().int().nonnegative()]),
		origin: z.enum(['directory', 'local']).optional(),
		displayNameLike: z.string().min(1).optional(),
		includeCount: z.boolean().optional(),
		includeMemberCount: z.enum(['all']).optional(),
		pageSize: z.number().int().optional(),
		pageToken: z.string().min(1).optional(),
	}),
	'directory.listGroupMembers': z.strictObject({
		groupId: z.union([pathId, z.number().int().nonnegative()]),
		displayNameLike: z.string().min(1).optional(),
		ownership: z.enum(['internal', 'external']).optional(),
		domain: z.string().min(1).optional(),
		memberTypes: z.enum(['all', 'user']).optional(),
		includeCount: z.boolean().optional(),
		pageToken: z.string().min(1).optional(),
		pageSize: z.number().int().positive().optional(),
	}),
	'directory.addGroupMembers': z.strictObject({
		groupId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			members: z
				.array(
					z.union([
						z.strictObject({
							memberType: z.enum(['address', 'domain']),
							memberId: pathId,
							notes: z.string().optional(),
						}),
						z.strictObject({
							memberType: z.enum(['address', 'domain']),
							value: z.string().min(1),
							notes: z.string().optional(),
						}),
					]),
				)
				.min(1),
		}),
	}),
	'directory.deleteGroupMembers': z.strictObject({
		groupId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			members: z
				.array(
					z.union([
						z.strictObject({
							memberType: z.enum(['address', 'domain']),
							memberId: pathId,
						}),
						z.strictObject({
							memberType: z.enum(['address', 'domain']),
							all: z.literal(true),
						}),
					]),
				)
				.min(1),
		}),
	}),
	'account.getEmergencyContact': z.strictObject({}),
	'account.updateEmergencyContact': z.strictObject({
		body: z.strictObject({
			contactName: z.string().min(1).optional(),
			contactEmailAddress: z.string().min(1).optional(),
			mobilePhone: z.string().min(1).optional(),
			telephone: z.string().min(1).optional(),
			alternateEmailAddresses: z.array(z.string().min(1)).optional(),
		}),
	}),
	'identity.get': z.strictObject({}),
	'archive.getArchivedMessageSearchLogs': z.strictObject({
		body: z.strictObject({
			data: z.array(z.strictObject({ query: z.string().min(1).optional() })),
			meta: meta.optional(),
		}),
	}),
	'archive.getSearchLogs': z.strictObject({
		body: z.strictObject({
			data: z.array(
				z.strictObject({
					end: z.string().min(1).optional(),
					query: z.string().min(1).optional(),
					start: z.string().min(1).optional(),
				}),
			),
			meta: meta.optional(),
		}),
	}),
	'archive.getViewLogs': z.strictObject({
		body: z.strictObject({
			data: z.array(
				z.strictObject({
					end: z.string().min(1).optional(),
					query: z.string().min(1).optional(),
					start: z.string().min(1).optional(),
				}),
			),
			meta: meta.optional(),
		}),
	}),
	'dlp.getLogs': z.strictObject({
		body: z.strictObject({
			data: z.array(
				z.strictObject({
					actions: z
						.array(
							z.enum([
								'unknown',
								'delete',
								'hold',
								'bounce',
								'smart_folder',
								'disable_smart_folder',
								'content_expire',
								'meta_expire',
								'stationery',
								'disable_stationery',
								'gcc',
								'secure_delivery',
								'delivery_route',
								'document_policy',
								'disable_document_policy',
								'secure_messaging',
								'disable_secure_messaging_policy',
								'attach_set_policy',
								'remove_email',
								'tag',
								'link',
								'block',
								'none',
								'notification',
							]),
						)
						.optional(),
					from: z.string().min(1).optional(),
					oldestFirst: z.boolean().optional(),
					query: z.string().min(1).optional(),
					routes: z
						.array(z.enum(['all', 'internal', 'outbound', 'inbound']))
						.optional(),
					searchField: z
						.enum([
							'senderAddress',
							'recipientAddress',
							'subject',
							'policy',
							'all',
						])
						.optional(),
					to: z.string().min(1).optional(),
				}),
			),
			meta: meta.optional(),
		}),
	}),
	'ttp.getAttachmentLogs': z.strictObject({
		body: z.strictObject({
			data: z.array(
				z.strictObject({
					from: z.string().min(1).optional(),
					oldestFirst: z.boolean().optional(),
					result: z
						.enum(['all', 'safe', 'malicious', 'timeout', 'error', 'unsafe'])
						.optional(),
					route: z.enum(['all', 'internal', 'outbound', 'inbound']).optional(),
					to: z.string().min(1).optional(),
				}),
			),
			meta: meta.optional(),
		}),
	}),
	'ttp.getImpersonationLogs': z.strictObject({
		body: z.strictObject({
			data: z.array(
				z.strictObject({
					actions: z.array(z.enum(['hold', 'bounce', 'none'])).optional(),
					from: z.string().min(1).optional(),
					identifiers: z
						.array(
							z.enum([
								'similar_internal_domain',
								'newly_observed_domain',
								'internal_user_name',
								'reply_address_mismatch',
								'targeted_threat_dictionary',
								'custom_external_domain',
								'mimecast_external_domain',
								'advanced_similar_internal_domain',
								'advanced_custom_external_domain',
								'advanced_mimecast_external_domain',
								'custom_name_list',
							]),
						)
						.optional(),
					oldestFirst: z.boolean().optional(),
					query: z.string().min(1).optional(),
					searchField: z
						.enum([
							'senderAddress',
							'recipientAddress',
							'subject',
							'definition',
							'all',
						])
						.optional(),
					taggedMalicious: z.boolean().optional(),
					to: z.string().min(1).optional(),
				}),
			),
			meta: meta.optional(),
		}),
	}),
	'ttp.getUrlLogs': z.strictObject({
		body: z.strictObject({
			data: z.array(
				z.strictObject({
					from: z.string().min(1).optional(),
					oldestFirst: z.boolean().optional(),
					route: z.enum(['all', 'internal', 'outbound', 'inbound']).optional(),
					scanResult: z
						.enum(['clean', 'malicious', 'suspicious', 'all'])
						.optional(),
					to: z.string().min(1).optional(),
				}),
			),
			meta: meta.optional(),
		}),
	}),
	'domain.verify': z.strictObject({
		body: z.strictObject({
			data: z
				.array(
					z.strictObject({
						domain: z.string().min(1),
						inboundType: z.enum(['any', 'smtp', 'ldap', 'known']).optional(),
					}),
				)
				.min(1),
			meta: meta.optional(),
		}),
	}),
	'domain.listExternalDomains': z.strictObject({
		pageSize: z.number().int().min(1).max(100).optional(),
		pageToken: z.string().min(1).optional(),
	}),
	'domain.getExternalDomains': z.strictObject({
		domain_id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'domain.listPendingDomains': z.strictObject({
		pageSize: z.number().int().min(1).max(100).optional(),
		pageToken: z.string().min(1).optional(),
	}),
	'domain.createPendingDomains': z.strictObject({
		body: z.strictObject({
			domains: z
				.array(
					z.strictObject({
						domain: z.string().min(1),
						inboundType: z.enum([
							'any',
							'smtp',
							'ldap',
							'known',
							'backup_mx',
							'smtp_null',
						]),
						local: z.boolean().optional(),
					}),
				)
				.min(1)
				.optional(),
		}),
	}),
	'domain.getPendingDomains': z.strictObject({
		domain_id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'domain.deletePendingDomains': z.strictObject({
		domain_id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'domain.verifyPending': z.strictObject({
		body: z.strictObject({
			domains: z
				.array(
					z.strictObject({
						domain: z.string().min(1),
						inboundType: z.enum([
							'any',
							'smtp',
							'ldap',
							'known',
							'backup_mx',
							'smtp_null',
						]),
					}),
				)
				.min(1)
				.optional(),
		}),
	}),
	'domain.listInternalDomains': z.strictObject({
		pageSize: z.number().int().min(1).max(100).optional(),
		pageToken: z.string().min(1).optional(),
	}),
	'domain.getInternalDomains': z.strictObject({
		domain_id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'domain.updateInternalDomains': z.strictObject({
		domain_id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			inboundType: z.enum([
				'any',
				'smtp',
				'ldap',
				'known',
				'backup_mx',
				'smtp_null',
			]),
		}),
	}),
	'domain.getInternalDomainsM365Lookup': z.strictObject({
		integration_id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'domain.verifyInternal': z.strictObject({
		body: z.strictObject({
			domains: z.array(z.string().min(1)).min(1).optional(),
		}),
	}),
	'awarenessTraining.getCompanyWatchlistDetails': z.strictObject({
		body: z.strictObject({
			data: z.array(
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
			),
			meta: meta.optional(),
		}),
	}),
	'awarenessTraining.getCompanyWatchlistSummary': z.strictObject({}),
	'awarenessTraining.getCampaignUserData': z.strictObject({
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
						id: z.string().min(1),
						searchBy: z.record(z.string(), z.unknown()).optional(),
					}),
				)
				.min(1),
			meta: meta.optional(),
		}),
	}),
	'security.remediateEvent': z.strictObject({
		eventId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			reason: z.string().min(1),
			actionType: z.enum(['MANUAL_DELETE', 'RELEASE']),
		}),
	}),
	'security.getRemediationStatus': z.strictObject({
		eventId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'security.bulkRemediation': z.strictObject({
		body: z.strictObject({
			reason: z.string().min(1),
			actionType: z.enum(['MANUAL_DELETE', 'RELEASE']),
			processingIds: z.array(z.string().min(1)),
		}),
	}),
	'security.getBulkRemediationStatusByBatchId': z.strictObject({
		batchId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'siem.getEventsCg': z.strictObject({
		types: z
			.enum([
				'av',
				'delivery',
				'internal email protect',
				'impersonation protect',
				'journal',
				'process',
				'receipt',
				'attachment protect',
				'spam',
				'url protect',
			])
			.optional(),
		dateRangeStartsAt: z.string().min(1).optional(),
		dateRangeEndsAt: z.string().min(1).optional(),
		pageSize: z.number().int().min(1).max(100).optional(),
		nextPage: z.string().min(1).optional(),
	}),
	'siem.getBatchEventsCg': z.strictObject({
		type: z
			.enum([
				'av',
				'delivery',
				'internal email protect',
				'impersonation protect',
				'journal',
				'process',
				'receipt',
				'attachment protect',
				'spam',
				'url protect',
			])
			.optional(),
		dateRangeStartsAt: z.string().min(1).optional(),
		dateRangeEndsAt: z.string().min(1).optional(),
		nextPage: z.string().min(1).optional(),
		pageSize: z.number().int().min(1).max(100).optional(),
	}),
	'threats.getGatewayDetectionStats': z.strictObject({
		timestampRangeStartsAt: z.string().min(1),
		timestampRangeEndsAt: z.string().min(1).optional(),
		type: z.enum(['spam', 'malware']),
	}),
	'threats.getUrlClickStats': z.strictObject({
		timestampRangeStartsAt: z.string().min(1),
		timestampRangeEndsAt: z.string().min(1).optional(),
	}),
	'threats.getAttachmentScanStats': z.strictObject({
		timestampRangeStartsAt: z.string().min(1),
		timestampRangeEndsAt: z.string().min(1).optional(),
	}),
	'threats.getImpersonationStats': z.strictObject({
		timestampRangeStartsAt: z.string().min(1),
		timestampRangeEndsAt: z.string().min(1).optional(),
	}),
	'threats.getPhishingStats': z.strictObject({
		timestampRangeStartsAt: z.string().min(1),
		timestampRangeEndsAt: z.string().min(1).optional(),
	}),
	'threats.getSuspiciousStats': z.strictObject({
		timestampRangeStartsAt: z.string().min(1),
		timestampRangeEndsAt: z.string().min(1).optional(),
	}),
	'threats.getUnwantedStats': z.strictObject({
		timestampRangeStartsAt: z.string().min(1),
		timestampRangeEndsAt: z.string().min(1).optional(),
	}),
	'threats.getStatsBySender': z.strictObject({
		timestampRangeStartsAt: z.string().min(1),
		timestampRangeEndsAt: z.string().min(1).optional(),
		pageToken: z.string().min(1).optional(),
		email: z.string().min(1).optional(),
		pageSize: z.number().int().min(1).max(100).optional(),
		orderBy: z.string().min(1).optional(),
		limit: z.number().int().min(1).max(1000).optional(),
	}),
	'threats.getStatsByRecipient': z.strictObject({
		timestampRangeStartsAt: z.string().min(1),
		timestampRangeEndsAt: z.string().min(1).optional(),
		pageToken: z.string().min(1).optional(),
		email: z.string().min(1).optional(),
		pageSize: z.number().int().min(1).max(100).optional(),
		orderBy: z.string().min(1).optional(),
		limit: z.number().int().min(1).max(1000).optional(),
	}),
	'threats.listEvents': z.strictObject({
		timestampRangeStartsAt: z.string().min(1),
		timestampRangeEndsAt: z.string().min(1).optional(),
		analysis: z
			.array(z.enum(['malware', 'phishing', 'spam', 'suspicious', 'unwanted']))
			.optional(),
		status: z
			.array(
				z.enum([
					'blocked',
					'rejected',
					'delivered',
					'held',
					'bounced',
					'unknown',
				]),
			)
			.optional(),
		direction: z.array(z.enum(['inbound'])).optional(),
		source: z.array(z.enum(['email', 'url'])).optional(),
		pageToken: z.string().min(1).optional(),
		pageSize: z.number().int().min(1).max(100).optional(),
		limit: z.number().int().min(1).max(1000).optional(),
		orderBy: z.string().min(1).optional(),
	}),
	'threats.getDetails': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		source: z.enum(['EMAIL']),
		pageSize: z.number().int().min(1).max(100),
	}),
	'threatReporting.retrieveThreatAnalysis': z.strictObject({
		threatAnalysisId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'threatReporting.listThreatReports': z.strictObject({
		pageSize: z.string().min(1).optional(),
		offset: z.string().min(1).optional(),
		reportedMessageAggregateId: z.string().min(1),
	}),
	'threatReporting.listReportedEmails': z.strictObject({
		dateRangeStartsAt: z.string().min(1).optional(),
		dateRangeEndsAt: z.string().min(1).optional(),
		pageSize: z.string().min(1).optional(),
		offset: z.string().min(1).optional(),
	}),
	'threatReporting.retrieveReportedEmail': z.strictObject({
		reportedMessageAggregateId: z.union([
			pathId,
			z.number().int().nonnegative(),
		]),
	}),
	'threatReporting.listSubscriptions': z.strictObject({}),
	'threatReporting.createSubscriptions': z.strictObject({
		body: z.strictObject({
			clientState: z.string().min(1).optional(),
			notificationURL: z.string().min(1).optional(),
			resourceType: z.enum(['threat-analysis']).optional(),
		}),
	}),
	'threatReporting.deleteSubscriptions': z.strictObject({
		subscriptionId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'threatReporting.renewSubscriptions': z.strictObject({
		subscriptionId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			oldClientState: z.string().min(1).optional(),
			clientState: z.string().min(1).optional(),
		}),
	}),
	'siem.getEventsCi': z.strictObject({
		types: z.enum(['entities', 'mailflow', 'urlclick']).optional(),
		dateRangeStartsAt: z.string().min(1).optional(),
		dateRangeEndsAt: z.string().min(1).optional(),
		pageSize: z.number().int().min(1).max(100).optional(),
		nextPage: z.string().min(1).optional(),
	}),
	'siem.getBatchEventsCi': z.strictObject({
		type: z.enum(['entities', 'mailflow', 'urlclick']).optional(),
		dateRangeStartsAt: z.string().min(1).optional(),
		dateRangeEndsAt: z.string().min(1).optional(),
		nextPage: z.string().min(1).optional(),
		pageSize: z.number().int().min(1).max(100).optional(),
	}),
	'humanRisk.getOrganizationData': z.strictObject({
		monthsBack: z.number().int().min(1).max(12).optional(),
		fields: z
			.array(
				z.enum([
					'attackTotal',
					'riskResponses',
					'totals.totalActions',
					'totals.notifications',
					'totals.outboundActions',
					'totals.groupChanges',
				]),
			)
			.optional(),
	}),
	'humanRisk.getOrganizationBehaviors': z.strictObject({
		monthsBack: z.number().int().min(1).max(12).optional(),
		fields: z.array(z.enum(['events'])).optional(),
	}),
	'humanRisk.getOrganizationAttacks': z.strictObject({
		monthsBack: z.number().int().min(1).max(12).optional(),
		fields: z.array(z.enum(['attackTypes'])).optional(),
	}),
	'humanRisk.searchIndividuals': z.strictObject({
		pageSize: z.number().int().min(1).max(1000).optional(),
		pageToken: z.string().min(1).optional(),
		count: z.boolean().optional(),
		fields: z.string().min(1).optional(),
		body: z
			.strictObject({
				filters: z
					.strictObject({
						humanRiskScore: z
							.strictObject({
								gte: z.number().int().min(0).max(100).optional(),
								lte: z.number().int().min(0).max(100).optional(),
							})
							.optional(),
						attackScore: z
							.strictObject({
								gte: z.number().int().min(0).max(100).optional(),
								lte: z.number().int().min(0).max(100).optional(),
							})
							.optional(),
						displayName: z
							.strictObject({
								partial: z.string().min(1).optional(),
								eq: z.string().min(1).optional(),
								ne: z.string().min(1).optional(),
								in: z.array(z.string().min(1)).min(1).optional(),
							})
							.optional(),
						firstName: z
							.strictObject({
								partial: z.string().min(1).optional(),
								eq: z.string().min(1).optional(),
								ne: z.string().min(1).optional(),
								in: z.array(z.string().min(1)).min(1).optional(),
							})
							.optional(),
						lastName: z
							.strictObject({
								partial: z.string().min(1).optional(),
								eq: z.string().min(1).optional(),
								ne: z.string().min(1).optional(),
								in: z.array(z.string().min(1)).min(1).optional(),
							})
							.optional(),
						emailAddress: z
							.strictObject({
								partial: z.string().min(1).optional(),
								eq: z.string().min(1).optional(),
								ne: z.string().min(1).optional(),
								in: z.array(z.string().min(1)).min(1).optional(),
							})
							.optional(),
						managerName: z
							.strictObject({
								partial: z.string().min(1).optional(),
								eq: z.string().min(1).optional(),
								ne: z.string().min(1).optional(),
								in: z.array(z.string().min(1)).min(1).optional(),
							})
							.optional(),
						managerId: z.array(z.string().min(1)).optional(),
						department: z
							.strictObject({
								partial: z.string().min(1).optional(),
								eq: z.string().min(1).optional(),
								ne: z.string().min(1).optional(),
								in: z.array(z.string().min(1)).min(1).optional(),
							})
							.optional(),
						location: z
							.strictObject({
								partial: z.string().min(1).optional(),
								eq: z.string().min(1).optional(),
								ne: z.string().min(1).optional(),
								in: z.array(z.string().min(1)).min(1).optional(),
							})
							.optional(),
						jobTitle: z
							.strictObject({
								partial: z.string().min(1).optional(),
								eq: z.string().min(1).optional(),
								ne: z.string().min(1).optional(),
								in: z.array(z.string().min(1)).min(1).optional(),
							})
							.optional(),
						attacks: z
							.strictObject({
								malware: z
									.strictObject({
										gte: z.number().int().min(0).max(100).optional(),
										lte: z.number().int().min(0).max(100).optional(),
									})
									.optional(),
								identity: z
									.strictObject({
										gte: z.number().int().min(0).max(100).optional(),
										lte: z.number().int().min(0).max(100).optional(),
									})
									.optional(),
								actualPhishing: z
									.strictObject({
										gte: z.number().int().min(0).max(100).optional(),
										lte: z.number().int().min(0).max(100).optional(),
									})
									.optional(),
							})
							.optional(),
						behaviors: z
							.strictObject({
								training: z
									.strictObject({
										score: z
											.strictObject({
												gte: z.number().int().min(0).max(100).optional(),
												lte: z.number().int().min(0).max(100).optional(),
											})
											.optional(),
										events: z
											.array(z.enum(['assigned', 'completed', 'overdue']))
											.optional(),
										exclude: z
											.array(z.enum(['assigned', 'completed', 'overdue']))
											.optional(),
									})
									.optional(),
								simulatedPhishing: z
									.strictObject({
										score: z
											.strictObject({
												gte: z.number().int().min(0).max(100).optional(),
												lte: z.number().int().min(0).max(100).optional(),
											})
											.optional(),
										events: z
											.array(
												z.enum([
													'delivered',
													'opened',
													'clicked',
													'reported',
													'submittedData',
													'attachmentOpened',
												]),
											)
											.optional(),
										exclude: z
											.array(
												z.enum([
													'delivered',
													'opened',
													'clicked',
													'reported',
													'submittedData',
													'attachmentOpened',
												]),
											)
											.optional(),
									})
									.optional(),
								actualPhishing: z
									.strictObject({
										score: z
											.strictObject({
												gte: z.number().int().min(0).max(100).optional(),
												lte: z.number().int().min(0).max(100).optional(),
											})
											.optional(),
										events: z
											.array(
												z.enum([
													'delivered',
													'clicked',
													'reported',
													'blocked',
													'attachmentDownloaded',
													'remediated',
													'falsePositiveRemediated',
												]),
											)
											.optional(),
										exclude: z
											.array(
												z.enum([
													'delivered',
													'clicked',
													'reported',
													'blocked',
													'attachmentDownloaded',
													'remediated',
													'falsePositiveRemediated',
												]),
											)
											.optional(),
									})
									.optional(),
								malware: z
									.strictObject({
										score: z
											.strictObject({
												gte: z.number().int().min(0).max(100).optional(),
												lte: z.number().int().min(0).max(100).optional(),
											})
											.optional(),
										events: z
											.array(
												z.enum([
													'downloadAttempted',
													'downloaded',
													'blocked',
													'executed',
													'unknown',
												]),
											)
											.optional(),
										exclude: z
											.array(
												z.enum([
													'downloadAttempted',
													'downloaded',
													'blocked',
													'executed',
													'unknown',
												]),
											)
											.optional(),
									})
									.optional(),
								sensitiveDataHandling: z
									.strictObject({
										score: z
											.strictObject({
												gte: z.number().int().min(0).max(100).optional(),
												lte: z.number().int().min(0).max(100).optional(),
											})
											.optional(),
										events: z
											.array(
												z.enum([
													'improperlyHandled',
													'properlyHandled',
													'unknown',
												]),
											)
											.optional(),
										exclude: z
											.array(
												z.enum([
													'improperlyHandled',
													'properlyHandled',
													'unknown',
												]),
											)
											.optional(),
									})
									.optional(),
							})
							.optional(),
					})
					.optional(),
				orderBy: z.string().min(1).optional(),
			})
			.optional(),
	}),
	'humanRisk.getIndividualsRiskProfiles': z.strictObject({
		pageToken: z.string().min(1).optional(),
		pageSize: z.number().int().min(1).max(100).optional(),
		monthsBack: z.number().int().min(1).max(12).optional(),
		fields: z.string().min(1).optional(),
		body: z.strictObject({ ids: z.array(z.string().min(1)).min(1) }),
	}),
	'humanRisk.getDepartments': z.strictObject({
		orderBy: z.string().min(1).optional(),
		pageSize: z.number().int().min(1).max(1000).optional(),
		pageToken: z.string().min(1).optional(),
		count: z.boolean().optional(),
	}),
	'humanRisk.getLocations': z.strictObject({
		orderBy: z.string().min(1).optional(),
		pageSize: z.number().int().min(1).max(1000).optional(),
		pageToken: z.string().min(1).optional(),
		count: z.boolean().optional(),
	}),
	'email.getPolicy': z.strictObject({
		policyId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'email.updatePolicy': z.strictObject({
		policyId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			name: z.string().min(1).optional(),
			description: z.string().min(1).optional(),
			protectionMode: z.enum(['ACTIVE', 'MONITOR_ONLY']).optional(),
			targets: z
				.strictObject({
					senders: z
						.strictObject({
							route: z.enum(['ALL', 'INTERNAL', 'EXTERNAL']),
							emails: z.array(z.string().min(1)).optional(),
							groups: z
								.array(z.strictObject({ id: z.string().min(1).optional() }))
								.optional(),
							domains: z.array(z.string().min(1)).optional(),
						})
						.optional(),
					recipients: z
						.strictObject({
							route: z.enum(['ALL', 'INTERNAL', 'EXTERNAL']),
							emails: z.array(z.string().min(1)).optional(),
							groups: z
								.array(
									z.strictObject({
										Group: z
											.strictObject({ id: z.string().min(1).optional() })
											.optional(),
									}),
								)
								.optional(),
							domains: z.array(z.string().min(1)).optional(),
						})
						.optional(),
					exceptions: z
						.strictObject({
							emails: z.array(z.string().min(1)).optional(),
							groups: z
								.array(z.strictObject({ id: z.string().min(1).optional() }))
								.optional(),
							domains: z.array(z.string().min(1)).optional(),
						})
						.optional(),
					addressMatch: z.enum(['HEADER', 'ENVELOPE', 'BOTH']).optional(),
				})
				.optional(),
			actions: z
				.strictObject({
					malware: z.enum(['BLOCK', 'QUARANTINE', 'DO_NOTHING']).optional(),
					phishing: z.enum(['BLOCK', 'QUARANTINE', 'DO_NOTHING']).optional(),
					untrustworthy: z
						.enum(['BLOCK', 'QUARANTINE', 'MOVE_TO_JUNK', 'DO_NOTHING'])
						.optional(),
					spam: z
						.enum(['BLOCK', 'QUARANTINE', 'MOVE_TO_JUNK', 'DO_NOTHING'])
						.optional(),
				})
				.optional(),
			alerts: z
				.strictObject({
					malware: z.boolean().optional(),
					phishing: z.boolean().optional(),
					untrustworthy: z.boolean().optional(),
					spam: z.boolean().optional(),
				})
				.optional(),
			securityEngines: z
				.strictObject({
					urlClick: z
						.strictObject({
							sensitivity: z.enum(['LOW', 'MEDIUM', 'HIGH']).optional(),
							scanUrlsInAttachment: z.boolean().optional(),
							rewriteEnabled: z.boolean().optional(),
							rewriteMode: z
								.enum(['MODERATE', 'AGGRESSIVE', 'RELAXED'])
								.optional(),
							forceSecureConnection: z.boolean().optional(),
							blockDangerousExtensions: z.boolean().optional(),
							userIdentification: z
								.enum(['BASIC', 'ADV_DEVICE_ENROLLMENT', 'ADV_SSO'])
								.optional(),
							biUnclassifiedUrls: z.boolean().optional(),
							biAdminViewing: z.boolean().optional(),
							biEnterText: z.boolean().optional(),
							biPasteText: z.boolean().optional(),
							biCopyText: z.boolean().optional(),
							scanOutboundEmails: z.boolean().optional(),
						})
						.optional(),
					phishing: z
						.strictObject({
							sensitivityPhishingHigh: z.number().int().optional(),
							sensitivityUntrustworthyHigh: z.number().int().optional(),
							scanOutboundEmails: z.boolean().optional(),
						})
						.optional(),
					impersonation: z
						.strictObject({
							codeBreakerStatus: z
								.enum(['ENABLED', 'DISABLED', 'LEARNING'])
								.optional(),
							reportingStatus: z
								.enum(['ENABLED', 'DISABLED', 'LEARNING'])
								.optional(),
							silencerStatus: z
								.enum(['ENABLED', 'DISABLED', 'LEARNING'])
								.optional(),
						})
						.optional(),
					attachments: z
						.strictObject({
							sandboxEnabled: z.boolean().optional(),
							unreadableArchives: z.enum(['QUARANTINE', 'ALLOW']).optional(),
						})
						.optional(),
				})
				.optional(),
		}),
	}),
	'email.deletePolicy': z.strictObject({
		policyId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'email.createPolicy': z.strictObject({
		body: z.strictObject({
			name: z.string().min(1),
			description: z.string().min(1).optional(),
			protectionMode: z.enum(['ACTIVE', 'MONITOR_ONLY']),
			targets: z.strictObject({
				senders: z
					.strictObject({
						route: z.enum(['ALL', 'INTERNAL', 'EXTERNAL']),
						emails: z.array(z.string().min(1)).optional(),
						groups: z
							.array(z.strictObject({ id: z.string().min(1).optional() }))
							.optional(),
						domains: z.array(z.string().min(1)).optional(),
					})
					.optional(),
				recipients: z
					.strictObject({
						route: z.enum(['ALL', 'INTERNAL', 'EXTERNAL']),
						emails: z.array(z.string().min(1)).optional(),
						groups: z
							.array(z.strictObject({ id: z.string().min(1).optional() }))
							.optional(),
						domains: z.array(z.string().min(1)).optional(),
					})
					.optional(),
				exceptions: z
					.strictObject({
						emails: z.array(z.string().min(1)).optional(),
						groups: z
							.array(z.strictObject({ id: z.string().min(1).optional() }))
							.optional(),
						domains: z.array(z.string().min(1)).optional(),
					})
					.optional(),
				addressMatch: z.enum(['HEADER', 'ENVELOPE', 'BOTH']).optional(),
			}),
			actions: z
				.strictObject({
					malware: z.enum(['BLOCK', 'QUARANTINE', 'DO_NOTHING']).optional(),
					phishing: z.enum(['BLOCK', 'QUARANTINE', 'DO_NOTHING']).optional(),
					untrustworthy: z
						.enum(['BLOCK', 'QUARANTINE', 'MOVE_TO_JUNK', 'DO_NOTHING'])
						.optional(),
					spam: z
						.enum(['BLOCK', 'QUARANTINE', 'MOVE_TO_JUNK', 'DO_NOTHING'])
						.optional(),
				})
				.optional(),
			alerts: z
				.strictObject({
					malware: z.boolean().optional(),
					phishing: z.boolean().optional(),
					untrustworthy: z.boolean().optional(),
					spam: z.boolean().optional(),
				})
				.optional(),
			securityEngines: z
				.strictObject({
					urlClick: z
						.strictObject({
							sensitivity: z.enum(['LOW', 'MEDIUM', 'HIGH']).optional(),
							scanUrlsInAttachment: z.boolean().optional(),
							rewriteEnabled: z.boolean().optional(),
							rewriteMode: z
								.enum(['MODERATE', 'AGGRESSIVE', 'RELAXED'])
								.optional(),
							forceSecureConnection: z.boolean().optional(),
							blockDangerousExtensions: z.boolean().optional(),
							userIdentification: z
								.enum(['BASIC', 'ADV_DEVICE_ENROLLMENT', 'ADV_SSO'])
								.optional(),
							biUnclassifiedUrls: z.boolean().optional(),
							biAdminViewing: z.boolean().optional(),
							biEnterText: z.boolean().optional(),
							biPasteText: z.boolean().optional(),
							biCopyText: z.boolean().optional(),
							scanOutboundEmails: z.boolean().optional(),
						})
						.optional(),
					phishing: z
						.strictObject({
							sensitivityPhishingHigh: z.number().int().optional(),
							sensitivityUntrustworthyHigh: z.number().int().optional(),
							scanOutboundEmails: z.boolean().optional(),
						})
						.optional(),
					impersonation: z
						.strictObject({
							codeBreakerStatus: z
								.enum(['ENABLED', 'DISABLED', 'LEARNING'])
								.optional(),
							reportingStatus: z
								.enum(['ENABLED', 'DISABLED', 'LEARNING'])
								.optional(),
							silencerStatus: z
								.enum(['ENABLED', 'DISABLED', 'LEARNING'])
								.optional(),
						})
						.optional(),
					attachments: z
						.strictObject({
							sandboxEnabled: z.boolean().optional(),
							unreadableArchives: z.enum(['QUARANTINE', 'ALLOW']).optional(),
						})
						.optional(),
				})
				.optional(),
		}),
	}),
	'email.getDefaultPolicy': z.strictObject({}),
	'email.updateDefaultPolicy': z.strictObject({
		body: z.strictObject({
			protectionMode: z.enum(['ACTIVE', 'MONITOR_ONLY']).optional(),
			alerts: z
				.strictObject({
					malware: z.boolean().optional(),
					phishing: z.boolean().optional(),
					untrustworthy: z.boolean().optional(),
					spam: z.boolean().optional(),
				})
				.optional(),
			securityEngines: z
				.strictObject({
					urlClick: z
						.strictObject({
							sensitivity: z.enum(['LOW', 'MEDIUM', 'HIGH']).optional(),
							scanUrlsInAttachment: z.boolean().optional(),
							rewriteEnabled: z.boolean().optional(),
							rewriteMode: z
								.enum(['MODERATE', 'AGGRESSIVE', 'RELAXED'])
								.optional(),
							forceSecureConnection: z.boolean().optional(),
							blockDangerousExtensions: z.boolean().optional(),
							userIdentification: z
								.enum(['BASIC', 'ADV_DEVICE_ENROLLMENT', 'ADV_SSO'])
								.optional(),
							biUnclassifiedUrls: z.boolean().optional(),
							biAdminViewing: z.boolean().optional(),
							biEnterText: z.boolean().optional(),
							biPasteText: z.boolean().optional(),
							biCopyText: z.boolean().optional(),
							scanOutboundEmails: z.boolean().optional(),
						})
						.optional(),
					phishing: z
						.strictObject({
							sensitivityPhishingHigh: z.number().int().optional(),
							sensitivityUntrustworthyHigh: z.number().int().optional(),
							scanOutboundEmails: z.boolean().optional(),
						})
						.optional(),
					impersonation: z
						.strictObject({
							codeBreakerStatus: z
								.enum(['ENABLED', 'DISABLED', 'LEARNING'])
								.optional(),
							reportingStatus: z
								.enum(['ENABLED', 'DISABLED', 'LEARNING'])
								.optional(),
							silencerStatus: z
								.enum(['ENABLED', 'DISABLED', 'LEARNING'])
								.optional(),
						})
						.optional(),
					attachments: z
						.strictObject({
							sandboxEnabled: z.boolean().optional(),
							unreadableArchives: z.enum(['QUARANTINE', 'ALLOW']).optional(),
						})
						.optional(),
				})
				.optional(),
		}),
	}),
	'connector.listConnectors': z.strictObject({
		pageToken: z.string().min(1).optional(),
		pageSize: z.number().int().optional(),
	}),
	'connector.createConnectors': z.strictObject({
		body: z.strictObject({
			name: z.string().min(1).optional(),
			description: z.string().min(1).optional(),
			product: z.enum(['directory_sync']).optional(),
			provider: z.enum(['azure_standard', 'azure_gcc']).optional(),
		}),
	}),
	'connector.getConnector': z.strictObject({
		connector_id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'connector.updateConnectors': z.strictObject({
		connector_id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			name: z.string().min(1).optional(),
			description: z.string().min(1).optional(),
		}),
	}),
	'connector.deleteConnectors': z.strictObject({
		connector_id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'role.listRoles': z.strictObject({
		roleName: z.string().min(1).optional(),
		pageSize: z.number().int().min(1).max(100).optional(),
		pageToken: z.string().min(1).optional(),
	}),
	'gateway.getStatistics': z.strictObject({}),
	'dmarcTasks.createTask': z.strictObject({
		body: z.strictObject({
			title: z.string().min(1),
			type: z.enum([
				'dns',
				'dmarc_compliance',
				'source',
				'dns_delegation',
				'other',
			]),
			status: z
				.enum(['to_do', 'in_progress', 'on_hold', 'done', 'note'])
				.optional(),
			description: z.string().min(1).optional(),
			entities: z
				.array(
					z.strictObject({
						type: z.enum(['delegation', 'domain', 'source']).optional(),
						id: z.string().min(1).optional(),
					}),
				)
				.optional(),
		}),
	}),
	'dmarcTasks.getAllTasks': z.strictObject({
		pageSize: z.number().int().min(1).max(100).optional(),
		pageToken: z.string().min(1).optional(),
		orderBy: z.string().min(1).optional(),
		ids: z.array(z.string().min(1)).optional(),
		title: z.string().min(1).optional(),
		type: z
			.array(
				z.enum([
					'dns',
					'dmarc_compliance',
					'source',
					'dns_delegation',
					'other',
				]),
			)
			.optional(),
		status: z
			.array(z.enum(['to_do', 'in_progress', 'on_hold', 'done', 'note']))
			.optional(),
		archived: z.boolean().optional(),
	}),
	'dmarcTasks.deleteTasks': z.strictObject({
		ids: z.array(z.string().min(1)).min(1),
	}),
	'dmarcTasks.getTask': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'dmarcTasks.updateTask': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			status: z
				.enum(['to_do', 'in_progress', 'on_hold', 'done', 'note'])
				.optional(),
		}),
	}),
	'dmarcTasks.getTaskSummary': z.strictObject({
		archived: z.boolean().optional(),
	}),
	'dmarcDomains.createDomains': z.strictObject({
		body: z.strictObject({ items: z.array(z.string().min(1)) }),
	}),
	'dmarcDomains.getDomains': z.strictObject({
		pageSize: z.number().int().min(1).max(100).optional(),
		pageToken: z.string().min(1).optional(),
		orderBy: z.string().min(1).optional(),
		domain: z.string().min(1).optional(),
		domains: z.array(z.string().min(1)).min(1).optional(),
		ids: z.array(z.string().min(1)).min(1).optional(),
		group: z.string().min(1).optional(),
		filterOnActivityStatus: z.boolean().optional(),
		activityStatus: z
			.array(z.enum(['active', 'inactive']))
			.min(1)
			.optional(),
		status: z
			.array(
				z.enum([
					'onboarding',
					'governance',
					'analysis',
					'enforcement',
					'active_monitoring',
				]),
			)
			.min(1)
			.optional(),
		dmarcPolicy: z
			.array(z.enum(['none', 'quarantine', 'reject']))
			.min(1)
			.optional(),
		dmarcStatus: z
			.array(z.enum(['pending', 'active', 'not_setup']))
			.min(1)
			.optional(),
		dmarcDelegation: z.boolean().optional(),
		dkimStatus: z
			.array(z.enum(['pending', 'active', 'not_setup']))
			.min(1)
			.optional(),
		dkimDelegation: z.boolean().optional(),
		spfStatus: z
			.array(z.enum(['pending', 'active', 'not_setup']))
			.min(1)
			.optional(),
		spfDelegation: z.boolean().optional(),
		dnsDelegation: z.enum(['active', 'inactive']).optional(),
		presetFilter: z.string().min(1).optional(),
		createdAt: z.array(z.string().min(1)).min(1).optional(),
	}),
	'dmarcDomains.deleteDomain': z.strictObject({
		id: z.array(z.string().min(1)).min(1),
	}),
	'dmarcDomains.getDomain': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'dmarcDomains.getDomainStatistics': z.strictObject({}),
	'dmarcDomains.getDomainsVendorConfig': z.strictObject({
		domainIds: z.array(z.string().min(1)).min(1).optional(),
		domains: z.array(z.string().min(1)).min(1).optional(),
		sourceId: z.string().min(1),
	}),
	'dmarcDomainGroups.createDomainGroups': z.strictObject({
		body: z.strictObject({
			name: z.string().min(1),
			type: z.enum(['static', 'dynamic']),
			doesAutoIncludeOrgSubdomains: z.boolean().optional(),
			includeDomainsWithStatus: z.enum(['active', 'inactive']).optional(),
			includedDomains: z.array(z.string().min(1)).optional(),
			includeDomainsRegex: z.array(z.string().min(1)).optional(),
		}),
	}),
	'dmarcDomainGroups.listDomainGroups': z.strictObject({
		pageSize: z.number().int().min(1).max(100).optional(),
		pageToken: z.string().min(1).optional(),
		name: z.string().min(1).optional(),
		ids: z.array(z.string().min(1)).min(1).optional(),
		orderBy: z.string().min(1).optional(),
		filterOnActivityStatus: z.boolean().optional(),
		includeDomainsCount: z.boolean().optional(),
	}),
	'dmarcDomainGroups.deleteDomainGroups': z.strictObject({
		id: z.array(z.string().min(1)).min(1),
	}),
	'dmarcDomainGroups.updateDomainGroups': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			name: z.string().min(1),
			type: z.enum(['static', 'dynamic']),
			doesAutoIncludeOrgSubdomains: z.boolean().optional(),
			includeDomainsWithStatus: z.enum(['active', 'inactive']).optional(),
			includedDomains: z.array(z.string().min(1)).optional(),
			includeDomainsRegex: z.array(z.string().min(1)).optional(),
		}),
	}),
	'dmarcDomainGroups.getDomainGroup': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		filterOnActivityStatus: z.boolean().optional(),
	}),
	'dmarcDomainGroups.addToDomainGroups': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		domainId: z.array(z.string().min(1)).min(1),
	}),
	'dmarcDomainGroups.removeFromDomainGroups': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		domainId: z.array(z.string().min(1)).min(1),
	}),
	'dmarcDetectedDomains.listAutoDetectedDomains': z.strictObject({
		pageSize: z.number().int().min(1).max(100).optional(),
		pageToken: z.string().min(1).optional(),
		domain: z.string().min(1).optional(),
		acceptanceStatus: z.enum(['pending', 'rejected', 'accepted']).optional(),
		orderBy: z.string().min(1).optional(),
	}),
	'dmarcDetectedDomains.updateAutoDetectedDomains': z.strictObject({
		body: z.strictObject({
			ids: z.array(z.string().min(1)).min(1),
			status: z.enum(['pending', 'rejected', 'accepted']),
		}),
	}),
	'dmarcEvents.getEvents': z.strictObject({
		pageSize: z.number().int().min(1).max(100).optional(),
		pageToken: z.string().min(1).optional(),
		startDate: z.string().min(1).optional(),
		endDate: z.string().min(1).optional(),
		domainId: z.string().min(1).optional(),
		group: z.string().min(1).optional(),
		eventType: z.enum(['change', 'issue']).optional(),
		recordType: z.array(z.enum(['dmarc', 'dkim', 'spf', 'bimi'])).optional(),
		handle: z.string().min(1).optional(),
	}),
	'dmarcIssues.getIssues': z.strictObject({
		pageSize: z.number().int().min(1).max(100).optional(),
		pageToken: z.string().min(1).optional(),
		ids: z.array(z.string().min(1)).min(1).optional(),
		domainId: z.string().min(1).optional(),
		domain: z.string().min(1).optional(),
		group: z.string().min(1).optional(),
		recordType: z.array(z.enum(['dmarc', 'dkim', 'spf', 'bimi'])).optional(),
	}),
	'dmarcIssues.deleteIssues': z.strictObject({
		ids: z.array(z.string().min(1)).min(1),
	}),
	'dmarcDns.getDkimCheck': z.strictObject({
		selector: z.string().min(1),
		domain: z.string().min(1),
	}),
	'dmarcDns.getDmarcCheck': z.strictObject({ domain: z.string().min(1) }),
	'dmarcDns.getSpfCheck': z.strictObject({
		domain: z.string().min(1),
		record: z.string().min(1).optional(),
	}),
	'dmarcDns.getBimiCheck': z.strictObject({ domain: z.string().min(1) }),
	'dmarcNotifications.createNotifications': z.strictObject({
		type: z.enum(['dmarcSummary', 'complianceMonitor', 'dnsMonitor']),
		body: z.strictObject({
			email: z.array(z.string().min(1)).min(1),
			frequency: z.enum(['daily', 'weekly', 'monthly']).optional(),
			domains: z.array(z.string().min(1)).optional(),
			groups: z.array(z.string().min(1)).optional(),
			triggerConfig: z
				.union([
					z.strictObject({
						isIndividualDomainAlert: z.boolean().optional(),
						invalidMessageTrigger: z
							.strictObject({
								enabled: z.boolean().optional(),
								threshold: z.number().int().optional(),
								interval: z.enum(['daily', 'weekly', 'monthly']).optional(),
							})
							.optional(),
						dmarcComplianceTrigger: z
							.strictObject({
								enabled: z.boolean().optional(),
								threshold: z.number().int().optional(),
								interval: z.enum(['daily', 'weekly', 'monthly']).optional(),
							})
							.optional(),
						forensicMessageTrigger: z
							.strictObject({
								enabled: z.boolean().optional(),
								threshold: z.number().int().optional(),
								interval: z.enum(['daily', 'weekly', 'monthly']).optional(),
							})
							.optional(),
					}),
					z.strictObject({
						dmarcRecords: z.boolean().optional(),
						dkimRecords: z.boolean().optional(),
						spfRecords: z.boolean().optional(),
					}),
				])
				.optional()
				.nullable(),
		}),
	}),
	'dmarcNotifications.listNotifications': z.strictObject({
		pageSize: z.number().int().min(1).max(100).optional(),
		pageToken: z.string().min(1).optional(),
		type: z
			.enum(['dmarcSummary', 'complianceMonitor', 'dnsMonitor'])
			.optional(),
		ids: z.array(z.string().min(1)).min(1).optional(),
		orderBy: z.string().min(1).optional(),
	}),
	'dmarcNotifications.deleteNotifications': z.strictObject({
		ids: z.array(z.string().min(1)).min(1),
	}),
	'dmarcNotifications.getNotifications': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'dmarcNotifications.updateNotifications': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			email: z.array(z.string().min(1)).min(1),
			frequency: z.enum(['daily', 'weekly', 'monthly']).optional(),
			domains: z.array(z.string().min(1)).optional(),
			groups: z.array(z.string().min(1)).optional(),
			triggerConfig: z
				.union([
					z.strictObject({
						isIndividualDomainAlert: z.boolean().optional(),
						invalidMessageTrigger: z
							.strictObject({
								enabled: z.boolean().optional(),
								threshold: z.number().int().optional(),
								interval: z.enum(['daily', 'weekly', 'monthly']).optional(),
							})
							.optional(),
						dmarcComplianceTrigger: z
							.strictObject({
								enabled: z.boolean().optional(),
								threshold: z.number().int().optional(),
								interval: z.enum(['daily', 'weekly', 'monthly']).optional(),
							})
							.optional(),
						forensicMessageTrigger: z
							.strictObject({
								enabled: z.boolean().optional(),
								threshold: z.number().int().optional(),
								interval: z.enum(['daily', 'weekly', 'monthly']).optional(),
							})
							.optional(),
					}),
					z.strictObject({
						dmarcRecords: z.boolean().optional(),
						dkimRecords: z.boolean().optional(),
						spfRecords: z.boolean().optional(),
					}),
				])
				.optional()
				.nullable(),
		}),
	}),
	'dmarcCompliance.getDnsSuggestions': z.strictObject({
		pageSize: z.number().int().min(1).max(100).optional(),
		pageToken: z.string().min(1).optional(),
	}),
	'dmarcCompliance.getStatistics': z.strictObject({
		domainIds: z.array(z.string().min(1)).min(1).optional(),
		groupIds: z.array(z.string().min(1)).min(1).optional(),
	}),
	'dmarcCompliance.getDmarcPolicyChanges': z.strictObject({}),
	'dmarcCompliance.getDomainsForEnforcement': z.strictObject({}),
	'dmarcReportMetadata.getReportMetadata': z.strictObject({
		id: z.array(z.string().min(1)).min(1),
	}),
	'dmarcReports.queryReports': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		pageSize: z.number().int().min(1).max(500).optional(),
		domainGroupIds: z.array(z.string().min(1)).min(1).optional(),
		body: z.strictObject({
			timestampRangeStartsAt: z.string().min(1),
			timestampRangeEndsAt: z.string().min(1).nullable(),
			projections: z.array(z.string().min(1)).optional(),
			searchClause: z
				.strictObject({
					operator: z.enum(['and', 'or']).optional(),
					negate: z.boolean().optional(),
					simpleSearchClauses: z
						.array(
							z.strictObject({
								field: z.string().min(1).optional(),
								filterCondition: z
									.enum([
										'equals',
										'not equals',
										'like',
										'not like',
										'in',
										'not in',
										'between',
										'not between',
										'starts with',
										'ends with',
										'less than',
										'less than equals',
										'greater than',
										'greater than equals',
									])
									.optional(),
								values: z.array(z.string().min(1)).min(1).optional(),
								caseSensitiveMatch: z.boolean().optional(),
							}),
						)
						.optional(),
					compoundSearchClauses: z
						.array(
							z.strictObject({
								operator: z.enum(['and', 'or']).optional(),
								negate: z.boolean().optional(),
								simpleSearchClauses: z
									.array(
										z.strictObject({
											field: z.string().min(1).optional(),
											filterCondition: z
												.enum([
													'equals',
													'not equals',
													'like',
													'not like',
													'in',
													'not in',
													'between',
													'not between',
													'starts with',
													'ends with',
													'less than',
													'less than equals',
													'greater than',
													'greater than equals',
												])
												.optional(),
											values: z.array(z.unknown()).min(1).optional(),
											caseSensitiveMatch: z.boolean().optional(),
										}),
									)
									.optional(),
								compoundSearchClauses: z
									.array(
										z.strictObject({
											operator: z.enum(['and', 'or']).optional(),
											negate: z.boolean().optional(),
											simpleSearchClauses: z.array(z.unknown()).optional(),
											compoundSearchClauses: z.array(z.unknown()).optional(),
										}),
									)
									.optional(),
							}),
						)
						.optional(),
				})
				.nullish(),
			orderBy: z.string().min(1).optional(),
		}),
	}),
	'dmarcReports.getResult': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		handle: pathId,
		pageToken: z.string().min(1).optional(),
		pageSize: z.number().int().min(1).max(500).optional(),
	}),
	'dmarcReports.downloadForensicReport': z.strictObject({
		path: z.string().min(1),
	}),
	'dmarcSources.getSources': z.strictObject({
		pageSize: z.number().int().min(1).max(100).optional(),
		pageToken: z.string().min(1).optional(),
		name: z.string().min(1).optional(),
		hostnames: z.array(z.string().min(1)).min(1).optional(),
		category: z.string().min(1).optional(),
		includeArchived: z.boolean().optional(),
		ids: z.array(z.string().min(1)).min(1).optional(),
		status: z
			.array(
				z.enum([
					'uncategorized',
					'authorized',
					'unauthorized',
					'investigation',
				]),
			)
			.min(1)
			.optional(),
		createdAt: z.array(z.string().min(1)).min(1).optional(),
		orderBy: z.string().min(1).optional(),
	}),
	'dmarcSources.getVendors': z.strictObject({
		pageSize: z.number().int().min(1).max(100).optional(),
		pageToken: z.string().min(1).optional(),
		name: z.string().min(1).optional(),
		ids: z.array(z.string().min(1)).min(1).optional(),
		category: z.string().min(1).optional(),
		includeArchived: z.boolean().optional(),
		orderBy: z.string().min(1).optional(),
	}),
	'dmarcSources.getVendor': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'dmarcSources.createVendors': z.strictObject({
		body: z.strictObject({ ids: z.array(z.string().min(1)) }),
	}),
	'dmarcSources.deleteVendor': z.strictObject({
		id: z.array(z.string().min(1)).min(1),
	}),
	'dmarcSources.getComplianceActions': z.strictObject({}),
	'dmarcSources.getComplianceStatistics': z.strictObject({}),
	'dmarcUsers.getAllUserDetails': z.strictObject({
		pageSize: z.number().int().min(1).max(100).optional(),
		pageToken: z.string().min(1).optional(),
		email: z.array(z.string().min(1)).optional(),
		name: z.string().min(1).optional(),
		orderBy: z.string().min(1).optional(),
	}),
	'dmarcUsers.createUser': z.strictObject({
		body: z.strictObject({
			userName: z.string().min(1).optional(),
			userEmail: z.string().min(1),
			userPermission: z.enum(['none', 'full', 'limited']).optional(),
			allowedGroups: z.array(z.string().min(1)).optional(),
			features: z
				.strictObject({
					aggregateReports: z.boolean().optional(),
					alertsAndNotifications: z.boolean().optional(),
					dnsDelegation: z.boolean().optional(),
					dnsChecker: z.boolean().optional(),
					dnsGenerator: z.boolean().optional(),
					domainManagement: z.boolean().optional(),
					encryptionPgpKey: z.boolean().optional(),
					forensicReports: z.boolean().optional(),
					reporting: z.boolean().optional(),
					taskManager: z.boolean().optional(),
					timeline: z.boolean().optional(),
					tlsReports: z.boolean().optional(),
					userManagement: z.boolean().optional(),
					vendorManagement: z.boolean().optional(),
				})
				.optional(),
		}),
	}),
	'dmarcUsers.getUserDetails': z.strictObject({ idOrEmail: pathId }),
	'dmarcUsers.getCurrentUser': z.strictObject({}),
	'dmarcUsers.updateUser': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			userPermission: z.enum(['none', 'full', 'limited']).optional(),
			allowedGroups: z.array(z.string().min(1)).optional(),
			features: z
				.strictObject({
					aggregateReports: z.boolean().optional(),
					alertsAndNotifications: z.boolean().optional(),
					dnsDelegation: z.boolean().optional(),
					dnsChecker: z.boolean().optional(),
					dnsGenerator: z.boolean().optional(),
					domainManagement: z.boolean().optional(),
					encryptionPgpKey: z.boolean().optional(),
					forensicReports: z.boolean().optional(),
					reporting: z.boolean().optional(),
					taskManager: z.boolean().optional(),
					timeline: z.boolean().optional(),
					tlsReports: z.boolean().optional(),
					userManagement: z.boolean().optional(),
					vendorManagement: z.boolean().optional(),
				})
				.optional(),
		}),
	}),
	'dmarcUsers.deleteUser': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'dmarcDelegatedDomains.getStatistics': z.strictObject({}),
	'dmarcDelegatedDomains.createDomain': z.strictObject({
		body: z.strictObject({ items: z.array(z.string().min(1)) }),
	}),
	'dmarcDelegatedDomains.getDomains': z.strictObject({
		pageSize: z.number().int().min(1).max(100).optional(),
		pageToken: z.string().min(1).optional(),
		orderBy: z.string().min(1).optional(),
		domain: z.string().min(1).optional(),
		domainDelegationStatus: z
			.array(z.enum(['active', 'pending', 'not-setup']))
			.optional(),
		dmarcDelegationStatus: z
			.array(z.enum(['active', 'pending', 'not-setup']))
			.optional(),
		dmarcPolicy: z.array(z.enum(['none', 'quarantine', 'reject'])).optional(),
		dkimDelegationStatus: z
			.array(z.enum(['active', 'pending', 'not-setup']))
			.optional(),
		spfDelegationStatus: z
			.array(z.enum(['active', 'pending', 'not-setup']))
			.optional(),
	}),
	'dmarcDelegatedDomains.deleteDomain': z.strictObject({
		id: z.array(z.string().min(1)).min(1),
	}),
	'dmarcPresets.createDmarcPolicyPreset': z.strictObject({
		body: z.strictObject({
			version: z.string().min(1),
			policy: z.enum(['none', 'quarantine', 'reject']),
			subdomainPolicy: z.enum(['none', 'quarantine', 'reject']).optional(),
			ruaAddresses: z.array(z.string().min(1)).optional(),
			rufAddresses: z.array(z.string().min(1)).optional(),
			dkimAlignment: z.enum(['r', 's']).optional(),
			spfAlignment: z.enum(['r', 's']).optional(),
			reportInterval: z.number().int().optional(),
			failureReportingOptions: z.string().min(1).optional(),
			failureReportFormat: z.string().min(1).optional(),
			percentage: z.number().int().min(0).max(100).optional(),
			name: z.string().min(1),
			description: z.string().min(1).optional(),
		}),
	}),
	'dmarcPresets.getDmarcPolicyPreset': z.strictObject({
		pageSize: z.number().int().min(1).max(100).optional(),
		pageToken: z.string().min(1).optional(),
		id: z.array(z.string().min(1)).optional(),
		name: z.string().min(1).optional(),
		policy: z.array(z.enum(['none', 'quarantine', 'reject'])).optional(),
		subdomainPolicy: z
			.array(z.enum(['none', 'quarantine', 'reject']))
			.optional(),
		dkimAlignment: z.array(z.enum(['r', 's'])).optional(),
		spfAlignment: z.array(z.enum(['r', 's'])).optional(),
		orderBy: z.string().min(1).optional(),
		isDefaultPolicy: z.boolean().optional(),
		failureReportingOptions: z.array(z.enum(['0', 'd', '1', 's'])).optional(),
		ruaEmails: z.array(z.enum(['any', 'external', 'mimecast'])).optional(),
		rufEmails: z.array(z.enum(['any', 'external', 'mimecast'])).optional(),
	}),
	'dmarcPresets.delete': z.strictObject({
		id: z.array(z.string().min(1)).min(1),
	}),
	'dmarcPresets.updateDmarcPolicyPreset': z.strictObject({
		presetId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			version: z.string().min(1),
			policy: z.enum(['none', 'quarantine', 'reject']),
			subdomainPolicy: z.enum(['none', 'quarantine', 'reject']).optional(),
			ruaAddresses: z.array(z.string().min(1)).optional(),
			rufAddresses: z.array(z.string().min(1)).optional(),
			dkimAlignment: z.enum(['r', 's']).optional(),
			spfAlignment: z.enum(['r', 's']).optional(),
			reportInterval: z.number().int().optional(),
			failureReportingOptions: z.string().min(1).optional(),
			failureReportFormat: z.string().min(1).optional(),
			percentage: z.number().int().min(0).max(100).optional(),
			name: z.string().min(1),
			description: z.string().min(1).optional(),
		}),
	}),
	'dmarcDelegatedDomains.createDmarcDefinition': z.strictObject({
		domainId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({ dmarcPolicyPresetId: z.string().min(1) }),
	}),
	'dmarcDelegatedDomains.getDmarcDefinition': z.strictObject({
		domainId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'dmarcDelegatedDomains.deleteDmarcDefinition': z.strictObject({
		domainId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'dmarcDelegatedDomains.updateSpfDefinition': z.strictObject({
		domainId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			version: z.string().min(1),
			terms: z
				.array(
					z.strictObject({
						type: z.enum(['a', 'exists', 'include', 'ip4', 'ip6', 'mx']),
						sourceId: z.string().min(1).optional(),
						label: z.string().min(1).optional(),
						target: z.string().min(1),
						cidrIpV4: z.number().int().optional(),
						cidrIpV6: z.number().int().optional(),
					}),
				)
				.optional(),
			allQualifier: z.enum(['-all', '~all']),
		}),
	}),
	'dmarcDelegatedDomains.getSpfDefinition': z.strictObject({
		domainId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'dmarcDelegatedDomains.deleteSpfDefinition': z.strictObject({
		domainId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'dmarcDelegatedDomains.getSpfDefinitionDetails': z.strictObject({
		domainId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'authz.getRolesForPrincipals': z.strictObject({
		body: z.array(z.string().min(1)).min(1),
	}),
	'email.deleteManagedSendersForInternalAddresses': z.strictObject({}),
	'email.deleteManagedSendersForRecipients': z.strictObject({
		recipient_email: pathId,
		body: z
			.strictObject({
				ids: z.array(z.string().min(1)).min(1).optional().nullable(),
			})
			.optional(),
	}),
	'email.deleteManagedSendersForSenders': z.strictObject({
		body: z.strictObject({
			ids: z.array(z.string().min(1)).min(1).optional(),
			type: z.enum(['auto', 'manual']).optional().nullable(),
			action: z.enum(['block', 'permit']).optional().nullable(),
			trusted: z.boolean().optional().nullable(),
		}),
	}),
};
export const mimecastEndpointOutputSchemas = {
	'account.get': z.looseObject({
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
		fail: failures,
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
		fail: failures,
		meta: responseMeta.nullish(),
	}),
	'audit.getEvents': z.looseObject({
		data: z.array(
			z.looseObject({
				auditType: z.string().optional().nullable(),
				category: z.string().optional().nullable(),
				eventInfo: z.string().optional().nullable(),
				eventTime: z.string().optional().nullable(),
				id: z.string().optional().nullable(),
			}),
		),
		fail: failures,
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
		fail: failures,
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
		fail: failures,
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
		fail: failures,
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
		fail: failures,
		meta: responseMeta.nullish(),
	}),
	'directory.findGroups': z
		.looseObject({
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
			fail: failures,
			meta: responseMeta.nullish(),
		})
		.refine(
			(value) => Object.keys(value ?? {}).length > 0,
			'Missing collection',
		),
	'user.findDelegateUsers': z
		.looseObject({
			data: z.array(
				z.looseObject({
					delegateUsers: z
						.array(z.record(z.string(), z.unknown()))
						.optional()
						.nullable(),
				}),
			),
			fail: failures,
			meta: responseMeta.nullish(),
		})
		.refine(
			(value) => Object.keys(value ?? {}).length > 0,
			'Missing collection',
		),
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
		fail: failures,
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
		fail: failures,
		meta: responseMeta.nullish(),
	}),
	'user.getInternalUsers': z.looseObject({
		data: z.array(
			z.looseObject({
				userCount: numeric.optional().nullable(),
				users: z.array(z.record(z.string(), z.unknown())).optional().nullable(),
			}),
		),
		fail: failures,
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
		fail: failures,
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
		fail: failures,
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
		fail: failures,
		meta: responseMeta.nullish(),
	}),
	'company.getSafeScoreSummary': z.looseObject({
		data: z.array(
			z.looseObject({
				scoreCounts: z.record(z.string(), z.unknown()).optional().nullable(),
			}),
		),
		fail: failures,
		meta: responseMeta.nullish(),
	}),
	'campaign.get': z.looseObject({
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
		fail: failures,
		meta: responseMeta.nullish(),
	}),
	'queue.get': z.looseObject({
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
		fail: failures,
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
		fail: failures,
		meta: responseMeta.nullish(),
	}),
	'email.getQueues': z.looseObject({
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
		fail: failures,
		meta: responseMeta.nullish(),
	}),
	'gateway.getHoldSummaryList': z.looseObject({
		data: z.array(
			z.looseObject({
				numberOfItems: numeric.optional().nullable(),
				policyInfo: z.string().optional().nullable(),
			}),
		),
		fail: failures,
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
		fail: failures,
		meta: responseMeta.nullish(),
	}),
	'byoThreatIntelligence.getQuota': z.looseObject({
		data: z.array(
			z.looseObject({
				availableQuota: numeric.optional().nullable(),
				consumedQuota: numeric.optional().nullable(),
			}),
		),
		fail: failures,
		meta: responseMeta.nullish(),
	}),
	'remediation.findIncidents': z
		.looseObject({
			data: z.array(
				z.looseObject({
					incidents: z
						.array(z.looseObject({ id: z.string() }))
						.optional()
						.nullable(),
				}),
			),
			fail: failures,
			meta: responseMeta.nullish(),
		})
		.refine(
			(value) => Object.keys(value ?? {}).length > 0,
			'Missing collection',
		),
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
		fail: failures,
		meta: responseMeta.nullish(),
	}),
	'gateway.findProcessingMessages': z
		.looseObject({
			data: z.array(
				z.looseObject({
					messages: z
						.array(z.record(z.string(), z.unknown()))
						.optional()
						.nullable(),
				}),
			),
			fail: failures,
			meta: responseMeta.nullish(),
		})
		.refine(
			(value) => Object.keys(value ?? {}).length > 0,
			'Missing collection',
		),
	'gateway.findHeldMessages': z
		.looseObject({
			data: z.array(
				z.looseObject({
					heldEmails: z
						.array(z.record(z.string(), z.unknown()))
						.optional()
						.nullable(),
				}),
			),
			fail: failures,
			meta: responseMeta.nullish(),
		})
		.refine(
			(value) => Object.keys(value ?? {}).length > 0,
			'Missing collection',
		),
	'gateway.reject': z.looseObject({
		data: z.array(
			z.looseObject({
				id: z.string().optional().nullable(),
				reject: z.boolean().optional().nullable(),
			}),
		),
		fail: failures,
		meta: responseMeta.nullish(),
	}),
	'gateway.release': z.looseObject({
		data: z.array(
			z.looseObject({
				id: z.string().optional().nullable(),
				release: z.boolean().optional().nullable(),
			}),
		),
		fail: failures,
		meta: responseMeta.nullish(),
	}),
	'managedsender.permitOrBlockSender': z.looseObject({
		data: z.array(
			z.looseObject({
				id: z.string().optional().nullable(),
				sender: z.string().optional().nullable(),
				to: z.string().optional().nullable(),
				type: z.string().optional().nullable(),
			}),
		),
		fail: failures,
		meta: responseMeta.nullish(),
	}),
	'messageFinder.getMessageInfo': z.looseObject({
		data: z.array(
			z.looseObject({
				deliveredMessage: z
					.record(z.string(), z.unknown())
					.optional()
					.nullable(),
				id: z.string().optional().nullable(),
				recipientInfo: z.record(z.string(), z.unknown()).optional().nullable(),
				retentionInfo: z.record(z.string(), z.unknown()).optional().nullable(),
				spamInfo: z.record(z.string(), z.unknown()).optional().nullable(),
				status: z.string().optional().nullable(),
			}),
		),
		fail: failures,
		meta: responseMeta.nullish(),
	}),
	'messageFinder.search': z
		.looseObject({
			data: z.array(
				z.looseObject({
					trackedEmails: z
						.array(z.record(z.string(), z.unknown()))
						.optional()
						.nullable(),
				}),
			),
			fail: failures,
			meta: responseMeta.nullish(),
		})
		.refine(
			(value) => Object.keys(value ?? {}).length > 0,
			'Missing collection',
		),
	'ttp.decodeUrl': z.looseObject({
		data: z.array(
			z.looseObject({
				success: z.boolean().optional().nullable(),
				url: z.string().optional().nullable(),
			}),
		),
		fail: failures,
		meta: responseMeta.nullish(),
	}),
	'file.upload': z.looseObject({
		data: z.array(z.looseObject({ urls: z.array(z.string()).optional() })),
		fail: z.array(z.never()),
	}),
	'gateway.downloadFile': z.looseObject({
		data: z.array(
			z.looseObject({ urls: z.array(z.string()).optional().nullable() }),
		),
		fail: failures,
		meta: responseMeta.nullish(),
	}),
	'email.send': z.looseObject({
		data: z.array(
			z.looseObject({
				invalidRecipients: z.array(z.unknown()).optional().nullable(),
				messageDateHeader: z.string().optional().nullable(),
				messageId: z.string().optional().nullable(),
			}),
		),
		fail: failures,
		meta: responseMeta.nullish(),
	}),
	'email.getGatewayDetails': z.looseObject({
		outboundEnabled: z.boolean().optional().nullable(),
		outboundHostnames: z.array(z.string()).optional().nullable(),
		mailPlatform: z
			.looseObject({
				google: z.boolean().optional().nullable(),
				m365: z.boolean().optional().nullable(),
				onPremisesExchange: z.boolean().optional().nullable(),
				other: z.boolean().optional().nullable(),
			})
			.optional()
			.nullable(),
		umbrellaAccounts: z.array(z.string()).optional().nullable(),
		inboundMxRecords: z
			.looseObject({
				hostname: z.unknown().optional().nullable(),
				priority: numeric.optional().nullable(),
			})
			.optional()
			.nullable(),
		spf: z.string().optional().nullable(),
	}),
	'email.updateGatewayDetails': z.null(),
	'email.updateProtectionMode': z.null(),
	'email.getOutboundIpAddresses': z.looseObject({
		outboundIpAddresses: z.array(z.string()).optional().nullable(),
	}),
	'email.updateOutboundIpAddresses': z.looseObject({
		outboundIpAddresses: z.array(z.string()).optional().nullable(),
	}),
	'email.deleteOutboundIpAddresses': z.null(),
	'journaling.listServices': z
		.looseObject({
			services: z
				.array(z.record(z.string(), z.unknown()))
				.optional()
				.nullable(),
		})
		.refine(
			(value) => Object.keys(value ?? {}).length > 0,
			'Missing collection',
		),
	'journaling.createServices': z.looseObject({
		id: z.string().optional().nullable(),
	}),
	'journaling.getService': z.looseObject({
		id: z.string().optional().nullable(),
		description: z.string().optional().nullable(),
		messageFormat: z.string().optional().nullable(),
		queueSize: numeric.optional().nullable(),
		removeJournalHeaders: z.boolean().optional().nullable(),
		transferProtocol: z.string().optional().nullable(),
		enabled: z.boolean().optional().nullable(),
		journalNonInternalAddresses: z.boolean().optional().nullable(),
		journalUnknownInternalAddresses: z.boolean().optional().nullable(),
		pop3JournalingConnection: z
			.looseObject({
				emailAddress: z.string().optional().nullable(),
				mailbox: z.string().optional().nullable(),
				host: z.string().optional().nullable(),
				port: numeric.optional().nullable(),
				usesPOP3S: z.boolean().optional().nullable(),
				encryptionIsRelaxed: z.boolean().optional().nullable(),
				detailedLoggingIsEnabled: z.boolean().optional().nullable(),
			})
			.optional()
			.nullable(),
		smtpJournalingConnection: z
			.looseObject({
				emailAddress: z.string().optional().nullable(),
				ipRanges: z.array(z.string()).optional().nullable(),
				usesAuthentication: z.boolean().optional().nullable(),
				usesTls: z.boolean().optional().nullable(),
				prefersClearText: z.boolean().optional().nullable(),
				extendedDeduplication: z.boolean().optional().nullable(),
				deliveryWaitAttempts: numeric.optional().nullable(),
				inactivityTimeout: numeric.optional().nullable(),
				processInitialDelay: numeric.optional().nullable(),
				hostnames: z.array(z.string()).optional().nullable(),
			})
			.optional()
			.nullable(),
		statusInfo: z
			.looseObject({
				lastReceivedDateTime: z.string().optional().nullable(),
				status: z.string().optional().nullable(),
			})
			.optional()
			.nullable(),
	}),
	'journaling.updateServices': z.null(),
	'journaling.deleteServices': z.null(),
	'policy.createAddressAlterationSet': z.looseObject({
		data: z.array(
			z.looseObject({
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
			}),
		),
		fail: failures,
		meta: responseMeta.nullish(),
	}),
	'policy.createAddressAlterationDefinition': z.looseObject({
		data: z.array(
			z.looseObject({
				id: z.string().optional().nullable(),
				success: z.boolean().optional().nullable(),
			}),
		),
		fail: failures,
		meta: responseMeta.nullish(),
	}),
	'policy.createAddressAlterationPolicy': z.looseObject({
		data: z.array(
			z.looseObject({
				addressAlterationSetId: z.string().optional().nullable(),
				id: z.string().optional().nullable(),
				policy: z.record(z.string(), z.unknown()).optional().nullable(),
			}),
		),
		fail: failures,
		meta: responseMeta.nullish(),
	}),
	'policy.deleteAddressAlterationDefinition': z.looseObject({
		data: z.array(
			z.looseObject({
				id: z.string().optional().nullable(),
				success: z.boolean().optional().nullable(),
			}),
		),
		fail: failures,
		meta: responseMeta.nullish(),
	}),
	'policy.deleteAddressAlterationPolicy': z.looseObject({
		data: z.array(
			z.looseObject({
				deleted: z.boolean().optional().nullable(),
				id: z.string().optional().nullable(),
			}),
		),
		fail: failures,
		meta: responseMeta.nullish(),
	}),
	'policy.getAddressAlterationSet': z.looseObject({
		data: z.array(
			z.looseObject({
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
			}),
		),
		fail: failures,
		meta: responseMeta.nullish(),
	}),
	'policy.getAddressAlterationDefinition': z.looseObject({
		data: z.array(
			z.looseObject({
				items: z.array(z.record(z.string(), z.unknown())).optional().nullable(),
			}),
		),
		fail: failures,
		meta: responseMeta.nullish(),
	}),
	'policy.getAddressAlterationPolicy': z.looseObject({
		data: z.array(
			z.looseObject({
				addressAlterationSetId: z.string().optional().nullable(),
				id: z.string().optional().nullable(),
				policy: z.record(z.string(), z.unknown()).optional().nullable(),
			}),
		),
		fail: failures,
		meta: responseMeta.nullish(),
	}),
	'policy.updateAddressAlterationPolicy': z.looseObject({
		data: z.array(
			z.looseObject({
				addressAlterationSetId: z.string().optional().nullable(),
				id: z.string().optional().nullable(),
				policy: z.record(z.string(), z.unknown()).optional().nullable(),
			}),
		),
		fail: failures,
		meta: responseMeta.nullish(),
	}),
	'policy.createUrlAllowlistPolicyWithTargets': z.looseObject({
		data: z.array(
			z.looseObject({
				description: z.string().optional().nullable(),
				id: z.string().optional().nullable(),
				policies: z
					.array(z.record(z.string(), z.unknown()))
					.optional()
					.nullable(),
				urls: z
					.array(
						z.looseObject({
							action: z.string(),
							type: z.string(),
							value: z.string(),
						}),
					)
					.optional()
					.nullable(),
			}),
		),
		fail: failures,
		meta: responseMeta.nullish(),
	}),
	'policy.deleteUrlAllowlistPolicyWithTargets': z.looseObject({
		data: z.array(
			z.looseObject({
				deleted: z.boolean().optional().nullable(),
				id: z.string().optional().nullable(),
			}),
		),
		fail: failures,
		meta: responseMeta.nullish(),
	}),
	'policy.getUrlAllowlistPolicyWithTargets': z.looseObject({
		data: z.array(
			z.looseObject({
				description: z.string().optional().nullable(),
				id: z.string().optional().nullable(),
				policies: z
					.array(z.record(z.string(), z.unknown()))
					.optional()
					.nullable(),
				urls: z
					.array(
						z.looseObject({
							action: z.string(),
							type: z.string(),
							value: z.string(),
						}),
					)
					.optional()
					.nullable(),
			}),
		),
		fail: failures,
		meta: responseMeta.nullish(),
	}),
	'policy.updateUrlAllowlistPolicyWithTargets': z.looseObject({
		data: z.array(
			z.looseObject({
				description: z.string().optional().nullable(),
				id: z.string().optional().nullable(),
				policies: z
					.array(z.record(z.string(), z.unknown()))
					.optional()
					.nullable(),
				urls: z
					.array(
						z.looseObject({
							action: z.string(),
							type: z.string(),
							value: z.string(),
						}),
					)
					.optional()
					.nullable(),
			}),
		),
		fail: failures,
		meta: responseMeta.nullish(),
	}),
	'ttp.createManagedUrl': z.looseObject({
		data: z.array(
			z.looseObject({
				action: z.record(z.string(), z.unknown()).optional().nullable(),
				comment: z.string().optional().nullable(),
				disableLogClick: z.boolean().optional().nullable(),
				disableRewrite: z.boolean().optional().nullable(),
				disableUserAwareness: z.boolean().optional().nullable(),
				domain: z.string().optional().nullable(),
				id: z.string().optional().nullable(),
				matchType: z.record(z.string(), z.unknown()).optional().nullable(),
				path: z.string().optional().nullable(),
				port: numeric.optional().nullable(),
				queryString: z.string().optional().nullable(),
				scheme: z.string().optional().nullable(),
			}),
		),
		fail: failures,
		meta: responseMeta.nullish(),
	}),
	'ttp.deleteManagedUrl': z.null(),
	'ttp.listManagedUrls': z
		.looseObject({
			data: z.array(
				z.looseObject({
					action: z.record(z.string(), z.unknown()).optional().nullable(),
					comment: z.string().optional().nullable(),
					disableLogClick: z.boolean().optional().nullable(),
					disableRewrite: z.boolean().optional().nullable(),
					disableUserAwareness: z.boolean().optional().nullable(),
					domain: z.string().optional().nullable(),
					id: z.string().optional().nullable(),
					matchType: z.record(z.string(), z.unknown()).optional().nullable(),
					path: z.string().optional().nullable(),
					port: numeric.optional().nullable(),
					queryString: z.string().optional().nullable(),
					scheme: z.string().optional().nullable(),
				}),
			),
			fail: failures,
			meta: responseMeta.nullish(),
		})
		.refine(
			(value) => Object.keys(value ?? {}).length > 0,
			'Missing collection',
		),
	'policyManagement.listGreylistingPolicies': z
		.looseObject({
			policies: z
				.array(z.record(z.string(), z.unknown()))
				.optional()
				.nullable(),
		})
		.refine(
			(value) => Object.keys(value ?? {}).length > 0,
			'Missing collection',
		),
	'policyManagement.createGreylistingPolicies': z.looseObject({
		id: z.string().optional().nullable(),
	}),
	'policyManagement.getGreylistingPolicies': z.looseObject({
		description: z.string().optional().nullable(),
		option: z.string().optional().nullable(),
		fromPart: z.string().optional().nullable(),
		from: z
			.looseObject({
				type: z.string().optional().nullable(),
				group: z.record(z.string(), z.unknown()).optional().nullable(),
				domain: z.string().optional().nullable(),
				emailAddress: z.string().optional().nullable(),
				attribute: z.record(z.string(), z.unknown()).optional().nullable(),
			})
			.optional()
			.nullable(),
		to: z
			.looseObject({
				type: z.string().optional().nullable(),
				group: z.record(z.string(), z.unknown()).optional().nullable(),
				domain: z.string().optional().nullable(),
				emailAddress: z.string().optional().nullable(),
				attribute: z.record(z.string(), z.unknown()).optional().nullable(),
			})
			.optional()
			.nullable(),
		enabled: z.boolean().optional().nullable(),
		fromDate: z.string().optional().nullable(),
		toDate: z.string().optional().nullable(),
		fromEternal: z.boolean().optional().nullable(),
		toEternal: z.boolean().optional().nullable(),
		override: z.boolean().optional().nullable(),
		bidirectional: z.boolean().optional().nullable(),
		sourceIPs: z.array(z.string()).optional().nullable(),
	}),
	'policyManagement.updateGreylistingPolicies': z.null(),
	'policyManagement.deleteGreylistingPolicies': z.null(),
	'policyManagement.listDeliveryRoutePolicies': z
		.looseObject({
			id: z.string().optional().nullable(),
			description: z.string().optional().nullable(),
			definitionId: z.string().optional().nullable(),
			fromPart: z.string().optional().nullable(),
			from: z
				.looseObject({
					type: z.string().optional().nullable(),
					group: z.record(z.string(), z.unknown()).optional().nullable(),
					domain: z.string().optional().nullable(),
					emailAddress: z.string().optional().nullable(),
					attribute: z.record(z.string(), z.unknown()).optional().nullable(),
				})
				.optional()
				.nullable(),
			to: z
				.looseObject({
					type: z.string().optional().nullable(),
					group: z.record(z.string(), z.unknown()).optional().nullable(),
					domain: z.string().optional().nullable(),
					emailAddress: z.string().optional().nullable(),
					attribute: z.record(z.string(), z.unknown()).optional().nullable(),
				})
				.optional()
				.nullable(),
			enabled: z.boolean().optional().nullable(),
			enforced: z.boolean().optional().nullable(),
			fromDateTime: z.string().optional().nullable(),
			toDateTime: z.string().optional().nullable(),
			fromEternal: z.boolean().optional().nullable(),
			toEternal: z.boolean().optional().nullable(),
			override: z.boolean().optional().nullable(),
			bidirectional: z.boolean().optional().nullable(),
			sourceIPs: z.array(z.string()).optional().nullable(),
		})
		.refine(
			(value) => Object.keys(value ?? {}).length > 0,
			'Missing collection',
		),
	'policyManagement.createDeliveryRoutePolicies': z.looseObject({
		id: z.string().optional().nullable(),
	}),
	'policyManagement.getDeliveryRoutePolicies': z.looseObject({
		description: z.string().optional().nullable(),
		definitionId: z.string().optional().nullable(),
		fromPart: z.string().optional().nullable(),
		from: z
			.looseObject({
				type: z.string().optional().nullable(),
				group: z.record(z.string(), z.unknown()).optional().nullable(),
				domain: z.string().optional().nullable(),
				emailAddress: z.string().optional().nullable(),
				attribute: z.record(z.string(), z.unknown()).optional().nullable(),
			})
			.optional()
			.nullable(),
		to: z
			.looseObject({
				type: z.string().optional().nullable(),
				group: z.record(z.string(), z.unknown()).optional().nullable(),
				domain: z.string().optional().nullable(),
				emailAddress: z.string().optional().nullable(),
				attribute: z.record(z.string(), z.unknown()).optional().nullable(),
			})
			.optional()
			.nullable(),
		enabled: z.boolean().optional().nullable(),
		enforced: z.boolean().optional().nullable(),
		fromDateTime: z.string().optional().nullable(),
		toDateTime: z.string().optional().nullable(),
		fromEternal: z.boolean().optional().nullable(),
		toEternal: z.boolean().optional().nullable(),
		override: z.boolean().optional().nullable(),
		bidirectional: z.boolean().optional().nullable(),
		sourceIPs: z.array(z.string()).optional().nullable(),
	}),
	'policyManagement.updateDeliveryRoutePolicies': z.null(),
	'policyManagement.deleteDeliveryRoutePolicies': z.null(),
	'policyManagement.verifyDeliveryRoute': z.null(),
	'policyManagement.listDeliveryRouteDefinitions': z
		.looseObject({
			definitions: z
				.array(z.record(z.string(), z.unknown()))
				.optional()
				.nullable(),
		})
		.refine(
			(value) => Object.keys(value ?? {}).length > 0,
			'Missing collection',
		),
	'policyManagement.createDeliveryRouteDefinitions': z.looseObject({
		id: z.string().optional().nullable(),
	}),
	'policyManagement.getDeliveryRouteDefinitions': z.looseObject({
		description: z.string().optional().nullable(),
		hostname: z.string().optional().nullable(),
		port: numeric.optional().nullable(),
		authMechanisms: z.array(z.string()).optional().nullable(),
		username: z.string().optional().nullable(),
		domain: z.string().optional().nullable(),
		alternateRouteId: z.string().optional().nullable(),
	}),
	'policyManagement.updateDeliveryRouteDefinitions': z.null(),
	'policyManagement.deleteDeliveryRouteDefinitions': z.null(),
	'policyManagement.listAntiSpoofingPolicies': z
		.looseObject({
			definitions: z
				.array(z.record(z.string(), z.unknown()))
				.optional()
				.nullable(),
		})
		.refine(
			(value) => Object.keys(value ?? {}).length > 0,
			'Missing collection',
		),
	'policyManagement.createAntiSpoofingPolicies': z.looseObject({
		id: z.string().optional().nullable(),
	}),
	'policyManagement.getAntiSpoofingPolicies': z.looseObject({
		description: z.string().optional().nullable(),
		option: z.string().optional().nullable(),
		fromPart: z.string().optional().nullable(),
		from: z
			.looseObject({
				type: z.string().optional().nullable(),
				group: z.record(z.string(), z.unknown()).optional().nullable(),
				domain: z.string().optional().nullable(),
				emailAddress: z.string().optional().nullable(),
				attribute: z.record(z.string(), z.unknown()).optional().nullable(),
			})
			.optional()
			.nullable(),
		to: z
			.looseObject({
				type: z.string().optional().nullable(),
				group: z.record(z.string(), z.unknown()).optional().nullable(),
				domain: z.string().optional().nullable(),
				emailAddress: z.string().optional().nullable(),
				attribute: z.record(z.string(), z.unknown()).optional().nullable(),
			})
			.optional()
			.nullable(),
		enabled: z.boolean().optional().nullable(),
		fromDateTime: z.string().optional().nullable(),
		toDateTime: z.string().optional().nullable(),
		fromEternal: z.boolean().optional().nullable(),
		toEternal: z.boolean().optional().nullable(),
		override: z.boolean().optional().nullable(),
		bidirectional: z.boolean().optional().nullable(),
	}),
	'policyManagement.updateAntiSpoofingPolicies': z.null(),
	'policyManagement.deleteAntiSpoofingPolicies': z.null(),
	'policyManagement.listAntiSpoofingBypassPolicies': z
		.looseObject({
			definitions: z
				.array(z.record(z.string(), z.unknown()))
				.optional()
				.nullable(),
		})
		.refine(
			(value) => Object.keys(value ?? {}).length > 0,
			'Missing collection',
		),
	'policyManagement.createAntiSpoofingBypassPolicies': z.looseObject({
		id: z.string().optional().nullable(),
	}),
	'policyManagement.getAntiSpoofingBypassPolicies': z.looseObject({
		description: z.string().optional().nullable(),
		option: z.string().optional().nullable(),
		fromPart: z.string().optional().nullable(),
		from: z
			.looseObject({
				type: z.string().optional().nullable(),
				groupId: z.unknown().optional().nullable(),
				domain: z.string().optional().nullable(),
				emailAddress: z.string().optional().nullable(),
				attribute: z.record(z.string(), z.unknown()).optional().nullable(),
			})
			.optional()
			.nullable(),
		to: z
			.looseObject({
				type: z.string().optional().nullable(),
				groupId: z.unknown().optional().nullable(),
				domain: z.string().optional().nullable(),
				emailAddress: z.string().optional().nullable(),
				attribute: z.record(z.string(), z.unknown()).optional().nullable(),
			})
			.optional()
			.nullable(),
		enabled: z.boolean().optional().nullable(),
		fromDateTime: z.string().optional().nullable(),
		toDateTime: z.string().optional().nullable(),
		fromEternal: z.boolean().optional().nullable(),
		toEternal: z.boolean().optional().nullable(),
		override: z.boolean().optional().nullable(),
		bidirectional: z.boolean().optional().nullable(),
		spfDomains: z.array(z.string()).optional().nullable(),
	}),
	'policyManagement.updateAntiSpoofingBypassPolicies': z.null(),
	'policyManagement.deleteAntiSpoofingBypassPolicies': z.null(),
	'policyManagement.listDnsAuthenticationOutboundDefinitions': z
		.looseObject({
			definitions: z
				.array(z.record(z.string(), z.unknown()))
				.optional()
				.nullable(),
		})
		.refine(
			(value) => Object.keys(value ?? {}).length > 0,
			'Missing collection',
		),
	'policyManagement.createDnsAuthenticationOutboundDefinitions': z.looseObject({
		id: z.string().optional().nullable(),
	}),
	'policyManagement.getDnsAuthenticationOutboundDefinitions': z.looseObject({
		description: z.string().optional().nullable(),
		domain: z.string().optional().nullable(),
		selector: z.string().optional().nullable(),
		dnsAddress: z.string().optional().nullable(),
		publicKey: z.string().optional().nullable(),
		signDkim: z.boolean().optional().nullable(),
		keyLength: numeric.optional().nullable(),
		validated: z.boolean().optional().nullable(),
	}),
	'policyManagement.updateDnsAuthenticationOutboundDefinitions': z.null(),
	'policyManagement.deleteDnsAuthenticationOutboundDefinitions': z.null(),
	'policyManagement.verifyOutboundDnsAuthentication': z.looseObject({
		id: z.string().optional().nullable(),
		status: z.string().optional().nullable(),
	}),
	'policyManagement.listDnsAuthenticationOutboundPolicies': z
		.looseObject({
			policies: z
				.array(z.record(z.string(), z.unknown()))
				.optional()
				.nullable(),
		})
		.refine(
			(value) => Object.keys(value ?? {}).length > 0,
			'Missing collection',
		),
	'policyManagement.createDnsAuthenticationOutboundPolicies': z.looseObject({
		id: z.string().optional().nullable(),
	}),
	'policyManagement.getDnsAuthenticationOutboundPolicies': z.looseObject({
		id: z.string().optional().nullable(),
		description: z.string().optional().nullable(),
		definitionId: z.string().optional().nullable(),
		fromPart: z.string().optional().nullable(),
		from: z
			.looseObject({
				type: z.string().optional().nullable(),
				group: z.record(z.string(), z.unknown()).optional().nullable(),
				domain: z.string().optional().nullable(),
				emailAddress: z.string().optional().nullable(),
				attribute: z.record(z.string(), z.unknown()).optional().nullable(),
			})
			.optional()
			.nullable(),
		to: z
			.looseObject({
				type: z.string().optional().nullable(),
				group: z.record(z.string(), z.unknown()).optional().nullable(),
				domain: z.string().optional().nullable(),
				emailAddress: z.string().optional().nullable(),
				attribute: z.record(z.string(), z.unknown()).optional().nullable(),
			})
			.optional()
			.nullable(),
		enabled: z.boolean().optional().nullable(),
		fromDateTime: z.string().optional().nullable(),
		toDateTime: z.string().optional().nullable(),
		fromEternal: z.boolean().optional().nullable(),
		toEternal: z.boolean().optional().nullable(),
		override: z.boolean().optional().nullable(),
		bidirectional: z.boolean().optional().nullable(),
		sourceIPs: z.array(z.string()).optional().nullable(),
	}),
	'policyManagement.updateDnsAuthenticationOutboundPolicies': z.null(),
	'policyManagement.deleteDnsAuthenticationOutboundPolicies': z.null(),
	'policyManagement.listBlockedSendersPolicies': z
		.looseObject({
			definitions: z
				.array(z.record(z.string(), z.unknown()))
				.optional()
				.nullable(),
		})
		.refine(
			(value) => Object.keys(value ?? {}).length > 0,
			'Missing collection',
		),
	'policyManagement.createBlockedSendersPolicies': z.looseObject({
		id: z.string().optional().nullable(),
	}),
	'policyManagement.getBlockedSendersPolicies': z.looseObject({
		description: z.string().optional().nullable(),
		option: z.string().optional().nullable(),
		fromPart: z.string().optional().nullable(),
		from: z
			.looseObject({
				type: z.string().optional().nullable(),
				groupId: z.unknown().optional().nullable(),
				domain: z.string().optional().nullable(),
				emailAddress: z.string().optional().nullable(),
				attribute: z.record(z.string(), z.unknown()).optional().nullable(),
			})
			.optional()
			.nullable(),
		to: z
			.looseObject({
				type: z.string().optional().nullable(),
				groupId: z.unknown().optional().nullable(),
				domain: z.string().optional().nullable(),
				emailAddress: z.string().optional().nullable(),
				attribute: z.record(z.string(), z.unknown()).optional().nullable(),
			})
			.optional()
			.nullable(),
		enabled: z.boolean().optional().nullable(),
		fromDateTime: z.string().optional().nullable(),
		toDateTime: z.string().optional().nullable(),
		fromEternal: z.boolean().optional().nullable(),
		toEternal: z.boolean().optional().nullable(),
		override: z.boolean().optional().nullable(),
		bidirectional: z.boolean().optional().nullable(),
		sourceIPs: z.array(z.string()).optional().nullable(),
	}),
	'policyManagement.updateBlockedSendersPolicies': z.null(),
	'policyManagement.deleteBlockedSendersPolicies': z.null(),
	'archive.getMessageDetail': z.looseObject({
		data: z.array(
			z.looseObject({
				attachments: z
					.array(z.record(z.string(), z.unknown()))
					.optional()
					.nullable(),
				cc: z.array(z.record(z.string(), z.unknown())).optional().nullable(),
				envelopeFrom: z.record(z.string(), z.unknown()).optional().nullable(),
				hasHtmlBody: z.boolean().optional().nullable(),
				hasTextBody: z.boolean().optional().nullable(),
				headerDate: z.string().optional().nullable(),
				id: z.record(z.string(), z.unknown()).optional().nullable(),
				messageBodyPreview: z.string().optional().nullable(),
				mimeMessageId: z.string().optional().nullable(),
				processed: z.string().optional().nullable(),
				received: z.string().optional().nullable(),
				replyTo: z.record(z.string(), z.unknown()).optional().nullable(),
				size: numeric.optional().nullable(),
				smash: z.string().optional().nullable(),
				status: z.string().optional().nullable(),
				subject: z.string().optional().nullable(),
				to: z.array(z.record(z.string(), z.unknown())).optional().nullable(),
			}),
		),
		fail: failures,
		meta: responseMeta.nullish(),
	}),
	'archive.getMessageList': z.looseObject({
		data: z.array(
			z.looseObject({
				attachmentCount: numeric.optional().nullable(),
				ccm: z.boolean().optional().nullable(),
				expired: z.boolean().optional().nullable(),
				from: z.record(z.string(), z.unknown()).optional().nullable(),
				id: z.record(z.string(), z.unknown()).optional().nullable(),
				read: z.boolean().optional().nullable(),
				recalled: z.boolean().optional().nullable(),
				received: z.string().optional().nullable(),
				size: numeric.optional().nullable(),
				smash: z.string().optional().nullable(),
				status: z.string().optional().nullable(),
				subject: z.string().optional().nullable(),
				to: z.record(z.string(), z.unknown()).optional().nullable(),
			}),
		),
		fail: failures,
		meta: responseMeta.nullish(),
	}),
	'archive.search': z
		.looseObject({
			data: z.array(
				z.looseObject({
					items: z
						.array(z.record(z.string(), z.unknown()))
						.optional()
						.nullable(),
					queryDuration: numeric.optional().nullable(),
				}),
			),
			fail: failures,
			meta: responseMeta.nullish(),
		})
		.refine(
			(value) => Object.keys(value ?? {}).length > 0,
			'Missing collection',
		),
	'archive.getMessagePart': z.looseObject({
		data: z.array(
			z.looseObject({ urls: z.array(z.string()).optional().nullable() }),
		),
		fail: failures,
		meta: responseMeta.nullish(),
	}),
	'archive.getFile': z.looseObject({
		data: z.array(
			z.looseObject({ urls: z.array(z.string()).optional().nullable() }),
		),
		fail: failures,
		meta: responseMeta.nullish(),
	}),
	'dataretention.addMessagesToSmartTag': z.looseObject({
		meta: z
			.looseObject({
				batchSummary: z.record(z.string(), z.unknown()).optional().nullable(),
			})
			.optional()
			.nullable(),
		failed: z.array(z.record(z.string(), z.unknown())).optional().nullable(),
	}),
	'dataretention.updateMessageVisibility': z.looseObject({
		meta: z
			.looseObject({
				batchSummary: z.record(z.string(), z.unknown()).optional().nullable(),
			})
			.optional()
			.nullable(),
		failed: z.array(z.record(z.string(), z.unknown())).optional().nullable(),
	}),
	'dataretention.searchMessagesInSmartTag': z
		.looseObject({
			messages: z
				.array(z.record(z.string(), z.unknown()))
				.optional()
				.nullable(),
			meta: z
				.looseObject({ nextPage: z.string().optional().nullable() })
				.optional()
				.nullable(),
		})
		.refine(
			(value) => Object.keys(value ?? {}).length > 0,
			'Missing collection',
		),
	'dataretention.getSmartTags': z.looseObject({
		smartTags: z.array(z.record(z.string(), z.unknown())).optional().nullable(),
		meta: z
			.looseObject({ nextPage: z.string().optional().nullable() })
			.optional()
			.nullable(),
	}),
	'dataretention.updateRetentionAdjustment': z.looseObject({
		meta: z
			.looseObject({
				batchSummary: z.record(z.string(), z.unknown()).optional().nullable(),
			})
			.optional()
			.nullable(),
		failed: z.array(z.record(z.string(), z.unknown())).optional().nullable(),
	}),
	'byoThreatIntelligence.createBatch': z.looseObject({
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
		fail: failures,
		meta: responseMeta.nullish(),
	}),
	'byoThreatIntelligence.deleteBatch': z.looseObject({
		data: z.array(
			z.looseObject({
				id: z.string().optional().nullable(),
				success: z.boolean().optional().nullable(),
			}),
		),
		fail: failures,
		meta: responseMeta.nullish(),
	}),
	'ttp.createRemediation': z.looseObject({
		data: z.array(
			z.looseObject({
				code: z.string().optional().nullable(),
				create: z.string().optional().nullable(),
				id: z.string().optional().nullable(),
				modified: z.string().optional().nullable(),
				reason: z.string().optional().nullable(),
				remediatedBy: z.string().optional().nullable(),
				searchCriteria: z.record(z.string(), z.unknown()).optional().nullable(),
				type: z.string().optional().nullable(),
			}),
		),
		fail: failures,
		meta: responseMeta.nullish(),
	}),
	'ttp.searchHash': z
		.looseObject({
			data: z.array(
				z.looseObject({
					failedHashes: z.array(z.unknown()).optional().nullable(),
					hashStatus: z
						.array(z.record(z.string(), z.unknown()))
						.optional()
						.nullable(),
				}),
			),
			fail: failures,
			meta: responseMeta.nullish(),
		})
		.refine(
			(value) => Object.keys(value ?? {}).length > 0,
			'Missing collection',
		),
	'ttp.getFeed': download,
	'attribute.findAttributeTypes': z
		.looseObject({
			data: z.looseObject({
				attributeTypes: z
					.array(z.record(z.string(), z.unknown()))
					.optional()
					.nullable(),
			}),
			fail: failures,
			meta: responseMeta.nullish(),
		})
		.refine(
			(value) => Object.keys(value ?? {}).length > 0,
			'Missing collection',
		),
	'user.addDelegateUser': z.looseObject({
		data: z.array(
			z.looseObject({
				id: z.string().optional().nullable(),
				success: z.boolean().optional().nullable(),
			}),
		),
		fail: failures,
		meta: responseMeta.nullish(),
	}),
	'user.addToPurgeList': z.looseObject({
		data: z.array(
			z.looseObject({
				rejectedAddresses: z
					.array(z.record(z.string(), z.unknown()))
					.optional()
					.nullable(),
			}),
		),
		fail: failures,
		meta: responseMeta.nullish(),
	}),
	'user.getAttributes': z.looseObject({
		data: z.array(
			z.looseObject({
				attributes: z
					.array(z.record(z.string(), z.unknown()))
					.optional()
					.nullable(),
				emailAddress: z.string().optional().nullable(),
			}),
		),
		fail: failures,
		meta: responseMeta.nullish(),
	}),
	'user.getMostUsedContacts': z.looseObject({
		data: z.array(
			z.looseObject({
				contacts: z
					.array(z.record(z.string(), z.unknown()))
					.optional()
					.nullable(),
			}),
		),
		fail: failures,
		meta: responseMeta.nullish(),
	}),
	'user.importUsers': z.looseObject({
		data: z.array(
			z.looseObject({
				id: z.string().optional().nullable(),
				success: z.boolean().optional().nullable(),
			}),
		),
		fail: failures,
		meta: responseMeta.nullish(),
	}),
	'user.removeAlias': z.looseObject({
		data: z.array(
			z.looseObject({
				alias: z.string().optional().nullable(),
				aliasDisplayName: z.string().optional().nullable(),
				domain: z.string().optional().nullable(),
				isInternal: z.boolean().optional().nullable(),
				type: z.string().optional().nullable(),
			}),
		),
		fail: failures,
		meta: responseMeta.nullish(),
	}),
	'user.removeDelegateUser': z.looseObject({
		data: z.array(
			z.looseObject({
				id: z.string().optional().nullable(),
				success: z.boolean().optional().nullable(),
			}),
		),
		fail: failures,
		meta: responseMeta.nullish(),
	}),
	'user.removeFromPurgeList': z.looseObject({
		data: z.array(
			z.looseObject({
				rejectedAddresses: z.array(z.unknown()).optional().nullable(),
			}),
		),
		fail: failures,
		meta: responseMeta.nullish(),
	}),
	'user.updateAlias': z.looseObject({
		data: z.array(
			z.looseObject({
				alias: z.string().optional().nullable(),
				aliasDisplayName: z.string().optional().nullable(),
				aliasFor: z.string().optional().nullable(),
				domain: z.string().optional().nullable(),
				isInternal: z.boolean().optional().nullable(),
				type: z.string().optional().nullable(),
			}),
		),
		fail: failures,
		meta: responseMeta.nullish(),
	}),
	'user.updateAttributes': z.looseObject({
		data: z.array(
			z.looseObject({
				attributes: z
					.array(z.record(z.string(), z.unknown()))
					.optional()
					.nullable(),
				emailAddress: z.string().optional().nullable(),
			}),
		),
		fail: failures,
		meta: responseMeta.nullish(),
	}),
	'user.update': z.looseObject({
		data: z.array(
			z.looseObject({
				accountDisabled: z.boolean().optional().nullable(),
				accountLocked: z.boolean().optional().nullable(),
				allowPop: z.boolean().optional().nullable(),
				allowSmtp: z.boolean().optional().nullable(),
				emailAddress: z.string().optional().nullable(),
				name: z.string().optional().nullable(),
			}),
		),
		fail: failures,
		meta: responseMeta.nullish(),
	}),
	'user.getUsers': z.looseObject({
		users: z.array(z.record(z.string(), z.unknown())).optional().nullable(),
	}),
	'user.createUsers': z.null(),
	'authz.listRoles': z
		.looseObject({
			roles: z.array(z.record(z.string(), z.unknown())).optional().nullable(),
			meta: z
				.looseObject({
					count: numeric.optional().nullable(),
					nextPage: z.string().optional().nullable(),
					previousPage: z.string().optional().nullable(),
				})
				.optional()
				.nullable(),
		})
		.refine(
			(value) => Object.keys(value ?? {}).length > 0,
			'Missing collection',
		),
	'authz.createRoles': z.looseObject({ id: z.string().optional().nullable() }),
	'authz.getRolesExport': download,
	'authz.getRolesTemplate': z.looseObject({
		permissions: z.record(z.string(), z.unknown()).optional().nullable(),
	}),
	'authz.getRole': z.looseObject({
		id: z.string().optional().nullable(),
		name: z.string().optional().nullable(),
		description: z.string().optional().nullable(),
		isSystem: z.boolean().optional().nullable(),
		isCustomRole: z.boolean().optional().nullable(),
		isProtected: z.boolean().optional().nullable(),
		isManageable: z.boolean().optional().nullable(),
		principalsCount: numeric.optional().nullable(),
		lastModified: z.string().optional().nullable(),
		securitySettings: z
			.looseObject({
				manageApplicationRoles: z.boolean(),
				manageApplicationAndProtectedRoles: z.boolean(),
			})
			.optional()
			.nullable(),
		accessRights: z
			.looseObject({ permissions: z.array(z.string()) })
			.optional()
			.nullable(),
	}),
	'authz.updateRoles': z.null(),
	'authz.deleteRoles': z.null(),
	'authz.createRolesCopy': z.looseObject({
		id: z.string().optional().nullable(),
	}),
	'authz.listRolesPrincipals': z
		.looseObject({
			principals: z
				.array(z.record(z.string(), z.unknown()))
				.optional()
				.nullable(),
			meta: z
				.looseObject({
					count: numeric.optional().nullable(),
					nextPage: z.string().optional().nullable(),
					previousPage: z.string().optional().nullable(),
				})
				.optional()
				.nullable(),
		})
		.refine(
			(value) => Object.keys(value ?? {}).length > 0,
			'Missing collection',
		),
	'authz.createRolesPrincipals': z.looseObject({
		success: z.array(z.string()),
		failed: z.array(z.array(z.string())),
	}),
	'authz.deleteRolesPrincipals': z.looseObject({
		success: z.array(z.string()),
		failed: z.array(z.array(z.string())),
	}),
	'authz.getRolesPrincipalsExport': download,
	'authz.getPrincipals': z.looseObject({
		principals: z
			.array(z.record(z.string(), z.unknown()))
			.optional()
			.nullable(),
		meta: z
			.looseObject({
				count: numeric.optional().nullable(),
				nextPage: z.string().optional().nullable(),
				previousPage: z.string().optional().nullable(),
			})
			.optional()
			.nullable(),
	}),
	'authz.getPrincipalsExport': download,
	'directory.getAttributeTypes': z.looseObject({
		attributeTypes: z
			.array(z.record(z.string(), z.unknown()))
			.optional()
			.nullable(),
		meta: z
			.looseObject({
				nextPage: z.string().optional().nullable(),
				count: numeric.optional().nullable(),
			})
			.optional()
			.nullable(),
	}),
	'directory.listGroups': z
		.looseObject({
			groups: z.array(z.record(z.string(), z.unknown())).optional().nullable(),
			meta: z
				.looseObject({
					nextPage: z.string().optional().nullable(),
					count: numeric.optional().nullable(),
				})
				.optional()
				.nullable(),
		})
		.refine(
			(value) => Object.keys(value ?? {}).length > 0,
			'Missing collection',
		),
	'directory.createGroups': z.looseObject({
		groupId: z.string().optional().nullable(),
		uniqueId: z.string().optional().nullable(),
		origin: z.string().optional().nullable(),
	}),
	'directory.getGroup': z.looseObject({
		groupId: z.string().optional().nullable(),
		uniqueId: z.string().optional().nullable(),
		externalId: z.string().optional().nullable(),
		parentId: z.string().optional().nullable(),
		displayName: z.string().optional().nullable(),
		email: z.string().optional().nullable(),
		origin: z.string().optional().nullable(),
		hasChildGroups: z.boolean().optional().nullable(),
		memberCount: numeric.optional().nullable(),
	}),
	'directory.updateGroups': z.null(),
	'directory.deleteGroups': z.null(),
	'directory.getGroupsChildren': z.looseObject({
		groups: z.array(z.record(z.string(), z.unknown())).optional().nullable(),
		meta: z
			.looseObject({
				nextPage: z.string().optional().nullable(),
				count: numeric.optional().nullable(),
			})
			.optional()
			.nullable(),
	}),
	'directory.listGroupMembers': z
		.looseObject({
			members: z.array(z.record(z.string(), z.unknown())).optional().nullable(),
			meta: z
				.looseObject({
					nextPage: z.string().optional().nullable(),
					count: numeric.optional().nullable(),
				})
				.optional()
				.nullable(),
		})
		.refine(
			(value) => Object.keys(value ?? {}).length > 0,
			'Missing collection',
		),
	'directory.addGroupMembers': z.looseObject({
		members: z
			.array(
				z.union([
					z.looseObject({
						memberType: z.enum(['address', 'domain']),
						error: z
							.looseObject({
								code: z.string().optional(),
								message: z.string().optional(),
							})
							.optional(),
						memberId: z.string(),
					}),
					z.looseObject({
						memberType: z.enum(['address', 'domain']),
						error: z
							.looseObject({
								code: z.string().optional(),
								message: z.string().optional(),
							})
							.optional(),
						value: z.string(),
					}),
				]),
			)
			.optional()
			.nullable(),
	}),
	'directory.deleteGroupMembers': z.looseObject({
		batchSummaryMeta: z
			.looseObject({
				batchSummary: z.record(z.string(), z.unknown()).optional().nullable(),
			})
			.optional()
			.nullable(),
		members: z
			.array(
				z.union([
					z.looseObject({
						memberType: z.enum(['address', 'domain']),
						error: z
							.looseObject({
								code: z.string().optional(),
								message: z.string().optional(),
							})
							.optional(),
						memberId: z.string(),
					}),
					z.looseObject({
						memberType: z.enum(['address', 'domain']),
						error: z
							.looseObject({
								code: z.string().optional(),
								message: z.string().optional(),
							})
							.optional(),
						all: z.boolean(),
					}),
				]),
			)
			.optional()
			.nullable(),
	}),
	'account.getEmergencyContact': z.looseObject({
		accountCode: z.string().optional().nullable(),
		contactName: z.string().optional().nullable(),
		contactEmailAddress: z.string().optional().nullable(),
		mobilePhone: z.string().optional().nullable(),
		telephone: z.string().optional().nullable(),
		alternateEmailAddresses: z.array(z.string()).optional().nullable(),
	}),
	'account.updateEmergencyContact': z.null(),
	'identity.get': z.looseObject({
		version: z.string().optional().nullable(),
		type: z.string().optional().nullable(),
		'account-codes': z
			.looseObject({
				ci: z.string().optional().nullable(),
				cg: z.string().optional().nullable(),
				x1: z.string().optional().nullable(),
				lead: z.string().optional().nullable(),
			})
			.optional()
			.nullable(),
		'home-account': z
			.looseObject({
				ci: z.string().optional().nullable(),
				cg: z.string().optional().nullable(),
				x1: z.string().optional().nullable(),
				lead: z.string().optional().nullable(),
			})
			.optional()
			.nullable(),
	}),
	'archive.getArchivedMessageSearchLogs': z.looseObject({
		data: z.array(
			z.looseObject({
				logs: z.array(z.record(z.string(), z.unknown())).optional().nullable(),
			}),
		),
		fail: failures,
		meta: responseMeta.nullish(),
	}),
	'archive.getSearchLogs': z.looseObject({
		data: z.array(
			z.looseObject({
				logs: z.array(z.record(z.string(), z.unknown())).optional().nullable(),
			}),
		),
		fail: failures,
		meta: responseMeta.nullish(),
	}),
	'archive.getViewLogs': z.looseObject({
		data: z.array(
			z.looseObject({
				contentViewed: z.boolean().optional().nullable(),
				discoveryCase: z.boolean().optional().nullable(),
				from: z.string().optional().nullable(),
				messageDate: z.string().optional().nullable(),
				source: z.string().optional().nullable(),
				subject: z.string().optional().nullable(),
				to: z.string().optional().nullable(),
				viewed: z.string().optional().nullable(),
				viewer: z.string().optional().nullable(),
			}),
		),
		fail: failures,
		meta: responseMeta.nullish(),
	}),
	'dlp.getLogs': z.looseObject({
		data: z.array(
			z.looseObject({
				dlpLogs: z
					.array(z.record(z.string(), z.unknown()))
					.optional()
					.nullable(),
			}),
		),
		fail: failures,
		meta: responseMeta.nullish(),
	}),
	'ttp.getAttachmentLogs': z.looseObject({
		data: z.array(
			z.looseObject({
				attachmentLogs: z
					.array(z.record(z.string(), z.unknown()))
					.optional()
					.nullable(),
			}),
		),
		fail: failures,
		meta: responseMeta.nullish(),
	}),
	'ttp.getImpersonationLogs': z.looseObject({
		data: z.array(
			z.looseObject({
				impersonationLogs: z
					.array(z.record(z.string(), z.unknown()))
					.optional()
					.nullable(),
				resultCount: numeric.optional().nullable(),
			}),
		),
		fail: failures,
		meta: responseMeta.nullish(),
	}),
	'ttp.getUrlLogs': z.looseObject({
		data: z.array(
			z.looseObject({
				clickLogs: z
					.array(z.record(z.string(), z.unknown()))
					.optional()
					.nullable(),
			}),
		),
		fail: failures,
		meta: responseMeta.nullish(),
	}),
	'domain.verify': z.looseObject({
		data: z.array(
			z.looseObject({
				domain: z.string().optional().nullable(),
				status: z.string().optional().nullable(),
			}),
		),
		fail: failures,
		meta: responseMeta.nullish(),
	}),
	'domain.listExternalDomains': z
		.looseObject({
			domains: z.array(z.record(z.string(), z.unknown())).optional().nullable(),
		})
		.refine(
			(value) => Object.keys(value ?? {}).length > 0,
			'Missing collection',
		),
	'domain.getExternalDomains': z.looseObject({
		id: z.string().optional().nullable(),
		domain: z.string().optional().nullable(),
	}),
	'domain.listPendingDomains': z
		.looseObject({
			domains: z.array(z.record(z.string(), z.unknown())).optional().nullable(),
		})
		.refine(
			(value) => Object.keys(value ?? {}).length > 0,
			'Missing collection',
		),
	'domain.createPendingDomains': z.looseObject({
		domains: z.array(z.record(z.string(), z.unknown())).optional().nullable(),
	}),
	'domain.getPendingDomains': z.looseObject({
		id: z.string().optional().nullable(),
		domain: z.string().optional().nullable(),
		local: z.boolean().optional().nullable(),
		createdDateTime: z.string().optional().nullable(),
		expiryDateTime: z.string().optional().nullable(),
		sendOnly: z.boolean().optional().nullable(),
	}),
	'domain.deletePendingDomains': z.null(),
	'domain.verifyPending': z.looseObject({
		results: z.array(z.record(z.string(), z.unknown())).optional().nullable(),
	}),
	'domain.listInternalDomains': z
		.looseObject({
			domains: z.array(z.record(z.string(), z.unknown())).optional().nullable(),
		})
		.refine(
			(value) => Object.keys(value ?? {}).length > 0,
			'Missing collection',
		),
	'domain.getInternalDomains': z.looseObject({
		id: z.string().optional().nullable(),
		domain: z.string().optional().nullable(),
		local: z.boolean().optional().nullable(),
		sendOnly: z.boolean().optional().nullable(),
		inboundType: z.string().optional().nullable(),
	}),
	'domain.updateInternalDomains': z.null(),
	'domain.getInternalDomainsM365Lookup': z.looseObject({
		domains: z.array(z.record(z.string(), z.unknown())).optional().nullable(),
	}),
	'domain.verifyInternal': z.looseObject({
		mxRecords: z.array(z.record(z.string(), z.unknown())).optional().nullable(),
		status: z.string().optional().nullable(),
	}),
	'awarenessTraining.getCompanyWatchlistDetails': z.looseObject({
		data: z.array(
			z.looseObject({
				userId: z.string().optional().nullable(),
				userState: z.string().optional().nullable(),
				department: z.string().optional().nullable(),
				email: z.string().optional().nullable(),
				name: z.string().optional().nullable(),
				watchlistCount: numeric.optional().nullable(),
			}),
		),
		fail: failures,
		meta: responseMeta.nullish(),
	}),
	'awarenessTraining.getCompanyWatchlistSummary': z.looseObject({
		data: z.array(
			z.looseObject({
				videoCountForAll: z
					.record(z.string(), z.unknown())
					.optional()
					.nullable(),
				videoCountFourOrMore: z
					.record(z.string(), z.unknown())
					.optional()
					.nullable(),
				videoCountOne: z.record(z.string(), z.unknown()).optional().nullable(),
				videoCountThree: z
					.record(z.string(), z.unknown())
					.optional()
					.nullable(),
				videoCountTwo: z.record(z.string(), z.unknown()).optional().nullable(),
			}),
		),
		fail: failures,
		meta: responseMeta.nullish(),
	}),
	'awarenessTraining.getCampaignUserData': z.looseObject({
		data: z.array(
			z.looseObject({
				items: z.array(z.record(z.string(), z.unknown())).optional().nullable(),
			}),
		),
		fail: failures,
		meta: responseMeta.nullish(),
	}),
	'security.remediateEvent': z.null(),
	'security.getRemediationStatus': z.looseObject({
		processingId: z.string().optional().nullable(),
		messageId: z.string().optional().nullable(),
		source: z.string().optional().nullable(),
		threatState: z.string().optional().nullable(),
		threatType: z.string().optional().nullable(),
	}),
	'security.bulkRemediation': z.looseObject({
		batchId: z.string().optional().nullable(),
	}),
	'security.getBulkRemediationStatusByBatchId': z.looseObject({
		inProgress: numeric.optional().nullable(),
		completed: numeric.optional().nullable(),
		failed: numeric.optional().nullable(),
		total: numeric.optional().nullable(),
	}),
	'siem.getEventsCg': z.looseObject({
		value: z.array(z.unknown()),
		'@nextLink': z.string().optional().nullable(),
		'@nextPage': z.string(),
		pageSize: numeric,
		isCaughtUp: z.boolean().optional().nullable(),
	}),
	'siem.getBatchEventsCg': z.looseObject({
		value: z
			.array(
				z.looseObject({ url: z.string(), expiry: z.string(), size: numeric }),
			)
			.optional()
			.nullable(),
		'@nextPage': z.string().optional().nullable(),
		isCaughtUp: z.boolean().optional().nullable(),
	}),
	'threats.getGatewayDetectionStats': z.looseObject({
		value: z.array(
			z.looseObject({ startTimestamp: z.string(), detectionCount: numeric }),
		),
	}),
	'threats.getUrlClickStats': z.looseObject({
		value: z.array(
			z.looseObject({ startTimestamp: z.string(), detectionCount: numeric }),
		),
	}),
	'threats.getAttachmentScanStats': z.looseObject({
		value: z.array(
			z.looseObject({ startTimestamp: z.string(), detectionCount: numeric }),
		),
	}),
	'threats.getImpersonationStats': z.looseObject({
		value: z.array(
			z.looseObject({ startTimestamp: z.string(), detectionCount: numeric }),
		),
	}),
	'threats.getPhishingStats': z.looseObject({
		value: z.array(
			z.looseObject({ startTimestamp: z.string(), detectionCount: numeric }),
		),
	}),
	'threats.getSuspiciousStats': z.looseObject({
		value: z.array(
			z.looseObject({ startTimestamp: z.string(), detectionCount: numeric }),
		),
	}),
	'threats.getUnwantedStats': z.looseObject({
		value: z.array(
			z.looseObject({ startTimestamp: z.string(), detectionCount: numeric }),
		),
	}),
	'threats.getStatsBySender': z.looseObject({
		value: z.array(z.record(z.string(), z.unknown())),
	}),
	'threats.getStatsByRecipient': z.looseObject({
		value: z.array(z.record(z.string(), z.unknown())),
	}),
	'threats.listEvents': z
		.looseObject({ value: z.array(z.record(z.string(), z.unknown())) })
		.refine(
			(value) => Object.keys(value ?? {}).length > 0,
			'Missing collection',
		),
	'threats.getDetails': z.looseObject({
		source: z.string().optional().nullable(),
		event: z
			.looseObject({
				id: z.string().optional().nullable(),
				detectionId: z.string().optional().nullable(),
				emailInfo: z.record(z.string(), z.unknown()).optional().nullable(),
				policies: z
					.array(z.record(z.string(), z.unknown()))
					.optional()
					.nullable(),
				rules: z.array(z.record(z.string(), z.unknown())).optional().nullable(),
				recipientSummary: z
					.array(z.record(z.string(), z.unknown()))
					.optional()
					.nullable(),
				urlClickSummary: z
					.array(z.record(z.string(), z.unknown()))
					.optional()
					.nullable(),
				attachmentSummary: z.array(z.string()).optional().nullable(),
				analysisDetailsSummary: z
					.array(z.record(z.string(), z.unknown()))
					.optional()
					.nullable(),
			})
			.optional()
			.nullable(),
		attachments: z
			.array(z.record(z.string(), z.unknown()))
			.optional()
			.nullable(),
		urls: z.array(z.record(z.string(), z.unknown())).optional().nullable(),
		recipients: z
			.array(z.record(z.string(), z.unknown()))
			.optional()
			.nullable(),
	}),
	'threatReporting.retrieveThreatAnalysis': z.looseObject({
		analysis: z
			.looseObject({
				threatAnalysisId: z.string().optional().nullable(),
				date: z.string().optional().nullable(),
				classification: z.string().optional().nullable(),
				details: z.string().optional().nullable(),
				type: z.string().optional().nullable(),
				urls: z.array(z.record(z.string(), z.unknown())).optional().nullable(),
				attachments: z
					.array(z.record(z.string(), z.unknown()))
					.optional()
					.nullable(),
				actions: z.array(z.string()).optional().nullable(),
				notes: z.string().optional().nullable(),
				remediationIncidentId: z.string().optional().nullable(),
			})
			.optional()
			.nullable(),
		reportedEmail: z.string().optional().nullable(),
	}),
	'threatReporting.listThreatReports': z
		.looseObject({
			value: z.array(z.record(z.string(), z.unknown())).optional().nullable(),
			meta: z
				.looseObject({ nextPage: z.string().optional().nullable() })
				.optional()
				.nullable(),
		})
		.refine(
			(value) => Object.keys(value ?? {}).length > 0,
			'Missing collection',
		),
	'threatReporting.listReportedEmails': z
		.looseObject({
			message: z
				.looseObject({
					messageId: z.string().optional().nullable(),
					messageAggregateId: z.string().optional().nullable(),
					subject: z.string().optional().nullable(),
					sentDate: z.string().optional().nullable(),
					lastReportedDate: z.string().optional().nullable(),
					senderHeaders: z.array(z.string()).optional().nullable(),
					recipientsCount: numeric.optional().nullable(),
					reportersCount: numeric.optional().nullable(),
					recipients: z.array(z.string()).optional().nullable(),
				})
				.optional()
				.nullable(),
			threatAnalysis: z
				.looseObject({
					threatAnalysisId: z.string().optional().nullable(),
					resolvedDate: z.string().optional().nullable(),
					classification: z.string().optional().nullable(),
					details: z.string().optional().nullable(),
					type: z.string().optional().nullable(),
				})
				.optional()
				.nullable(),
			threatReports: z.string().optional().nullable(),
			urlClicks: z.string().optional().nullable(),
			meta: z
				.looseObject({ nextPage: z.string().optional().nullable() })
				.optional()
				.nullable(),
		})
		.refine(
			(value) => Object.keys(value ?? {}).length > 0,
			'Missing collection',
		),
	'threatReporting.retrieveReportedEmail': z.looseObject({
		message: z
			.looseObject({
				messageId: z.string().optional().nullable(),
				messageAggregateId: z.string().optional().nullable(),
				subject: z.string().optional().nullable(),
				sentDate: z.string().optional().nullable(),
				lastReportedDate: z.string().optional().nullable(),
				senderHeaders: z.array(z.string()).optional().nullable(),
				recipientsCount: numeric.optional().nullable(),
				reportersCount: numeric.optional().nullable(),
				recipients: z.array(z.string()).optional().nullable(),
			})
			.optional()
			.nullable(),
		threatAnalysis: z
			.looseObject({
				threatAnalysisId: z.string().optional().nullable(),
				date: z.string().optional().nullable(),
				classification: z.string().optional().nullable(),
				details: z.string().optional().nullable(),
				type: z.string().optional().nullable(),
			})
			.optional()
			.nullable(),
		threatReports: z.string().optional().nullable(),
		urlClicks: z.string().optional().nullable(),
	}),
	'threatReporting.listSubscriptions': z
		.looseObject({
			value: z.array(z.record(z.string(), z.unknown())).optional().nullable(),
		})
		.refine(
			(value) => Object.keys(value ?? {}).length > 0,
			'Missing collection',
		),
	'threatReporting.createSubscriptions': z.looseObject({
		subscriptionId: z.string().optional().nullable(),
		expirationDateTime: z.string().optional().nullable(),
		creationDateTime: z.string().optional().nullable(),
		resourceType: z.string().optional().nullable(),
	}),
	'threatReporting.deleteSubscriptions': z.null(),
	'threatReporting.renewSubscriptions': z.looseObject({
		subscriptionId: z.string().optional().nullable(),
		expirationDateTime: z.string().optional().nullable(),
	}),
	'siem.getEventsCi': z.looseObject({
		value: z.array(z.unknown()),
		'@nextLink': z.string().optional().nullable(),
		'@nextPage': z.string(),
		pageSize: numeric,
		isCaughtUp: z.boolean().optional().nullable(),
	}),
	'siem.getBatchEventsCi': z.looseObject({
		value: z
			.array(
				z.looseObject({ url: z.string(), expiry: z.string(), size: numeric }),
			)
			.optional()
			.nullable(),
		'@nextPage': z.string().optional().nullable(),
		isCaughtUp: z.boolean().optional().nullable(),
	}),
	'humanRisk.getOrganizationData': z.looseObject({
		trends: z.array(
			z.looseObject({
				month: z.string(),
				humanRiskScore: numeric,
				humanRiskFactor: z.string(),
				humanRiskScoreTrend: numeric.nullable(),
				attackScore: numeric,
				attackFactor: z.string(),
				attackTrend: numeric.nullable(),
			}),
		),
		totals: z
			.looseObject({
				totalActions: numeric.optional().nullable(),
				notifications: numeric.optional().nullable(),
				outboundActions: numeric.optional().nullable(),
				groupChanges: numeric.optional().nullable(),
			})
			.optional()
			.nullable(),
		meta: z.record(z.string(), z.unknown()).optional().nullable(),
	}),
	'humanRisk.getOrganizationBehaviors': z
		.looseObject({
			behaviors: z
				.array(
					z.looseObject({
						type: z.string(),
						score: numeric,
						factor: z.string(),
						eventCount: numeric,
						trend: numeric.nullable(),
					}),
				)
				.optional()
				.nullable(),
		})
		.and(
			z.looseObject({
				meta: z.record(z.string(), z.unknown()).optional().nullable(),
			}),
		),
	'humanRisk.getOrganizationAttacks': z
		.looseObject({
			attackScore: numeric,
			attackFactor: z.string(),
			attackTypes: z
				.array(
					z.looseObject({
						type: z.string(),
						attackTotal: numeric,
						attackScore: numeric,
						attackFactor: z.string(),
						trend: numeric.nullable(),
						events: z.record(z.string(), z.unknown()),
					}),
				)
				.optional()
				.nullable(),
		})
		.and(
			z.looseObject({
				meta: z.record(z.string(), z.unknown()).optional().nullable(),
			}),
		),
	'humanRisk.searchIndividuals': z
		.looseObject({
			individuals: z
				.array(
					z.looseObject({
						id: z.string(),
						behaviors: z.array(z.looseObject({ type: z.string() })),
						attacks: z.array(z.looseObject({ type: z.string() })),
					}),
				)
				.optional()
				.nullable(),
			meta: z
				.record(z.string(), z.unknown())
				.and(z.record(z.string(), z.unknown()))
				.optional()
				.nullable(),
		})
		.refine(
			(value) => Object.keys(value ?? {}).length > 0,
			'Missing collection',
		),
	'humanRisk.getIndividualsRiskProfiles': z.looseObject({
		individuals: z.array(
			z.looseObject({
				id: z.string(),
				behaviors: z.array(z.looseObject({ type: z.string() })),
				attacks: z.array(z.looseObject({ type: z.string() })),
			}),
		),
		failed: z
			.array(
				z.looseObject({
					id: z.array(z.string()),
					code: z.string(),
					message: z.string(),
				}),
			)
			.optional()
			.nullable(),
		meta: z
			.looseObject({
				nextPage: z.string().optional().nullable(),
				batchSummary: z.record(z.string(), z.unknown()).optional().nullable(),
			})
			.optional()
			.nullable(),
	}),
	'humanRisk.getDepartments': z.looseObject({
		departments: z
			.array(z.record(z.string(), z.unknown()))
			.optional()
			.nullable(),
		meta: z
			.record(z.string(), z.unknown())
			.and(z.record(z.string(), z.unknown()))
			.optional()
			.nullable(),
	}),
	'humanRisk.getLocations': z.looseObject({
		locations: z.array(z.record(z.string(), z.unknown())).optional().nullable(),
		meta: z
			.record(z.string(), z.unknown())
			.and(z.record(z.string(), z.unknown()))
			.optional()
			.nullable(),
	}),
	'email.getPolicy': z.looseObject({
		name: z.string().optional().nullable(),
		description: z.string().optional().nullable(),
		protectionMode: z.string().optional().nullable(),
		policyId: z.string().optional().nullable(),
		accountId: z.string().optional().nullable(),
		targets: z
			.looseObject({
				senders: z.looseObject({ route: z.string() }).optional().nullable(),
				recipients: z.looseObject({ route: z.string() }).optional().nullable(),
				exceptions: z.record(z.string(), z.unknown()).optional().nullable(),
				addressMatch: z.string().optional().nullable(),
			})
			.optional()
			.nullable(),
		actions: z
			.looseObject({
				malware: z.string().optional().nullable(),
				phishing: z.string().optional().nullable(),
				untrustworthy: z.string().optional().nullable(),
				spam: z.string().optional().nullable(),
			})
			.optional()
			.nullable(),
		alerts: z
			.looseObject({
				malware: z.boolean().optional().nullable(),
				phishing: z.boolean().optional().nullable(),
				untrustworthy: z.boolean().optional().nullable(),
				spam: z.boolean().optional().nullable(),
			})
			.optional()
			.nullable(),
		securityEngines: z
			.looseObject({
				urlClick: z.record(z.string(), z.unknown()).optional().nullable(),
				phishing: z.record(z.string(), z.unknown()).optional().nullable(),
				impersonation: z.record(z.string(), z.unknown()).optional().nullable(),
				attachments: z.record(z.string(), z.unknown()).optional().nullable(),
			})
			.optional()
			.nullable(),
	}),
	'email.updatePolicy': z.null(),
	'email.deletePolicy': z.null(),
	'email.createPolicy': z.looseObject({
		policyId: z.string().optional().nullable(),
	}),
	'email.getDefaultPolicy': z.looseObject({
		name: z.string().optional().nullable(),
		description: z.string().optional().nullable(),
		protectionMode: z.string().optional().nullable(),
		policyId: z.string().optional().nullable(),
		accountId: z.string().optional().nullable(),
		targets: z
			.looseObject({
				senders: z.looseObject({ route: z.string() }).optional().nullable(),
				recipients: z.looseObject({ route: z.string() }).optional().nullable(),
				exceptions: z.record(z.string(), z.unknown()).optional().nullable(),
				addressMatch: z.string().optional().nullable(),
			})
			.optional()
			.nullable(),
		actions: z
			.looseObject({
				malware: z.string().optional().nullable(),
				phishing: z.string().optional().nullable(),
				untrustworthy: z.string().optional().nullable(),
				spam: z.string().optional().nullable(),
			})
			.optional()
			.nullable(),
		alerts: z
			.looseObject({
				malware: z.boolean().optional().nullable(),
				phishing: z.boolean().optional().nullable(),
				untrustworthy: z.boolean().optional().nullable(),
				spam: z.boolean().optional().nullable(),
			})
			.optional()
			.nullable(),
		securityEngines: z
			.looseObject({
				urlClick: z.record(z.string(), z.unknown()).optional().nullable(),
				phishing: z.record(z.string(), z.unknown()).optional().nullable(),
				impersonation: z.record(z.string(), z.unknown()).optional().nullable(),
				attachments: z.record(z.string(), z.unknown()).optional().nullable(),
			})
			.optional()
			.nullable(),
	}),
	'email.updateDefaultPolicy': z.null(),
	'connector.listConnectors': z
		.looseObject({
			connectors: z
				.array(z.record(z.string(), z.unknown()))
				.optional()
				.nullable(),
		})
		.refine(
			(value) => Object.keys(value ?? {}).length > 0,
			'Missing collection',
		),
	'connector.createConnectors': z.looseObject({
		consentRequestId: z.string().optional().nullable(),
		consentRequestLink: z.string().optional().nullable(),
	}),
	'connector.getConnector': z.looseObject({
		id: z.string().optional().nullable(),
		name: z.string().optional().nullable(),
		description: z.string().optional().nullable(),
		product: z
			.looseObject({
				id: z.string().optional().nullable(),
				name: z.string().optional().nullable(),
			})
			.optional()
			.nullable(),
		provider: z.string().optional().nullable(),
		status: z.string().optional().nullable(),
		createdDateTime: z.string().optional().nullable(),
		updatedDateTime: z.string().optional().nullable(),
	}),
	'connector.updateConnectors': z.null(),
	'connector.deleteConnectors': z.null(),
	'role.listRoles': z
		.looseObject({
			roles: z.array(z.record(z.string(), z.unknown())).optional().nullable(),
		})
		.refine(
			(value) => Object.keys(value ?? {}).length > 0,
			'Missing collection',
		),
	'gateway.getStatistics': z.looseObject({
		lastOutboundDateTime: z.string().optional().nullable(),
		firstOutboundDateTime: z.string().optional().nullable(),
		lastInternalDateTime: z.string().optional().nullable(),
		firstInternalDateTime: z.string().optional().nullable(),
		lastInboundDateTime: z.string().optional().nullable(),
		firstInboundDateTime: z.string().optional().nullable(),
		deliveryQueueSize: numeric.optional().nullable(),
		processingQueueSize: numeric.optional().nullable(),
	}),
	'dmarcTasks.createTask': z.looseObject({
		id: z.string(),
		userId: z.string().optional().nullable(),
		title: z.string(),
		type: z.string(),
		status: z.string(),
		description: z.string().optional().nullable(),
		isArchived: z.boolean().optional().nullable(),
		entities: z.array(z.record(z.string(), z.unknown())).optional().nullable(),
		createdAt: z.string().optional().nullable(),
		updatedAt: z.string().optional().nullable(),
		archivedAt: z.string().optional().nullable(),
	}),
	'dmarcTasks.getAllTasks': z
		.looseObject({
			items: z
				.array(
					z.looseObject({
						id: z.string(),
						title: z.string(),
						type: z.string(),
						status: z.string(),
					}),
				)
				.optional()
				.nullable(),
			meta: z
				.looseObject({
					pageSize: numeric,
					nextPage: z.string().optional().nullable(),
					previousPage: z.string().optional().nullable(),
					orderBy: z.array(z.string()).optional().nullable(),
					totalCount: numeric,
				})
				.optional()
				.nullable(),
		})
		.refine(
			(value) => Object.keys(value ?? {}).length > 0,
			'Missing collection',
		),
	'dmarcTasks.deleteTasks': z.null(),
	'dmarcTasks.getTask': z.looseObject({
		id: z.string(),
		userId: z.string().optional().nullable(),
		title: z.string(),
		type: z.string(),
		status: z.string(),
		description: z.string().optional().nullable(),
		isArchived: z.boolean().optional().nullable(),
		entities: z.array(z.record(z.string(), z.unknown())).optional().nullable(),
		createdAt: z.string().optional().nullable(),
		updatedAt: z.string().optional().nullable(),
		archivedAt: z.string().optional().nullable(),
	}),
	'dmarcTasks.updateTask': z.looseObject({
		id: z.string(),
		userId: z.string().optional().nullable(),
		title: z.string(),
		type: z.string(),
		status: z.string(),
		description: z.string().optional().nullable(),
		isArchived: z.boolean().optional().nullable(),
		entities: z.array(z.record(z.string(), z.unknown())).optional().nullable(),
		createdAt: z.string().optional().nullable(),
		updatedAt: z.string().optional().nullable(),
		archivedAt: z.string().optional().nullable(),
	}),
	'dmarcTasks.getTaskSummary': z.array(
		z.looseObject({
			status: z.string().optional().nullable(),
			count: numeric.optional().nullable(),
		}),
	),
	'dmarcDomains.createDomains': z.looseObject({
		items: z.array(z.record(z.string(), z.unknown())),
	}),
	'dmarcDomains.getDomains': z.looseObject({
		items: z
			.array(
				z.looseObject({
					id: z.string(),
					domain: z.string(),
					activityStatus: z.string(),
					detectedStatus: z.string(),
					status: z.string(),
				}),
			)
			.optional()
			.nullable(),
		meta: z
			.looseObject({
				pageSize: numeric,
				nextPage: z.string().optional().nullable(),
				previousPage: z.string().optional().nullable(),
				orderBy: z.array(z.string()).optional().nullable(),
				totalCount: numeric,
			})
			.optional()
			.nullable(),
	}),
	'dmarcDomains.deleteDomain': z.null(),
	'dmarcDomains.getDomain': z.looseObject({
		id: z.string(),
		domain: z.string(),
		activityStatus: z.string(),
		detectedStatus: z.string(),
		status: z.string(),
		dmarcPolicy: z.string().optional().nullable(),
		dmarcStatus: z.string().optional().nullable(),
		dmarcDelegationId: z.string().optional().nullable(),
		dkimStatus: z.string().optional().nullable(),
		dkimDelegationId: z.string().optional().nullable(),
		spfStatus: z.string().optional().nullable(),
		spfDelegationId: z.string().optional().nullable(),
		isPolicyInherited: z.boolean().optional().nullable(),
		dnsRecords: z
			.looseObject({
				a: z.array(z.record(z.string(), z.unknown())).optional().nullable(),
				aaaa: z.array(z.record(z.string(), z.unknown())).optional().nullable(),
				cname: z.array(z.record(z.string(), z.unknown())).optional().nullable(),
				mx: z.array(z.record(z.string(), z.unknown())).optional().nullable(),
				ns: z.array(z.record(z.string(), z.unknown())).optional().nullable(),
				txt: z.array(z.record(z.string(), z.unknown())).optional().nullable(),
				ptr: z.array(z.record(z.string(), z.unknown())).optional().nullable(),
				srv: z.array(z.record(z.string(), z.unknown())).optional().nullable(),
				soa: z.array(z.record(z.string(), z.unknown())).optional().nullable(),
				caa: z.array(z.record(z.string(), z.unknown())).optional().nullable(),
				ds: z.array(z.record(z.string(), z.unknown())).optional().nullable(),
				dnskey: z
					.array(z.record(z.string(), z.unknown()))
					.optional()
					.nullable(),
				dmarc: z.array(z.record(z.string(), z.unknown())).optional().nullable(),
				dkim: z.array(z.record(z.string(), z.unknown())).optional().nullable(),
			})
			.optional()
			.nullable(),
	}),
	'dmarcDomains.getDomainStatistics': z.looseObject({
		domains: z
			.looseObject({
				total: numeric.optional().nullable(),
				notConfigured: numeric.optional().nullable(),
				configured: numeric.optional().nullable(),
			})
			.optional()
			.nullable(),
		delegation: z
			.looseObject({
				total: numeric.optional().nullable(),
				notConfigured: numeric.optional().nullable(),
				pending: numeric.optional().nullable(),
			})
			.optional()
			.nullable(),
	}),
	'dmarcDomains.getDomainsVendorConfig': z.looseObject({
		expectedSpfInclude: z.array(z.string()).optional().nullable(),
		expectedDkimSelectors: z.array(z.string()).optional().nullable(),
		domains: z.array(z.record(z.string(), z.unknown())).optional().nullable(),
	}),
	'dmarcDomainGroups.createDomainGroups': z.looseObject({ id: z.string() }),
	'dmarcDomainGroups.listDomainGroups': z
		.looseObject({
			items: z
				.array(
					z.looseObject({ id: z.string(), name: z.string(), type: z.string() }),
				)
				.optional()
				.nullable(),
			meta: z
				.looseObject({
					pageSize: numeric,
					nextPage: z.string().optional().nullable(),
					previousPage: z.string().optional().nullable(),
					orderBy: z.array(z.string()).optional().nullable(),
					totalCount: numeric,
				})
				.optional()
				.nullable(),
		})
		.refine(
			(value) => Object.keys(value ?? {}).length > 0,
			'Missing collection',
		),
	'dmarcDomainGroups.deleteDomainGroups': z.null(),
	'dmarcDomainGroups.updateDomainGroups': z.null(),
	'dmarcDomainGroups.getDomainGroup': z.looseObject({
		id: z.string(),
		name: z.string(),
		type: z.string(),
		doesAutoIncludeOrgSubdomains: z.boolean().optional().nullable(),
		includeDomainsWithStatus: z.string().optional().nullable(),
		includedDomains: z
			.array(z.record(z.string(), z.unknown()))
			.optional()
			.nullable(),
		includeDomainsRegex: z.array(z.string()).optional().nullable(),
		domainsCount: numeric.optional().nullable(),
	}),
	'dmarcDomainGroups.addToDomainGroups': z.null(),
	'dmarcDomainGroups.removeFromDomainGroups': z.null(),
	'dmarcDetectedDomains.listAutoDetectedDomains': z
		.looseObject({
			items: z
				.array(
					z.looseObject({
						id: z.string(),
						domain: z.string(),
						acceptanceStatus: z.string(),
					}),
				)
				.optional()
				.nullable(),
			meta: z
				.looseObject({
					pageSize: numeric,
					nextPage: z.string().optional().nullable(),
					previousPage: z.string().optional().nullable(),
					orderBy: z.array(z.string()).optional().nullable(),
					totalCount: numeric,
				})
				.optional()
				.nullable(),
		})
		.refine(
			(value) => Object.keys(value ?? {}).length > 0,
			'Missing collection',
		),
	'dmarcDetectedDomains.updateAutoDetectedDomains': z.null(),
	'dmarcEvents.getEvents': z.looseObject({
		items: z.array(z.record(z.string(), z.unknown())).optional().nullable(),
		meta: z
			.looseObject({ pageSize: numeric, totalCount: numeric })
			.and(z.record(z.string(), z.unknown()))
			.optional()
			.nullable(),
	}),
	'dmarcIssues.getIssues': z.looseObject({
		items: z.array(z.record(z.string(), z.unknown())).optional().nullable(),
		meta: z
			.looseObject({
				pageSize: numeric,
				nextPage: z.string().optional().nullable(),
				previousPage: z.string().optional().nullable(),
				orderBy: z.array(z.string()).optional().nullable(),
				totalCount: numeric,
			})
			.optional()
			.nullable(),
	}),
	'dmarcIssues.deleteIssues': z.null(),
	'dmarcDns.getDkimCheck': z.looseObject({
		domain: z.string().optional().nullable(),
		selector: z.string().optional().nullable(),
		recordType: z.string().optional().nullable(),
		result: z.boolean().optional().nullable(),
		message: z.string().optional().nullable(),
		record: z.string().optional().nullable(),
		keySize: numeric.optional().nullable(),
		parsedTags: z
			.looseObject({
				v: z.string().optional().nullable(),
				k: z.string().optional().nullable(),
				p: z.string().optional().nullable(),
				n: z.string().optional().nullable(),
				g: z.string().optional().nullable(),
				h: z.string().optional().nullable(),
				s: z.string().optional().nullable(),
				t: z.string().optional().nullable(),
				q: z.string().optional().nullable(),
				l: z.string().optional().nullable(),
			})
			.optional()
			.nullable(),
		findings: z.array(z.record(z.string(), z.unknown())).optional().nullable(),
	}),
	'dmarcDns.getDmarcCheck': z.looseObject({
		domain: z.string().optional().nullable(),
		recordType: z.string().optional().nullable(),
		result: z.boolean().optional().nullable(),
		message: z.string().optional().nullable(),
		record: z.string().optional().nullable(),
		parsedTags: z
			.looseObject({
				v: z.string().optional().nullable(),
				p: z.string().optional().nullable(),
				sp: z.string().optional().nullable(),
				rua: z.string().optional().nullable(),
				ruf: z.string().optional().nullable(),
				aspf: z.string().optional().nullable(),
				adkim: z.string().optional().nullable(),
				pct: numeric.optional().nullable(),
				fo: z.string().optional().nullable(),
				rf: z.string().optional().nullable(),
				ri: z.union([z.string(), z.number()]).optional().nullable(),
			})
			.optional()
			.nullable(),
		findings: z.array(z.record(z.string(), z.unknown())).optional().nullable(),
	}),
	'dmarcDns.getSpfCheck': z.looseObject({
		domain: z.string().optional().nullable(),
		result: z.boolean().optional().nullable(),
		message: z.string().optional().nullable(),
		totalLookups: numeric.optional().nullable(),
		allFindings: z
			.array(z.record(z.string(), z.unknown()))
			.optional()
			.nullable(),
		lookup: z
			.looseObject({
				domain: z.string().optional().nullable(),
				recordType: z.string().optional().nullable(),
				termType: z.string().optional().nullable(),
				record: z.string().optional().nullable(),
				parts: z.record(z.string(), z.unknown()).optional().nullable(),
				message: z.string().optional().nullable(),
				lookupCount: numeric.optional().nullable(),
				additionalLookupCount: numeric.optional().nullable(),
				resolvedIpAddresses: z.array(z.string()).optional().nullable(),
				findings: z
					.array(z.record(z.string(), z.unknown()))
					.optional()
					.nullable(),
				lookup: z
					.array(z.record(z.string(), z.unknown()))
					.optional()
					.nullable(),
			})
			.optional()
			.nullable(),
	}),
	'dmarcDns.getBimiCheck': z.looseObject({
		domain: z.string().optional().nullable(),
		recordType: z.string().optional().nullable(),
		result: z.boolean().optional().nullable(),
		message: z.string().optional().nullable(),
		record: z.string().optional().nullable(),
		parsedTags: z
			.looseObject({
				v: z.string().optional().nullable(),
				l: z.string().optional().nullable(),
				a: z.string().optional().nullable(),
				vmc: z.string().optional().nullable(),
			})
			.optional()
			.nullable(),
		findings: z.array(z.record(z.string(), z.unknown())).optional().nullable(),
	}),
	'dmarcNotifications.createNotifications': z.looseObject({
		id: z.string().optional().nullable(),
		email: z.array(z.string()).optional().nullable(),
		frequency: z.string().optional().nullable(),
		type: z.string().optional().nullable(),
		domains: z.array(z.record(z.string(), z.unknown())).optional().nullable(),
		groups: z.array(z.record(z.string(), z.unknown())).optional().nullable(),
		triggerConfig: z
			.union([
				z.record(z.string(), z.unknown()),
				z.record(z.string(), z.unknown()),
			])
			.optional()
			.nullable(),
		nextTrigger: z.string().optional().nullable(),
	}),
	'dmarcNotifications.listNotifications': z
		.looseObject({
			items: z.array(z.record(z.string(), z.unknown())).optional().nullable(),
			meta: z
				.looseObject({
					pageSize: numeric,
					nextPage: z.string().optional().nullable(),
					previousPage: z.string().optional().nullable(),
					orderBy: z.array(z.string()).optional().nullable(),
					totalCount: numeric,
				})
				.optional()
				.nullable(),
		})
		.refine(
			(value) => Object.keys(value ?? {}).length > 0,
			'Missing collection',
		),
	'dmarcNotifications.deleteNotifications': z.null(),
	'dmarcNotifications.getNotifications': z.looseObject({
		id: z.string().optional().nullable(),
		email: z.array(z.string()).optional().nullable(),
		frequency: z.string().optional().nullable(),
		type: z.string().optional().nullable(),
		domains: z.array(z.record(z.string(), z.unknown())).optional().nullable(),
		groups: z.array(z.record(z.string(), z.unknown())).optional().nullable(),
		triggerConfig: z
			.union([
				z.record(z.string(), z.unknown()),
				z.record(z.string(), z.unknown()),
			])
			.optional()
			.nullable(),
		nextTrigger: z.string().optional().nullable(),
	}),
	'dmarcNotifications.updateNotifications': z.null(),
	'dmarcCompliance.getDnsSuggestions': z.looseObject({
		items: z.array(
			z.looseObject({
				id: z.string(),
				name: z.string(),
				message: z.string(),
				suggestions: z.array(z.string()),
			}),
		),
		meta: z.looseObject({
			pageSize: numeric,
			nextPage: z.string().optional().nullable(),
			previousPage: z.string().optional().nullable(),
			orderBy: z.array(z.string()).optional().nullable(),
			totalCount: numeric,
		}),
	}),
	'dmarcCompliance.getStatistics': z.looseObject({
		currentStep: z.string().optional().nullable(),
		totalDomains: numeric.optional().nullable(),
		onboardingDomains: numeric.optional().nullable(),
		governanceDomains: numeric.optional().nullable(),
		policyAnalysisDomains: numeric.optional().nullable(),
		policyEnforcementDomains: numeric.optional().nullable(),
		activeMonitoringDomains: numeric.optional().nullable(),
	}),
	'dmarcCompliance.getDmarcPolicyChanges': z.looseObject({
		dmarcPolicyChange: z
			.looseObject({
				quarantineChanges: z
					.array(z.record(z.string(), z.unknown()))
					.optional()
					.nullable(),
				rejectChanges: z
					.array(z.record(z.string(), z.unknown()))
					.optional()
					.nullable(),
			})
			.optional()
			.nullable(),
	}),
	'dmarcCompliance.getDomainsForEnforcement': z.looseObject({
		enforcement: z
			.array(z.record(z.string(), z.unknown()))
			.optional()
			.nullable(),
	}),
	'dmarcReportMetadata.getReportMetadata': z.record(z.string(), z.unknown()),
	'dmarcReports.queryReports': z
		.looseObject({
			items: z.array(z.record(z.string(), z.unknown())).optional().nullable(),
			meta: z
				.looseObject({
					handle: z.string(),
					pageSize: numeric,
					nextPage: z.string().optional().nullable(),
					previousPage: z.string().optional().nullable(),
					orderBy: z.array(z.string()).optional().nullable(),
					totalCount: numeric,
				})
				.optional()
				.nullable(),
		})
		.refine(
			(value) => Object.keys(value ?? {}).length > 0,
			'Missing collection',
		),
	'dmarcReports.getResult': z.looseObject({
		items: z.array(z.record(z.string(), z.unknown())).optional().nullable(),
		meta: z
			.looseObject({
				handle: z.string(),
				pageSize: numeric,
				nextPage: z.string().optional().nullable(),
				previousPage: z.string().optional().nullable(),
				orderBy: z.array(z.string()).optional().nullable(),
				totalCount: numeric,
			})
			.optional()
			.nullable(),
	}),
	'dmarcReports.downloadForensicReport': download,
	'dmarcSources.getSources': z.looseObject({
		items: z.array(z.record(z.string(), z.unknown())).optional().nullable(),
		meta: z
			.looseObject({
				pageSize: numeric,
				nextPage: z.string().optional().nullable(),
				previousPage: z.string().optional().nullable(),
				orderBy: z.array(z.string()).optional().nullable(),
				totalCount: numeric,
			})
			.optional()
			.nullable(),
	}),
	'dmarcSources.getVendors': z.looseObject({
		items: z.array(z.record(z.string(), z.unknown())).optional().nullable(),
		meta: z
			.looseObject({
				pageSize: numeric,
				nextPage: z.string().optional().nullable(),
				previousPage: z.string().optional().nullable(),
				orderBy: z.array(z.string()).optional().nullable(),
				totalCount: numeric,
			})
			.optional()
			.nullable(),
	}),
	'dmarcSources.getVendor': z.looseObject({
		id: z.string().optional().nullable(),
		name: z.string().optional().nullable(),
		instructions: z.string().optional().nullable(),
		dkimSelectors: z.array(z.string()).optional().nullable(),
		spfInclude: z.array(z.string()).optional().nullable(),
		hostnames: z.array(z.string()).optional().nullable(),
		category: z.string().optional().nullable(),
		status: z.string().optional().nullable(),
	}),
	'dmarcSources.createVendors': z.looseObject({
		items: z.array(z.record(z.string(), z.unknown())),
	}),
	'dmarcSources.deleteVendor': z.null(),
	'dmarcSources.getComplianceActions': z.looseObject({
		complianceActions: z.array(z.string()).optional().nullable(),
	}),
	'dmarcSources.getComplianceStatistics': z.looseObject({
		items: z.array(z.record(z.string(), z.unknown())).optional().nullable(),
	}),
	'dmarcUsers.getAllUserDetails': z
		.looseObject({
			items: z
				.array(z.looseObject({ id: z.string(), userEmail: z.string() }))
				.optional()
				.nullable(),
			meta: z
				.looseObject({
					pageSize: numeric,
					nextPage: z.string().optional().nullable(),
					previousPage: z.string().optional().nullable(),
					orderBy: z.array(z.string()).optional().nullable(),
					totalCount: numeric,
				})
				.optional()
				.nullable(),
		})
		.refine(
			(value) => Object.keys(value ?? {}).length > 0,
			'Missing collection',
		),
	'dmarcUsers.createUser': z.looseObject({
		id: z.string(),
		userName: z.string().optional().nullable(),
		userEmail: z.string(),
		userPermission: z.string().optional().nullable(),
		allowedGroups: z
			.array(z.record(z.string(), z.unknown()))
			.optional()
			.nullable(),
		features: z
			.looseObject({
				aggregateReports: z.boolean().optional().nullable(),
				alertsAndNotifications: z.boolean().optional().nullable(),
				dnsDelegation: z.boolean().optional().nullable(),
				dnsChecker: z.boolean().optional().nullable(),
				dnsGenerator: z.boolean().optional().nullable(),
				domainManagement: z.boolean().optional().nullable(),
				encryptionPgpKey: z.boolean().optional().nullable(),
				forensicReports: z.boolean().optional().nullable(),
				reporting: z.boolean().optional().nullable(),
				taskManager: z.boolean().optional().nullable(),
				timeline: z.boolean().optional().nullable(),
				tlsReports: z.boolean().optional().nullable(),
				userManagement: z.boolean().optional().nullable(),
				vendorManagement: z.boolean().optional().nullable(),
			})
			.optional()
			.nullable(),
	}),
	'dmarcUsers.getUserDetails': z.looseObject({
		id: z.string(),
		userName: z.string().optional().nullable(),
		userEmail: z.string(),
		userPermission: z.string().optional().nullable(),
		allowedGroups: z
			.array(z.record(z.string(), z.unknown()))
			.optional()
			.nullable(),
		features: z
			.looseObject({
				aggregateReports: z.boolean().optional().nullable(),
				alertsAndNotifications: z.boolean().optional().nullable(),
				dnsDelegation: z.boolean().optional().nullable(),
				dnsChecker: z.boolean().optional().nullable(),
				dnsGenerator: z.boolean().optional().nullable(),
				domainManagement: z.boolean().optional().nullable(),
				encryptionPgpKey: z.boolean().optional().nullable(),
				forensicReports: z.boolean().optional().nullable(),
				reporting: z.boolean().optional().nullable(),
				taskManager: z.boolean().optional().nullable(),
				timeline: z.boolean().optional().nullable(),
				tlsReports: z.boolean().optional().nullable(),
				userManagement: z.boolean().optional().nullable(),
				vendorManagement: z.boolean().optional().nullable(),
			})
			.optional()
			.nullable(),
	}),
	'dmarcUsers.getCurrentUser': z.looseObject({
		id: z.string(),
		userName: z.string().optional().nullable(),
		userEmail: z.string(),
		userPermission: z.string().optional().nullable(),
		allowedGroups: z
			.array(z.record(z.string(), z.unknown()))
			.optional()
			.nullable(),
		features: z
			.looseObject({
				aggregateReports: z.boolean().optional().nullable(),
				alertsAndNotifications: z.boolean().optional().nullable(),
				dnsDelegation: z.boolean().optional().nullable(),
				dnsChecker: z.boolean().optional().nullable(),
				dnsGenerator: z.boolean().optional().nullable(),
				domainManagement: z.boolean().optional().nullable(),
				encryptionPgpKey: z.boolean().optional().nullable(),
				forensicReports: z.boolean().optional().nullable(),
				reporting: z.boolean().optional().nullable(),
				taskManager: z.boolean().optional().nullable(),
				timeline: z.boolean().optional().nullable(),
				tlsReports: z.boolean().optional().nullable(),
				userManagement: z.boolean().optional().nullable(),
				vendorManagement: z.boolean().optional().nullable(),
			})
			.optional()
			.nullable(),
	}),
	'dmarcUsers.updateUser': z.looseObject({
		id: z.string(),
		userName: z.string().optional().nullable(),
		userEmail: z.string(),
		userPermission: z.string().optional().nullable(),
		allowedGroups: z
			.array(z.record(z.string(), z.unknown()))
			.optional()
			.nullable(),
		features: z
			.looseObject({
				aggregateReports: z.boolean().optional().nullable(),
				alertsAndNotifications: z.boolean().optional().nullable(),
				dnsDelegation: z.boolean().optional().nullable(),
				dnsChecker: z.boolean().optional().nullable(),
				dnsGenerator: z.boolean().optional().nullable(),
				domainManagement: z.boolean().optional().nullable(),
				encryptionPgpKey: z.boolean().optional().nullable(),
				forensicReports: z.boolean().optional().nullable(),
				reporting: z.boolean().optional().nullable(),
				taskManager: z.boolean().optional().nullable(),
				timeline: z.boolean().optional().nullable(),
				tlsReports: z.boolean().optional().nullable(),
				userManagement: z.boolean().optional().nullable(),
				vendorManagement: z.boolean().optional().nullable(),
			})
			.optional()
			.nullable(),
	}),
	'dmarcUsers.deleteUser': z.null(),
	'dmarcDelegatedDomains.getStatistics': z.looseObject({
		delegatedDomains: z
			.looseObject({
				total: numeric.optional().nullable(),
				setup: numeric.optional().nullable(),
				notSetup: numeric.optional().nullable(),
				pending: numeric.optional().nullable(),
			})
			.optional()
			.nullable(),
		dmarcDelegationStatus: z
			.looseObject({
				total: numeric.optional().nullable(),
				setup: numeric.optional().nullable(),
				notSetup: numeric.optional().nullable(),
				pending: numeric.optional().nullable(),
			})
			.optional()
			.nullable(),
		dkimDelegationStatus: z
			.looseObject({
				total: numeric.optional().nullable(),
				setup: numeric.optional().nullable(),
				notSetup: numeric.optional().nullable(),
				pending: numeric.optional().nullable(),
			})
			.optional()
			.nullable(),
		spfDelegationStatus: z
			.looseObject({
				total: numeric.optional().nullable(),
				setup: numeric.optional().nullable(),
				notSetup: numeric.optional().nullable(),
				pending: numeric.optional().nullable(),
			})
			.optional()
			.nullable(),
	}),
	'dmarcDelegatedDomains.createDomain': z.looseObject({
		items: z.array(z.record(z.string(), z.unknown())).optional().nullable(),
	}),
	'dmarcDelegatedDomains.getDomains': z.looseObject({
		items: z.array(z.record(z.string(), z.unknown())).optional().nullable(),
		meta: z
			.looseObject({
				pageSize: numeric,
				nextPage: z.string().optional().nullable(),
				previousPage: z.string().optional().nullable(),
				orderBy: z.array(z.string()).optional().nullable(),
				totalCount: numeric,
			})
			.optional()
			.nullable(),
	}),
	'dmarcDelegatedDomains.deleteDomain': z.null(),
	'dmarcPresets.createDmarcPolicyPreset': z
		.looseObject({
			version: z.string(),
			policy: z.string(),
			subdomainPolicy: z.string().optional().nullable(),
			ruaAddresses: z
				.union([z.string(), z.array(z.string())])
				.optional()
				.nullable(),
			rufAddresses: z
				.union([z.string(), z.array(z.string())])
				.optional()
				.nullable(),
			dkimAlignment: z.string().optional().nullable(),
			spfAlignment: z.string().optional().nullable(),
			reportInterval: numeric.optional().nullable(),
			failureReportingOptions: z.string().optional().nullable(),
			failureReportFormat: z.string().optional().nullable(),
			percentage: numeric.optional().nullable(),
		})
		.and(
			z.looseObject({
				id: z.string(),
				name: z.string(),
				isDefaultPolicy: z.boolean(),
				description: z.string().optional().nullable(),
			}),
		),
	'dmarcPresets.getDmarcPolicyPreset': z.looseObject({
		items: z
			.array(
				z.looseObject({ version: z.string(), policy: z.string() }).and(
					z.looseObject({
						id: z.string(),
						name: z.string(),
						isDefaultPolicy: z.boolean(),
					}),
				),
			)
			.optional()
			.nullable(),
		meta: z
			.looseObject({
				pageSize: numeric,
				nextPage: z.string().optional().nullable(),
				previousPage: z.string().optional().nullable(),
				orderBy: z.array(z.string()).optional().nullable(),
				totalCount: numeric,
			})
			.optional()
			.nullable(),
	}),
	'dmarcPresets.delete': z.null(),
	'dmarcPresets.updateDmarcPolicyPreset': z.null(),
	'dmarcDelegatedDomains.createDmarcDefinition': z.looseObject({
		id: z.string().optional().nullable(),
		domain: z.string().optional().nullable(),
		hash: z.string().optional().nullable(),
		dmarcDefinition: z
			.looseObject({
				version: z.string(),
				policy: z.string(),
				subdomainPolicy: z.string().optional().nullable(),
				ruaAddresses: z
					.union([z.string(), z.array(z.string())])
					.optional()
					.nullable(),
				rufAddresses: z
					.union([z.string(), z.array(z.string())])
					.optional()
					.nullable(),
				dkimAlignment: z.string().optional().nullable(),
				spfAlignment: z.string().optional().nullable(),
				reportInterval: numeric.optional().nullable(),
				failureReportingOptions: z.string().optional().nullable(),
				failureReportFormat: z.string().optional().nullable(),
				percentage: numeric.optional().nullable(),
			})
			.optional()
			.nullable(),
		dkimDefinitions: z
			.array(z.looseObject({ selector: z.string(), recordType: z.string() }))
			.optional()
			.nullable(),
		spfDefinition: z
			.looseObject({
				version: z.string(),
				terms: z
					.array(z.looseObject({ type: z.string(), target: z.string() }))
					.optional()
					.nullable(),
				allQualifier: z.string(),
			})
			.optional()
			.nullable(),
	}),
	'dmarcDelegatedDomains.getDmarcDefinition': z.looseObject({
		definition: z
			.looseObject({
				version: z.string(),
				policy: z.string(),
				subdomainPolicy: z.string().optional().nullable(),
				ruaAddresses: z
					.union([z.string(), z.array(z.string())])
					.optional()
					.nullable(),
				rufAddresses: z
					.union([z.string(), z.array(z.string())])
					.optional()
					.nullable(),
				dkimAlignment: z.string().optional().nullable(),
				spfAlignment: z.string().optional().nullable(),
				reportInterval: numeric.optional().nullable(),
				failureReportingOptions: z.string().optional().nullable(),
				failureReportFormat: z.string().optional().nullable(),
				percentage: numeric.optional().nullable(),
			})
			.optional()
			.nullable(),
		record: z
			.looseObject({
				host: z.string().optional().nullable(),
				name: z.string().optional().nullable(),
				value: z.string().optional().nullable(),
				type: z.string().optional().nullable(),
				ttl: z
					.union([numeric, z.record(z.string(), z.unknown())])
					.optional()
					.nullable(),
				published: z.boolean().optional().nullable(),
			})
			.optional()
			.nullable(),
	}),
	'dmarcDelegatedDomains.deleteDmarcDefinition': z.null(),
	'dmarcDelegatedDomains.updateSpfDefinition': z.null(),
	'dmarcDelegatedDomains.getSpfDefinition': z.looseObject({
		definition: z
			.looseObject({
				version: z.string(),
				terms: z
					.array(z.looseObject({ type: z.string(), target: z.string() }))
					.optional()
					.nullable(),
				allQualifier: z.string(),
			})
			.optional()
			.nullable(),
	}),
	'dmarcDelegatedDomains.deleteSpfDefinition': z.null(),
	'dmarcDelegatedDomains.getSpfDefinitionDetails': z.looseObject({
		definition: z
			.looseObject({
				record: z.record(z.string(), z.unknown()).optional().nullable(),
				published: z.boolean().optional().nullable(),
				normalized: z.string().optional().nullable(),
				compressed: z.string().optional().nullable(),
			})
			.optional()
			.nullable(),
	}),
	'authz.getRolesForPrincipals': z.looseObject({
		principals: z.array(z.record(z.string(), z.unknown())),
		failed: z.array(z.array(z.string())),
	}),
	'email.deleteManagedSendersForInternalAddresses': z.null(),
	'email.deleteManagedSendersForRecipients': z.null(),
	'email.deleteManagedSendersForSenders': z.null(),
};
