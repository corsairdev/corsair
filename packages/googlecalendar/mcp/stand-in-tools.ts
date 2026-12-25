import type { StandInTools } from 'corsair/tests';

/** The input and output schemas Google published for these tools on 25 December 2026, without the prose. Tests only. */
export const tools: StandInTools = {
	list_events: {
		input: {
			properties: {
				calendarId: {
					type: 'string',
				},
				endTime: {
					type: 'string',
				},
				eventType: {
					items: {
						enum: [
							'EVENT_TYPE_UNSPECIFIED',
							'DEFAULT',
							'OUT_OF_OFFICE',
							'FOCUS_TIME',
							'WORKING_LOCATION',
							'BIRTHDAY',
							'FROM_GMAIL',
						],
						type: 'string',
					},
					type: 'array',
				},
				eventTypeFilter: {
					deprecated: true,
					items: {
						type: 'string',
					},
					type: 'array',
				},
				fullText: {
					type: 'string',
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
				startTime: {
					type: 'string',
				},
				timeZone: {
					type: 'string',
				},
			},
			type: 'object',
		},
		output: {
			$defs: {
				Attachment: {
					properties: {
						fileUrl: {
							type: 'string',
						},
						title: {
							type: 'string',
						},
					},
					type: 'object',
				},
				Attendee: {
					properties: {
						additionalGuests: {
							format: 'int32',
							type: 'integer',
						},
						comment: {
							readOnly: true,
							type: 'string',
						},
						displayName: {
							type: 'string',
						},
						email: {
							type: 'string',
						},
						id: {
							readOnly: true,
							type: 'string',
						},
						optionalAttendee: {
							type: 'boolean',
						},
						organizer: {
							readOnly: true,
							type: 'boolean',
						},
						resource: {
							type: 'boolean',
						},
						responseStatus: {
							type: 'string',
						},
						self: {
							readOnly: true,
							type: 'boolean',
						},
					},
					type: 'object',
				},
				Code: {
					properties: {
						codeType: {
							enum: [
								'CODE_TYPE_UNSPECIFIED',
								'ACCESS_CODE',
								'PASSCODE',
								'PASSWORD',
								'MEETING_CODE',
								'PIN',
							],
							type: 'string',
						},
						value: {
							type: 'string',
						},
					},
					type: 'object',
				},
				DateOrDateTime: {
					properties: {
						date: {
							type: 'string',
						},
						dateTime: {
							type: 'string',
						},
						timeZone: {
							type: 'string',
						},
					},
					type: 'object',
				},
				EntryPoint: {
					properties: {
						codes: {
							items: {
								$ref: '#/$defs/Code',
							},
							type: 'array',
						},
						uri: {
							type: 'string',
						},
					},
					type: 'object',
				},
				Event: {
					properties: {
						attachments: {
							items: {
								$ref: '#/$defs/Attachment',
							},
							type: 'array',
						},
						attendees: {
							items: {
								$ref: '#/$defs/Attendee',
							},
							type: 'array',
						},
						availability: {
							enum: [
								'AVAILABILITY_UNSPECIFIED',
								'AVAILABILITY_BUSY',
								'AVAILABILITY_FREE',
							],
							type: 'string',
						},
						colorId: {
							type: 'string',
						},
						conferenceData: {
							$ref: '#/$defs/EventConferenceData',
						},
						conferenceUrl: {
							deprecated: true,
							type: 'string',
						},
						created: {
							readOnly: true,
							type: 'string',
						},
						creator: {
							$ref: '#/$defs/Principal',
							readOnly: true,
						},
						description: {
							type: 'string',
						},
						end: {
							$ref: '#/$defs/DateOrDateTime',
						},
						eventType: {
							enum: [
								'EVENT_TYPE_UNSPECIFIED',
								'DEFAULT',
								'OUT_OF_OFFICE',
								'FOCUS_TIME',
								'WORKING_LOCATION',
								'BIRTHDAY',
								'FROM_GMAIL',
							],
							type: 'string',
						},
						focusTimeProperties: {
							$ref: '#/$defs/FocusTimeProperties',
						},
						guestPermissions: {
							$ref: '#/$defs/GuestPermissions',
						},
						htmlLink: {
							readOnly: true,
							type: 'string',
						},
						id: {
							type: 'string',
						},
						label: {
							$ref: '#/$defs/Label',
							readOnly: true,
						},
						location: {
							type: 'string',
						},
						organizer: {
							$ref: '#/$defs/Principal',
							readOnly: true,
						},
						originalStartTime: {
							$ref: '#/$defs/DateOrDateTime',
						},
						outOfOfficeProperties: {
							$ref: '#/$defs/OutOfOfficeProperties',
						},
						overrideReminders: {
							items: {
								$ref: '#/$defs/Reminder',
							},
							type: 'array',
						},
						recurrence: {
							items: {
								type: 'string',
							},
							type: 'array',
						},
						recurringEventId: {
							type: 'string',
						},
						start: {
							$ref: '#/$defs/DateOrDateTime',
						},
						status: {
							type: 'string',
						},
						summary: {
							type: 'string',
						},
						taskId: {
							readOnly: true,
							type: 'string',
						},
						transparency: {
							deprecated: true,
							type: 'string',
						},
						updated: {
							readOnly: true,
							type: 'string',
						},
						useDefaultReminders: {
							type: 'boolean',
						},
						visibility: {
							type: 'string',
						},
						workingLocationProperties: {
							$ref: '#/$defs/WorkingLocationProperties',
						},
					},
					type: 'object',
				},
				EventConferenceData: {
					properties: {
						joiningNotesText: {
							type: 'string',
						},
						moreDetailsEntryPoint: {
							$ref: '#/$defs/EntryPoint',
						},
						phoneEntryPoints: {
							items: {
								$ref: '#/$defs/PhoneEntryPoint',
							},
							type: 'array',
						},
						sipEntryPoint: {
							$ref: '#/$defs/EntryPoint',
						},
						solutionName: {
							type: 'string',
						},
						videoEntryPoint: {
							$ref: '#/$defs/EntryPoint',
						},
					},
					type: 'object',
				},
				FocusTimeProperties: {
					properties: {
						autoDeclineMode: {
							enum: [
								'AUTO_DECLINE_MODE_UNSPECIFIED',
								'DECLINE_NONE',
								'DECLINE_ALL_CONFLICTING_INVITATIONS',
								'DECLINE_ONLY_NEW_CONFLICTING_INVITATIONS',
							],
							type: 'string',
						},
						chatStatus: {
							enum: ['CHAT_STATUS_UNSPECIFIED', 'AVAILABLE', 'DO_NOT_DISTURB'],
							type: 'string',
						},
						declineMessage: {
							type: 'string',
						},
					},
					type: 'object',
				},
				GuestPermissions: {
					properties: {
						guestsCanInviteOthers: {
							type: 'boolean',
						},
						guestsCanModify: {
							type: 'boolean',
						},
						guestsCanSeeGuests: {
							type: 'boolean',
						},
					},
					type: 'object',
				},
				Label: {
					properties: {
						backgroundColor: {
							type: 'string',
						},
						displayName: {
							type: 'string',
						},
						id: {
							readOnly: true,
							type: 'string',
						},
					},
					type: 'object',
				},
				OfficeLocationDetails: {
					properties: {
						buildingId: {
							type: 'string',
						},
						deskId: {
							type: 'string',
						},
						floorId: {
							type: 'string',
						},
						floorSectionId: {
							type: 'string',
						},
						label: {
							type: 'string',
						},
					},
					type: 'object',
				},
				OutOfOfficeProperties: {
					properties: {
						autoDeclineMode: {
							enum: [
								'AUTO_DECLINE_MODE_UNSPECIFIED',
								'DECLINE_NONE',
								'DECLINE_ALL_CONFLICTING_INVITATIONS',
								'DECLINE_ONLY_NEW_CONFLICTING_INVITATIONS',
							],
							type: 'string',
						},
						declineMessage: {
							type: 'string',
						},
					},
					type: 'object',
				},
				PhoneEntryPoint: {
					properties: {
						codes: {
							items: {
								$ref: '#/$defs/Code',
							},
							type: 'array',
						},
						isTollNumber: {
							type: 'boolean',
						},
						phoneNumber: {
							type: 'string',
						},
						regionCode: {
							type: 'string',
						},
					},
					type: 'object',
				},
				Principal: {
					properties: {
						displayName: {
							type: 'string',
						},
						email: {
							type: 'string',
						},
						self: {
							readOnly: true,
							type: 'boolean',
						},
					},
					type: 'object',
				},
				Reminder: {
					properties: {
						method: {
							type: 'string',
						},
						minutes: {
							format: 'int32',
							type: 'integer',
						},
					},
					type: 'object',
				},
				WorkingLocationProperties: {
					properties: {
						customLocationLabel: {
							type: 'string',
						},
						officeLocation: {
							$ref: '#/$defs/OfficeLocationDetails',
						},
						timeZone: {
							readOnly: true,
							type: 'string',
						},
						type: {
							enum: [
								'WORKING_LOCATION_TYPE_UNSPECIFIED',
								'HOME_OFFICE',
								'CUSTOM_LOCATION',
								'OFFICE_LOCATION',
							],
							type: 'string',
						},
					},
					type: 'object',
				},
			},
			properties: {
				accessRole: {
					readOnly: true,
					type: 'string',
				},
				defaultReminders: {
					items: {
						$ref: '#/$defs/Reminder',
					},
					type: 'array',
				},
				description: {
					type: 'string',
				},
				events: {
					items: {
						$ref: '#/$defs/Event',
					},
					type: 'array',
				},
				nextPageToken: {
					type: 'string',
				},
				summary: {
					type: 'string',
				},
				timeZone: {
					type: 'string',
				},
				updated: {
					type: 'string',
				},
			},
			type: 'object',
		},
	},
	get_event: {
		input: {
			properties: {
				calendarId: {
					type: 'string',
				},
				eventId: {
					type: 'string',
				},
			},
			required: ['eventId'],
			type: 'object',
		},
		output: {
			$defs: {
				Attachment: {
					properties: {
						fileUrl: {
							type: 'string',
						},
						title: {
							type: 'string',
						},
					},
					type: 'object',
				},
				Attendee: {
					properties: {
						additionalGuests: {
							format: 'int32',
							type: 'integer',
						},
						comment: {
							readOnly: true,
							type: 'string',
						},
						displayName: {
							type: 'string',
						},
						email: {
							type: 'string',
						},
						id: {
							readOnly: true,
							type: 'string',
						},
						optionalAttendee: {
							type: 'boolean',
						},
						organizer: {
							readOnly: true,
							type: 'boolean',
						},
						resource: {
							type: 'boolean',
						},
						responseStatus: {
							type: 'string',
						},
						self: {
							readOnly: true,
							type: 'boolean',
						},
					},
					type: 'object',
				},
				Code: {
					properties: {
						codeType: {
							enum: [
								'CODE_TYPE_UNSPECIFIED',
								'ACCESS_CODE',
								'PASSCODE',
								'PASSWORD',
								'MEETING_CODE',
								'PIN',
							],
							type: 'string',
						},
						value: {
							type: 'string',
						},
					},
					type: 'object',
				},
				DateOrDateTime: {
					properties: {
						date: {
							type: 'string',
						},
						dateTime: {
							type: 'string',
						},
						timeZone: {
							type: 'string',
						},
					},
					type: 'object',
				},
				EntryPoint: {
					properties: {
						codes: {
							items: {
								$ref: '#/$defs/Code',
							},
							type: 'array',
						},
						uri: {
							type: 'string',
						},
					},
					type: 'object',
				},
				EventConferenceData: {
					properties: {
						joiningNotesText: {
							type: 'string',
						},
						moreDetailsEntryPoint: {
							$ref: '#/$defs/EntryPoint',
						},
						phoneEntryPoints: {
							items: {
								$ref: '#/$defs/PhoneEntryPoint',
							},
							type: 'array',
						},
						sipEntryPoint: {
							$ref: '#/$defs/EntryPoint',
						},
						solutionName: {
							type: 'string',
						},
						videoEntryPoint: {
							$ref: '#/$defs/EntryPoint',
						},
					},
					type: 'object',
				},
				FocusTimeProperties: {
					properties: {
						autoDeclineMode: {
							enum: [
								'AUTO_DECLINE_MODE_UNSPECIFIED',
								'DECLINE_NONE',
								'DECLINE_ALL_CONFLICTING_INVITATIONS',
								'DECLINE_ONLY_NEW_CONFLICTING_INVITATIONS',
							],
							type: 'string',
						},
						chatStatus: {
							enum: ['CHAT_STATUS_UNSPECIFIED', 'AVAILABLE', 'DO_NOT_DISTURB'],
							type: 'string',
						},
						declineMessage: {
							type: 'string',
						},
					},
					type: 'object',
				},
				GuestPermissions: {
					properties: {
						guestsCanInviteOthers: {
							type: 'boolean',
						},
						guestsCanModify: {
							type: 'boolean',
						},
						guestsCanSeeGuests: {
							type: 'boolean',
						},
					},
					type: 'object',
				},
				Label: {
					properties: {
						backgroundColor: {
							type: 'string',
						},
						displayName: {
							type: 'string',
						},
						id: {
							readOnly: true,
							type: 'string',
						},
					},
					type: 'object',
				},
				OfficeLocationDetails: {
					properties: {
						buildingId: {
							type: 'string',
						},
						deskId: {
							type: 'string',
						},
						floorId: {
							type: 'string',
						},
						floorSectionId: {
							type: 'string',
						},
						label: {
							type: 'string',
						},
					},
					type: 'object',
				},
				OutOfOfficeProperties: {
					properties: {
						autoDeclineMode: {
							enum: [
								'AUTO_DECLINE_MODE_UNSPECIFIED',
								'DECLINE_NONE',
								'DECLINE_ALL_CONFLICTING_INVITATIONS',
								'DECLINE_ONLY_NEW_CONFLICTING_INVITATIONS',
							],
							type: 'string',
						},
						declineMessage: {
							type: 'string',
						},
					},
					type: 'object',
				},
				PhoneEntryPoint: {
					properties: {
						codes: {
							items: {
								$ref: '#/$defs/Code',
							},
							type: 'array',
						},
						isTollNumber: {
							type: 'boolean',
						},
						phoneNumber: {
							type: 'string',
						},
						regionCode: {
							type: 'string',
						},
					},
					type: 'object',
				},
				Principal: {
					properties: {
						displayName: {
							type: 'string',
						},
						email: {
							type: 'string',
						},
						self: {
							readOnly: true,
							type: 'boolean',
						},
					},
					type: 'object',
				},
				Reminder: {
					properties: {
						method: {
							type: 'string',
						},
						minutes: {
							format: 'int32',
							type: 'integer',
						},
					},
					type: 'object',
				},
				WorkingLocationProperties: {
					properties: {
						customLocationLabel: {
							type: 'string',
						},
						officeLocation: {
							$ref: '#/$defs/OfficeLocationDetails',
						},
						timeZone: {
							readOnly: true,
							type: 'string',
						},
						type: {
							enum: [
								'WORKING_LOCATION_TYPE_UNSPECIFIED',
								'HOME_OFFICE',
								'CUSTOM_LOCATION',
								'OFFICE_LOCATION',
							],
							type: 'string',
						},
					},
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
				attendees: {
					items: {
						$ref: '#/$defs/Attendee',
					},
					type: 'array',
				},
				availability: {
					enum: [
						'AVAILABILITY_UNSPECIFIED',
						'AVAILABILITY_BUSY',
						'AVAILABILITY_FREE',
					],
					type: 'string',
				},
				colorId: {
					type: 'string',
				},
				conferenceData: {
					$ref: '#/$defs/EventConferenceData',
				},
				conferenceUrl: {
					deprecated: true,
					type: 'string',
				},
				created: {
					readOnly: true,
					type: 'string',
				},
				creator: {
					$ref: '#/$defs/Principal',
					readOnly: true,
				},
				description: {
					type: 'string',
				},
				end: {
					$ref: '#/$defs/DateOrDateTime',
				},
				eventType: {
					enum: [
						'EVENT_TYPE_UNSPECIFIED',
						'DEFAULT',
						'OUT_OF_OFFICE',
						'FOCUS_TIME',
						'WORKING_LOCATION',
						'BIRTHDAY',
						'FROM_GMAIL',
					],
					type: 'string',
				},
				focusTimeProperties: {
					$ref: '#/$defs/FocusTimeProperties',
				},
				guestPermissions: {
					$ref: '#/$defs/GuestPermissions',
				},
				htmlLink: {
					readOnly: true,
					type: 'string',
				},
				id: {
					type: 'string',
				},
				label: {
					$ref: '#/$defs/Label',
					readOnly: true,
				},
				location: {
					type: 'string',
				},
				organizer: {
					$ref: '#/$defs/Principal',
					readOnly: true,
				},
				originalStartTime: {
					$ref: '#/$defs/DateOrDateTime',
				},
				outOfOfficeProperties: {
					$ref: '#/$defs/OutOfOfficeProperties',
				},
				overrideReminders: {
					items: {
						$ref: '#/$defs/Reminder',
					},
					type: 'array',
				},
				recurrence: {
					items: {
						type: 'string',
					},
					type: 'array',
				},
				recurringEventId: {
					type: 'string',
				},
				start: {
					$ref: '#/$defs/DateOrDateTime',
				},
				status: {
					type: 'string',
				},
				summary: {
					type: 'string',
				},
				taskId: {
					readOnly: true,
					type: 'string',
				},
				transparency: {
					deprecated: true,
					type: 'string',
				},
				updated: {
					readOnly: true,
					type: 'string',
				},
				useDefaultReminders: {
					type: 'boolean',
				},
				visibility: {
					type: 'string',
				},
				workingLocationProperties: {
					$ref: '#/$defs/WorkingLocationProperties',
				},
			},
			type: 'object',
		},
	},
	create_event: {
		input: {
			$defs: {
				Attachment: {
					properties: {
						fileUrl: {
							type: 'string',
						},
						title: {
							type: 'string',
						},
					},
					required: ['fileUrl'],
					type: 'object',
				},
				Attendee: {
					properties: {
						additionalGuests: {
							format: 'int32',
							type: 'integer',
						},
						comment: {
							readOnly: true,
							type: 'string',
						},
						displayName: {
							type: 'string',
						},
						email: {
							type: 'string',
						},
						id: {
							readOnly: true,
							type: 'string',
						},
						optionalAttendee: {
							type: 'boolean',
						},
						organizer: {
							readOnly: true,
							type: 'boolean',
						},
						resource: {
							type: 'boolean',
						},
						responseStatus: {
							type: 'string',
						},
						self: {
							readOnly: true,
							type: 'boolean',
						},
					},
					required: ['email'],
					type: 'object',
				},
				GuestPermissions: {
					properties: {
						guestsCanInviteOthers: {
							type: 'boolean',
						},
						guestsCanModify: {
							type: 'boolean',
						},
						guestsCanSeeGuests: {
							type: 'boolean',
						},
					},
					type: 'object',
				},
				OfficeLocationDetails: {
					properties: {
						buildingId: {
							type: 'string',
						},
						deskId: {
							type: 'string',
						},
						floorId: {
							type: 'string',
						},
						floorSectionId: {
							type: 'string',
						},
						label: {
							type: 'string',
						},
					},
					type: 'object',
				},
				Reminder: {
					properties: {
						method: {
							type: 'string',
						},
						minutes: {
							format: 'int32',
							type: 'integer',
						},
					},
					required: ['method', 'minutes'],
					type: 'object',
				},
				WorkingLocationProperties: {
					properties: {
						customLocationLabel: {
							type: 'string',
						},
						officeLocation: {
							$ref: '#/$defs/OfficeLocationDetails',
						},
						timeZone: {
							readOnly: true,
							type: 'string',
						},
						type: {
							enum: [
								'WORKING_LOCATION_TYPE_UNSPECIFIED',
								'HOME_OFFICE',
								'CUSTOM_LOCATION',
								'OFFICE_LOCATION',
							],
							type: 'string',
						},
					},
					type: 'object',
				},
			},
			properties: {
				addGoogleMeetUrl: {
					type: 'boolean',
				},
				allDay: {
					type: 'boolean',
				},
				attachments: {
					items: {
						$ref: '#/$defs/Attachment',
					},
					type: 'array',
				},
				attendeeEmails: {
					deprecated: true,
					items: {
						type: 'string',
					},
					type: 'array',
				},
				attendees: {
					items: {
						$ref: '#/$defs/Attendee',
					},
					type: 'array',
				},
				availability: {
					enum: [
						'AVAILABILITY_UNSPECIFIED',
						'AVAILABILITY_BUSY',
						'AVAILABILITY_FREE',
					],
					type: 'string',
				},
				calendarId: {
					type: 'string',
				},
				colorId: {
					type: 'string',
				},
				description: {
					type: 'string',
				},
				endTime: {
					type: 'string',
				},
				eventType: {
					enum: [
						'EVENT_TYPE_UNSPECIFIED',
						'DEFAULT',
						'OUT_OF_OFFICE',
						'FOCUS_TIME',
						'WORKING_LOCATION',
						'BIRTHDAY',
						'FROM_GMAIL',
					],
					type: 'string',
				},
				googleMeetUrl: {
					type: 'string',
				},
				guestPermissions: {
					$ref: '#/$defs/GuestPermissions',
				},
				location: {
					type: 'string',
				},
				notificationLevel: {
					enum: [
						'NOTIFICATION_LEVEL_UNSPECIFIED',
						'NONE',
						'EXTERNAL_ONLY',
						'ALL',
					],
					type: 'string',
				},
				overrideReminders: {
					items: {
						$ref: '#/$defs/Reminder',
					},
					type: 'array',
				},
				recurrenceData: {
					items: {
						type: 'string',
					},
					type: 'array',
				},
				startTime: {
					type: 'string',
				},
				summary: {
					type: 'string',
				},
				timeZone: {
					type: 'string',
				},
				useDefaultReminders: {
					type: 'boolean',
				},
				visibility: {
					type: 'string',
				},
				workingLocationProperties: {
					$ref: '#/$defs/WorkingLocationProperties',
				},
			},
			required: ['summary', 'startTime', 'endTime'],
			type: 'object',
		},
		output: {
			$defs: {
				Attachment: {
					properties: {
						fileUrl: {
							type: 'string',
						},
						title: {
							type: 'string',
						},
					},
					type: 'object',
				},
				Attendee: {
					properties: {
						additionalGuests: {
							format: 'int32',
							type: 'integer',
						},
						comment: {
							readOnly: true,
							type: 'string',
						},
						displayName: {
							type: 'string',
						},
						email: {
							type: 'string',
						},
						id: {
							readOnly: true,
							type: 'string',
						},
						optionalAttendee: {
							type: 'boolean',
						},
						organizer: {
							readOnly: true,
							type: 'boolean',
						},
						resource: {
							type: 'boolean',
						},
						responseStatus: {
							type: 'string',
						},
						self: {
							readOnly: true,
							type: 'boolean',
						},
					},
					type: 'object',
				},
				Code: {
					properties: {
						codeType: {
							enum: [
								'CODE_TYPE_UNSPECIFIED',
								'ACCESS_CODE',
								'PASSCODE',
								'PASSWORD',
								'MEETING_CODE',
								'PIN',
							],
							type: 'string',
						},
						value: {
							type: 'string',
						},
					},
					type: 'object',
				},
				DateOrDateTime: {
					properties: {
						date: {
							type: 'string',
						},
						dateTime: {
							type: 'string',
						},
						timeZone: {
							type: 'string',
						},
					},
					type: 'object',
				},
				EntryPoint: {
					properties: {
						codes: {
							items: {
								$ref: '#/$defs/Code',
							},
							type: 'array',
						},
						uri: {
							type: 'string',
						},
					},
					type: 'object',
				},
				EventConferenceData: {
					properties: {
						joiningNotesText: {
							type: 'string',
						},
						moreDetailsEntryPoint: {
							$ref: '#/$defs/EntryPoint',
						},
						phoneEntryPoints: {
							items: {
								$ref: '#/$defs/PhoneEntryPoint',
							},
							type: 'array',
						},
						sipEntryPoint: {
							$ref: '#/$defs/EntryPoint',
						},
						solutionName: {
							type: 'string',
						},
						videoEntryPoint: {
							$ref: '#/$defs/EntryPoint',
						},
					},
					type: 'object',
				},
				FocusTimeProperties: {
					properties: {
						autoDeclineMode: {
							enum: [
								'AUTO_DECLINE_MODE_UNSPECIFIED',
								'DECLINE_NONE',
								'DECLINE_ALL_CONFLICTING_INVITATIONS',
								'DECLINE_ONLY_NEW_CONFLICTING_INVITATIONS',
							],
							type: 'string',
						},
						chatStatus: {
							enum: ['CHAT_STATUS_UNSPECIFIED', 'AVAILABLE', 'DO_NOT_DISTURB'],
							type: 'string',
						},
						declineMessage: {
							type: 'string',
						},
					},
					type: 'object',
				},
				GuestPermissions: {
					properties: {
						guestsCanInviteOthers: {
							type: 'boolean',
						},
						guestsCanModify: {
							type: 'boolean',
						},
						guestsCanSeeGuests: {
							type: 'boolean',
						},
					},
					type: 'object',
				},
				Label: {
					properties: {
						backgroundColor: {
							type: 'string',
						},
						displayName: {
							type: 'string',
						},
						id: {
							readOnly: true,
							type: 'string',
						},
					},
					type: 'object',
				},
				OfficeLocationDetails: {
					properties: {
						buildingId: {
							type: 'string',
						},
						deskId: {
							type: 'string',
						},
						floorId: {
							type: 'string',
						},
						floorSectionId: {
							type: 'string',
						},
						label: {
							type: 'string',
						},
					},
					type: 'object',
				},
				OutOfOfficeProperties: {
					properties: {
						autoDeclineMode: {
							enum: [
								'AUTO_DECLINE_MODE_UNSPECIFIED',
								'DECLINE_NONE',
								'DECLINE_ALL_CONFLICTING_INVITATIONS',
								'DECLINE_ONLY_NEW_CONFLICTING_INVITATIONS',
							],
							type: 'string',
						},
						declineMessage: {
							type: 'string',
						},
					},
					type: 'object',
				},
				PhoneEntryPoint: {
					properties: {
						codes: {
							items: {
								$ref: '#/$defs/Code',
							},
							type: 'array',
						},
						isTollNumber: {
							type: 'boolean',
						},
						phoneNumber: {
							type: 'string',
						},
						regionCode: {
							type: 'string',
						},
					},
					type: 'object',
				},
				Principal: {
					properties: {
						displayName: {
							type: 'string',
						},
						email: {
							type: 'string',
						},
						self: {
							readOnly: true,
							type: 'boolean',
						},
					},
					type: 'object',
				},
				Reminder: {
					properties: {
						method: {
							type: 'string',
						},
						minutes: {
							format: 'int32',
							type: 'integer',
						},
					},
					type: 'object',
				},
				WorkingLocationProperties: {
					properties: {
						customLocationLabel: {
							type: 'string',
						},
						officeLocation: {
							$ref: '#/$defs/OfficeLocationDetails',
						},
						timeZone: {
							readOnly: true,
							type: 'string',
						},
						type: {
							enum: [
								'WORKING_LOCATION_TYPE_UNSPECIFIED',
								'HOME_OFFICE',
								'CUSTOM_LOCATION',
								'OFFICE_LOCATION',
							],
							type: 'string',
						},
					},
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
				attendees: {
					items: {
						$ref: '#/$defs/Attendee',
					},
					type: 'array',
				},
				availability: {
					enum: [
						'AVAILABILITY_UNSPECIFIED',
						'AVAILABILITY_BUSY',
						'AVAILABILITY_FREE',
					],
					type: 'string',
				},
				colorId: {
					type: 'string',
				},
				conferenceData: {
					$ref: '#/$defs/EventConferenceData',
				},
				conferenceUrl: {
					deprecated: true,
					type: 'string',
				},
				created: {
					readOnly: true,
					type: 'string',
				},
				creator: {
					$ref: '#/$defs/Principal',
					readOnly: true,
				},
				description: {
					type: 'string',
				},
				end: {
					$ref: '#/$defs/DateOrDateTime',
				},
				eventType: {
					enum: [
						'EVENT_TYPE_UNSPECIFIED',
						'DEFAULT',
						'OUT_OF_OFFICE',
						'FOCUS_TIME',
						'WORKING_LOCATION',
						'BIRTHDAY',
						'FROM_GMAIL',
					],
					type: 'string',
				},
				focusTimeProperties: {
					$ref: '#/$defs/FocusTimeProperties',
				},
				guestPermissions: {
					$ref: '#/$defs/GuestPermissions',
				},
				htmlLink: {
					readOnly: true,
					type: 'string',
				},
				id: {
					type: 'string',
				},
				label: {
					$ref: '#/$defs/Label',
					readOnly: true,
				},
				location: {
					type: 'string',
				},
				organizer: {
					$ref: '#/$defs/Principal',
					readOnly: true,
				},
				originalStartTime: {
					$ref: '#/$defs/DateOrDateTime',
				},
				outOfOfficeProperties: {
					$ref: '#/$defs/OutOfOfficeProperties',
				},
				overrideReminders: {
					items: {
						$ref: '#/$defs/Reminder',
					},
					type: 'array',
				},
				recurrence: {
					items: {
						type: 'string',
					},
					type: 'array',
				},
				recurringEventId: {
					type: 'string',
				},
				start: {
					$ref: '#/$defs/DateOrDateTime',
				},
				status: {
					type: 'string',
				},
				summary: {
					type: 'string',
				},
				taskId: {
					readOnly: true,
					type: 'string',
				},
				transparency: {
					deprecated: true,
					type: 'string',
				},
				updated: {
					readOnly: true,
					type: 'string',
				},
				useDefaultReminders: {
					type: 'boolean',
				},
				visibility: {
					type: 'string',
				},
				workingLocationProperties: {
					$ref: '#/$defs/WorkingLocationProperties',
				},
			},
			type: 'object',
		},
	},
	update_event: {
		input: {
			$defs: {
				Attachment: {
					properties: {
						fileUrl: {
							type: 'string',
						},
						title: {
							type: 'string',
						},
					},
					required: ['fileUrl'],
					type: 'object',
				},
				Attendee: {
					properties: {
						additionalGuests: {
							format: 'int32',
							type: 'integer',
						},
						comment: {
							readOnly: true,
							type: 'string',
						},
						displayName: {
							type: 'string',
						},
						email: {
							type: 'string',
						},
						id: {
							readOnly: true,
							type: 'string',
						},
						optionalAttendee: {
							type: 'boolean',
						},
						organizer: {
							readOnly: true,
							type: 'boolean',
						},
						resource: {
							type: 'boolean',
						},
						responseStatus: {
							type: 'string',
						},
						self: {
							readOnly: true,
							type: 'boolean',
						},
					},
					required: ['email'],
					type: 'object',
				},
				GuestPermissions: {
					properties: {
						guestsCanInviteOthers: {
							type: 'boolean',
						},
						guestsCanModify: {
							type: 'boolean',
						},
						guestsCanSeeGuests: {
							type: 'boolean',
						},
					},
					type: 'object',
				},
				Reminder: {
					properties: {
						method: {
							type: 'string',
						},
						minutes: {
							format: 'int32',
							type: 'integer',
						},
					},
					required: ['method', 'minutes'],
					type: 'object',
				},
			},
			properties: {
				addGoogleMeetUrl: {
					type: 'boolean',
				},
				addedAttachments: {
					items: {
						$ref: '#/$defs/Attachment',
					},
					type: 'array',
				},
				addedAttendeeEmails: {
					deprecated: true,
					items: {
						type: 'string',
					},
					type: 'array',
				},
				addedAttendees: {
					items: {
						$ref: '#/$defs/Attendee',
					},
					type: 'array',
				},
				allDay: {
					type: 'boolean',
				},
				availability: {
					enum: [
						'AVAILABILITY_UNSPECIFIED',
						'AVAILABILITY_BUSY',
						'AVAILABILITY_FREE',
					],
					type: 'string',
				},
				calendarId: {
					type: 'string',
				},
				colorId: {
					type: 'string',
				},
				description: {
					type: 'string',
				},
				endTime: {
					type: 'string',
				},
				eventId: {
					type: 'string',
				},
				googleMeetUrl: {
					type: 'string',
				},
				guestPermissions: {
					$ref: '#/$defs/GuestPermissions',
				},
				location: {
					type: 'string',
				},
				notificationLevel: {
					enum: [
						'NOTIFICATION_LEVEL_UNSPECIFIED',
						'NONE',
						'EXTERNAL_ONLY',
						'ALL',
					],
					type: 'string',
				},
				overrideReminders: {
					items: {
						$ref: '#/$defs/Reminder',
					},
					type: 'array',
				},
				removedAttachmentFileUrls: {
					items: {
						type: 'string',
					},
					type: 'array',
				},
				removedAttendeeEmails: {
					items: {
						type: 'string',
					},
					type: 'array',
				},
				startTime: {
					type: 'string',
				},
				summary: {
					type: 'string',
				},
				timeZone: {
					type: 'string',
				},
				useDefaultReminders: {
					type: 'boolean',
				},
				visibility: {
					type: 'string',
				},
			},
			required: ['eventId'],
			type: 'object',
		},
		output: {
			$defs: {
				Attachment: {
					properties: {
						fileUrl: {
							type: 'string',
						},
						title: {
							type: 'string',
						},
					},
					type: 'object',
				},
				Attendee: {
					properties: {
						additionalGuests: {
							format: 'int32',
							type: 'integer',
						},
						comment: {
							readOnly: true,
							type: 'string',
						},
						displayName: {
							type: 'string',
						},
						email: {
							type: 'string',
						},
						id: {
							readOnly: true,
							type: 'string',
						},
						optionalAttendee: {
							type: 'boolean',
						},
						organizer: {
							readOnly: true,
							type: 'boolean',
						},
						resource: {
							type: 'boolean',
						},
						responseStatus: {
							type: 'string',
						},
						self: {
							readOnly: true,
							type: 'boolean',
						},
					},
					type: 'object',
				},
				Code: {
					properties: {
						codeType: {
							enum: [
								'CODE_TYPE_UNSPECIFIED',
								'ACCESS_CODE',
								'PASSCODE',
								'PASSWORD',
								'MEETING_CODE',
								'PIN',
							],
							type: 'string',
						},
						value: {
							type: 'string',
						},
					},
					type: 'object',
				},
				DateOrDateTime: {
					properties: {
						date: {
							type: 'string',
						},
						dateTime: {
							type: 'string',
						},
						timeZone: {
							type: 'string',
						},
					},
					type: 'object',
				},
				EntryPoint: {
					properties: {
						codes: {
							items: {
								$ref: '#/$defs/Code',
							},
							type: 'array',
						},
						uri: {
							type: 'string',
						},
					},
					type: 'object',
				},
				EventConferenceData: {
					properties: {
						joiningNotesText: {
							type: 'string',
						},
						moreDetailsEntryPoint: {
							$ref: '#/$defs/EntryPoint',
						},
						phoneEntryPoints: {
							items: {
								$ref: '#/$defs/PhoneEntryPoint',
							},
							type: 'array',
						},
						sipEntryPoint: {
							$ref: '#/$defs/EntryPoint',
						},
						solutionName: {
							type: 'string',
						},
						videoEntryPoint: {
							$ref: '#/$defs/EntryPoint',
						},
					},
					type: 'object',
				},
				FocusTimeProperties: {
					properties: {
						autoDeclineMode: {
							enum: [
								'AUTO_DECLINE_MODE_UNSPECIFIED',
								'DECLINE_NONE',
								'DECLINE_ALL_CONFLICTING_INVITATIONS',
								'DECLINE_ONLY_NEW_CONFLICTING_INVITATIONS',
							],
							type: 'string',
						},
						chatStatus: {
							enum: ['CHAT_STATUS_UNSPECIFIED', 'AVAILABLE', 'DO_NOT_DISTURB'],
							type: 'string',
						},
						declineMessage: {
							type: 'string',
						},
					},
					type: 'object',
				},
				GuestPermissions: {
					properties: {
						guestsCanInviteOthers: {
							type: 'boolean',
						},
						guestsCanModify: {
							type: 'boolean',
						},
						guestsCanSeeGuests: {
							type: 'boolean',
						},
					},
					type: 'object',
				},
				Label: {
					properties: {
						backgroundColor: {
							type: 'string',
						},
						displayName: {
							type: 'string',
						},
						id: {
							readOnly: true,
							type: 'string',
						},
					},
					type: 'object',
				},
				OfficeLocationDetails: {
					properties: {
						buildingId: {
							type: 'string',
						},
						deskId: {
							type: 'string',
						},
						floorId: {
							type: 'string',
						},
						floorSectionId: {
							type: 'string',
						},
						label: {
							type: 'string',
						},
					},
					type: 'object',
				},
				OutOfOfficeProperties: {
					properties: {
						autoDeclineMode: {
							enum: [
								'AUTO_DECLINE_MODE_UNSPECIFIED',
								'DECLINE_NONE',
								'DECLINE_ALL_CONFLICTING_INVITATIONS',
								'DECLINE_ONLY_NEW_CONFLICTING_INVITATIONS',
							],
							type: 'string',
						},
						declineMessage: {
							type: 'string',
						},
					},
					type: 'object',
				},
				PhoneEntryPoint: {
					properties: {
						codes: {
							items: {
								$ref: '#/$defs/Code',
							},
							type: 'array',
						},
						isTollNumber: {
							type: 'boolean',
						},
						phoneNumber: {
							type: 'string',
						},
						regionCode: {
							type: 'string',
						},
					},
					type: 'object',
				},
				Principal: {
					properties: {
						displayName: {
							type: 'string',
						},
						email: {
							type: 'string',
						},
						self: {
							readOnly: true,
							type: 'boolean',
						},
					},
					type: 'object',
				},
				Reminder: {
					properties: {
						method: {
							type: 'string',
						},
						minutes: {
							format: 'int32',
							type: 'integer',
						},
					},
					type: 'object',
				},
				WorkingLocationProperties: {
					properties: {
						customLocationLabel: {
							type: 'string',
						},
						officeLocation: {
							$ref: '#/$defs/OfficeLocationDetails',
						},
						timeZone: {
							readOnly: true,
							type: 'string',
						},
						type: {
							enum: [
								'WORKING_LOCATION_TYPE_UNSPECIFIED',
								'HOME_OFFICE',
								'CUSTOM_LOCATION',
								'OFFICE_LOCATION',
							],
							type: 'string',
						},
					},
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
				attendees: {
					items: {
						$ref: '#/$defs/Attendee',
					},
					type: 'array',
				},
				availability: {
					enum: [
						'AVAILABILITY_UNSPECIFIED',
						'AVAILABILITY_BUSY',
						'AVAILABILITY_FREE',
					],
					type: 'string',
				},
				colorId: {
					type: 'string',
				},
				conferenceData: {
					$ref: '#/$defs/EventConferenceData',
				},
				conferenceUrl: {
					deprecated: true,
					type: 'string',
				},
				created: {
					readOnly: true,
					type: 'string',
				},
				creator: {
					$ref: '#/$defs/Principal',
					readOnly: true,
				},
				description: {
					type: 'string',
				},
				end: {
					$ref: '#/$defs/DateOrDateTime',
				},
				eventType: {
					enum: [
						'EVENT_TYPE_UNSPECIFIED',
						'DEFAULT',
						'OUT_OF_OFFICE',
						'FOCUS_TIME',
						'WORKING_LOCATION',
						'BIRTHDAY',
						'FROM_GMAIL',
					],
					type: 'string',
				},
				focusTimeProperties: {
					$ref: '#/$defs/FocusTimeProperties',
				},
				guestPermissions: {
					$ref: '#/$defs/GuestPermissions',
				},
				htmlLink: {
					readOnly: true,
					type: 'string',
				},
				id: {
					type: 'string',
				},
				label: {
					$ref: '#/$defs/Label',
					readOnly: true,
				},
				location: {
					type: 'string',
				},
				organizer: {
					$ref: '#/$defs/Principal',
					readOnly: true,
				},
				originalStartTime: {
					$ref: '#/$defs/DateOrDateTime',
				},
				outOfOfficeProperties: {
					$ref: '#/$defs/OutOfOfficeProperties',
				},
				overrideReminders: {
					items: {
						$ref: '#/$defs/Reminder',
					},
					type: 'array',
				},
				recurrence: {
					items: {
						type: 'string',
					},
					type: 'array',
				},
				recurringEventId: {
					type: 'string',
				},
				start: {
					$ref: '#/$defs/DateOrDateTime',
				},
				status: {
					type: 'string',
				},
				summary: {
					type: 'string',
				},
				taskId: {
					readOnly: true,
					type: 'string',
				},
				transparency: {
					deprecated: true,
					type: 'string',
				},
				updated: {
					readOnly: true,
					type: 'string',
				},
				useDefaultReminders: {
					type: 'boolean',
				},
				visibility: {
					type: 'string',
				},
				workingLocationProperties: {
					$ref: '#/$defs/WorkingLocationProperties',
				},
			},
			type: 'object',
		},
	},
	delete_event: {
		input: {
			properties: {
				calendarId: {
					type: 'string',
				},
				eventId: {
					type: 'string',
				},
				notificationLevel: {
					enum: [
						'NOTIFICATION_LEVEL_UNSPECIFIED',
						'NONE',
						'EXTERNAL_ONLY',
						'ALL',
					],
					type: 'string',
				},
			},
			required: ['eventId'],
			type: 'object',
		},
		output: {
			$defs: {
				Attachment: {
					properties: {
						fileUrl: {
							type: 'string',
						},
						title: {
							type: 'string',
						},
					},
					type: 'object',
				},
				Attendee: {
					properties: {
						additionalGuests: {
							format: 'int32',
							type: 'integer',
						},
						comment: {
							readOnly: true,
							type: 'string',
						},
						displayName: {
							type: 'string',
						},
						email: {
							type: 'string',
						},
						id: {
							readOnly: true,
							type: 'string',
						},
						optionalAttendee: {
							type: 'boolean',
						},
						organizer: {
							readOnly: true,
							type: 'boolean',
						},
						resource: {
							type: 'boolean',
						},
						responseStatus: {
							type: 'string',
						},
						self: {
							readOnly: true,
							type: 'boolean',
						},
					},
					type: 'object',
				},
				Code: {
					properties: {
						codeType: {
							enum: [
								'CODE_TYPE_UNSPECIFIED',
								'ACCESS_CODE',
								'PASSCODE',
								'PASSWORD',
								'MEETING_CODE',
								'PIN',
							],
							type: 'string',
						},
						value: {
							type: 'string',
						},
					},
					type: 'object',
				},
				DateOrDateTime: {
					properties: {
						date: {
							type: 'string',
						},
						dateTime: {
							type: 'string',
						},
						timeZone: {
							type: 'string',
						},
					},
					type: 'object',
				},
				EntryPoint: {
					properties: {
						codes: {
							items: {
								$ref: '#/$defs/Code',
							},
							type: 'array',
						},
						uri: {
							type: 'string',
						},
					},
					type: 'object',
				},
				EventConferenceData: {
					properties: {
						joiningNotesText: {
							type: 'string',
						},
						moreDetailsEntryPoint: {
							$ref: '#/$defs/EntryPoint',
						},
						phoneEntryPoints: {
							items: {
								$ref: '#/$defs/PhoneEntryPoint',
							},
							type: 'array',
						},
						sipEntryPoint: {
							$ref: '#/$defs/EntryPoint',
						},
						solutionName: {
							type: 'string',
						},
						videoEntryPoint: {
							$ref: '#/$defs/EntryPoint',
						},
					},
					type: 'object',
				},
				FocusTimeProperties: {
					properties: {
						autoDeclineMode: {
							enum: [
								'AUTO_DECLINE_MODE_UNSPECIFIED',
								'DECLINE_NONE',
								'DECLINE_ALL_CONFLICTING_INVITATIONS',
								'DECLINE_ONLY_NEW_CONFLICTING_INVITATIONS',
							],
							type: 'string',
						},
						chatStatus: {
							enum: ['CHAT_STATUS_UNSPECIFIED', 'AVAILABLE', 'DO_NOT_DISTURB'],
							type: 'string',
						},
						declineMessage: {
							type: 'string',
						},
					},
					type: 'object',
				},
				GuestPermissions: {
					properties: {
						guestsCanInviteOthers: {
							type: 'boolean',
						},
						guestsCanModify: {
							type: 'boolean',
						},
						guestsCanSeeGuests: {
							type: 'boolean',
						},
					},
					type: 'object',
				},
				Label: {
					properties: {
						backgroundColor: {
							type: 'string',
						},
						displayName: {
							type: 'string',
						},
						id: {
							readOnly: true,
							type: 'string',
						},
					},
					type: 'object',
				},
				OfficeLocationDetails: {
					properties: {
						buildingId: {
							type: 'string',
						},
						deskId: {
							type: 'string',
						},
						floorId: {
							type: 'string',
						},
						floorSectionId: {
							type: 'string',
						},
						label: {
							type: 'string',
						},
					},
					type: 'object',
				},
				OutOfOfficeProperties: {
					properties: {
						autoDeclineMode: {
							enum: [
								'AUTO_DECLINE_MODE_UNSPECIFIED',
								'DECLINE_NONE',
								'DECLINE_ALL_CONFLICTING_INVITATIONS',
								'DECLINE_ONLY_NEW_CONFLICTING_INVITATIONS',
							],
							type: 'string',
						},
						declineMessage: {
							type: 'string',
						},
					},
					type: 'object',
				},
				PhoneEntryPoint: {
					properties: {
						codes: {
							items: {
								$ref: '#/$defs/Code',
							},
							type: 'array',
						},
						isTollNumber: {
							type: 'boolean',
						},
						phoneNumber: {
							type: 'string',
						},
						regionCode: {
							type: 'string',
						},
					},
					type: 'object',
				},
				Principal: {
					properties: {
						displayName: {
							type: 'string',
						},
						email: {
							type: 'string',
						},
						self: {
							readOnly: true,
							type: 'boolean',
						},
					},
					type: 'object',
				},
				Reminder: {
					properties: {
						method: {
							type: 'string',
						},
						minutes: {
							format: 'int32',
							type: 'integer',
						},
					},
					type: 'object',
				},
				WorkingLocationProperties: {
					properties: {
						customLocationLabel: {
							type: 'string',
						},
						officeLocation: {
							$ref: '#/$defs/OfficeLocationDetails',
						},
						timeZone: {
							readOnly: true,
							type: 'string',
						},
						type: {
							enum: [
								'WORKING_LOCATION_TYPE_UNSPECIFIED',
								'HOME_OFFICE',
								'CUSTOM_LOCATION',
								'OFFICE_LOCATION',
							],
							type: 'string',
						},
					},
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
				attendees: {
					items: {
						$ref: '#/$defs/Attendee',
					},
					type: 'array',
				},
				availability: {
					enum: [
						'AVAILABILITY_UNSPECIFIED',
						'AVAILABILITY_BUSY',
						'AVAILABILITY_FREE',
					],
					type: 'string',
				},
				colorId: {
					type: 'string',
				},
				conferenceData: {
					$ref: '#/$defs/EventConferenceData',
				},
				conferenceUrl: {
					deprecated: true,
					type: 'string',
				},
				created: {
					readOnly: true,
					type: 'string',
				},
				creator: {
					$ref: '#/$defs/Principal',
					readOnly: true,
				},
				description: {
					type: 'string',
				},
				end: {
					$ref: '#/$defs/DateOrDateTime',
				},
				eventType: {
					enum: [
						'EVENT_TYPE_UNSPECIFIED',
						'DEFAULT',
						'OUT_OF_OFFICE',
						'FOCUS_TIME',
						'WORKING_LOCATION',
						'BIRTHDAY',
						'FROM_GMAIL',
					],
					type: 'string',
				},
				focusTimeProperties: {
					$ref: '#/$defs/FocusTimeProperties',
				},
				guestPermissions: {
					$ref: '#/$defs/GuestPermissions',
				},
				htmlLink: {
					readOnly: true,
					type: 'string',
				},
				id: {
					type: 'string',
				},
				label: {
					$ref: '#/$defs/Label',
					readOnly: true,
				},
				location: {
					type: 'string',
				},
				organizer: {
					$ref: '#/$defs/Principal',
					readOnly: true,
				},
				originalStartTime: {
					$ref: '#/$defs/DateOrDateTime',
				},
				outOfOfficeProperties: {
					$ref: '#/$defs/OutOfOfficeProperties',
				},
				overrideReminders: {
					items: {
						$ref: '#/$defs/Reminder',
					},
					type: 'array',
				},
				recurrence: {
					items: {
						type: 'string',
					},
					type: 'array',
				},
				recurringEventId: {
					type: 'string',
				},
				start: {
					$ref: '#/$defs/DateOrDateTime',
				},
				status: {
					type: 'string',
				},
				summary: {
					type: 'string',
				},
				taskId: {
					readOnly: true,
					type: 'string',
				},
				transparency: {
					deprecated: true,
					type: 'string',
				},
				updated: {
					readOnly: true,
					type: 'string',
				},
				useDefaultReminders: {
					type: 'boolean',
				},
				visibility: {
					type: 'string',
				},
				workingLocationProperties: {
					$ref: '#/$defs/WorkingLocationProperties',
				},
			},
			type: 'object',
		},
	},
	respond_to_event: {
		input: {
			properties: {
				calendarId: {
					type: 'string',
				},
				eventId: {
					type: 'string',
				},
				notificationLevel: {
					enum: [
						'NOTIFICATION_LEVEL_UNSPECIFIED',
						'NONE',
						'EXTERNAL_ONLY',
						'ALL',
					],
					type: 'string',
				},
				responseComment: {
					type: 'string',
				},
				responseStatus: {
					type: 'string',
				},
			},
			required: ['eventId', 'responseStatus'],
			type: 'object',
		},
		output: {
			$defs: {
				Attachment: {
					properties: {
						fileUrl: {
							type: 'string',
						},
						title: {
							type: 'string',
						},
					},
					type: 'object',
				},
				Attendee: {
					properties: {
						additionalGuests: {
							format: 'int32',
							type: 'integer',
						},
						comment: {
							readOnly: true,
							type: 'string',
						},
						displayName: {
							type: 'string',
						},
						email: {
							type: 'string',
						},
						id: {
							readOnly: true,
							type: 'string',
						},
						optionalAttendee: {
							type: 'boolean',
						},
						organizer: {
							readOnly: true,
							type: 'boolean',
						},
						resource: {
							type: 'boolean',
						},
						responseStatus: {
							type: 'string',
						},
						self: {
							readOnly: true,
							type: 'boolean',
						},
					},
					type: 'object',
				},
				Code: {
					properties: {
						codeType: {
							enum: [
								'CODE_TYPE_UNSPECIFIED',
								'ACCESS_CODE',
								'PASSCODE',
								'PASSWORD',
								'MEETING_CODE',
								'PIN',
							],
							type: 'string',
						},
						value: {
							type: 'string',
						},
					},
					type: 'object',
				},
				DateOrDateTime: {
					properties: {
						date: {
							type: 'string',
						},
						dateTime: {
							type: 'string',
						},
						timeZone: {
							type: 'string',
						},
					},
					type: 'object',
				},
				EntryPoint: {
					properties: {
						codes: {
							items: {
								$ref: '#/$defs/Code',
							},
							type: 'array',
						},
						uri: {
							type: 'string',
						},
					},
					type: 'object',
				},
				EventConferenceData: {
					properties: {
						joiningNotesText: {
							type: 'string',
						},
						moreDetailsEntryPoint: {
							$ref: '#/$defs/EntryPoint',
						},
						phoneEntryPoints: {
							items: {
								$ref: '#/$defs/PhoneEntryPoint',
							},
							type: 'array',
						},
						sipEntryPoint: {
							$ref: '#/$defs/EntryPoint',
						},
						solutionName: {
							type: 'string',
						},
						videoEntryPoint: {
							$ref: '#/$defs/EntryPoint',
						},
					},
					type: 'object',
				},
				FocusTimeProperties: {
					properties: {
						autoDeclineMode: {
							enum: [
								'AUTO_DECLINE_MODE_UNSPECIFIED',
								'DECLINE_NONE',
								'DECLINE_ALL_CONFLICTING_INVITATIONS',
								'DECLINE_ONLY_NEW_CONFLICTING_INVITATIONS',
							],
							type: 'string',
						},
						chatStatus: {
							enum: ['CHAT_STATUS_UNSPECIFIED', 'AVAILABLE', 'DO_NOT_DISTURB'],
							type: 'string',
						},
						declineMessage: {
							type: 'string',
						},
					},
					type: 'object',
				},
				GuestPermissions: {
					properties: {
						guestsCanInviteOthers: {
							type: 'boolean',
						},
						guestsCanModify: {
							type: 'boolean',
						},
						guestsCanSeeGuests: {
							type: 'boolean',
						},
					},
					type: 'object',
				},
				Label: {
					properties: {
						backgroundColor: {
							type: 'string',
						},
						displayName: {
							type: 'string',
						},
						id: {
							readOnly: true,
							type: 'string',
						},
					},
					type: 'object',
				},
				OfficeLocationDetails: {
					properties: {
						buildingId: {
							type: 'string',
						},
						deskId: {
							type: 'string',
						},
						floorId: {
							type: 'string',
						},
						floorSectionId: {
							type: 'string',
						},
						label: {
							type: 'string',
						},
					},
					type: 'object',
				},
				OutOfOfficeProperties: {
					properties: {
						autoDeclineMode: {
							enum: [
								'AUTO_DECLINE_MODE_UNSPECIFIED',
								'DECLINE_NONE',
								'DECLINE_ALL_CONFLICTING_INVITATIONS',
								'DECLINE_ONLY_NEW_CONFLICTING_INVITATIONS',
							],
							type: 'string',
						},
						declineMessage: {
							type: 'string',
						},
					},
					type: 'object',
				},
				PhoneEntryPoint: {
					properties: {
						codes: {
							items: {
								$ref: '#/$defs/Code',
							},
							type: 'array',
						},
						isTollNumber: {
							type: 'boolean',
						},
						phoneNumber: {
							type: 'string',
						},
						regionCode: {
							type: 'string',
						},
					},
					type: 'object',
				},
				Principal: {
					properties: {
						displayName: {
							type: 'string',
						},
						email: {
							type: 'string',
						},
						self: {
							readOnly: true,
							type: 'boolean',
						},
					},
					type: 'object',
				},
				Reminder: {
					properties: {
						method: {
							type: 'string',
						},
						minutes: {
							format: 'int32',
							type: 'integer',
						},
					},
					type: 'object',
				},
				WorkingLocationProperties: {
					properties: {
						customLocationLabel: {
							type: 'string',
						},
						officeLocation: {
							$ref: '#/$defs/OfficeLocationDetails',
						},
						timeZone: {
							readOnly: true,
							type: 'string',
						},
						type: {
							enum: [
								'WORKING_LOCATION_TYPE_UNSPECIFIED',
								'HOME_OFFICE',
								'CUSTOM_LOCATION',
								'OFFICE_LOCATION',
							],
							type: 'string',
						},
					},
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
				attendees: {
					items: {
						$ref: '#/$defs/Attendee',
					},
					type: 'array',
				},
				availability: {
					enum: [
						'AVAILABILITY_UNSPECIFIED',
						'AVAILABILITY_BUSY',
						'AVAILABILITY_FREE',
					],
					type: 'string',
				},
				colorId: {
					type: 'string',
				},
				conferenceData: {
					$ref: '#/$defs/EventConferenceData',
				},
				conferenceUrl: {
					deprecated: true,
					type: 'string',
				},
				created: {
					readOnly: true,
					type: 'string',
				},
				creator: {
					$ref: '#/$defs/Principal',
					readOnly: true,
				},
				description: {
					type: 'string',
				},
				end: {
					$ref: '#/$defs/DateOrDateTime',
				},
				eventType: {
					enum: [
						'EVENT_TYPE_UNSPECIFIED',
						'DEFAULT',
						'OUT_OF_OFFICE',
						'FOCUS_TIME',
						'WORKING_LOCATION',
						'BIRTHDAY',
						'FROM_GMAIL',
					],
					type: 'string',
				},
				focusTimeProperties: {
					$ref: '#/$defs/FocusTimeProperties',
				},
				guestPermissions: {
					$ref: '#/$defs/GuestPermissions',
				},
				htmlLink: {
					readOnly: true,
					type: 'string',
				},
				id: {
					type: 'string',
				},
				label: {
					$ref: '#/$defs/Label',
					readOnly: true,
				},
				location: {
					type: 'string',
				},
				organizer: {
					$ref: '#/$defs/Principal',
					readOnly: true,
				},
				originalStartTime: {
					$ref: '#/$defs/DateOrDateTime',
				},
				outOfOfficeProperties: {
					$ref: '#/$defs/OutOfOfficeProperties',
				},
				overrideReminders: {
					items: {
						$ref: '#/$defs/Reminder',
					},
					type: 'array',
				},
				recurrence: {
					items: {
						type: 'string',
					},
					type: 'array',
				},
				recurringEventId: {
					type: 'string',
				},
				start: {
					$ref: '#/$defs/DateOrDateTime',
				},
				status: {
					type: 'string',
				},
				summary: {
					type: 'string',
				},
				taskId: {
					readOnly: true,
					type: 'string',
				},
				transparency: {
					deprecated: true,
					type: 'string',
				},
				updated: {
					readOnly: true,
					type: 'string',
				},
				useDefaultReminders: {
					type: 'boolean',
				},
				visibility: {
					type: 'string',
				},
				workingLocationProperties: {
					$ref: '#/$defs/WorkingLocationProperties',
				},
			},
			type: 'object',
		},
	},
};
