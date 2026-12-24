import { z } from 'zod';

// Some custom fields and future response attributes have no fixed shape in the API.
const identifier = z.union([z.string().min(1), z.number()]);
const segment = identifier.refine(
	(value) =>
		!['.', '..'].includes(String(value)) &&
		!/[\\/\x00-\x1f\x7f]/.test(String(value)),
);
const user = z.looseObject({
	id: identifier.nullish(),
	email: z.string().nullish(),
	name: z.string().nullish(),
	firstName: z.string().nullish(),
	lastName: z.string().nullish(),
	lastLogin: z.string().nullish(),
	role: z.string().nullish(),
	isAdmin: z.boolean().nullish(),
	groups: z
		.array(
			z.looseObject({ id: identifier.nullish(), name: z.string().nullish() }),
		)
		.nullish(),
	onboardingResponses: z
		.array(
			z.looseObject({
				question: z.string().nullish(),
				answer: z.string().nullish(),
				isPrivate: z.boolean().nullish(),
			}),
		)
		.nullish(),
	bio: z.string().nullish(),
	avatar: z.string().nullish(),
	linkedInSummary: z.string().nullish(),
	socialLinks: z
		.looseObject({
			linkedin: z.string().nullish(),
			twitter: z.string().nullish(),
			instagram: z.string().nullish(),
			calendar: z.string().nullish(),
			personalWebsite: z.string().nullish(),
			community: z.string().nullish(),
		})
		.nullish(),
	linkedInData: z
		.looseObject({
			profileUrl: z.string().nullish(),
			headline: z.string().nullish(),
			company: z.string().nullish(),
			description: z.string().nullish(),
			location: z.string().nullish(),
			jobs: z
				.array(
					z.looseObject({
						companyName: z.string().nullish(),
						jobTitle: z.string().nullish(),
						description: z.string().nullish(),
						location: z.string().nullish(),
						dateRange: z.string().nullish(),
					}),
				)
				.nullish(),
			schools: z
				.array(
					z.looseObject({
						schoolName: z.string().nullish(),
						degree: z.string().nullish(),
						degreeSpec: z.string().nullish(),
						dateRange: z.string().nullish(),
					}),
				)
				.nullish(),
			skills: z.array(z.string().nullable()).nullish(),
		})
		.nullish(),
	customFields: z
		.record(
			z.string(),
			z.union([
				z.string(),
				z.union([z.number(), z.string()]),
				z.array(z.string().nullable()),
			]),
		)
		.nullish(),
});
export const heartbeatEndpointInputSchemas = {
	'users.list': z.strictObject({}),
	'users.find': z.strictObject({
		email: z.string().describe('The email of the user'),
	}),
	'users.get': z.strictObject({ userID: segment }),
	'users.create': z.strictObject({
		body: z.strictObject({
			email: z
				.string()
				.describe("The user's email. Must be unique to the community"),
			name: z.string().describe("The user's full name"),
			roleID: identifier.describe('The id of the role the user should have'),
			groupIDs: z
				.array(z.string())
				.optional()
				.describe(
					'A list of the ids of the groups that the user should belong to',
				),
			profilePicture: z
				.string()
				.optional()
				.describe(
					'A Data URI scheme in the JPG, GIF, or PNG format. Ensure you use the proper content type (image/jpeg, image/png, image/gif) that matches the image data being provided',
				),
			bio: z.string().optional().describe("The user's bio"),
			status: z.string().optional().describe("The user's status"),
			linkedin: z
				.string()
				.optional()
				.describe("A link to the user's LinkedIn profile"),
			twitter: z
				.string()
				.optional()
				.describe("A link to the user's Twitter profile"),
			instagram: z
				.string()
				.optional()
				.describe("A link to the user's Instagram profile"),
			website: z.string().optional().describe("A link to the user's website"),
			createIntroductionThread: z
				.boolean()
				.optional()
				.describe(
					"If true and a value for bio is provided, an introduction thread for the user will be created in the channel designated for introductions in your community settings. The introduction thread will include the user's bio",
				),
		}),
	}),
	'users.createPending': z.strictObject({
		body: z.strictObject({
			email: z
				.string()
				.describe("The user's email. Must be unique to the community"),
			name: z.string().describe("The user's full name"),
			roleID: identifier.describe('The id of the role the user should have'),
			groupIDs: z
				.array(z.string())
				.optional()
				.describe(
					'A list of the ids of the groups that the user should belong to',
				),
			profilePicture: z
				.string()
				.optional()
				.describe(
					'A Data URI scheme in the JPG, GIF, or PNG format. Ensure you use the proper content type (image/jpeg, image/png, image/gif) that matches the image data being provided',
				),
			bio: z.string().optional().describe("The user's bio"),
		}),
	}),
	'users.update': z.strictObject({
		body: z.strictObject({
			email: z
				.string()
				.describe(
					'The email of the user that will be updated. If no user with the provided email exists, will return a 404 response.',
				),
			name: z.string().optional().describe("The user's full name"),
			profilePicture: z
				.string()
				.optional()
				.describe(
					'A Data URI scheme in the JPG, GIF, or PNG format. Ensure you use the proper content type (image/jpeg, image/png, image/gif) that matches the image data being provided',
				),
			bio: z.string().optional().describe("The user's bio"),
			status: z.string().optional().describe("The user's status"),
			linkedin: z
				.string()
				.optional()
				.describe("A link to the user's LinkedIn profile"),
			twitter: z
				.string()
				.optional()
				.describe("A link to the user's Twitter profile"),
			instagram: z
				.string()
				.optional()
				.describe("A link to the user's Instagram profile"),
			customFields: z
				.record(
					z.string(),
					z.union([z.string(), z.number(), z.array(z.string())]).nullable(),
				)
				.optional()
				.describe(
					"Custom field values to set, by the field's key from GET /custom-fields. A text field takes a string, a number field a number, a single select one option label, and a multi select a list of option labels. null clears a field. Fields left out are unchanged. If any key, type or option is invalid, the request returns 400 and nothing in it is saved.",
				),
		}),
	}),
	'users.completeLessons': z.strictObject({
		body: z.strictObject({
			email: z
				.string()
				.describe(
					'The email of the user that will be updated. If no user with the provided email exists, will return a 404 response.',
				),
			completedLessons: z
				.array(
					z.strictObject({
						lessonID: identifier.optional(),
						timestamp: z.string().optional(),
					}),
				)
				.optional()
				.describe(
					"Lessons included here will be added to the user's list of completed lessons. This field will never cause a lesson to be removed from the user's list of completed lessons.",
				),
		}),
	}),
	'users.remove': z.strictObject({
		body: z.strictObject({
			email: z
				.string()
				.describe(
					'The email of the user to be deleted. If no user with the provided email exists, will return a 404 response.',
				),
		}),
	}),
	'users.reactivate': z.strictObject({
		body: z.strictObject({
			email: z
				.string()
				.describe(
					'The email of the user to reactivate. If no user with the provided email exists, will return a 404 response.',
				),
		}),
	}),
	'users.listCompletedLessons': z.strictObject({
		userID: segment,
		startingAfter: z
			.string()
			.optional()
			.describe('Cursor for pagination - return results after this lesson ID'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Number of results to return (1-100)'),
	}),
	'users.getNotificationCount': z.strictObject({
		email: z.string().describe('The email address of the user'),
	}),
	'customFields.list': z.strictObject({}),
	'roles.list': z.strictObject({}),
	'leads.save': z.strictObject({
		body: z.strictObject({
			email: z
				.string()
				.describe("The lead's email. Identifies the lead within the community"),
			name: z.string().optional().describe("The lead's full name"),
			customFields: z
				.record(
					z.string(),
					z.union([z.string(), z.number(), z.array(z.string())]).nullable(),
				)
				.optional()
				.describe(
					"Custom field values to set, by the field's key from GET /custom-fields, with the same values as POST /users. null clears a field. Fields left out are unchanged. Requires custom fields to be enabled for the community.",
				),
		}),
	}),
	'groups.list': z.strictObject({}),
	'groups.get': z.strictObject({ groupID: segment }),
	'groups.create': z.strictObject({
		body: z.strictObject({
			name: z.string(),
			description: z.string().optional(),
			parentGroupID: identifier
				.optional()
				.describe('The id of the parent group'),
			isIsolated: z
				.boolean()
				.optional()
				.describe(
					'Whether the group is isolated. Refer to Heartbeat docs to learn more about what this entails',
				),
			isJoinable: z
				.boolean()
				.optional()
				.describe(
					'Whether the group is joinable. Refer to Heartbeat docs to learn more about what this entails',
				),
		}),
	}),
	'groups.update': z.strictObject({
		groupID: segment.describe('The id of the group'),
		body: z.strictObject({
			name: z.string().optional(),
			description: z.string().optional(),
			isIsolated: z
				.boolean()
				.optional()
				.describe(
					'Whether the group is isolated. Refer to Heartbeat docs to learn more about what this entails',
				),
			isJoinable: z
				.boolean()
				.optional()
				.describe(
					'Whether the group is joinable. Refer to Heartbeat docs to learn more about what this entails',
				),
		}),
	}),
	'groups.updateDetails': z.strictObject({
		groupID: segment.describe('The id of the group'),
		body: z.strictObject({
			name: z.string().optional(),
			description: z.string().optional(),
		}),
	}),
	'groups.remove': z.strictObject({ groupID: segment }),
	'groups.addUsers': z.strictObject({
		groupID: segment,
		body: z.strictObject({
			emails: z
				.array(z.string())
				.describe('The emails of the users that should be added to the group'),
			shouldRemoveFromSiblingGroups: z
				.boolean()
				.optional()
				.describe(
					'If true, the users will be removed from any other groups that share a parent group with the selected group. Useful when moving users between different stages',
				),
		}),
	}),
	'groups.removeUsers': z.strictObject({
		groupID: segment,
		body: z.strictObject({
			emails: z
				.array(z.string())
				.describe(
					'The emails of the users that should be removed from the group',
				),
		}),
	}),
	'channels.list': z.strictObject({}),
	'channels.create': z.strictObject({
		body: z.strictObject({
			name: z.string(),
			description: z.string().optional(),
			isPrivate: z.boolean(),
			channelCategoryID: identifier.describe(
				'The id for the category where the channel should be created',
			),
			invitedUsers: z
				.array(z.string())
				.optional()
				.describe(
					'A list of emails corresponding to the users that can access this channel. If the channel is private, only these users will be able to access the channel. If both invitedUsers & invitedGroups are provided, the lists will be combined.',
				),
			invitedGroups: z
				.array(z.string())
				.optional()
				.describe(
					'If the channel is private, only these groups will be able to access the channel. If both invitedUsers & invitedGroups are provided, the lists will be combined.',
				),
			isReadOnly: z
				.boolean()
				.optional()
				.describe(
					'If true, only admins & moderators will be able to create threads in this channel. This option is not currently available for chat channels',
				),
			channelType: z
				.enum(['POSTS', 'CHAT'])
				.optional()
				.describe('Thread channels are created by default'),
		}),
	}),
	'channels.update': z.strictObject({
		channelID: segment,
		body: z.strictObject({
			name: z.string().optional(),
			description: z.string().optional(),
			restrictedTo: z
				.strictObject({
					invitedUsers: z
						.array(z.string())
						.optional()
						.describe(
							'A list of emails corresponding to the users that can access this channel. If the channel is private, only these users will be able to access the channel. If both invitedUsers & invitedGroups are provided, the lists will be combined.',
						),
					invitedGroups: z
						.array(z.string())
						.optional()
						.describe(
							'If the channel is private, only these groups will be able to access the channel. If both invitedUsers & invitedGroups are provided, the lists will be combined.',
						),
				})
				.nullable()
				.optional()
				.describe(
					'An object describing who can access this channel. If set to null, then the channel will be public.',
				),
			isReadOnly: z
				.boolean()
				.optional()
				.describe(
					'If true, only admins & moderators will be able to create threads in this channel. This option is not currently available for chat channels',
				),
		}),
	}),
	'channels.updateDetails': z.strictObject({
		channelID: segment,
		body: z.strictObject({
			name: z.string().optional(),
			description: z.string().optional(),
		}),
	}),
	'channels.remove': z.strictObject({ channelID: segment }),
	'voiceChannels.create': z.strictObject({
		body: z.strictObject({
			name: z.string(),
			description: z.string().optional(),
			isPrivate: z.boolean().optional(),
			channelCategoryID: identifier.describe(
				'The id for the category where the channel should be created',
			),
			invitedUsers: z
				.array(z.string())
				.optional()
				.describe(
					'A list of emails corresponding to the users that can access this channel. If the channel is private, only these users will be able to access the voice channel. If both invitedUsers & invitedGroups are provided, the lists will be combined.',
				),
			invitedGroups: z
				.array(z.string())
				.optional()
				.describe(
					'If the voice channel is private, only these groups will be able to access the channel. If both invitedUsers & invitedGroups are provided, the lists will be combined.',
				),
		}),
	}),
	'voiceChannels.update': z.strictObject({
		voiceChannelID: segment,
		body: z.strictObject({
			name: z.string().optional(),
			description: z.string().optional(),
			restrictedTo: z
				.strictObject({
					invitedUsers: z
						.array(z.string())
						.optional()
						.describe(
							'A list of emails corresponding to the users that can access this voice channel. If both invitedUsers & invitedGroups are provided, the lists will be combined.',
						),
					invitedGroups: z
						.array(z.string())
						.optional()
						.describe(
							'Only these groups will be able to access the voice channel. If both invitedUsers & invitedGroups are provided, the lists will be combined.',
						),
				})
				.nullable()
				.optional()
				.describe(
					'An object describing who can access this voice channel. If set to null, then the voice channel will be public.',
				),
		}),
	}),
	'voiceChannels.updateDetails': z.strictObject({
		voiceChannelID: segment,
		body: z.strictObject({
			name: z.string().optional(),
			description: z.string().optional(),
		}),
	}),
	'channelCategories.list': z.strictObject({}),
	'channelCategories.create': z.strictObject({
		body: z.strictObject({ name: z.string() }),
	}),
	'channelCategories.update': z.strictObject({
		channelCategoryID: segment,
		body: z.strictObject({ name: z.string() }),
	}),
	'channelCategories.remove': z.strictObject({ channelCategoryID: segment }),
	'threads.list': z.strictObject({
		channelID: segment,
		startingAfter: z
			.string()
			.optional()
			.describe('Cursor for pagination - return results after this thread ID'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Number of results to return (1-100)'),
	}),
	'threads.get': z.strictObject({ threadID: segment }),
	'threads.create': z.strictObject({
		body: z.strictObject({
			text: z
				.string()
				.describe('See the Rich Text page to learn more about formatting'),
			channelID: identifier,
			userID: identifier
				.optional()
				.describe(
					'The user that will be shown as the author of the thread. Only an admin user can be chosen. If this field is not provided, the user that created the API key will be used',
				),
			embeds: z
				.array(z.string())
				.optional()
				.describe(
					'An array of HTML embed codes to include in the thread. Useful for embedding media players (e.g., podcast episodes), videos, or other external content. Each embed must contain an iframe element.',
				),
			createdAt: z
				.string()
				.optional()
				.describe(
					'Optional timestamp to override the default creation time for the thread. Must be in ISO 8601 format.',
				),
		}),
	}),
	'comments.create': z.strictObject({
		body: z.strictObject({
			text: z
				.string()
				.describe('See the Rich Text page to learn more about formatting'),
			threadID: identifier,
			parentCommentID: identifier
				.nullable()
				.describe(
					'Heartbeat comments have two levels of nesting. If null is provided, then the comment will be a direct reply to the thread. If a comment id is provided, then the comment will be a reply to that comment. The provided comment id must be a comment that is a direct reply to the thread.',
				),
			userID: identifier
				.optional()
				.describe(
					'The user that will be shown as the author of the comment. Only an admin user can be chosen. If this field is not provided, the user that created the API key will be used',
				),
			createdAt: z
				.string()
				.optional()
				.describe(
					'Optional timestamp to override the default creation time for the comment. Must be in ISO 8601 format.',
				),
		}),
	}),
	'chatMessages.list': z.strictObject({
		channelID: segment,
		startingAfter: z
			.string()
			.optional()
			.describe(
				'Cursor for pagination - return results after this chat message ID',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Number of results to return (1-100)'),
	}),
	'chatMessages.send': z.strictObject({
		channelID: segment,
		body: z.strictObject({
			text: z
				.string()
				.describe('See the Rich Text page to learn more about formatting'),
			from: z
				.string()
				.describe(
					'The user id of the sender. Only an admin user can be chosen. If this field is not provided, the user that created the API key will be used.',
				),
			createdAt: z
				.string()
				.optional()
				.describe(
					'Optional timestamp to override the default creation time for the chat message. Must be in ISO 8601 format.',
				),
		}),
	}),
	'directMessages.list': z.strictObject({ chatID: segment }),
	'directMessages.openChat': z.strictObject({
		body: z.strictObject({
			userID1: z.string().describe('One of the users in the direct chat'),
			userID2: z.string().describe('The other user in the direct chat'),
		}),
	}),
	'directMessages.send': z.strictObject({
		body: z.strictObject({
			text: z
				.string()
				.describe('See the Rich Text page to learn more about formatting'),
			to: z.string().describe('The user id of the receiver.'),
			from: z
				.string()
				.optional()
				.describe(
					'The user id of the sender. Only an admin user can be chosen. If this field is not provided, the user that created the API key will be used.',
				),
		}),
	}),
	'events.list': z.strictObject({
		groupID: identifier
			.optional()
			.describe(
				'If provided, only events that have been assigned to this group will be returned',
			),
		startTime: z
			.string()
			.optional()
			.describe(
				'If provided, only events that end after this time will be returned. Combine with endTime to find every event that overlaps a time window. A recurring event is matched by its first instance.',
			),
		endTime: z
			.string()
			.optional()
			.describe(
				'If provided, only events that start before this time will be returned',
			),
		startingAfter: z
			.string()
			.optional()
			.describe(
				'Cursor for pagination - return results after this event ID. Returns 404 if no event in the community has this ID.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Number of results to return (1-100)'),
	}),
	'events.get': z.strictObject({ eventID: segment }),
	'events.create': z.strictObject({
		body: z.strictObject({
			name: z.string(),
			description: z.string().optional(),
			startTime: z.string(),
			duration: z.number(),
			location: z
				.string()
				.describe(
					"Where the event will be held. If the string 'HEARTBEAT' is provided, then the event will take place in a Heartbeat voice channel. If the string 'ZOOM' is provided, then the event will take place in a custom Zoom link (this option can only be chosen if a Zoom account has been integrated with Heartbeat). Otherwise, the provided string will be passed directly to the Custom location field.",
				),
			invitedUsers: z
				.array(z.string())
				.optional()
				.describe(
					"A list of users that should be invited to the event. Emails that don't match a community member are skipped. If both invitedUsers & invitedGroups are empty, only the community's admins are invited.",
				),
			invitedGroups: z
				.array(z.string())
				.optional()
				.describe(
					"A list of groups that should be invited to the event. If both invitedUsers & invitedGroups are empty, only the community's admins are invited.",
				),
			reminders: z
				.array(
					z.strictObject({
						amount: z.number().int().min(1),
						type: z.enum(['MINUTE', 'HOUR', 'DAY']),
					}),
				)
				.max(5)
				.optional()
				.describe(
					"Reminders sent to the event's attendees before it starts, at most 5. When at least one is given, reminders are also sent by email.",
				),
		}),
	}),
	'events.update': z.strictObject({
		eventID: segment,
		body: z.strictObject({
			name: z.string().optional(),
			description: z.string().optional(),
			startTime: z
				.string()
				.optional()
				.describe(
					'The new start time. If duration is not provided, the event keeps its current duration.',
				),
			duration: z
				.number()
				.optional()
				.describe(
					'The new duration in minutes. If startTime is not provided, the event keeps its current start time.',
				),
			location: z
				.string()
				.optional()
				.describe('Same values as when creating an event.'),
			invitedUsers: z
				.array(z.string())
				.optional()
				.describe(
					"Replaces the invited users. Invited groups are kept unless invitedGroups is also provided. Emails that don't match a community member are skipped. If both lists end up empty, only the community's admins are invited.",
				),
			invitedGroups: z
				.array(z.string())
				.optional()
				.describe(
					'Replaces the invited groups. Invited users are kept unless invitedUsers is also provided.',
				),
			reminders: z
				.array(
					z.strictObject({
						amount: z.number().int().min(1),
						type: z.enum(['MINUTE', 'HOUR', 'DAY']),
					}),
				)
				.max(5)
				.optional()
				.describe(
					"Reminders sent to the event's attendees before it starts, at most 5. Replaces the current reminders; an empty array turns reminders off. When at least one is given, reminders are also sent by email.",
				),
		}),
	}),
	'events.updateDetails': z.strictObject({
		eventID: segment,
		body: z.strictObject({
			name: z.string().optional(),
			description: z.string().optional(),
		}),
	}),
	'events.remove': z.strictObject({ eventID: segment }),
	'events.listInstances': z.strictObject({ eventID: segment }),
	'events.listAttendance': z.strictObject({ eventID: segment }),
	'events.listRsvps': z.strictObject({
		eventID: segment,
		userType: z
			.enum(['ALL', 'HEARTBEAT_USER', 'GUEST'])
			.optional()
			.describe(
				'Filter by whether the attendee is a Heartbeat user or a guest',
			),
	}),
	'events.addRsvp': z.strictObject({
		eventID: segment,
		body: z.strictObject({
			email: z.string().describe('The email of the community member'),
		}),
	}),
	'events.removeRsvp': z.strictObject({
		eventID: segment,
		body: z.strictObject({
			email: z.string().describe('The email of the community member'),
		}),
	}),
	'invitations.list': z.strictObject({}),
	'invitations.create': z.strictObject({
		body: z.strictObject({
			roleID: identifier.describe(
				'Members joining via this invitation link will join as this role',
			),
			groupIDs: z
				.array(z.string())
				.describe(
					'Members joining via this invitation link will automatically be in these groups',
				),
		}),
	}),
	'invitations.addUsers': z.strictObject({
		invitationID: segment.describe('The id of the invitation'),
		body: z.strictObject({
			emails: z
				.array(z.string())
				.describe('The list of emails to add to the invitation'),
			shouldSendEmail: z
				.boolean()
				.describe(
					'Whether or not to send an invitation email to the users. If false, the users will be allowed to signup via the invitation link, however they will not receive an email from Heartbeat inviting them to join.',
				),
		}),
	}),
	'courses.list': z.strictObject({}),
	'lessons.get': z.strictObject({ lessonID: segment }),
	'lessons.createDraft': z.strictObject({
		body: z.strictObject({
			courseID: identifier.describe(
				'The course where the lesson should be created',
			),
			cohortID: identifier.describe(
				'The cohort where the lesson should be created',
			),
			moduleID: identifier.describe(
				'The module where the lesson should be created',
			),
			title: z.string().describe('The title of the lesson'),
			content: z.string().describe('The content of the lesson (in Markdown)'),
			hero: z
				.strictObject({
					type: z.enum(['VIDEO']).optional(),
					content: z
						.union([
							z.strictObject({
								type: z.enum(['NATIVE_VIDEO']).optional(),
								videoID: identifier
									.optional()
									.describe(
										'The id of the Heartbeat video that should be displayed in the hero section',
									),
							}),
							z.strictObject({
								type: z.enum(['EXTERNAL_VIDEO_EMBED']).optional(),
								url: z
									.string()
									.optional()
									.describe(
										'The URL of an external video to display in the hero section. Youtube, Vimeo & Loom links are supported.',
									),
							}),
						])
						.optional(),
				})
				.nullable(),
			publishStatus: z
				.strictObject({ type: z.literal('DRAFT') })
				.default({ type: 'DRAFT' }),
			communityEmbedCards: z.array(
				z.strictObject({
					title: z.string(),
					description: z.string(),
					content: z.union([
						z.strictObject({
							type: z.enum(['CHANNEL']),
							channelID: identifier.describe(
								'Unique identifier for the channel.',
							),
						}),
						z.strictObject({
							type: z.enum(['POST']),
							postID: identifier.describe('Unique identifier for the post.'),
						}),
						z.strictObject({
							type: z.enum(['EVENT']),
							eventID: identifier.describe('Unique identifier for the event.'),
						}),
						z.strictObject({
							type: z.enum(['DOCUMENT']),
							wikiPostID: identifier.describe(
								'Unique identifier for the wiki post.',
							),
						}),
						z.strictObject({
							type: z.enum(['USERS']),
							userIDs: z
								.array(z.string())
								.describe('List of unique identifiers for users.'),
							promptDirectMessage: z
								.boolean()
								.describe(
									'Whether course members should be given the option to DM these users',
								),
						}),
						z.strictObject({ type: z.enum(['MATCHUPS']) }),
					]),
				}),
			),
		}),
	}),
	'lessons.create': z.strictObject({
		body: z.strictObject({
			courseID: identifier.describe(
				'The course where the lesson should be created',
			),
			cohortID: identifier.describe(
				'The cohort where the lesson should be created',
			),
			moduleID: identifier.describe(
				'The module where the lesson should be created',
			),
			title: z.string().describe('The title of the lesson'),
			content: z.string().describe('The content of the lesson (in Markdown)'),
			hero: z
				.strictObject({
					type: z.enum(['VIDEO']).optional(),
					content: z
						.union([
							z.strictObject({
								type: z.enum(['NATIVE_VIDEO']).optional(),
								videoID: identifier
									.optional()
									.describe(
										'The id of the Heartbeat video that should be displayed in the hero section',
									),
							}),
							z.strictObject({
								type: z.enum(['EXTERNAL_VIDEO_EMBED']).optional(),
								url: z
									.string()
									.optional()
									.describe(
										'The URL of an external video to display in the hero section. Youtube, Vimeo & Loom links are supported.',
									),
							}),
						])
						.optional(),
				})
				.nullable(),
			publishStatus: z.union([
				z.strictObject({ type: z.enum(['DRAFT']).optional() }),
				z.strictObject({ type: z.enum(['PUBLISH']).optional() }),
				z.strictObject({
					type: z.enum(['DRIP']).optional(),
					numDays: z
						.number()
						.int()
						.optional()
						.describe(
							'The lesson will become available to users this many days after they start the course',
						),
				}),
				z.strictObject({
					type: z.enum(['SCHEDULE_PUBLISH']).optional(),
					date: z.string().optional(),
				}),
				z.strictObject({ type: z.enum(['SET_AS_FREE']).optional() }),
			]),
			communityEmbedCards: z.array(
				z.strictObject({
					title: z.string(),
					description: z.string(),
					content: z.union([
						z.strictObject({
							type: z.enum(['CHANNEL']),
							channelID: identifier.describe(
								'Unique identifier for the channel.',
							),
						}),
						z.strictObject({
							type: z.enum(['POST']),
							postID: identifier.describe('Unique identifier for the post.'),
						}),
						z.strictObject({
							type: z.enum(['EVENT']),
							eventID: identifier.describe('Unique identifier for the event.'),
						}),
						z.strictObject({
							type: z.enum(['DOCUMENT']),
							wikiPostID: identifier.describe(
								'Unique identifier for the wiki post.',
							),
						}),
						z.strictObject({
							type: z.enum(['USERS']),
							userIDs: z
								.array(z.string())
								.describe('List of unique identifiers for users.'),
							promptDirectMessage: z
								.boolean()
								.describe(
									'Whether course members should be given the option to DM these users',
								),
						}),
						z.strictObject({ type: z.enum(['MATCHUPS']) }),
					]),
				}),
			),
		}),
	}),
	'lessons.updateContent': z.strictObject({
		lessonID: segment,
		body: z.strictObject({
			title: z.string().optional().describe('The title of the lesson'),
			content: z
				.string()
				.optional()
				.describe('The content of the lesson (in Markdown)'),
		}),
	}),
	'lessons.update': z.strictObject({
		lessonID: segment,
		body: z.strictObject({
			title: z.string().optional().describe('The title of the lesson'),
			content: z
				.string()
				.optional()
				.describe('The content of the lesson (in Markdown)'),
			hero: z
				.strictObject({
					type: z.enum(['VIDEO']).optional(),
					content: z
						.union([
							z.strictObject({
								type: z.enum(['NATIVE_VIDEO']).optional(),
								videoID: identifier
									.optional()
									.describe(
										'The id of the Heartbeat video that should be displayed in the hero section',
									),
							}),
							z.strictObject({
								type: z.enum(['EXTERNAL_VIDEO_EMBED']).optional(),
								url: z
									.string()
									.optional()
									.describe(
										'The URL of an external video to display in the hero section. Youtube, Vimeo & Loom links are supported.',
									),
							}),
						])
						.optional(),
				})
				.nullable()
				.optional(),
			publishStatus: z
				.union([
					z.strictObject({ type: z.enum(['DRAFT']).optional() }),
					z.strictObject({ type: z.enum(['PUBLISH']).optional() }),
					z.strictObject({
						type: z.enum(['DRIP']).optional(),
						numDays: z
							.number()
							.int()
							.optional()
							.describe(
								'The lesson will become available to users this many days after they start the course',
							),
					}),
					z.strictObject({
						type: z.enum(['SCHEDULE_PUBLISH']).optional(),
						date: z.string().optional(),
					}),
					z.strictObject({ type: z.enum(['SET_AS_FREE']).optional() }),
				])
				.optional(),
			communityEmbedCards: z
				.array(
					z.strictObject({
						title: z.string(),
						description: z.string(),
						content: z.union([
							z.strictObject({
								type: z.enum(['CHANNEL']),
								channelID: identifier.describe(
									'Unique identifier for the channel.',
								),
							}),
							z.strictObject({
								type: z.enum(['POST']),
								postID: identifier.describe('Unique identifier for the post.'),
							}),
							z.strictObject({
								type: z.enum(['EVENT']),
								eventID: identifier.describe(
									'Unique identifier for the event.',
								),
							}),
							z.strictObject({
								type: z.enum(['DOCUMENT']),
								wikiPostID: identifier.describe(
									'Unique identifier for the wiki post.',
								),
							}),
							z.strictObject({
								type: z.enum(['USERS']),
								userIDs: z
									.array(z.string())
									.describe('List of unique identifiers for users.'),
								promptDirectMessage: z
									.boolean()
									.describe(
										'Whether course members should be given the option to DM these users',
									),
							}),
							z.strictObject({ type: z.enum(['MATCHUPS']) }),
						]),
					}),
				)
				.optional(),
		}),
	}),
	'videos.list': z.strictObject({}),
	'videos.create': z.strictObject({
		body: z.strictObject({
			name: z.string().describe('The name of the video.'),
			url: z
				.string()
				.describe(
					'A direct video file URL, such as a Dropbox link with `dl=1` or a Google Drive `https://drive.google.com/uc?id=FILE_ID` link. No file extension is required.',
				),
		}),
	}),
	'documents.list': z.strictObject({
		startingAfter: z
			.string()
			.optional()
			.describe(
				'Cursor for pagination - return results after this document ID',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Number of results to return (1-100)'),
	}),
	'documents.get': z.strictObject({ documentID: segment }),
	'webhooks.list': z.strictObject({}),
	'webhooks.create': z.strictObject({
		body: z.strictObject({
			action: z
				.union([
					z.strictObject({ name: z.enum(['USER_JOIN']) }),
					z.strictObject({ name: z.enum(['USER_UPDATE']) }),
					z.strictObject({
						name: z.enum(['GROUP_JOIN']),
						filter: z.strictObject({ groupID: identifier }).optional(),
					}),
					z.strictObject({
						name: z.enum(['ABANDONED_CART']),
						filter: z
							.strictObject({
								invitationLinkID: identifier.optional(),
								groupIDs: z.array(z.string()).optional(),
							})
							.optional(),
					}),
					z.strictObject({
						name: z.enum(['THREAD_CREATE']),
						filter: z
							.strictObject({
								channelID: identifier,
								triggerOnMove: z
									.boolean()
									.optional()
									.describe(
										'If enabled, this webhook will trigger when threads are moved into the specified channel',
									),
							})
							.optional(),
					}),
					z.strictObject({
						name: z.enum(['MENTION']),
						filter: z.strictObject({
							userSelection: z.array(
								z.strictObject({
									id: identifier,
									type: z.enum(['USER', 'GROUP']),
								}),
							),
							channelIDs: z.array(z.string()).optional(),
						}),
					}),
					z.strictObject({
						name: z.enum(['DIRECT_MESSAGE']),
						filter: z.strictObject({ userID: identifier }),
					}),
					z.strictObject({
						name: z.enum(['COURSE_COMPLETED']),
						filter: z.strictObject({ courseID: identifier }).optional(),
					}),
					z.strictObject({ name: z.enum(['EVENT_CREATE']) }),
					z.strictObject({
						name: z.enum(['EVENT_RSVP']),
						filter: z
							.strictObject({
								userType: z.enum(['HEARTBEAT_USER', 'GUEST']).optional(),
								eventID: identifier.optional(),
							})
							.optional(),
					}),
					z.strictObject({ name: z.enum(['DOCUMENT_CREATE']) }),
				])
				.describe(
					'Which actions in your Heartbeat community should trigger this webhook. See the Webhooks page to learn more about each action',
				),
			url: z.string().describe('The URL where webhook events will be sent to'),
		}),
	}),
	'webhooks.remove': z.strictObject({ webhookID: segment }),
};
export const heartbeatEndpointOutputSchemas = {
	'users.list': z.array(
		z.looseObject({
			id: identifier.nullish(),
			email: z.string().nullish(),
			name: z.string().nullish(),
			firstName: z.string().nullish(),
			lastName: z.string().nullish(),
			lastLogin: z.string().nullish(),
			role: z.string().nullish(),
			isAdmin: z.boolean().nullish(),
			groups: z
				.array(
					z.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
					}),
				)
				.nullish(),
			onboardingResponses: z
				.array(
					z.looseObject({
						question: z.string().nullish(),
						answer: z.string().nullish(),
						isPrivate: z.boolean().nullish(),
					}),
				)
				.nullish(),
			bio: z.string().nullish(),
			avatar: z.string().nullish(),
			linkedInSummary: z.string().nullish(),
			socialLinks: z
				.looseObject({
					linkedin: z.string().nullish(),
					twitter: z.string().nullish(),
					instagram: z.string().nullish(),
					calendar: z.string().nullish(),
					personalWebsite: z.string().nullish(),
					community: z.string().nullish(),
				})
				.nullish(),
			linkedInData: z
				.looseObject({
					profileUrl: z.string().nullish(),
					headline: z.string().nullish(),
					company: z.string().nullish(),
					description: z.string().nullish(),
					location: z.string().nullish(),
					jobs: z
						.array(
							z.looseObject({
								companyName: z.string().nullish(),
								jobTitle: z.string().nullish(),
								description: z.string().nullish(),
								location: z.string().nullish(),
								dateRange: z.string().nullish(),
							}),
						)
						.nullish(),
					schools: z
						.array(
							z.looseObject({
								schoolName: z.string().nullish(),
								degree: z.string().nullish(),
								degreeSpec: z.string().nullish(),
								dateRange: z.string().nullish(),
							}),
						)
						.nullish(),
					skills: z.array(z.string().nullable()).nullish(),
				})
				.nullish(),
			customFields: z
				.record(
					z.string(),
					z.union([
						z.string(),
						z.union([z.number(), z.string()]),
						z.array(z.string().nullable()),
					]),
				)
				.nullish(),
		}),
	),
	'users.find': z.union([z.array(user), user]),
	'users.get': z.looseObject({
		id: identifier.nullish(),
		email: z.string().nullish(),
		name: z.string().nullish(),
		firstName: z.string().nullish(),
		lastName: z.string().nullish(),
		lastLogin: z.string().nullish(),
		role: z.string().nullish(),
		isAdmin: z.boolean().nullish(),
		groups: z
			.array(
				z.looseObject({ id: identifier.nullish(), name: z.string().nullish() }),
			)
			.nullish(),
		onboardingResponses: z
			.array(
				z.looseObject({
					question: z.string().nullish(),
					answer: z.string().nullish(),
					isPrivate: z.boolean().nullish(),
				}),
			)
			.nullish(),
		bio: z.string().nullish(),
		avatar: z.string().nullish(),
		linkedInSummary: z.string().nullish(),
		socialLinks: z
			.looseObject({
				linkedin: z.string().nullish(),
				twitter: z.string().nullish(),
				instagram: z.string().nullish(),
				calendar: z.string().nullish(),
				personalWebsite: z.string().nullish(),
				community: z.string().nullish(),
			})
			.nullish(),
		linkedInData: z
			.looseObject({
				profileUrl: z.string().nullish(),
				headline: z.string().nullish(),
				company: z.string().nullish(),
				description: z.string().nullish(),
				location: z.string().nullish(),
				jobs: z
					.array(
						z.looseObject({
							companyName: z.string().nullish(),
							jobTitle: z.string().nullish(),
							description: z.string().nullish(),
							location: z.string().nullish(),
							dateRange: z.string().nullish(),
						}),
					)
					.nullish(),
				schools: z
					.array(
						z.looseObject({
							schoolName: z.string().nullish(),
							degree: z.string().nullish(),
							degreeSpec: z.string().nullish(),
							dateRange: z.string().nullish(),
						}),
					)
					.nullish(),
				skills: z.array(z.string().nullable()).nullish(),
			})
			.nullish(),
		customFields: z
			.record(
				z.string(),
				z.union([
					z.string(),
					z.union([z.number(), z.string()]),
					z.array(z.string().nullable()),
				]),
			)
			.nullish(),
	}),
	'users.create': z.null(),
	'users.createPending': z.looseObject({ success: z.boolean().nullish() }),
	'users.update': z.null(),
	'users.completeLessons': z.null(),
	'users.remove': z.null(),
	'users.reactivate': z.null(),
	'users.listCompletedLessons': z.array(
		z.looseObject({
			lessonID: identifier.nullish(),
			completedAt: z.string().nullish(),
		}),
	),
	'users.getNotificationCount': z.looseObject({
		count: z.union([z.number(), z.string()]).nullish(),
	}),
	'customFields.list': z.array(
		z.looseObject({
			key: z.string().nullish(),
			label: z.string().nullish(),
			type: z.string().nullish(),
			options: z
				.array(
					z.looseObject({
						id: identifier.nullish(),
						label: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
	),
	'roles.list': z.array(
		z.looseObject({ id: identifier.nullish(), name: z.string().nullish() }),
	),
	'leads.save': z.looseObject({
		leadID: identifier.nullish(),
		result: z.string().nullish(),
	}),
	'groups.list': z.array(
		z.looseObject({
			id: identifier.nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			color: z.string().nullish(),
			parentGroupID: identifier.nullish(),
			users: z
				.array(
					z.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
						email: z.string().nullish(),
					}),
				)
				.nullish(),
			archived: z.boolean().nullish(),
		}),
	),
	'groups.get': z.looseObject({
		id: identifier.nullish(),
		name: z.string().nullish(),
		description: z.string().nullish(),
		color: z.string().nullish(),
		parentGroupID: identifier.nullish(),
		users: z
			.array(
				z.looseObject({
					id: identifier.nullish(),
					name: z.string().nullish(),
					email: z.string().nullish(),
				}),
			)
			.nullish(),
		archived: z.boolean().nullish(),
	}),
	'groups.create': z.null(),
	'groups.update': z.null(),
	'groups.updateDetails': z.null(),
	'groups.remove': z.null(),
	'groups.addUsers': z.null(),
	'groups.removeUsers': z.null(),
	'channels.list': z.array(
		z.looseObject({
			id: identifier.nullish(),
			name: z.string().nullish(),
			emoji: z.string().nullish(),
			type: z.string().nullish(),
			isDraft: z.boolean().nullish(),
		}),
	),
	'channels.create': z.null(),
	'channels.update': z.null(),
	'channels.updateDetails': z.null(),
	'channels.remove': z.null(),
	'voiceChannels.create': z.null(),
	'voiceChannels.update': z.null(),
	'voiceChannels.updateDetails': z.null(),
	'channelCategories.list': z.array(
		z.looseObject({ id: identifier.nullish(), name: z.string().nullish() }),
	),
	'channelCategories.create': z.looseObject({
		id: identifier.nullish(),
		name: z.string().nullish(),
	}),
	'channelCategories.update': z.null(),
	'channelCategories.remove': z.null(),
	'threads.list': z.array(
		z.looseObject({
			id: identifier.nullish(),
			channelID: identifier.nullish(),
			userID: identifier.nullish(),
			content: z.string().nullish(),
			reactions: z.record(z.string(), z.array(z.string().nullable())).nullish(),
			files: z.array(z.string().nullable()).nullish(),
			createdAt: z.string().nullish(),
			url: z.string().nullish(),
			comments: z
				.array(
					z.looseObject({
						id: identifier.nullish(),
						userID: identifier.nullish(),
						content: z.string().nullish(),
						reactions: z
							.record(z.string(), z.array(z.string().nullable()))
							.nullish(),
						images: z.array(z.string().nullable()).nullish(),
						files: z.array(z.string().nullable()).nullish(),
						createdAt: z.string().nullish(),
						children: z
							.array(
								z.looseObject({
									id: identifier.nullish(),
									userID: identifier.nullish(),
									content: z.string().nullish(),
									reactions: z
										.record(z.string(), z.array(z.json().nullable()))
										.nullish(),
									images: z.array(z.string().nullable()).nullish(),
									files: z.array(z.string().nullable()).nullish(),
									createdAt: z.string().nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
		}),
	),
	'threads.get': z.looseObject({
		id: identifier.nullish(),
		channelID: identifier.nullish(),
		userID: identifier.nullish(),
		content: z.string().nullish(),
		reactions: z.record(z.string(), z.array(z.string().nullable())).nullish(),
		files: z.array(z.string().nullable()).nullish(),
		createdAt: z.string().nullish(),
		url: z.string().nullish(),
		comments: z
			.array(
				z.looseObject({
					id: identifier.nullish(),
					userID: identifier.nullish(),
					content: z.string().nullish(),
					reactions: z
						.record(z.string(), z.array(z.string().nullable()))
						.nullish(),
					images: z.array(z.string().nullable()).nullish(),
					files: z.array(z.string().nullable()).nullish(),
					createdAt: z.string().nullish(),
					children: z
						.array(
							z.looseObject({
								id: identifier.nullish(),
								userID: identifier.nullish(),
								content: z.string().nullish(),
								reactions: z
									.record(z.string(), z.array(z.string().nullable()))
									.nullish(),
								images: z.array(z.string().nullable()).nullish(),
								files: z.array(z.string().nullable()).nullish(),
								createdAt: z.string().nullish(),
							}),
						)
						.nullish(),
				}),
			)
			.nullish(),
	}),
	'threads.create': z.looseObject({
		id: identifier.nullish(),
		channelID: identifier.nullish(),
		userID: identifier.nullish(),
		content: z.string().nullish(),
		reactions: z.record(z.string(), z.array(z.string().nullable())).nullish(),
		files: z.array(z.string().nullable()).nullish(),
		createdAt: z.string().nullish(),
		url: z.string().nullish(),
		comments: z
			.array(
				z.looseObject({
					id: identifier.nullish(),
					userID: identifier.nullish(),
					content: z.string().nullish(),
					reactions: z
						.record(z.string(), z.array(z.string().nullable()))
						.nullish(),
					images: z.array(z.string().nullable()).nullish(),
					files: z.array(z.string().nullable()).nullish(),
					createdAt: z.string().nullish(),
					children: z
						.array(
							z.looseObject({
								id: identifier.nullish(),
								userID: identifier.nullish(),
								content: z.string().nullish(),
								reactions: z
									.record(z.string(), z.array(z.string().nullable()))
									.nullish(),
								images: z.array(z.string().nullable()).nullish(),
								files: z.array(z.string().nullable()).nullish(),
								createdAt: z.string().nullish(),
							}),
						)
						.nullish(),
				}),
			)
			.nullish(),
	}),
	'comments.create': z.looseObject({
		id: identifier.nullish(),
		userID: identifier.nullish(),
		content: z.string().nullish(),
		reactions: z.record(z.string(), z.array(z.string().nullable())).nullish(),
		images: z.array(z.string().nullable()).nullish(),
		files: z.array(z.string().nullable()).nullish(),
		createdAt: z.string().nullish(),
		children: z
			.array(
				z.looseObject({
					id: identifier.nullish(),
					userID: identifier.nullish(),
					content: z.string().nullish(),
					reactions: z
						.record(z.string(), z.array(z.string().nullable()))
						.nullish(),
					images: z.array(z.string().nullable()).nullish(),
					files: z.array(z.string().nullable()).nullish(),
					createdAt: z.string().nullish(),
				}),
			)
			.nullish(),
	}),
	'chatMessages.list': z.looseObject({
		data: z.array(
			z.looseObject({
				id: identifier.nullish(),
				userID: identifier.nullish(),
				content: z.string().nullish(),
				images: z.array(z.string().nullable()).nullish(),
				files: z.array(z.string().nullable()).nullish(),
				createdAt: z.string().nullish(),
			}),
		),
		hasMore: z.boolean().nullish(),
	}),
	'chatMessages.send': z.null(),
	'directMessages.list': z.array(
		z.looseObject({
			id: identifier.nullish(),
			userID: identifier.nullish(),
			content: z.string().nullish(),
			images: z.array(z.string().nullable()).nullish(),
			files: z.array(z.string().nullable()).nullish(),
			createdAt: z.string().nullish(),
		}),
	),
	'directMessages.openChat': z.looseObject({
		chatID: identifier.nullish(),
		url: z.string().nullish(),
	}),
	'directMessages.send': z.null(),
	'events.list': z.array(
		z.looseObject({
			id: identifier.nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			startTime: z.string().nullish(),
			endTime: z.string().nullish(),
			recurring: z.boolean().nullish(),
			createdAt: z.string().nullish(),
			createdBy: z.string().nullish(),
			invitedUsers: z.array(z.string().nullable()).nullish(),
			invitedGroups: z.array(z.string().nullable()).nullish(),
			coverImage: z.string().nullish(),
		}),
	),
	'events.get': z.looseObject({
		id: identifier.nullish(),
		name: z.string().nullish(),
		description: z.string().nullish(),
		startTime: z.string().nullish(),
		endTime: z.string().nullish(),
		recurring: z.boolean().nullish(),
		createdAt: z.string().nullish(),
		createdBy: z.string().nullish(),
		invitedUsers: z.array(z.string().nullable()).nullish(),
		invitedGroups: z.array(z.string().nullable()).nullish(),
		coverImage: z.string().nullish(),
	}),
	'events.create': z.null(),
	'events.update': z.looseObject({
		id: identifier.nullish(),
		name: z.string().nullish(),
		description: z.string().nullish(),
		startTime: z.string().nullish(),
		endTime: z.string().nullish(),
		recurring: z.boolean().nullish(),
		createdAt: z.string().nullish(),
		createdBy: z.string().nullish(),
		invitedUsers: z.array(z.string().nullable()).nullish(),
		invitedGroups: z.array(z.string().nullable()).nullish(),
		coverImage: z.string().nullish(),
	}),
	'events.updateDetails': z.looseObject({
		id: identifier.nullish(),
		name: z.string().nullish(),
		description: z.string().nullish(),
		startTime: z.string().nullish(),
		endTime: z.string().nullish(),
		recurring: z.boolean().nullish(),
		createdAt: z.string().nullish(),
		createdBy: z.string().nullish(),
		invitedUsers: z.array(z.string().nullable()).nullish(),
		invitedGroups: z.array(z.string().nullable()).nullish(),
		coverImage: z.string().nullish(),
	}),
	'events.remove': z.null(),
	'events.listInstances': z.array(
		z.looseObject({
			startTime: z.string().nullish(),
			endTime: z.string().nullish(),
		}),
	),
	'events.listAttendance': z.array(
		z.looseObject({
			startTime: z.string().nullish(),
			endTime: z.string().nullish(),
			attendees: z
				.looseObject({
					id: identifier.nullish(),
					email: z.string().nullish(),
					name: z.string().nullish(),
					isUser: z.boolean().nullish(),
				})
				.nullish(),
		}),
	),
	'events.listRsvps': z.array(
		z.looseObject({
			id: identifier.nullish(),
			name: z.string().nullish(),
			email: z.string().nullish(),
		}),
	),
	'events.addRsvp': z.null(),
	'events.removeRsvp': z.null(),
	'invitations.list': z.array(
		z.looseObject({
			id: identifier.nullish(),
			code: z.string().nullish(),
			role: z
				.looseObject({ id: identifier.nullish(), name: z.string().nullish() })
				.nullish(),
			groups: z
				.array(
					z.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
	),
	'invitations.create': z.looseObject({
		id: identifier.nullish(),
		code: z.string().nullish(),
		role: z
			.looseObject({ id: identifier.nullish(), name: z.string().nullish() })
			.nullish(),
		groups: z
			.array(
				z.looseObject({ id: identifier.nullish(), name: z.string().nullish() }),
			)
			.nullish(),
	}),
	'invitations.addUsers': z.null(),
	'courses.list': z.array(
		z.looseObject({
			id: identifier.nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			thumbnail: z.string().nullish(),
			coverImage: z.string().nullish(),
			category: z
				.looseObject({ id: identifier.nullish(), name: z.string().nullish() })
				.nullish(),
			cohorts: z
				.array(
					z.looseObject({
						id: identifier.nullish(),
						name: z.string().nullish(),
						modules: z
							.array(
								z.looseObject({
									id: identifier.nullish(),
									name: z.string().nullish(),
									lessons: z
										.array(
											z.looseObject({
												id: z.json().nullish(),
												name: z.json().nullish(),
											}),
										)
										.nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
		}),
	),
	'lessons.get': z.looseObject({
		id: identifier.nullish(),
		createdAt: z.string().nullish(),
		createdBy: z.string().nullish(),
		title: z.string().nullish(),
		content: z.string().nullish(),
		communityEmbedCards: z
			.array(
				z.looseObject({
					id: identifier.nullish(),
					title: z.string().nullish(),
					description: z.string().nullish(),
					content: z
						.union([
							z.looseObject({
								type: z.string().nullish(),
								channelID: identifier.nullish(),
							}),
							z.looseObject({
								type: z.string().nullish(),
								postID: identifier.nullish(),
							}),
							z.looseObject({
								type: z.string().nullish(),
								eventID: identifier.nullish(),
							}),
							z.looseObject({
								type: z.string().nullish(),
								wikiPostID: identifier.nullish(),
							}),
							z.looseObject({
								type: z.string().nullish(),
								userIDs: z.array(z.string().nullable()).nullish(),
								promptDirectMessage: z.boolean().nullish(),
							}),
							z.looseObject({ type: z.string().nullish() }),
						])
						.nullish(),
				}),
			)
			.nullish(),
	}),
	'lessons.createDraft': z.looseObject({
		id: identifier.nullish(),
		createdAt: z.string().nullish(),
		createdBy: z.string().nullish(),
		title: z.string().nullish(),
		content: z.string().nullish(),
		communityEmbedCards: z
			.array(
				z.looseObject({
					id: identifier.nullish(),
					title: z.string().nullish(),
					description: z.string().nullish(),
					content: z
						.union([
							z.looseObject({
								type: z.string().nullish(),
								channelID: identifier.nullish(),
							}),
							z.looseObject({
								type: z.string().nullish(),
								postID: identifier.nullish(),
							}),
							z.looseObject({
								type: z.string().nullish(),
								eventID: identifier.nullish(),
							}),
							z.looseObject({
								type: z.string().nullish(),
								wikiPostID: identifier.nullish(),
							}),
							z.looseObject({
								type: z.string().nullish(),
								userIDs: z.array(z.string().nullable()).nullish(),
								promptDirectMessage: z.boolean().nullish(),
							}),
							z.looseObject({ type: z.string().nullish() }),
						])
						.nullish(),
				}),
			)
			.nullish(),
	}),
	'lessons.create': z.looseObject({
		id: identifier.nullish(),
		createdAt: z.string().nullish(),
		createdBy: z.string().nullish(),
		title: z.string().nullish(),
		content: z.string().nullish(),
		communityEmbedCards: z
			.array(
				z.looseObject({
					id: identifier.nullish(),
					title: z.string().nullish(),
					description: z.string().nullish(),
					content: z
						.union([
							z.looseObject({
								type: z.string().nullish(),
								channelID: identifier.nullish(),
							}),
							z.looseObject({
								type: z.string().nullish(),
								postID: identifier.nullish(),
							}),
							z.looseObject({
								type: z.string().nullish(),
								eventID: identifier.nullish(),
							}),
							z.looseObject({
								type: z.string().nullish(),
								wikiPostID: identifier.nullish(),
							}),
							z.looseObject({
								type: z.string().nullish(),
								userIDs: z.array(z.string().nullable()).nullish(),
								promptDirectMessage: z.boolean().nullish(),
							}),
							z.looseObject({ type: z.string().nullish() }),
						])
						.nullish(),
				}),
			)
			.nullish(),
	}),
	'lessons.updateContent': z.looseObject({
		id: identifier.nullish(),
		createdAt: z.string().nullish(),
		createdBy: z.string().nullish(),
		title: z.string().nullish(),
		content: z.string().nullish(),
		communityEmbedCards: z
			.array(
				z.looseObject({
					id: identifier.nullish(),
					title: z.string().nullish(),
					description: z.string().nullish(),
					content: z
						.union([
							z.looseObject({
								type: z.string().nullish(),
								channelID: identifier.nullish(),
							}),
							z.looseObject({
								type: z.string().nullish(),
								postID: identifier.nullish(),
							}),
							z.looseObject({
								type: z.string().nullish(),
								eventID: identifier.nullish(),
							}),
							z.looseObject({
								type: z.string().nullish(),
								wikiPostID: identifier.nullish(),
							}),
							z.looseObject({
								type: z.string().nullish(),
								userIDs: z.array(z.string().nullable()).nullish(),
								promptDirectMessage: z.boolean().nullish(),
							}),
							z.looseObject({ type: z.string().nullish() }),
						])
						.nullish(),
				}),
			)
			.nullish(),
	}),
	'lessons.update': z.looseObject({
		id: identifier.nullish(),
		createdAt: z.string().nullish(),
		createdBy: z.string().nullish(),
		title: z.string().nullish(),
		content: z.string().nullish(),
		communityEmbedCards: z
			.array(
				z.looseObject({
					id: identifier.nullish(),
					title: z.string().nullish(),
					description: z.string().nullish(),
					content: z
						.union([
							z.looseObject({
								type: z.string().nullish(),
								channelID: identifier.nullish(),
							}),
							z.looseObject({
								type: z.string().nullish(),
								postID: identifier.nullish(),
							}),
							z.looseObject({
								type: z.string().nullish(),
								eventID: identifier.nullish(),
							}),
							z.looseObject({
								type: z.string().nullish(),
								wikiPostID: identifier.nullish(),
							}),
							z.looseObject({
								type: z.string().nullish(),
								userIDs: z.array(z.string().nullable()).nullish(),
								promptDirectMessage: z.boolean().nullish(),
							}),
							z.looseObject({ type: z.string().nullish() }),
						])
						.nullish(),
				}),
			)
			.nullish(),
	}),
	'videos.list': z.array(
		z.looseObject({
			id: identifier.nullish(),
			name: z.string().nullish(),
			createdAt: z.string().nullish(),
			aspectRatio: z.string().nullish(),
			duration: z.union([z.number(), z.string()]).nullish(),
			views: z.union([z.number(), z.string()]).nullish(),
		}),
	),
	'videos.create': z.looseObject({ id: identifier.nullish() }),
	'documents.list': z.array(
		z.looseObject({
			id: identifier.nullish(),
			name: z.string().nullish(),
			link: z.string().nullish(),
		}),
	),
	'documents.get': z.looseObject({
		id: identifier.nullish(),
		name: z.string().nullish(),
		link: z.string().nullish(),
		content: z.string().nullish(),
	}),
	'webhooks.list': z.array(
		z.looseObject({
			id: identifier.nullish(),
			createdAt: z.string().nullish(),
			url: z.string().nullish(),
			trigger: z
				.union([
					z.looseObject({ name: z.string().nullish() }),
					z.looseObject({
						name: z.string().nullish(),
						filter: z.looseObject({ groupID: identifier.nullish() }).nullish(),
					}),
					z.looseObject({
						name: z.string().nullish(),
						filter: z
							.looseObject({
								invitationLinkID: identifier.nullish(),
								groupIDs: z.array(z.string().nullable()).nullish(),
							})
							.nullish(),
					}),
					z.looseObject({
						name: z.string().nullish(),
						filter: z
							.looseObject({
								channelID: identifier.nullish(),
								triggerOnMove: z.boolean().nullish(),
							})
							.nullish(),
					}),
					z.looseObject({
						name: z.string().nullish(),
						filter: z
							.looseObject({
								userSelection: z
									.array(
										z.looseObject({
											id: identifier.nullish(),
											type: z.string().nullish(),
										}),
									)
									.nullish(),
								channelIDs: z.array(z.string().nullable()).nullish(),
							})
							.nullish(),
					}),
					z.looseObject({
						name: z.string().nullish(),
						filter: z.looseObject({ userID: identifier.nullish() }).nullish(),
					}),
					z.looseObject({
						name: z.string().nullish(),
						filter: z.looseObject({ courseID: identifier.nullish() }).nullish(),
					}),
					z.looseObject({
						name: z.string().nullish(),
						filter: z
							.looseObject({
								userType: z.string().nullish(),
								eventID: identifier.nullish(),
							})
							.nullish(),
					}),
				])
				.nullish(),
		}),
	),
	'webhooks.create': z.looseObject({ id: identifier.nullish() }),
	'webhooks.remove': z.null(),
};
