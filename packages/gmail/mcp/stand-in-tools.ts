import type { StandInTools } from 'corsair/tests';

/** The input and output schemas Google published for these tools on 25 December 2026, without the prose. Tests only. */
export const tools: StandInTools = {
	search_threads: {
		input: {
			properties: {
				includeTrash: {
					type: 'boolean',
				},
				pageSize: {
					format: 'int32',
					type: 'integer',
				},
				pageToken: {
					type: 'string',
				},
				query: {
					type: 'string',
				},
				view: {
					enum: [
						'THREAD_VIEW_UNSPECIFIED',
						'THREAD_VIEW_METADATA_ONLY',
						'THREAD_VIEW_MINIMAL',
						'THREAD_VIEW_IDS_ONLY',
						'THREAD_VIEW_SUMMARY',
					],
					type: 'string',
				},
			},
			type: 'object',
		},
		output: {
			$defs: {
				AddressDisplayName: {
					properties: {
						displayName: {
							readOnly: true,
							type: 'string',
						},
						emailAddress: {
							readOnly: true,
							type: 'string',
						},
					},
					type: 'object',
				},
				AttachmentMetadata: {
					properties: {
						filename: {
							type: 'string',
						},
						id: {
							readOnly: true,
							type: 'string',
						},
						mimeType: {
							type: 'string',
						},
						partId: {
							readOnly: true,
							type: 'string',
						},
					},
					type: 'object',
				},
				Message: {
					properties: {
						addressDisplayNames: {
							items: {
								$ref: '#/$defs/AddressDisplayName',
							},
							readOnly: true,
							type: 'array',
						},
						attachmentIds: {
							items: {
								type: 'string',
							},
							readOnly: true,
							type: 'array',
						},
						attachments: {
							items: {
								$ref: '#/$defs/AttachmentMetadata',
							},
							readOnly: true,
							type: 'array',
						},
						bccRecipients: {
							items: {
								type: 'string',
							},
							type: 'array',
						},
						ccRecipients: {
							items: {
								type: 'string',
							},
							type: 'array',
						},
						date: {
							type: 'string',
						},
						historyId: {
							readOnly: true,
							type: 'string',
						},
						htmlBody: {
							type: 'string',
						},
						id: {
							type: 'string',
						},
						internalDate: {
							readOnly: true,
							type: 'string',
						},
						labelIds: {
							items: {
								type: 'string',
							},
							type: 'array',
						},
						originalMessageId: {
							readOnly: true,
							type: 'string',
						},
						plaintextBody: {
							type: 'string',
						},
						raw: {
							type: 'string',
						},
						sender: {
							type: 'string',
						},
						sizeEstimate: {
							format: 'int32',
							readOnly: true,
							type: 'integer',
						},
						snippet: {
							type: 'string',
						},
						subject: {
							type: 'string',
						},
						threadId: {
							readOnly: true,
							type: 'string',
						},
						toRecipients: {
							items: {
								type: 'string',
							},
							type: 'array',
						},
						viewUrl: {
							readOnly: true,
							type: 'string',
						},
					},
					type: 'object',
				},
				OmittedContentSummary: {
					properties: {
						omittedReasonCounts: {
							items: {
								$ref: '#/$defs/OmittedReasonCount',
							},
							type: 'array',
						},
					},
					type: 'object',
				},
				OmittedReasonCount: {
					properties: {
						omittedCount: {
							format: 'int32',
							type: 'integer',
						},
						reason: {
							enum: [
								'OMISSION_REASON_UNSPECIFIED',
								'SPAM',
								'CONFIDENTIAL',
								'ENCRYPTED',
								'SUSPICIOUS_SENDER',
								'SUSPICIOUS_CONTENT',
								'PROMPT_INJECTION_SUSPECTED',
								'DATA_PROTECTION_POLICY',
							],
							type: 'string',
						},
					},
					type: 'object',
				},
				Thread: {
					properties: {
						id: {
							type: 'string',
						},
						messageCount: {
							format: 'int32',
							readOnly: true,
							type: 'integer',
						},
						messages: {
							items: {
								$ref: '#/$defs/Message',
							},
							type: 'array',
						},
						viewUrl: {
							readOnly: true,
							type: 'string',
						},
					},
					type: 'object',
				},
			},
			properties: {
				nextPageToken: {
					type: 'string',
				},
				omittedContent: {
					$ref: '#/$defs/OmittedContentSummary',
				},
				resultCountEstimate: {
					format: 'int64',
					type: 'string',
				},
				threads: {
					items: {
						$ref: '#/$defs/Thread',
					},
					type: 'array',
				},
			},
			type: 'object',
		},
	},
	get_message: {
		input: {
			properties: {
				messageFormat: {
					enum: [
						'MESSAGE_FORMAT_UNSPECIFIED',
						'MINIMAL',
						'FULL_CONTENT',
						'METADATA_ONLY',
						'PLAIN_TEXT',
						'RAW',
					],
					type: 'string',
				},
				messageId: {
					type: 'string',
				},
			},
			required: ['messageId'],
			type: 'object',
		},
		output: {
			$defs: {
				AddressDisplayName: {
					properties: {
						displayName: {
							readOnly: true,
							type: 'string',
						},
						emailAddress: {
							readOnly: true,
							type: 'string',
						},
					},
					type: 'object',
				},
				AttachmentMetadata: {
					properties: {
						filename: {
							type: 'string',
						},
						id: {
							readOnly: true,
							type: 'string',
						},
						mimeType: {
							type: 'string',
						},
						partId: {
							readOnly: true,
							type: 'string',
						},
					},
					type: 'object',
				},
			},
			properties: {
				addressDisplayNames: {
					items: {
						$ref: '#/$defs/AddressDisplayName',
					},
					readOnly: true,
					type: 'array',
				},
				attachmentIds: {
					items: {
						type: 'string',
					},
					readOnly: true,
					type: 'array',
				},
				attachments: {
					items: {
						$ref: '#/$defs/AttachmentMetadata',
					},
					readOnly: true,
					type: 'array',
				},
				bccRecipients: {
					items: {
						type: 'string',
					},
					type: 'array',
				},
				ccRecipients: {
					items: {
						type: 'string',
					},
					type: 'array',
				},
				date: {
					type: 'string',
				},
				historyId: {
					readOnly: true,
					type: 'string',
				},
				htmlBody: {
					type: 'string',
				},
				id: {
					type: 'string',
				},
				internalDate: {
					readOnly: true,
					type: 'string',
				},
				labelIds: {
					items: {
						type: 'string',
					},
					type: 'array',
				},
				originalMessageId: {
					readOnly: true,
					type: 'string',
				},
				plaintextBody: {
					type: 'string',
				},
				raw: {
					type: 'string',
				},
				sender: {
					type: 'string',
				},
				sizeEstimate: {
					format: 'int32',
					readOnly: true,
					type: 'integer',
				},
				snippet: {
					type: 'string',
				},
				subject: {
					type: 'string',
				},
				threadId: {
					readOnly: true,
					type: 'string',
				},
				toRecipients: {
					items: {
						type: 'string',
					},
					type: 'array',
				},
				viewUrl: {
					readOnly: true,
					type: 'string',
				},
			},
			type: 'object',
		},
	},
	get_thread: {
		input: {
			properties: {
				messageFormat: {
					enum: [
						'MESSAGE_FORMAT_UNSPECIFIED',
						'MINIMAL',
						'FULL_CONTENT',
						'METADATA_ONLY',
						'PLAIN_TEXT',
					],
					type: 'string',
				},
				threadId: {
					type: 'string',
				},
			},
			required: ['threadId'],
			type: 'object',
		},
		output: {
			$defs: {
				AddressDisplayName: {
					properties: {
						displayName: {
							readOnly: true,
							type: 'string',
						},
						emailAddress: {
							readOnly: true,
							type: 'string',
						},
					},
					type: 'object',
				},
				AttachmentMetadata: {
					properties: {
						filename: {
							type: 'string',
						},
						id: {
							readOnly: true,
							type: 'string',
						},
						mimeType: {
							type: 'string',
						},
						partId: {
							readOnly: true,
							type: 'string',
						},
					},
					type: 'object',
				},
				Message: {
					properties: {
						addressDisplayNames: {
							items: {
								$ref: '#/$defs/AddressDisplayName',
							},
							readOnly: true,
							type: 'array',
						},
						attachmentIds: {
							items: {
								type: 'string',
							},
							readOnly: true,
							type: 'array',
						},
						attachments: {
							items: {
								$ref: '#/$defs/AttachmentMetadata',
							},
							readOnly: true,
							type: 'array',
						},
						bccRecipients: {
							items: {
								type: 'string',
							},
							type: 'array',
						},
						ccRecipients: {
							items: {
								type: 'string',
							},
							type: 'array',
						},
						date: {
							type: 'string',
						},
						historyId: {
							readOnly: true,
							type: 'string',
						},
						htmlBody: {
							type: 'string',
						},
						id: {
							type: 'string',
						},
						internalDate: {
							readOnly: true,
							type: 'string',
						},
						labelIds: {
							items: {
								type: 'string',
							},
							type: 'array',
						},
						originalMessageId: {
							readOnly: true,
							type: 'string',
						},
						plaintextBody: {
							type: 'string',
						},
						raw: {
							type: 'string',
						},
						sender: {
							type: 'string',
						},
						sizeEstimate: {
							format: 'int32',
							readOnly: true,
							type: 'integer',
						},
						snippet: {
							type: 'string',
						},
						subject: {
							type: 'string',
						},
						threadId: {
							readOnly: true,
							type: 'string',
						},
						toRecipients: {
							items: {
								type: 'string',
							},
							type: 'array',
						},
						viewUrl: {
							readOnly: true,
							type: 'string',
						},
					},
					type: 'object',
				},
			},
			properties: {
				id: {
					type: 'string',
				},
				messageCount: {
					format: 'int32',
					readOnly: true,
					type: 'integer',
				},
				messages: {
					items: {
						$ref: '#/$defs/Message',
					},
					type: 'array',
				},
				viewUrl: {
					readOnly: true,
					type: 'string',
				},
			},
			type: 'object',
		},
	},
	send_message: {
		input: {
			$defs: {
				Attachment: {
					properties: {
						content: {
							format: 'byte',
							type: 'string',
						},
						filename: {
							type: 'string',
						},
						id: {
							readOnly: true,
							type: 'string',
						},
						inline: {
							type: 'boolean',
						},
						mimeType: {
							type: 'string',
						},
					},
					required: ['content'],
					type: 'object',
				},
			},
			properties: {
				attachments: {
					items: {
						$ref: '#/$defs/Attachment',
					},
					type: 'array',
				},
				bcc: {
					items: {
						type: 'string',
					},
					type: 'array',
				},
				body: {
					type: 'string',
				},
				cc: {
					items: {
						type: 'string',
					},
					type: 'array',
				},
				draftId: {
					type: 'string',
				},
				htmlBody: {
					type: 'string',
				},
				includeSignature: {
					type: 'boolean',
				},
				replyThreadId: {
					type: 'string',
				},
				replyToMessageId: {
					type: 'string',
				},
				subject: {
					type: 'string',
				},
				to: {
					items: {
						type: 'string',
					},
					type: 'array',
				},
			},
			type: 'object',
		},
		output: {
			$defs: {
				AddressDisplayName: {
					properties: {
						displayName: {
							readOnly: true,
							type: 'string',
						},
						emailAddress: {
							readOnly: true,
							type: 'string',
						},
					},
					type: 'object',
				},
				AttachmentMetadata: {
					properties: {
						filename: {
							type: 'string',
						},
						id: {
							readOnly: true,
							type: 'string',
						},
						mimeType: {
							type: 'string',
						},
						partId: {
							readOnly: true,
							type: 'string',
						},
					},
					type: 'object',
				},
			},
			properties: {
				addressDisplayNames: {
					items: {
						$ref: '#/$defs/AddressDisplayName',
					},
					readOnly: true,
					type: 'array',
				},
				attachmentIds: {
					items: {
						type: 'string',
					},
					readOnly: true,
					type: 'array',
				},
				attachments: {
					items: {
						$ref: '#/$defs/AttachmentMetadata',
					},
					readOnly: true,
					type: 'array',
				},
				bccRecipients: {
					items: {
						type: 'string',
					},
					type: 'array',
				},
				ccRecipients: {
					items: {
						type: 'string',
					},
					type: 'array',
				},
				date: {
					type: 'string',
				},
				historyId: {
					readOnly: true,
					type: 'string',
				},
				htmlBody: {
					type: 'string',
				},
				id: {
					type: 'string',
				},
				internalDate: {
					readOnly: true,
					type: 'string',
				},
				labelIds: {
					items: {
						type: 'string',
					},
					type: 'array',
				},
				originalMessageId: {
					readOnly: true,
					type: 'string',
				},
				plaintextBody: {
					type: 'string',
				},
				raw: {
					type: 'string',
				},
				sender: {
					type: 'string',
				},
				sizeEstimate: {
					format: 'int32',
					readOnly: true,
					type: 'integer',
				},
				snippet: {
					type: 'string',
				},
				subject: {
					type: 'string',
				},
				threadId: {
					readOnly: true,
					type: 'string',
				},
				toRecipients: {
					items: {
						type: 'string',
					},
					type: 'array',
				},
				viewUrl: {
					readOnly: true,
					type: 'string',
				},
			},
			type: 'object',
		},
	},
	create_draft: {
		input: {
			$defs: {
				Attachment: {
					properties: {
						content: {
							format: 'byte',
							type: 'string',
						},
						filename: {
							type: 'string',
						},
						id: {
							readOnly: true,
							type: 'string',
						},
						inline: {
							type: 'boolean',
						},
						mimeType: {
							type: 'string',
						},
					},
					required: ['content'],
					type: 'object',
				},
			},
			properties: {
				attachments: {
					items: {
						$ref: '#/$defs/Attachment',
					},
					type: 'array',
				},
				bcc: {
					items: {
						type: 'string',
					},
					type: 'array',
				},
				body: {
					type: 'string',
				},
				cc: {
					items: {
						type: 'string',
					},
					type: 'array',
				},
				htmlBody: {
					type: 'string',
				},
				includeSignature: {
					type: 'boolean',
				},
				replyToMessageId: {
					type: 'string',
				},
				subject: {
					type: 'string',
				},
				to: {
					items: {
						type: 'string',
					},
					type: 'array',
				},
			},
			type: 'object',
		},
		output: {
			properties: {
				bccRecipients: {
					items: {
						type: 'string',
					},
					type: 'array',
				},
				ccRecipients: {
					items: {
						type: 'string',
					},
					type: 'array',
				},
				date: {
					type: 'string',
				},
				htmlBody: {
					type: 'string',
				},
				id: {
					type: 'string',
				},
				labelIds: {
					items: {
						type: 'string',
					},
					type: 'array',
				},
				messageId: {
					type: 'string',
				},
				plaintextBody: {
					type: 'string',
				},
				raw: {
					type: 'string',
				},
				sender: {
					type: 'string',
				},
				snippet: {
					type: 'string',
				},
				subject: {
					type: 'string',
				},
				threadId: {
					type: 'string',
				},
				toRecipients: {
					items: {
						type: 'string',
					},
					type: 'array',
				},
				viewUrl: {
					readOnly: true,
					type: 'string',
				},
			},
			type: 'object',
		},
	},
	update_draft: {
		input: {
			$defs: {
				Attachment: {
					properties: {
						content: {
							format: 'byte',
							type: 'string',
						},
						filename: {
							type: 'string',
						},
						id: {
							readOnly: true,
							type: 'string',
						},
						inline: {
							type: 'boolean',
						},
						mimeType: {
							type: 'string',
						},
					},
					required: ['content'],
					type: 'object',
				},
			},
			properties: {
				attachments: {
					items: {
						$ref: '#/$defs/Attachment',
					},
					type: 'array',
				},
				bcc: {
					items: {
						type: 'string',
					},
					type: 'array',
				},
				body: {
					type: 'string',
				},
				cc: {
					items: {
						type: 'string',
					},
					type: 'array',
				},
				draftId: {
					type: 'string',
				},
				htmlBody: {
					type: 'string',
				},
				subject: {
					type: 'string',
				},
				to: {
					items: {
						type: 'string',
					},
					type: 'array',
				},
			},
			required: ['draftId'],
			type: 'object',
		},
		output: {
			properties: {
				bccRecipients: {
					items: {
						type: 'string',
					},
					type: 'array',
				},
				ccRecipients: {
					items: {
						type: 'string',
					},
					type: 'array',
				},
				date: {
					type: 'string',
				},
				htmlBody: {
					type: 'string',
				},
				id: {
					type: 'string',
				},
				labelIds: {
					items: {
						type: 'string',
					},
					type: 'array',
				},
				messageId: {
					type: 'string',
				},
				plaintextBody: {
					type: 'string',
				},
				raw: {
					type: 'string',
				},
				sender: {
					type: 'string',
				},
				snippet: {
					type: 'string',
				},
				subject: {
					type: 'string',
				},
				threadId: {
					type: 'string',
				},
				toRecipients: {
					items: {
						type: 'string',
					},
					type: 'array',
				},
				viewUrl: {
					readOnly: true,
					type: 'string',
				},
			},
			type: 'object',
		},
	},
	get_draft: {
		input: {
			properties: {
				draftId: {
					type: 'string',
				},
				messageFormat: {
					enum: [
						'MESSAGE_FORMAT_UNSPECIFIED',
						'MINIMAL',
						'FULL_CONTENT',
						'METADATA_ONLY',
						'PLAIN_TEXT',
						'RAW',
					],
					type: 'string',
				},
			},
			required: ['draftId'],
			type: 'object',
		},
		output: {
			properties: {
				bccRecipients: {
					items: {
						type: 'string',
					},
					type: 'array',
				},
				ccRecipients: {
					items: {
						type: 'string',
					},
					type: 'array',
				},
				date: {
					type: 'string',
				},
				htmlBody: {
					type: 'string',
				},
				id: {
					type: 'string',
				},
				labelIds: {
					items: {
						type: 'string',
					},
					type: 'array',
				},
				messageId: {
					type: 'string',
				},
				plaintextBody: {
					type: 'string',
				},
				raw: {
					type: 'string',
				},
				sender: {
					type: 'string',
				},
				snippet: {
					type: 'string',
				},
				subject: {
					type: 'string',
				},
				threadId: {
					type: 'string',
				},
				toRecipients: {
					items: {
						type: 'string',
					},
					type: 'array',
				},
				viewUrl: {
					readOnly: true,
					type: 'string',
				},
			},
			type: 'object',
		},
	},
	list_drafts: {
		input: {
			properties: {
				pageSize: {
					format: 'int32',
					type: 'integer',
				},
				pageToken: {
					type: 'string',
				},
				query: {
					type: 'string',
				},
				view: {
					enum: [
						'DRAFT_VIEW_UNSPECIFIED',
						'DRAFT_VIEW_METADATA_ONLY',
						'DRAFT_VIEW_FULL',
					],
					type: 'string',
				},
			},
			type: 'object',
		},
		output: {
			$defs: {
				Draft: {
					properties: {
						bccRecipients: {
							items: {
								type: 'string',
							},
							type: 'array',
						},
						ccRecipients: {
							items: {
								type: 'string',
							},
							type: 'array',
						},
						date: {
							type: 'string',
						},
						htmlBody: {
							type: 'string',
						},
						id: {
							type: 'string',
						},
						labelIds: {
							items: {
								type: 'string',
							},
							type: 'array',
						},
						messageId: {
							type: 'string',
						},
						plaintextBody: {
							type: 'string',
						},
						raw: {
							type: 'string',
						},
						sender: {
							type: 'string',
						},
						snippet: {
							type: 'string',
						},
						subject: {
							type: 'string',
						},
						threadId: {
							type: 'string',
						},
						toRecipients: {
							items: {
								type: 'string',
							},
							type: 'array',
						},
						viewUrl: {
							readOnly: true,
							type: 'string',
						},
					},
					type: 'object',
				},
				OmittedContentSummary: {
					properties: {
						omittedReasonCounts: {
							items: {
								$ref: '#/$defs/OmittedReasonCount',
							},
							type: 'array',
						},
					},
					type: 'object',
				},
				OmittedReasonCount: {
					properties: {
						omittedCount: {
							format: 'int32',
							type: 'integer',
						},
						reason: {
							enum: [
								'OMISSION_REASON_UNSPECIFIED',
								'SPAM',
								'CONFIDENTIAL',
								'ENCRYPTED',
								'SUSPICIOUS_SENDER',
								'SUSPICIOUS_CONTENT',
								'PROMPT_INJECTION_SUSPECTED',
								'DATA_PROTECTION_POLICY',
							],
							type: 'string',
						},
					},
					type: 'object',
				},
			},
			properties: {
				drafts: {
					items: {
						$ref: '#/$defs/Draft',
					},
					type: 'array',
				},
				nextPageToken: {
					type: 'string',
				},
				omittedContent: {
					$ref: '#/$defs/OmittedContentSummary',
				},
			},
			type: 'object',
		},
	},
	list_labels: {
		input: {
			properties: {},
			type: 'object',
		},
		output: {
			$defs: {
				Label: {
					properties: {
						color: {
							$ref: '#/$defs/LabelColor',
							deprecated: true,
						},
						colorPreset: {
							enum: [
								'LABEL_COLOR_PRESET_UNSPECIFIED',
								'LABEL_COLOR_PRESET_BLACK',
								'LABEL_COLOR_PRESET_DARK_GRAY',
								'LABEL_COLOR_PRESET_GRAY',
								'LABEL_COLOR_PRESET_LIGHT_GRAY',
								'LABEL_COLOR_PRESET_WHITE',
								'LABEL_COLOR_PRESET_RED',
								'LABEL_COLOR_PRESET_ORANGE',
								'LABEL_COLOR_PRESET_YELLOW',
								'LABEL_COLOR_PRESET_GREEN',
								'LABEL_COLOR_PRESET_MINT',
								'LABEL_COLOR_PRESET_TEAL',
								'LABEL_COLOR_PRESET_BLUE',
								'LABEL_COLOR_PRESET_PURPLE',
								'LABEL_COLOR_PRESET_PINK',
								'LABEL_COLOR_PRESET_DARK_RED',
								'LABEL_COLOR_PRESET_DARK_ORANGE',
								'LABEL_COLOR_PRESET_DARK_GREEN',
								'LABEL_COLOR_PRESET_DARK_BLUE',
								'LABEL_COLOR_PRESET_DARK_PURPLE',
								'LABEL_COLOR_PRESET_DARK_PINK',
								'LABEL_COLOR_PRESET_BROWN',
							],
							type: 'string',
						},
						labelId: {
							type: 'string',
						},
						labelListVisibility: {
							enum: [
								'LABEL_LIST_VISIBILITY_UNSPECIFIED',
								'LABEL_SHOW',
								'LABEL_SHOW_IF_UNREAD',
								'LABEL_HIDE',
							],
							type: 'string',
						},
						labelType: {
							enum: ['LABEL_TYPE_UNSPECIFIED', 'SYSTEM', 'USER'],
							type: 'string',
						},
						messageListVisibility: {
							enum: ['MESSAGE_LIST_VISIBILITY_UNSPECIFIED', 'SHOW', 'HIDE'],
							type: 'string',
						},
						messagesTotal: {
							format: 'int32',
							type: 'integer',
						},
						messagesUnread: {
							format: 'int32',
							type: 'integer',
						},
						name: {
							type: 'string',
						},
						threadsTotal: {
							format: 'int32',
							type: 'integer',
						},
						threadsUnread: {
							format: 'int32',
							type: 'integer',
						},
					},
					type: 'object',
				},
				LabelColor: {
					properties: {
						backgroundColor: {
							deprecated: true,
							type: 'string',
						},
						textColor: {
							deprecated: true,
							type: 'string',
						},
					},
					type: 'object',
				},
			},
			properties: {
				labels: {
					items: {
						$ref: '#/$defs/Label',
					},
					type: 'array',
				},
			},
			type: 'object',
		},
	},
	create_label: {
		input: {
			$defs: {
				LabelColor: {
					properties: {
						backgroundColor: {
							deprecated: true,
							type: 'string',
						},
						textColor: {
							deprecated: true,
							type: 'string',
						},
					},
					type: 'object',
				},
			},
			properties: {
				autoCreateParentLabels: {
					type: 'boolean',
				},
				color: {
					$ref: '#/$defs/LabelColor',
					deprecated: true,
				},
				colorPreset: {
					enum: [
						'LABEL_COLOR_PRESET_UNSPECIFIED',
						'LABEL_COLOR_PRESET_BLACK',
						'LABEL_COLOR_PRESET_DARK_GRAY',
						'LABEL_COLOR_PRESET_GRAY',
						'LABEL_COLOR_PRESET_LIGHT_GRAY',
						'LABEL_COLOR_PRESET_WHITE',
						'LABEL_COLOR_PRESET_RED',
						'LABEL_COLOR_PRESET_ORANGE',
						'LABEL_COLOR_PRESET_YELLOW',
						'LABEL_COLOR_PRESET_GREEN',
						'LABEL_COLOR_PRESET_MINT',
						'LABEL_COLOR_PRESET_TEAL',
						'LABEL_COLOR_PRESET_BLUE',
						'LABEL_COLOR_PRESET_PURPLE',
						'LABEL_COLOR_PRESET_PINK',
						'LABEL_COLOR_PRESET_DARK_RED',
						'LABEL_COLOR_PRESET_DARK_ORANGE',
						'LABEL_COLOR_PRESET_DARK_GREEN',
						'LABEL_COLOR_PRESET_DARK_BLUE',
						'LABEL_COLOR_PRESET_DARK_PURPLE',
						'LABEL_COLOR_PRESET_DARK_PINK',
						'LABEL_COLOR_PRESET_BROWN',
					],
					type: 'string',
				},
				displayName: {
					type: 'string',
				},
				labelListVisibility: {
					enum: [
						'LABEL_LIST_VISIBILITY_UNSPECIFIED',
						'LABEL_SHOW',
						'LABEL_SHOW_IF_UNREAD',
						'LABEL_HIDE',
					],
					type: 'string',
				},
				messageListVisibility: {
					enum: ['MESSAGE_LIST_VISIBILITY_UNSPECIFIED', 'SHOW', 'HIDE'],
					type: 'string',
				},
			},
			required: ['displayName'],
			type: 'object',
		},
		output: {
			$defs: {
				LabelColor: {
					properties: {
						backgroundColor: {
							deprecated: true,
							type: 'string',
						},
						textColor: {
							deprecated: true,
							type: 'string',
						},
					},
					type: 'object',
				},
			},
			properties: {
				color: {
					$ref: '#/$defs/LabelColor',
					deprecated: true,
				},
				colorPreset: {
					enum: [
						'LABEL_COLOR_PRESET_UNSPECIFIED',
						'LABEL_COLOR_PRESET_BLACK',
						'LABEL_COLOR_PRESET_DARK_GRAY',
						'LABEL_COLOR_PRESET_GRAY',
						'LABEL_COLOR_PRESET_LIGHT_GRAY',
						'LABEL_COLOR_PRESET_WHITE',
						'LABEL_COLOR_PRESET_RED',
						'LABEL_COLOR_PRESET_ORANGE',
						'LABEL_COLOR_PRESET_YELLOW',
						'LABEL_COLOR_PRESET_GREEN',
						'LABEL_COLOR_PRESET_MINT',
						'LABEL_COLOR_PRESET_TEAL',
						'LABEL_COLOR_PRESET_BLUE',
						'LABEL_COLOR_PRESET_PURPLE',
						'LABEL_COLOR_PRESET_PINK',
						'LABEL_COLOR_PRESET_DARK_RED',
						'LABEL_COLOR_PRESET_DARK_ORANGE',
						'LABEL_COLOR_PRESET_DARK_GREEN',
						'LABEL_COLOR_PRESET_DARK_BLUE',
						'LABEL_COLOR_PRESET_DARK_PURPLE',
						'LABEL_COLOR_PRESET_DARK_PINK',
						'LABEL_COLOR_PRESET_BROWN',
					],
					type: 'string',
				},
				labelId: {
					type: 'string',
				},
				labelListVisibility: {
					enum: [
						'LABEL_LIST_VISIBILITY_UNSPECIFIED',
						'LABEL_SHOW',
						'LABEL_SHOW_IF_UNREAD',
						'LABEL_HIDE',
					],
					type: 'string',
				},
				labelType: {
					enum: ['LABEL_TYPE_UNSPECIFIED', 'SYSTEM', 'USER'],
					type: 'string',
				},
				messageListVisibility: {
					enum: ['MESSAGE_LIST_VISIBILITY_UNSPECIFIED', 'SHOW', 'HIDE'],
					type: 'string',
				},
				messagesTotal: {
					format: 'int32',
					type: 'integer',
				},
				messagesUnread: {
					format: 'int32',
					type: 'integer',
				},
				name: {
					type: 'string',
				},
				threadsTotal: {
					format: 'int32',
					type: 'integer',
				},
				threadsUnread: {
					format: 'int32',
					type: 'integer',
				},
			},
			type: 'object',
		},
	},
	update_label: {
		input: {
			$defs: {
				LabelColor: {
					properties: {
						backgroundColor: {
							deprecated: true,
							type: 'string',
						},
						textColor: {
							deprecated: true,
							type: 'string',
						},
					},
					type: 'object',
				},
			},
			properties: {
				color: {
					$ref: '#/$defs/LabelColor',
					deprecated: true,
				},
				colorPreset: {
					enum: [
						'LABEL_COLOR_PRESET_UNSPECIFIED',
						'LABEL_COLOR_PRESET_BLACK',
						'LABEL_COLOR_PRESET_DARK_GRAY',
						'LABEL_COLOR_PRESET_GRAY',
						'LABEL_COLOR_PRESET_LIGHT_GRAY',
						'LABEL_COLOR_PRESET_WHITE',
						'LABEL_COLOR_PRESET_RED',
						'LABEL_COLOR_PRESET_ORANGE',
						'LABEL_COLOR_PRESET_YELLOW',
						'LABEL_COLOR_PRESET_GREEN',
						'LABEL_COLOR_PRESET_MINT',
						'LABEL_COLOR_PRESET_TEAL',
						'LABEL_COLOR_PRESET_BLUE',
						'LABEL_COLOR_PRESET_PURPLE',
						'LABEL_COLOR_PRESET_PINK',
						'LABEL_COLOR_PRESET_DARK_RED',
						'LABEL_COLOR_PRESET_DARK_ORANGE',
						'LABEL_COLOR_PRESET_DARK_GREEN',
						'LABEL_COLOR_PRESET_DARK_BLUE',
						'LABEL_COLOR_PRESET_DARK_PURPLE',
						'LABEL_COLOR_PRESET_DARK_PINK',
						'LABEL_COLOR_PRESET_BROWN',
					],
					type: 'string',
				},
				displayName: {
					type: 'string',
				},
				labelId: {
					type: 'string',
				},
				labelListVisibility: {
					enum: [
						'LABEL_LIST_VISIBILITY_UNSPECIFIED',
						'LABEL_SHOW',
						'LABEL_SHOW_IF_UNREAD',
						'LABEL_HIDE',
					],
					type: 'string',
				},
				messageListVisibility: {
					enum: ['MESSAGE_LIST_VISIBILITY_UNSPECIFIED', 'SHOW', 'HIDE'],
					type: 'string',
				},
			},
			required: ['labelId'],
			type: 'object',
		},
		output: {
			$defs: {
				LabelColor: {
					properties: {
						backgroundColor: {
							deprecated: true,
							type: 'string',
						},
						textColor: {
							deprecated: true,
							type: 'string',
						},
					},
					type: 'object',
				},
			},
			properties: {
				color: {
					$ref: '#/$defs/LabelColor',
					deprecated: true,
				},
				colorPreset: {
					enum: [
						'LABEL_COLOR_PRESET_UNSPECIFIED',
						'LABEL_COLOR_PRESET_BLACK',
						'LABEL_COLOR_PRESET_DARK_GRAY',
						'LABEL_COLOR_PRESET_GRAY',
						'LABEL_COLOR_PRESET_LIGHT_GRAY',
						'LABEL_COLOR_PRESET_WHITE',
						'LABEL_COLOR_PRESET_RED',
						'LABEL_COLOR_PRESET_ORANGE',
						'LABEL_COLOR_PRESET_YELLOW',
						'LABEL_COLOR_PRESET_GREEN',
						'LABEL_COLOR_PRESET_MINT',
						'LABEL_COLOR_PRESET_TEAL',
						'LABEL_COLOR_PRESET_BLUE',
						'LABEL_COLOR_PRESET_PURPLE',
						'LABEL_COLOR_PRESET_PINK',
						'LABEL_COLOR_PRESET_DARK_RED',
						'LABEL_COLOR_PRESET_DARK_ORANGE',
						'LABEL_COLOR_PRESET_DARK_GREEN',
						'LABEL_COLOR_PRESET_DARK_BLUE',
						'LABEL_COLOR_PRESET_DARK_PURPLE',
						'LABEL_COLOR_PRESET_DARK_PINK',
						'LABEL_COLOR_PRESET_BROWN',
					],
					type: 'string',
				},
				labelId: {
					type: 'string',
				},
				labelListVisibility: {
					enum: [
						'LABEL_LIST_VISIBILITY_UNSPECIFIED',
						'LABEL_SHOW',
						'LABEL_SHOW_IF_UNREAD',
						'LABEL_HIDE',
					],
					type: 'string',
				},
				labelType: {
					enum: ['LABEL_TYPE_UNSPECIFIED', 'SYSTEM', 'USER'],
					type: 'string',
				},
				messageListVisibility: {
					enum: ['MESSAGE_LIST_VISIBILITY_UNSPECIFIED', 'SHOW', 'HIDE'],
					type: 'string',
				},
				messagesTotal: {
					format: 'int32',
					type: 'integer',
				},
				messagesUnread: {
					format: 'int32',
					type: 'integer',
				},
				name: {
					type: 'string',
				},
				threadsTotal: {
					format: 'int32',
					type: 'integer',
				},
				threadsUnread: {
					format: 'int32',
					type: 'integer',
				},
			},
			type: 'object',
		},
	},
	update_message_labels: {
		input: {
			properties: {
				addLabelIds: {
					items: {
						type: 'string',
					},
					type: 'array',
				},
				messageId: {
					type: 'string',
				},
				removeLabelIds: {
					items: {
						type: 'string',
					},
					type: 'array',
				},
			},
			required: ['messageId'],
			type: 'object',
		},
		output: {
			properties: {
				labelIds: {
					items: {
						type: 'string',
					},
					type: 'array',
				},
				messageId: {
					type: 'string',
				},
			},
			type: 'object',
		},
	},
	label_thread: {
		input: {
			properties: {
				labelIds: {
					items: {
						type: 'string',
					},
					type: 'array',
				},
				threadId: {
					type: 'string',
				},
			},
			required: ['threadId', 'labelIds'],
			type: 'object',
		},
		output: {
			properties: {},
			type: 'object',
		},
	},
	unlabel_thread: {
		input: {
			properties: {
				labelIds: {
					items: {
						type: 'string',
					},
					type: 'array',
				},
				threadId: {
					type: 'string',
				},
			},
			required: ['threadId', 'labelIds'],
			type: 'object',
		},
		output: {
			properties: {},
			type: 'object',
		},
	},
	trash_message: {
		input: {
			properties: {
				messageId: {
					type: 'string',
				},
			},
			required: ['messageId'],
			type: 'object',
		},
		output: {
			properties: {},
			type: 'object',
		},
	},
	untrash_message: {
		input: {
			properties: {
				messageId: {
					type: 'string',
				},
			},
			required: ['messageId'],
			type: 'object',
		},
		output: {
			properties: {},
			type: 'object',
		},
	},
	mark_message_spam: {
		input: {
			properties: {
				messageId: {
					type: 'string',
				},
			},
			required: ['messageId'],
			type: 'object',
		},
		output: {
			properties: {},
			type: 'object',
		},
	},
	unmark_message_spam: {
		input: {
			properties: {
				messageId: {
					type: 'string',
				},
			},
			required: ['messageId'],
			type: 'object',
		},
		output: {
			properties: {},
			type: 'object',
		},
	},
	trash_thread: {
		input: {
			properties: {
				threadId: {
					type: 'string',
				},
			},
			required: ['threadId'],
			type: 'object',
		},
		output: {
			properties: {},
			type: 'object',
		},
	},
	untrash_thread: {
		input: {
			properties: {
				threadId: {
					type: 'string',
				},
			},
			required: ['threadId'],
			type: 'object',
		},
		output: {
			properties: {},
			type: 'object',
		},
	},
	mark_thread_spam: {
		input: {
			properties: {
				threadId: {
					type: 'string',
				},
			},
			required: ['threadId'],
			type: 'object',
		},
		output: {
			properties: {},
			type: 'object',
		},
	},
	unmark_thread_spam: {
		input: {
			properties: {
				threadId: {
					type: 'string',
				},
			},
			required: ['threadId'],
			type: 'object',
		},
		output: {
			properties: {},
			type: 'object',
		},
	},
};
