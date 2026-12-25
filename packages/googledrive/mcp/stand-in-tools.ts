import type { StandInTools } from 'corsair/tests';

/** The input and output schemas Google published for these tools on 25 December 2026, without the prose. Tests only. */
export const tools: StandInTools = {
	search_files: {
		input: {
			properties: {
				excludeContentSnippets: {
					type: 'boolean',
				},
				includeExternalityState: {
					type: 'boolean',
				},
				includeRichMetadata: {
					type: 'boolean',
				},
				orderBy: {
					type: 'string',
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
				snippetVerbosity: {
					enum: ['UNSPECIFIED', 'BRIEF', 'MEDIUM', 'DETAILED', 'MAX_ALLOWED'],
					type: 'string',
				},
			},
			type: 'object',
		},
		output: {
			$defs: {
				AppProperty: {
					properties: {
						isPublic: {
							type: 'boolean',
						},
						name: {
							type: 'string',
						},
						value: {
							type: 'string',
						},
					},
					type: 'object',
				},
				CalendarSource: {
					properties: {},
					type: 'object',
				},
				ChatSource: {
					properties: {},
					type: 'object',
				},
				DownloadRestriction: {
					properties: {
						restrictedReader: {
							type: 'boolean',
						},
						restrictedWriter: {
							type: 'boolean',
						},
					},
					type: 'object',
				},
				DriveSource: {
					properties: {
						fileId: {
							readOnly: true,
							type: 'string',
						},
						mimeType: {
							readOnly: true,
							type: 'string',
						},
					},
					type: 'object',
				},
				Field: {
					properties: {
						dateValue: {
							type: 'string',
						},
						id: {
							type: 'string',
						},
						integerValue: {
							format: 'int64',
							type: 'string',
						},
						selectionValues: {
							items: {
								$ref: '#/$defs/SelectionInfo',
							},
							type: 'array',
						},
						textValue: {
							type: 'string',
						},
						title: {
							type: 'string',
						},
						userEmails: {
							items: {
								type: 'string',
							},
							type: 'array',
						},
					},
					type: 'object',
				},
				File: {
					properties: {
						appProperties: {
							items: {
								$ref: '#/$defs/AppProperty',
							},
							readOnly: true,
							type: 'array',
						},
						canAddChildren: {
							deprecated: true,
							type: 'boolean',
						},
						capabilities: {
							$ref: '#/$defs/FileCapabilities',
							readOnly: true,
						},
						contentSnippet: {
							type: 'string',
						},
						createdTime: {
							format: 'date-time',
							type: 'string',
						},
						description: {
							type: 'string',
						},
						downloadRestriction: {
							$ref: '#/$defs/DownloadRestriction',
						},
						etag: {
							readOnly: true,
							type: 'string',
						},
						externalityState: {
							enum: [
								'EXTERNALITY_STATE_UNSPECIFIED',
								'SHARED_EXTERNALLY',
								'OWNED_EXTERNALLY',
								'CREATOR_EXTERNAL',
								'NOT_EXTERNAL',
								'NOT_APPLICABLE',
							],
							readOnly: true,
							type: 'string',
						},
						fileExtension: {
							type: 'string',
						},
						fileSize: {
							format: 'int64',
							type: 'string',
						},
						folderProperties: {
							$ref: '#/$defs/FolderProperties',
						},
						followUps: {
							items: {
								$ref: '#/$defs/FollowUp',
							},
							readOnly: true,
							type: 'array',
						},
						id: {
							type: 'string',
						},
						inheritedPermissionsDisabled: {
							type: 'boolean',
						},
						labels: {
							items: {
								$ref: '#/$defs/Label',
							},
							readOnly: true,
							type: 'array',
						},
						lastCommentedTime: {
							format: 'date-time',
							readOnly: true,
							type: 'string',
						},
						lastModifyingUserEmail: {
							readOnly: true,
							type: 'string',
						},
						lastModifyingUserName: {
							readOnly: true,
							type: 'string',
						},
						mimeType: {
							type: 'string',
						},
						modifiedTime: {
							format: 'date-time',
							type: 'string',
						},
						owner: {
							type: 'string',
						},
						ownerName: {
							readOnly: true,
							type: 'string',
						},
						parentId: {
							type: 'string',
						},
						projectMetadata: {
							$ref: '#/$defs/ProjectMetadata',
							readOnly: true,
						},
						publishMetadata: {
							$ref: '#/$defs/PublishMetadata',
							readOnly: true,
						},
						readOnly: {
							type: 'boolean',
						},
						readOnlyReason: {
							type: 'string',
						},
						resourceUri: {
							type: 'string',
						},
						sharedDriveId: {
							type: 'string',
						},
						sharedWithMeTime: {
							format: 'date-time',
							type: 'string',
						},
						shortcutDetails: {
							$ref: '#/$defs/ShortcutDetails',
						},
						starred: {
							type: 'boolean',
						},
						title: {
							type: 'string',
						},
						trashed: {
							type: 'boolean',
						},
						viewUrl: {
							type: 'string',
						},
						viewedByMeTime: {
							format: 'date-time',
							type: 'string',
						},
						visibility: {
							enum: [
								'VISIBILITY_UNSPECIFIED',
								'PUBLIC',
								'UNLISTED',
								'PUBLIC_TO_DOMAIN',
								'UNLISTED_TO_DOMAIN',
								'PRIVATE',
							],
							readOnly: true,
							type: 'string',
						},
						writersCanShare: {
							type: 'boolean',
						},
					},
					type: 'object',
				},
				FileCapabilities: {
					properties: {
						canAddChildren: {
							readOnly: true,
							type: 'boolean',
						},
						canEdit: {
							readOnly: true,
							type: 'boolean',
						},
						canMoveItemWithinDrive: {
							readOnly: true,
							type: 'boolean',
						},
						canTrash: {
							readOnly: true,
							type: 'boolean',
						},
					},
					type: 'object',
				},
				FolderProperties: {
					properties: {
						syncFolder: {
							type: 'boolean',
						},
						syncedComputer: {
							type: 'boolean',
						},
					},
					type: 'object',
				},
				FollowUp: {
					properties: {
						commentId: {
							readOnly: true,
							type: 'string',
						},
						type: {
							enum: ['TYPE_UNSPECIFIED', 'ASSIGNMENT', 'SUGGESTION'],
							readOnly: true,
							type: 'string',
						},
					},
					type: 'object',
				},
				GmailSource: {
					properties: {
						threadId: {
							readOnly: true,
							type: 'string',
						},
					},
					type: 'object',
				},
				Label: {
					properties: {
						description: {
							type: 'string',
						},
						fields: {
							items: {
								$ref: '#/$defs/Field',
							},
							type: 'array',
						},
						id: {
							type: 'string',
						},
						title: {
							type: 'string',
						},
					},
					type: 'object',
				},
				ProjectMetadata: {
					properties: {
						emoji: {
							type: 'string',
						},
						missionStatement: {
							deprecated: true,
							type: 'string',
						},
						purpose: {
							type: 'string',
						},
						sources: {
							items: {
								$ref: '#/$defs/Source',
							},
							type: 'array',
						},
					},
					type: 'object',
				},
				PublishMetadata: {
					properties: {
						autoPublishEnabled: {
							readOnly: true,
							type: 'boolean',
						},
						publishedOutsideDomain: {
							readOnly: true,
							type: 'boolean',
						},
						publishedRevisionId: {
							readOnly: true,
							type: 'string',
						},
						publishedUrl: {
							readOnly: true,
							type: 'string',
						},
					},
					type: 'object',
				},
				SelectionInfo: {
					properties: {
						id: {
							type: 'string',
						},
						title: {
							type: 'string',
						},
					},
					type: 'object',
				},
				ShortcutDetails: {
					properties: {
						targetFileId: {
							type: 'string',
						},
						targetMimeType: {
							type: 'string',
						},
						targetUrl: {
							type: 'string',
						},
					},
					type: 'object',
				},
				Source: {
					properties: {
						calendarSource: {
							$ref: '#/$defs/CalendarSource',
							readOnly: true,
						},
						chatSource: {
							$ref: '#/$defs/ChatSource',
							readOnly: true,
						},
						driveSource: {
							$ref: '#/$defs/DriveSource',
							readOnly: true,
						},
						gmailSource: {
							$ref: '#/$defs/GmailSource',
							readOnly: true,
						},
						sourceId: {
							type: 'string',
						},
						title: {
							type: 'string',
						},
						urlSource: {
							$ref: '#/$defs/UrlSource',
							readOnly: true,
						},
					},
					type: 'object',
				},
				UrlSource: {
					properties: {
						url: {
							readOnly: true,
							type: 'string',
						},
					},
					type: 'object',
				},
			},
			properties: {
				files: {
					items: {
						$ref: '#/$defs/File',
					},
					readOnly: true,
					type: 'array',
				},
				nextPageToken: {
					type: 'string',
				},
			},
			type: 'object',
		},
	},
	get_file_metadata: {
		input: {
			properties: {
				excludeContentSnippets: {
					type: 'boolean',
				},
				fileId: {
					type: 'string',
				},
				includeExternalityState: {
					type: 'boolean',
				},
				includeRichMetadata: {
					type: 'boolean',
				},
				snippetVerbosity: {
					enum: ['UNSPECIFIED', 'BRIEF', 'MEDIUM', 'DETAILED', 'MAX_ALLOWED'],
					type: 'string',
				},
			},
			required: ['fileId'],
			type: 'object',
		},
		output: {
			$defs: {
				AppProperty: {
					properties: {
						isPublic: {
							type: 'boolean',
						},
						name: {
							type: 'string',
						},
						value: {
							type: 'string',
						},
					},
					type: 'object',
				},
				CalendarSource: {
					properties: {},
					type: 'object',
				},
				ChatSource: {
					properties: {},
					type: 'object',
				},
				DownloadRestriction: {
					properties: {
						restrictedReader: {
							type: 'boolean',
						},
						restrictedWriter: {
							type: 'boolean',
						},
					},
					type: 'object',
				},
				DriveSource: {
					properties: {
						fileId: {
							readOnly: true,
							type: 'string',
						},
						mimeType: {
							readOnly: true,
							type: 'string',
						},
					},
					type: 'object',
				},
				Field: {
					properties: {
						dateValue: {
							type: 'string',
						},
						id: {
							type: 'string',
						},
						integerValue: {
							format: 'int64',
							type: 'string',
						},
						selectionValues: {
							items: {
								$ref: '#/$defs/SelectionInfo',
							},
							type: 'array',
						},
						textValue: {
							type: 'string',
						},
						title: {
							type: 'string',
						},
						userEmails: {
							items: {
								type: 'string',
							},
							type: 'array',
						},
					},
					type: 'object',
				},
				FileCapabilities: {
					properties: {
						canAddChildren: {
							readOnly: true,
							type: 'boolean',
						},
						canEdit: {
							readOnly: true,
							type: 'boolean',
						},
						canMoveItemWithinDrive: {
							readOnly: true,
							type: 'boolean',
						},
						canTrash: {
							readOnly: true,
							type: 'boolean',
						},
					},
					type: 'object',
				},
				FolderProperties: {
					properties: {
						syncFolder: {
							type: 'boolean',
						},
						syncedComputer: {
							type: 'boolean',
						},
					},
					type: 'object',
				},
				FollowUp: {
					properties: {
						commentId: {
							readOnly: true,
							type: 'string',
						},
						type: {
							enum: ['TYPE_UNSPECIFIED', 'ASSIGNMENT', 'SUGGESTION'],
							readOnly: true,
							type: 'string',
						},
					},
					type: 'object',
				},
				GmailSource: {
					properties: {
						threadId: {
							readOnly: true,
							type: 'string',
						},
					},
					type: 'object',
				},
				Label: {
					properties: {
						description: {
							type: 'string',
						},
						fields: {
							items: {
								$ref: '#/$defs/Field',
							},
							type: 'array',
						},
						id: {
							type: 'string',
						},
						title: {
							type: 'string',
						},
					},
					type: 'object',
				},
				ProjectMetadata: {
					properties: {
						emoji: {
							type: 'string',
						},
						missionStatement: {
							deprecated: true,
							type: 'string',
						},
						purpose: {
							type: 'string',
						},
						sources: {
							items: {
								$ref: '#/$defs/Source',
							},
							type: 'array',
						},
					},
					type: 'object',
				},
				PublishMetadata: {
					properties: {
						autoPublishEnabled: {
							readOnly: true,
							type: 'boolean',
						},
						publishedOutsideDomain: {
							readOnly: true,
							type: 'boolean',
						},
						publishedRevisionId: {
							readOnly: true,
							type: 'string',
						},
						publishedUrl: {
							readOnly: true,
							type: 'string',
						},
					},
					type: 'object',
				},
				SelectionInfo: {
					properties: {
						id: {
							type: 'string',
						},
						title: {
							type: 'string',
						},
					},
					type: 'object',
				},
				ShortcutDetails: {
					properties: {
						targetFileId: {
							type: 'string',
						},
						targetMimeType: {
							type: 'string',
						},
						targetUrl: {
							type: 'string',
						},
					},
					type: 'object',
				},
				Source: {
					properties: {
						calendarSource: {
							$ref: '#/$defs/CalendarSource',
							readOnly: true,
						},
						chatSource: {
							$ref: '#/$defs/ChatSource',
							readOnly: true,
						},
						driveSource: {
							$ref: '#/$defs/DriveSource',
							readOnly: true,
						},
						gmailSource: {
							$ref: '#/$defs/GmailSource',
							readOnly: true,
						},
						sourceId: {
							type: 'string',
						},
						title: {
							type: 'string',
						},
						urlSource: {
							$ref: '#/$defs/UrlSource',
							readOnly: true,
						},
					},
					type: 'object',
				},
				UrlSource: {
					properties: {
						url: {
							readOnly: true,
							type: 'string',
						},
					},
					type: 'object',
				},
			},
			properties: {
				appProperties: {
					items: {
						$ref: '#/$defs/AppProperty',
					},
					readOnly: true,
					type: 'array',
				},
				canAddChildren: {
					deprecated: true,
					type: 'boolean',
				},
				capabilities: {
					$ref: '#/$defs/FileCapabilities',
					readOnly: true,
				},
				contentSnippet: {
					type: 'string',
				},
				createdTime: {
					format: 'date-time',
					type: 'string',
				},
				description: {
					type: 'string',
				},
				downloadRestriction: {
					$ref: '#/$defs/DownloadRestriction',
				},
				etag: {
					readOnly: true,
					type: 'string',
				},
				externalityState: {
					enum: [
						'EXTERNALITY_STATE_UNSPECIFIED',
						'SHARED_EXTERNALLY',
						'OWNED_EXTERNALLY',
						'CREATOR_EXTERNAL',
						'NOT_EXTERNAL',
						'NOT_APPLICABLE',
					],
					readOnly: true,
					type: 'string',
				},
				fileExtension: {
					type: 'string',
				},
				fileSize: {
					format: 'int64',
					type: 'string',
				},
				folderProperties: {
					$ref: '#/$defs/FolderProperties',
				},
				followUps: {
					items: {
						$ref: '#/$defs/FollowUp',
					},
					readOnly: true,
					type: 'array',
				},
				id: {
					type: 'string',
				},
				inheritedPermissionsDisabled: {
					type: 'boolean',
				},
				labels: {
					items: {
						$ref: '#/$defs/Label',
					},
					readOnly: true,
					type: 'array',
				},
				lastCommentedTime: {
					format: 'date-time',
					readOnly: true,
					type: 'string',
				},
				lastModifyingUserEmail: {
					readOnly: true,
					type: 'string',
				},
				lastModifyingUserName: {
					readOnly: true,
					type: 'string',
				},
				mimeType: {
					type: 'string',
				},
				modifiedTime: {
					format: 'date-time',
					type: 'string',
				},
				owner: {
					type: 'string',
				},
				ownerName: {
					readOnly: true,
					type: 'string',
				},
				parentId: {
					type: 'string',
				},
				projectMetadata: {
					$ref: '#/$defs/ProjectMetadata',
					readOnly: true,
				},
				publishMetadata: {
					$ref: '#/$defs/PublishMetadata',
					readOnly: true,
				},
				readOnly: {
					type: 'boolean',
				},
				readOnlyReason: {
					type: 'string',
				},
				resourceUri: {
					type: 'string',
				},
				sharedDriveId: {
					type: 'string',
				},
				sharedWithMeTime: {
					format: 'date-time',
					type: 'string',
				},
				shortcutDetails: {
					$ref: '#/$defs/ShortcutDetails',
				},
				starred: {
					type: 'boolean',
				},
				title: {
					type: 'string',
				},
				trashed: {
					type: 'boolean',
				},
				viewUrl: {
					type: 'string',
				},
				viewedByMeTime: {
					format: 'date-time',
					type: 'string',
				},
				visibility: {
					enum: [
						'VISIBILITY_UNSPECIFIED',
						'PUBLIC',
						'UNLISTED',
						'PUBLIC_TO_DOMAIN',
						'UNLISTED_TO_DOMAIN',
						'PRIVATE',
					],
					readOnly: true,
					type: 'string',
				},
				writersCanShare: {
					type: 'boolean',
				},
			},
			type: 'object',
		},
	},
	get_file_permissions: {
		input: {
			properties: {
				fileId: {
					type: 'string',
				},
			},
			required: ['fileId'],
			type: 'object',
		},
		output: {
			$defs: {
				Permission: {
					properties: {
						chatSpaceId: {
							type: 'string',
						},
						displayName: {
							type: 'string',
						},
						emailAddress: {
							type: 'string',
						},
						expirationTime: {
							format: 'date-time',
							type: 'string',
						},
						id: {
							type: 'string',
						},
						pendingOwner: {
							readOnly: true,
							type: 'boolean',
						},
						role: {
							type: 'string',
						},
						type: {
							type: 'string',
						},
						view: {
							type: 'string',
						},
					},
					type: 'object',
				},
			},
			properties: {
				permissions: {
					items: {
						$ref: '#/$defs/Permission',
					},
					type: 'array',
				},
			},
			type: 'object',
		},
	},
	create_file: {
		input: {
			$defs: {
				AppProperty: {
					properties: {
						isPublic: {
							type: 'boolean',
						},
						name: {
							type: 'string',
						},
						value: {
							type: 'string',
						},
					},
					required: ['name'],
					type: 'object',
				},
			},
			properties: {
				addAppProperties: {
					items: {
						$ref: '#/$defs/AppProperty',
					},
					type: 'array',
				},
				base64Content: {
					type: 'string',
				},
				content: {
					deprecated: true,
					type: 'string',
				},
				contentMimeType: {
					type: 'string',
				},
				disableConversionToGoogleType: {
					type: 'boolean',
				},
				inheritedPermissionsDisabled: {
					type: 'boolean',
				},
				mimeType: {
					deprecated: true,
					type: 'string',
				},
				parentId: {
					type: 'string',
				},
				pregeneratedId: {
					type: 'string',
				},
				textContent: {
					type: 'string',
				},
				title: {
					type: 'string',
				},
			},
			required: ['title'],
			type: 'object',
		},
		output: {
			$defs: {
				AppProperty: {
					properties: {
						isPublic: {
							type: 'boolean',
						},
						name: {
							type: 'string',
						},
						value: {
							type: 'string',
						},
					},
					type: 'object',
				},
				CalendarSource: {
					properties: {},
					type: 'object',
				},
				ChatSource: {
					properties: {},
					type: 'object',
				},
				DownloadRestriction: {
					properties: {
						restrictedReader: {
							type: 'boolean',
						},
						restrictedWriter: {
							type: 'boolean',
						},
					},
					type: 'object',
				},
				DriveSource: {
					properties: {
						fileId: {
							readOnly: true,
							type: 'string',
						},
						mimeType: {
							readOnly: true,
							type: 'string',
						},
					},
					type: 'object',
				},
				Field: {
					properties: {
						dateValue: {
							type: 'string',
						},
						id: {
							type: 'string',
						},
						integerValue: {
							format: 'int64',
							type: 'string',
						},
						selectionValues: {
							items: {
								$ref: '#/$defs/SelectionInfo',
							},
							type: 'array',
						},
						textValue: {
							type: 'string',
						},
						title: {
							type: 'string',
						},
						userEmails: {
							items: {
								type: 'string',
							},
							type: 'array',
						},
					},
					type: 'object',
				},
				FileCapabilities: {
					properties: {
						canAddChildren: {
							readOnly: true,
							type: 'boolean',
						},
						canEdit: {
							readOnly: true,
							type: 'boolean',
						},
						canMoveItemWithinDrive: {
							readOnly: true,
							type: 'boolean',
						},
						canTrash: {
							readOnly: true,
							type: 'boolean',
						},
					},
					type: 'object',
				},
				FolderProperties: {
					properties: {
						syncFolder: {
							type: 'boolean',
						},
						syncedComputer: {
							type: 'boolean',
						},
					},
					type: 'object',
				},
				FollowUp: {
					properties: {
						commentId: {
							readOnly: true,
							type: 'string',
						},
						type: {
							enum: ['TYPE_UNSPECIFIED', 'ASSIGNMENT', 'SUGGESTION'],
							readOnly: true,
							type: 'string',
						},
					},
					type: 'object',
				},
				GmailSource: {
					properties: {
						threadId: {
							readOnly: true,
							type: 'string',
						},
					},
					type: 'object',
				},
				Label: {
					properties: {
						description: {
							type: 'string',
						},
						fields: {
							items: {
								$ref: '#/$defs/Field',
							},
							type: 'array',
						},
						id: {
							type: 'string',
						},
						title: {
							type: 'string',
						},
					},
					type: 'object',
				},
				ProjectMetadata: {
					properties: {
						emoji: {
							type: 'string',
						},
						missionStatement: {
							deprecated: true,
							type: 'string',
						},
						purpose: {
							type: 'string',
						},
						sources: {
							items: {
								$ref: '#/$defs/Source',
							},
							type: 'array',
						},
					},
					type: 'object',
				},
				PublishMetadata: {
					properties: {
						autoPublishEnabled: {
							readOnly: true,
							type: 'boolean',
						},
						publishedOutsideDomain: {
							readOnly: true,
							type: 'boolean',
						},
						publishedRevisionId: {
							readOnly: true,
							type: 'string',
						},
						publishedUrl: {
							readOnly: true,
							type: 'string',
						},
					},
					type: 'object',
				},
				SelectionInfo: {
					properties: {
						id: {
							type: 'string',
						},
						title: {
							type: 'string',
						},
					},
					type: 'object',
				},
				ShortcutDetails: {
					properties: {
						targetFileId: {
							type: 'string',
						},
						targetMimeType: {
							type: 'string',
						},
						targetUrl: {
							type: 'string',
						},
					},
					type: 'object',
				},
				Source: {
					properties: {
						calendarSource: {
							$ref: '#/$defs/CalendarSource',
							readOnly: true,
						},
						chatSource: {
							$ref: '#/$defs/ChatSource',
							readOnly: true,
						},
						driveSource: {
							$ref: '#/$defs/DriveSource',
							readOnly: true,
						},
						gmailSource: {
							$ref: '#/$defs/GmailSource',
							readOnly: true,
						},
						sourceId: {
							type: 'string',
						},
						title: {
							type: 'string',
						},
						urlSource: {
							$ref: '#/$defs/UrlSource',
							readOnly: true,
						},
					},
					type: 'object',
				},
				UrlSource: {
					properties: {
						url: {
							readOnly: true,
							type: 'string',
						},
					},
					type: 'object',
				},
			},
			properties: {
				appProperties: {
					items: {
						$ref: '#/$defs/AppProperty',
					},
					readOnly: true,
					type: 'array',
				},
				canAddChildren: {
					deprecated: true,
					type: 'boolean',
				},
				capabilities: {
					$ref: '#/$defs/FileCapabilities',
					readOnly: true,
				},
				contentSnippet: {
					type: 'string',
				},
				createdTime: {
					format: 'date-time',
					type: 'string',
				},
				description: {
					type: 'string',
				},
				downloadRestriction: {
					$ref: '#/$defs/DownloadRestriction',
				},
				etag: {
					readOnly: true,
					type: 'string',
				},
				externalityState: {
					enum: [
						'EXTERNALITY_STATE_UNSPECIFIED',
						'SHARED_EXTERNALLY',
						'OWNED_EXTERNALLY',
						'CREATOR_EXTERNAL',
						'NOT_EXTERNAL',
						'NOT_APPLICABLE',
					],
					readOnly: true,
					type: 'string',
				},
				fileExtension: {
					type: 'string',
				},
				fileSize: {
					format: 'int64',
					type: 'string',
				},
				folderProperties: {
					$ref: '#/$defs/FolderProperties',
				},
				followUps: {
					items: {
						$ref: '#/$defs/FollowUp',
					},
					readOnly: true,
					type: 'array',
				},
				id: {
					type: 'string',
				},
				inheritedPermissionsDisabled: {
					type: 'boolean',
				},
				labels: {
					items: {
						$ref: '#/$defs/Label',
					},
					readOnly: true,
					type: 'array',
				},
				lastCommentedTime: {
					format: 'date-time',
					readOnly: true,
					type: 'string',
				},
				lastModifyingUserEmail: {
					readOnly: true,
					type: 'string',
				},
				lastModifyingUserName: {
					readOnly: true,
					type: 'string',
				},
				mimeType: {
					type: 'string',
				},
				modifiedTime: {
					format: 'date-time',
					type: 'string',
				},
				owner: {
					type: 'string',
				},
				ownerName: {
					readOnly: true,
					type: 'string',
				},
				parentId: {
					type: 'string',
				},
				projectMetadata: {
					$ref: '#/$defs/ProjectMetadata',
					readOnly: true,
				},
				publishMetadata: {
					$ref: '#/$defs/PublishMetadata',
					readOnly: true,
				},
				readOnly: {
					type: 'boolean',
				},
				readOnlyReason: {
					type: 'string',
				},
				resourceUri: {
					type: 'string',
				},
				sharedDriveId: {
					type: 'string',
				},
				sharedWithMeTime: {
					format: 'date-time',
					type: 'string',
				},
				shortcutDetails: {
					$ref: '#/$defs/ShortcutDetails',
				},
				starred: {
					type: 'boolean',
				},
				title: {
					type: 'string',
				},
				trashed: {
					type: 'boolean',
				},
				viewUrl: {
					type: 'string',
				},
				viewedByMeTime: {
					format: 'date-time',
					type: 'string',
				},
				visibility: {
					enum: [
						'VISIBILITY_UNSPECIFIED',
						'PUBLIC',
						'UNLISTED',
						'PUBLIC_TO_DOMAIN',
						'UNLISTED_TO_DOMAIN',
						'PRIVATE',
					],
					readOnly: true,
					type: 'string',
				},
				writersCanShare: {
					type: 'boolean',
				},
			},
			type: 'object',
		},
	},
	update_file: {
		input: {
			$defs: {
				AppProperty: {
					properties: {
						isPublic: {
							type: 'boolean',
						},
						name: {
							type: 'string',
						},
						value: {
							type: 'string',
						},
					},
					required: ['name'],
					type: 'object',
				},
				DownloadRestriction: {
					properties: {
						restrictedReader: {
							type: 'boolean',
						},
						restrictedWriter: {
							type: 'boolean',
						},
					},
					type: 'object',
				},
			},
			properties: {
				description: {
					type: 'string',
				},
				downloadRestriction: {
					$ref: '#/$defs/DownloadRestriction',
				},
				etag: {
					type: 'string',
				},
				fileId: {
					type: 'string',
				},
				folderColorRgb: {
					type: 'string',
				},
				inheritedPermissionsDisabled: {
					type: 'boolean',
				},
				parentId: {
					type: 'string',
				},
				readOnly: {
					type: 'boolean',
				},
				readOnlyReason: {
					type: 'string',
				},
				removeAppProperties: {
					items: {
						$ref: '#/$defs/AppProperty',
					},
					type: 'array',
				},
				starred: {
					type: 'boolean',
				},
				title: {
					type: 'string',
				},
				upsertAppProperties: {
					items: {
						$ref: '#/$defs/AppProperty',
					},
					type: 'array',
				},
				writersCanShare: {
					type: 'boolean',
				},
			},
			required: ['fileId'],
			type: 'object',
		},
		output: {
			$defs: {
				AppProperty: {
					properties: {
						isPublic: {
							type: 'boolean',
						},
						name: {
							type: 'string',
						},
						value: {
							type: 'string',
						},
					},
					type: 'object',
				},
				CalendarSource: {
					properties: {},
					type: 'object',
				},
				ChatSource: {
					properties: {},
					type: 'object',
				},
				DownloadRestriction: {
					properties: {
						restrictedReader: {
							type: 'boolean',
						},
						restrictedWriter: {
							type: 'boolean',
						},
					},
					type: 'object',
				},
				DriveSource: {
					properties: {
						fileId: {
							readOnly: true,
							type: 'string',
						},
						mimeType: {
							readOnly: true,
							type: 'string',
						},
					},
					type: 'object',
				},
				Field: {
					properties: {
						dateValue: {
							type: 'string',
						},
						id: {
							type: 'string',
						},
						integerValue: {
							format: 'int64',
							type: 'string',
						},
						selectionValues: {
							items: {
								$ref: '#/$defs/SelectionInfo',
							},
							type: 'array',
						},
						textValue: {
							type: 'string',
						},
						title: {
							type: 'string',
						},
						userEmails: {
							items: {
								type: 'string',
							},
							type: 'array',
						},
					},
					type: 'object',
				},
				FileCapabilities: {
					properties: {
						canAddChildren: {
							readOnly: true,
							type: 'boolean',
						},
						canEdit: {
							readOnly: true,
							type: 'boolean',
						},
						canMoveItemWithinDrive: {
							readOnly: true,
							type: 'boolean',
						},
						canTrash: {
							readOnly: true,
							type: 'boolean',
						},
					},
					type: 'object',
				},
				FolderProperties: {
					properties: {
						syncFolder: {
							type: 'boolean',
						},
						syncedComputer: {
							type: 'boolean',
						},
					},
					type: 'object',
				},
				FollowUp: {
					properties: {
						commentId: {
							readOnly: true,
							type: 'string',
						},
						type: {
							enum: ['TYPE_UNSPECIFIED', 'ASSIGNMENT', 'SUGGESTION'],
							readOnly: true,
							type: 'string',
						},
					},
					type: 'object',
				},
				GmailSource: {
					properties: {
						threadId: {
							readOnly: true,
							type: 'string',
						},
					},
					type: 'object',
				},
				Label: {
					properties: {
						description: {
							type: 'string',
						},
						fields: {
							items: {
								$ref: '#/$defs/Field',
							},
							type: 'array',
						},
						id: {
							type: 'string',
						},
						title: {
							type: 'string',
						},
					},
					type: 'object',
				},
				ProjectMetadata: {
					properties: {
						emoji: {
							type: 'string',
						},
						missionStatement: {
							deprecated: true,
							type: 'string',
						},
						purpose: {
							type: 'string',
						},
						sources: {
							items: {
								$ref: '#/$defs/Source',
							},
							type: 'array',
						},
					},
					type: 'object',
				},
				PublishMetadata: {
					properties: {
						autoPublishEnabled: {
							readOnly: true,
							type: 'boolean',
						},
						publishedOutsideDomain: {
							readOnly: true,
							type: 'boolean',
						},
						publishedRevisionId: {
							readOnly: true,
							type: 'string',
						},
						publishedUrl: {
							readOnly: true,
							type: 'string',
						},
					},
					type: 'object',
				},
				SelectionInfo: {
					properties: {
						id: {
							type: 'string',
						},
						title: {
							type: 'string',
						},
					},
					type: 'object',
				},
				ShortcutDetails: {
					properties: {
						targetFileId: {
							type: 'string',
						},
						targetMimeType: {
							type: 'string',
						},
						targetUrl: {
							type: 'string',
						},
					},
					type: 'object',
				},
				Source: {
					properties: {
						calendarSource: {
							$ref: '#/$defs/CalendarSource',
							readOnly: true,
						},
						chatSource: {
							$ref: '#/$defs/ChatSource',
							readOnly: true,
						},
						driveSource: {
							$ref: '#/$defs/DriveSource',
							readOnly: true,
						},
						gmailSource: {
							$ref: '#/$defs/GmailSource',
							readOnly: true,
						},
						sourceId: {
							type: 'string',
						},
						title: {
							type: 'string',
						},
						urlSource: {
							$ref: '#/$defs/UrlSource',
							readOnly: true,
						},
					},
					type: 'object',
				},
				UrlSource: {
					properties: {
						url: {
							readOnly: true,
							type: 'string',
						},
					},
					type: 'object',
				},
			},
			properties: {
				appProperties: {
					items: {
						$ref: '#/$defs/AppProperty',
					},
					readOnly: true,
					type: 'array',
				},
				canAddChildren: {
					deprecated: true,
					type: 'boolean',
				},
				capabilities: {
					$ref: '#/$defs/FileCapabilities',
					readOnly: true,
				},
				contentSnippet: {
					type: 'string',
				},
				createdTime: {
					format: 'date-time',
					type: 'string',
				},
				description: {
					type: 'string',
				},
				downloadRestriction: {
					$ref: '#/$defs/DownloadRestriction',
				},
				etag: {
					readOnly: true,
					type: 'string',
				},
				externalityState: {
					enum: [
						'EXTERNALITY_STATE_UNSPECIFIED',
						'SHARED_EXTERNALLY',
						'OWNED_EXTERNALLY',
						'CREATOR_EXTERNAL',
						'NOT_EXTERNAL',
						'NOT_APPLICABLE',
					],
					readOnly: true,
					type: 'string',
				},
				fileExtension: {
					type: 'string',
				},
				fileSize: {
					format: 'int64',
					type: 'string',
				},
				folderProperties: {
					$ref: '#/$defs/FolderProperties',
				},
				followUps: {
					items: {
						$ref: '#/$defs/FollowUp',
					},
					readOnly: true,
					type: 'array',
				},
				id: {
					type: 'string',
				},
				inheritedPermissionsDisabled: {
					type: 'boolean',
				},
				labels: {
					items: {
						$ref: '#/$defs/Label',
					},
					readOnly: true,
					type: 'array',
				},
				lastCommentedTime: {
					format: 'date-time',
					readOnly: true,
					type: 'string',
				},
				lastModifyingUserEmail: {
					readOnly: true,
					type: 'string',
				},
				lastModifyingUserName: {
					readOnly: true,
					type: 'string',
				},
				mimeType: {
					type: 'string',
				},
				modifiedTime: {
					format: 'date-time',
					type: 'string',
				},
				owner: {
					type: 'string',
				},
				ownerName: {
					readOnly: true,
					type: 'string',
				},
				parentId: {
					type: 'string',
				},
				projectMetadata: {
					$ref: '#/$defs/ProjectMetadata',
					readOnly: true,
				},
				publishMetadata: {
					$ref: '#/$defs/PublishMetadata',
					readOnly: true,
				},
				readOnly: {
					type: 'boolean',
				},
				readOnlyReason: {
					type: 'string',
				},
				resourceUri: {
					type: 'string',
				},
				sharedDriveId: {
					type: 'string',
				},
				sharedWithMeTime: {
					format: 'date-time',
					type: 'string',
				},
				shortcutDetails: {
					$ref: '#/$defs/ShortcutDetails',
				},
				starred: {
					type: 'boolean',
				},
				title: {
					type: 'string',
				},
				trashed: {
					type: 'boolean',
				},
				viewUrl: {
					type: 'string',
				},
				viewedByMeTime: {
					format: 'date-time',
					type: 'string',
				},
				visibility: {
					enum: [
						'VISIBILITY_UNSPECIFIED',
						'PUBLIC',
						'UNLISTED',
						'PUBLIC_TO_DOMAIN',
						'UNLISTED_TO_DOMAIN',
						'PRIVATE',
					],
					readOnly: true,
					type: 'string',
				},
				writersCanShare: {
					type: 'boolean',
				},
			},
			type: 'object',
		},
	},
	copy_file: {
		input: {
			properties: {
				fileId: {
					type: 'string',
				},
				parentId: {
					type: 'string',
				},
				pregeneratedId: {
					type: 'string',
				},
				title: {
					type: 'string',
				},
			},
			required: ['fileId'],
			type: 'object',
		},
		output: {
			$defs: {
				AppProperty: {
					properties: {
						isPublic: {
							type: 'boolean',
						},
						name: {
							type: 'string',
						},
						value: {
							type: 'string',
						},
					},
					type: 'object',
				},
				CalendarSource: {
					properties: {},
					type: 'object',
				},
				ChatSource: {
					properties: {},
					type: 'object',
				},
				DownloadRestriction: {
					properties: {
						restrictedReader: {
							type: 'boolean',
						},
						restrictedWriter: {
							type: 'boolean',
						},
					},
					type: 'object',
				},
				DriveSource: {
					properties: {
						fileId: {
							readOnly: true,
							type: 'string',
						},
						mimeType: {
							readOnly: true,
							type: 'string',
						},
					},
					type: 'object',
				},
				Field: {
					properties: {
						dateValue: {
							type: 'string',
						},
						id: {
							type: 'string',
						},
						integerValue: {
							format: 'int64',
							type: 'string',
						},
						selectionValues: {
							items: {
								$ref: '#/$defs/SelectionInfo',
							},
							type: 'array',
						},
						textValue: {
							type: 'string',
						},
						title: {
							type: 'string',
						},
						userEmails: {
							items: {
								type: 'string',
							},
							type: 'array',
						},
					},
					type: 'object',
				},
				FileCapabilities: {
					properties: {
						canAddChildren: {
							readOnly: true,
							type: 'boolean',
						},
						canEdit: {
							readOnly: true,
							type: 'boolean',
						},
						canMoveItemWithinDrive: {
							readOnly: true,
							type: 'boolean',
						},
						canTrash: {
							readOnly: true,
							type: 'boolean',
						},
					},
					type: 'object',
				},
				FolderProperties: {
					properties: {
						syncFolder: {
							type: 'boolean',
						},
						syncedComputer: {
							type: 'boolean',
						},
					},
					type: 'object',
				},
				FollowUp: {
					properties: {
						commentId: {
							readOnly: true,
							type: 'string',
						},
						type: {
							enum: ['TYPE_UNSPECIFIED', 'ASSIGNMENT', 'SUGGESTION'],
							readOnly: true,
							type: 'string',
						},
					},
					type: 'object',
				},
				GmailSource: {
					properties: {
						threadId: {
							readOnly: true,
							type: 'string',
						},
					},
					type: 'object',
				},
				Label: {
					properties: {
						description: {
							type: 'string',
						},
						fields: {
							items: {
								$ref: '#/$defs/Field',
							},
							type: 'array',
						},
						id: {
							type: 'string',
						},
						title: {
							type: 'string',
						},
					},
					type: 'object',
				},
				ProjectMetadata: {
					properties: {
						emoji: {
							type: 'string',
						},
						missionStatement: {
							deprecated: true,
							type: 'string',
						},
						purpose: {
							type: 'string',
						},
						sources: {
							items: {
								$ref: '#/$defs/Source',
							},
							type: 'array',
						},
					},
					type: 'object',
				},
				PublishMetadata: {
					properties: {
						autoPublishEnabled: {
							readOnly: true,
							type: 'boolean',
						},
						publishedOutsideDomain: {
							readOnly: true,
							type: 'boolean',
						},
						publishedRevisionId: {
							readOnly: true,
							type: 'string',
						},
						publishedUrl: {
							readOnly: true,
							type: 'string',
						},
					},
					type: 'object',
				},
				SelectionInfo: {
					properties: {
						id: {
							type: 'string',
						},
						title: {
							type: 'string',
						},
					},
					type: 'object',
				},
				ShortcutDetails: {
					properties: {
						targetFileId: {
							type: 'string',
						},
						targetMimeType: {
							type: 'string',
						},
						targetUrl: {
							type: 'string',
						},
					},
					type: 'object',
				},
				Source: {
					properties: {
						calendarSource: {
							$ref: '#/$defs/CalendarSource',
							readOnly: true,
						},
						chatSource: {
							$ref: '#/$defs/ChatSource',
							readOnly: true,
						},
						driveSource: {
							$ref: '#/$defs/DriveSource',
							readOnly: true,
						},
						gmailSource: {
							$ref: '#/$defs/GmailSource',
							readOnly: true,
						},
						sourceId: {
							type: 'string',
						},
						title: {
							type: 'string',
						},
						urlSource: {
							$ref: '#/$defs/UrlSource',
							readOnly: true,
						},
					},
					type: 'object',
				},
				UrlSource: {
					properties: {
						url: {
							readOnly: true,
							type: 'string',
						},
					},
					type: 'object',
				},
			},
			properties: {
				appProperties: {
					items: {
						$ref: '#/$defs/AppProperty',
					},
					readOnly: true,
					type: 'array',
				},
				canAddChildren: {
					deprecated: true,
					type: 'boolean',
				},
				capabilities: {
					$ref: '#/$defs/FileCapabilities',
					readOnly: true,
				},
				contentSnippet: {
					type: 'string',
				},
				createdTime: {
					format: 'date-time',
					type: 'string',
				},
				description: {
					type: 'string',
				},
				downloadRestriction: {
					$ref: '#/$defs/DownloadRestriction',
				},
				etag: {
					readOnly: true,
					type: 'string',
				},
				externalityState: {
					enum: [
						'EXTERNALITY_STATE_UNSPECIFIED',
						'SHARED_EXTERNALLY',
						'OWNED_EXTERNALLY',
						'CREATOR_EXTERNAL',
						'NOT_EXTERNAL',
						'NOT_APPLICABLE',
					],
					readOnly: true,
					type: 'string',
				},
				fileExtension: {
					type: 'string',
				},
				fileSize: {
					format: 'int64',
					type: 'string',
				},
				folderProperties: {
					$ref: '#/$defs/FolderProperties',
				},
				followUps: {
					items: {
						$ref: '#/$defs/FollowUp',
					},
					readOnly: true,
					type: 'array',
				},
				id: {
					type: 'string',
				},
				inheritedPermissionsDisabled: {
					type: 'boolean',
				},
				labels: {
					items: {
						$ref: '#/$defs/Label',
					},
					readOnly: true,
					type: 'array',
				},
				lastCommentedTime: {
					format: 'date-time',
					readOnly: true,
					type: 'string',
				},
				lastModifyingUserEmail: {
					readOnly: true,
					type: 'string',
				},
				lastModifyingUserName: {
					readOnly: true,
					type: 'string',
				},
				mimeType: {
					type: 'string',
				},
				modifiedTime: {
					format: 'date-time',
					type: 'string',
				},
				owner: {
					type: 'string',
				},
				ownerName: {
					readOnly: true,
					type: 'string',
				},
				parentId: {
					type: 'string',
				},
				projectMetadata: {
					$ref: '#/$defs/ProjectMetadata',
					readOnly: true,
				},
				publishMetadata: {
					$ref: '#/$defs/PublishMetadata',
					readOnly: true,
				},
				readOnly: {
					type: 'boolean',
				},
				readOnlyReason: {
					type: 'string',
				},
				resourceUri: {
					type: 'string',
				},
				sharedDriveId: {
					type: 'string',
				},
				sharedWithMeTime: {
					format: 'date-time',
					type: 'string',
				},
				shortcutDetails: {
					$ref: '#/$defs/ShortcutDetails',
				},
				starred: {
					type: 'boolean',
				},
				title: {
					type: 'string',
				},
				trashed: {
					type: 'boolean',
				},
				viewUrl: {
					type: 'string',
				},
				viewedByMeTime: {
					format: 'date-time',
					type: 'string',
				},
				visibility: {
					enum: [
						'VISIBILITY_UNSPECIFIED',
						'PUBLIC',
						'UNLISTED',
						'PUBLIC_TO_DOMAIN',
						'UNLISTED_TO_DOMAIN',
						'PRIVATE',
					],
					readOnly: true,
					type: 'string',
				},
				writersCanShare: {
					type: 'boolean',
				},
			},
			type: 'object',
		},
	},
	trash_file: {
		input: {
			properties: {
				fileId: {
					type: 'string',
				},
			},
			required: ['fileId'],
			type: 'object',
		},
		output: {
			properties: {},
			type: 'object',
		},
	},
	share_file: {
		input: {
			properties: {
				chatSpaceId: {
					type: 'string',
				},
				emailAddress: {
					type: 'string',
				},
				expirationTime: {
					format: 'date-time',
					type: 'string',
				},
				fileId: {
					type: 'string',
				},
				permissionId: {
					type: 'string',
				},
				role: {
					type: 'string',
				},
			},
			required: ['fileId', 'role'],
			type: 'object',
		},
		output: {
			properties: {
				shareableLink: {
					type: 'string',
				},
			},
			type: 'object',
		},
	},
	download_file_content: {
		input: {
			properties: {
				exportMimeType: {
					type: 'string',
				},
				fileId: {
					type: 'string',
				},
				revisionId: {
					type: 'string',
				},
			},
			required: ['fileId'],
			type: 'object',
		},
		output: {},
	},
	read_file_content: {
		input: {
			properties: {
				fileId: {
					type: 'string',
				},
				includeComments: {
					type: 'boolean',
				},
			},
			required: ['fileId'],
			type: 'object',
		},
		output: {
			$defs: {
				CommentThread: {
					properties: {
						commentId: {
							type: 'string',
						},
						headPost: {
							$ref: '#/$defs/Post',
						},
						replies: {
							items: {
								$ref: '#/$defs/Post',
							},
							type: 'array',
						},
						status: {
							enum: ['STATUS_UNSPECIFIED', 'OPEN', 'RESOLVED'],
							type: 'string',
						},
					},
					type: 'object',
				},
				Post: {
					properties: {
						authorName: {
							type: 'string',
						},
						content: {
							type: 'string',
						},
						modifiedTime: {
							format: 'date-time',
							type: 'string',
						},
						postId: {
							type: 'string',
						},
					},
					type: 'object',
				},
			},
			properties: {
				commentThreads: {
					items: {
						$ref: '#/$defs/CommentThread',
					},
					type: 'array',
				},
				commentsNotSupported: {
					type: 'boolean',
				},
				fileContent: {
					type: 'string',
				},
				sharedDriveId: {
					type: 'string',
				},
				textFormattingNotSupported: {
					type: 'boolean',
				},
				title: {
					type: 'string',
				},
				viewUrl: {
					type: 'string',
				},
			},
			type: 'object',
		},
	},
	upload_file_revision: {
		input: {
			properties: {
				base64Content: {
					type: 'string',
				},
				contentMimeType: {
					type: 'string',
				},
				etag: {
					type: 'string',
				},
				fileId: {
					type: 'string',
				},
				textContent: {
					type: 'string',
				},
			},
			required: ['fileId'],
			type: 'object',
		},
		output: {
			$defs: {
				PublishMetadata: {
					properties: {
						autoPublishEnabled: {
							readOnly: true,
							type: 'boolean',
						},
						publishedOutsideDomain: {
							readOnly: true,
							type: 'boolean',
						},
						publishedRevisionId: {
							readOnly: true,
							type: 'string',
						},
						publishedUrl: {
							readOnly: true,
							type: 'string',
						},
					},
					type: 'object',
				},
			},
			properties: {
				canDownload: {
					type: 'boolean',
				},
				fileEtag: {
					readOnly: true,
					type: 'string',
				},
				id: {
					type: 'string',
				},
				lastModifyingUserName: {
					type: 'string',
				},
				mimeType: {
					type: 'string',
				},
				modifiedTime: {
					format: 'date-time',
					type: 'string',
				},
				pinned: {
					type: 'boolean',
				},
				publishMetadata: {
					$ref: '#/$defs/PublishMetadata',
					readOnly: true,
				},
			},
			type: 'object',
		},
	},
	list_shared_drives: {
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
			},
			type: 'object',
		},
		output: {
			$defs: {
				SharedDrive: {
					properties: {
						capabilities: {
							$ref: '#/$defs/SharedDriveCapabilities',
						},
						createTime: {
							format: 'date-time',
							type: 'string',
						},
						creator: {
							type: 'string',
						},
						hidden: {
							type: 'boolean',
						},
						id: {
							type: 'string',
						},
						name: {
							type: 'string',
						},
						restrictions: {
							$ref: '#/$defs/SharedDriveRestrictions',
						},
					},
					type: 'object',
				},
				SharedDriveCapabilities: {
					properties: {
						canAddChildren: {
							type: 'boolean',
						},
						canDownloadFiles: {
							type: 'boolean',
						},
					},
					type: 'object',
				},
				SharedDriveRestrictions: {
					properties: {
						copyRequiresWriterPermission: {
							type: 'boolean',
						},
						domainUsersOnly: {
							type: 'boolean',
						},
						driveMembersOnly: {
							type: 'boolean',
						},
						sharingFoldersRequiresOrganizerPermission: {
							type: 'boolean',
						},
					},
					type: 'object',
				},
			},
			properties: {
				nextPageToken: {
					type: 'string',
				},
				sharedDrives: {
					items: {
						$ref: '#/$defs/SharedDrive',
					},
					type: 'array',
				},
			},
			type: 'object',
		},
	},
	get_shared_drive_metadata: {
		input: {
			properties: {
				sharedDriveId: {
					type: 'string',
				},
			},
			required: ['sharedDriveId'],
			type: 'object',
		},
		output: {
			$defs: {
				SharedDriveCapabilities: {
					properties: {
						canAddChildren: {
							type: 'boolean',
						},
						canDownloadFiles: {
							type: 'boolean',
						},
					},
					type: 'object',
				},
				SharedDriveRestrictions: {
					properties: {
						copyRequiresWriterPermission: {
							type: 'boolean',
						},
						domainUsersOnly: {
							type: 'boolean',
						},
						driveMembersOnly: {
							type: 'boolean',
						},
						sharingFoldersRequiresOrganizerPermission: {
							type: 'boolean',
						},
					},
					type: 'object',
				},
			},
			properties: {
				capabilities: {
					$ref: '#/$defs/SharedDriveCapabilities',
				},
				createTime: {
					format: 'date-time',
					type: 'string',
				},
				creator: {
					type: 'string',
				},
				hidden: {
					type: 'boolean',
				},
				id: {
					type: 'string',
				},
				name: {
					type: 'string',
				},
				restrictions: {
					$ref: '#/$defs/SharedDriveRestrictions',
				},
			},
			type: 'object',
		},
	},
};
