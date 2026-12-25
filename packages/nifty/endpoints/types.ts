import { FileInputSchema } from 'corsair/http';
import { z } from 'zod';

/** One part of a path: refuses what would leave the part, such as a slash or "..". */
const segment = z
	.union([z.string().min(1), z.number()])
	.refine(
		(value) => !/^\.{1,2}$|[\\/\u0000-\u001f\u007f]/.test(String(value)),
		'Not a valid id',
	);
/** Ids are accepted as text or as a number, so one read from a reply works as it is. */
const id = z.union([z.string().min(1), z.number()]);
// Replies: a number or text is accepted where the API documents either, so a loose field never hides a result.
const text = z.union([z.string(), z.number()]);
const count = z.union([z.number(), z.string()]);
const flag = z.union([z.boolean(), z.number(), z.string()]);
// The API reference leaves these open: settings, custom field values and the answers to a request.
const open = z.json();
// The API reference does not say what comes back. false, 0 or a word is not taken for a finished change.
const done = z.union([
	z.record(z.string(), z.json()),
	z.array(z.json()),
	z.literal(true),
]);
// The API reference leaves these open: settings, custom field values and the answers to a request.
const map = z.record(z.string(), z.json());

/** An exact moment, such as 2026-06-01T12:00:00Z. */
const instant = z.iso.datetime({ offset: true });

const relatedReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
});
const activityExpandedReply = z.looseObject({
	id: text.nullish(),
	createdAt: text.nullish(),
	projectId: text.nullish(),
	resourceType: text.nullish(),
	resourceId: text.nullish(),
	action: text.nullish(),
	field: text.nullish(),
	actionResourceId: text.nullish(),
	previousValue: open.nullish(),
	nextValue: open.nullish(),
	text: text.nullish(),
	createdById: text.nullish(),
	createdByType: text.nullish(),
	project: relatedReply.nullish(),
	createdBy: relatedReply.nullish(),
});
const actorReply = z.looseObject({
	id: text.nullish(),
	type: text.nullish(),
	displayName: text.nullish(),
	memberId: text.nullish(),
	agentId: text.nullish(),
	tombstonedAt: text.nullish(),
});
const chatExpandedReply = z.looseObject({
	id: text.nullish(),
	createdAt: text.nullish(),
	updatedAt: text.nullish(),
	createdByActorId: text.nullish(),
	updatedByActorId: text.nullish(),
	createdByActorType: text.nullish(),
	updatedByActorType: text.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	type: text.nullish(),
	teamId: text.nullish(),
	projectId: text.nullish(),
	pinnedMessageId: text.nullish(),
	lastMessageAt: text.nullish(),
	members: z
		.array(
			z.looseObject({
				id: text.nullish(),
				memberId: text.nullish(),
				isOwner: flag.nullish(),
				isMuted: flag.nullish(),
				joined: text.nullish(),
			}),
		)
		.nullish(),
	project: relatedReply.nullish(),
	createdByActor: relatedReply.nullish(),
	updatedByActor: relatedReply.nullish(),
});
const checkInExpandedReply = z.looseObject({
	id: text.nullish(),
	createdAt: text.nullish(),
	updatedAt: text.nullish(),
	createdByActorId: text.nullish(),
	updatedByActorId: text.nullish(),
	createdByActorType: text.nullish(),
	updatedByActorType: text.nullish(),
	name: text.nullish(),
	notifyTypes: z.array(text).nullish(),
	requestType: text.nullish(),
	formId: text.nullish(),
	recurringRuleId: text.nullish(),
	form: relatedReply.nullish(),
	recurringRule: relatedReply.nullish(),
	createdByActor: relatedReply.nullish(),
	assignees: z.array(relatedReply).nullish(),
	subscribers: z.array(relatedReply).nullish(),
	requests: z.array(relatedReply).nullish(),
});
const memberReply = z.looseObject({
	id: text.nullish(),
	userId: text.nullish(),
	name: text.nullish(),
	email: text.nullish(),
	avatar: text.nullish(),
	initials: text.nullish(),
	color: text.nullish(),
	online: flag.nullish(),
	tzIana: text.nullish(),
	pending: flag.nullish(),
	removed: flag.nullish(),
	roleId: text.nullish(),
	theme: text.nullish(),
	storyPointsCapacity: count.nullish(),
	workingHours: map.nullish(),
});
const checkInRequestExpandedReply = z.looseObject({
	id: text.nullish(),
	createdAt: text.nullish(),
	updatedAt: text.nullish(),
	checkInId: text.nullish(),
	reminderSentAt: text.nullish(),
	assignees: z
		.array(
			z.looseObject({
				id: text.nullish(),
				name: text.nullish(),
				email: text.nullish(),
				avatar: text.nullish(),
				initials: text.nullish(),
				color: text.nullish(),
				online: flag.nullish(),
				tzIana: text.nullish(),
			}),
		)
		.nullish(),
	respondedBy: z
		.array(
			z.looseObject({
				id: text.nullish(),
				name: text.nullish(),
				email: text.nullish(),
				avatar: text.nullish(),
				initials: text.nullish(),
				color: text.nullish(),
				online: flag.nullish(),
				tzIana: text.nullish(),
			}),
		)
		.nullish(),
	checkIn: relatedReply.nullish(),
});
const checklistExpandedReply = z.looseObject({
	id: text.nullish(),
	createdAt: text.nullish(),
	updatedAt: text.nullish(),
	createdByActorId: text.nullish(),
	updatedByActorId: text.nullish(),
	createdByActorType: text.nullish(),
	updatedByActorType: text.nullish(),
	name: text.nullish(),
	order: count.nullish(),
	taskId: text.nullish(),
	task: relatedReply.nullish(),
	checklistItems: z.array(relatedReply).nullish(),
	createdByActor: relatedReply.nullish(),
	updatedByActor: relatedReply.nullish(),
});
const checklistItemExpandedReply = z.looseObject({
	id: text.nullish(),
	createdAt: text.nullish(),
	updatedAt: text.nullish(),
	createdByActorId: text.nullish(),
	updatedByActorId: text.nullish(),
	createdByActorType: text.nullish(),
	updatedByActorType: text.nullish(),
	name: text.nullish(),
	order: count.nullish(),
	completed: flag.nullish(),
	checklistId: text.nullish(),
	checklist: relatedReply.nullish(),
	createdByActor: relatedReply.nullish(),
	updatedByActor: relatedReply.nullish(),
});
const customFieldReply = z.looseObject({
	id: text.nullish(),
	createdAt: text.nullish(),
	updatedAt: text.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	type: text.nullish(),
	associations: z.array(text).nullish(),
	currency: text.nullish(),
	inLibrary: flag.nullish(),
	teamId: text.nullish(),
	options: z
		.array(
			z.looseObject({
				id: text.nullish(),
				value: text.nullish(),
				color: text.nullish(),
			}),
		)
		.nullish(),
	hiddenFor: z
		.array(z.looseObject({ id: text.nullish(), name: text.nullish() }))
		.nullish(),
});
const documentExpandedReply = z.looseObject({
	id: text.nullish(),
	createdAt: text.nullish(),
	updatedAt: text.nullish(),
	createdByActorId: text.nullish(),
	updatedByActorId: text.nullish(),
	createdByActorType: text.nullish(),
	updatedByActorType: text.nullish(),
	purgeAt: text.nullish(),
	deletedById: text.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	archived: flag.nullish(),
	accessType: text.nullish(),
	type: text.nullish(),
	subtype: text.nullish(),
	projectId: text.nullish(),
	authorId: text.nullish(),
	parentDocumentId: text.nullish(),
	folderId: text.nullish(),
	locked: flag.nullish(),
	externalId: text.nullish(),
	externalEmbedUrl: text.nullish(),
	url: text.nullish(),
	project: relatedReply.nullish(),
	author: relatedReply.nullish(),
	parentDocument: relatedReply.nullish(),
	deletedBy: relatedReply.nullish(),
	createdByActor: relatedReply.nullish(),
	updatedByActor: relatedReply.nullish(),
	labels: z.array(relatedReply).nullish(),
});
const labelReply = z.looseObject({
	id: text.nullish(),
	createdAt: text.nullish(),
	updatedAt: text.nullish(),
	createdByActorId: text.nullish(),
	updatedByActorId: text.nullish(),
	createdByActorType: text.nullish(),
	updatedByActorType: text.nullish(),
	purgeAt: text.nullish(),
	deletedById: text.nullish(),
	name: text.nullish(),
	color: text.nullish(),
	default: flag.nullish(),
	type: text.nullish(),
	description: text.nullish(),
});
const fileExpandedReply = z.looseObject({
	id: text.nullish(),
	createdAt: text.nullish(),
	updatedAt: text.nullish(),
	createdByActorId: text.nullish(),
	updatedByActorId: text.nullish(),
	createdByActorType: text.nullish(),
	updatedByActorType: text.nullish(),
	purgeAt: text.nullish(),
	deletedById: text.nullish(),
	name: text.nullish(),
	size: count.nullish(),
	url: text.nullish(),
	processed: flag.nullish(),
	download: text.nullish(),
	thumbnail: text.nullish(),
	folderStack: z.array(text).nullish(),
	subscribers: z.array(z.looseObject({ id: text.nullish() })).nullish(),
	labels: z.array(z.looseObject({ id: text.nullish() })).nullish(),
	uploaderId: text.nullish(),
	projectId: text.nullish(),
	taskId: text.nullish(),
	documentId: text.nullish(),
	messageId: text.nullish(),
	folderId: text.nullish(),
	annotationTaskId: text.nullish(),
	uploader: relatedReply.nullish(),
	deletedBy: relatedReply.nullish(),
	createdByActor: relatedReply.nullish(),
	updatedByActor: relatedReply.nullish(),
	project: relatedReply.nullish(),
	task: relatedReply.nullish(),
	document: relatedReply.nullish(),
	message: relatedReply.nullish(),
	annotationTask: relatedReply.nullish(),
	annotations: z.array(relatedReply).nullish(),
});
const formExpandedReply = z.looseObject({
	id: text.nullish(),
	createdAt: text.nullish(),
	updatedAt: text.nullish(),
	createdByActorId: text.nullish(),
	updatedByActorId: text.nullish(),
	createdByActorType: text.nullish(),
	updatedByActorType: text.nullish(),
	purgeAt: text.nullish(),
	deletedById: text.nullish(),
	name: text.nullish(),
	automation: text.nullish(),
	targetStatusId: text.nullish(),
	targetListId: text.nullish(),
	meta: z
		.looseObject({ title: text.nullish(), description: text.nullish() })
		.nullish(),
	success: z
		.looseObject({
			title: text.nullish(),
			description: text.nullish(),
			image: text.nullish(),
			redirect_url: text.nullish(),
			email: z
				.looseObject({
					email_field_fe_id: text.nullish(),
					subject: text.nullish(),
					content: text.nullish(),
				})
				.nullish(),
		})
		.nullish(),
	multiSubmit: flag.nullish(),
	collectPartial: flag.nullish(),
	docAccessType: text.nullish(),
	url: text.nullish(),
	projectId: text.nullish(),
	createdById: text.nullish(),
	fields: z
		.array(
			z.looseObject({
				id: text.nullish(),
				type: text.nullish(),
				label: text.nullish(),
				required: flag.nullish(),
				useAsTaskName: flag.nullish(),
				order: z.union([count, text]).nullish(),
				clientKey: text.nullish(),
				description: text.nullish(),
				randomize: flag.nullish(),
				withOther: flag.nullish(),
				minChoices: count.nullish(),
				maxChoices: count.nullish(),
				taskField: z
					.looseObject({ id: text.nullish(), type: text.nullish() })
					.nullish(),
				condition: z
					.looseObject({
						field_fe_id: text.nullish(),
						type: text.nullish(),
						value: text.nullish(),
					})
					.nullish(),
				statusCondition: z
					.looseObject({
						resource_type: text.nullish(),
						match_resource_id: text.nullish(),
						no_match_resource_id: text.nullish(),
						value: text.nullish(),
						type: text.nullish(),
					})
					.nullish(),
				listCondition: z
					.looseObject({
						resource_type: text.nullish(),
						match_resource_id: text.nullish(),
						no_match_resource_id: text.nullish(),
						value: text.nullish(),
						type: text.nullish(),
					})
					.nullish(),
				createdAt: text.nullish(),
				updatedAt: text.nullish(),
				options: z
					.array(
						z.looseObject({
							id: text.nullish(),
							value: text.nullish(),
							createdAt: text.nullish(),
							updatedAt: text.nullish(),
						}),
					)
					.nullish(),
			}),
		)
		.nullish(),
	project: relatedReply.nullish(),
	createdByActor: relatedReply.nullish(),
	updatedByActor: relatedReply.nullish(),
	deletedBy: relatedReply.nullish(),
});
const goalExpandedReply = z.looseObject({
	id: text.nullish(),
	createdAt: text.nullish(),
	updatedAt: text.nullish(),
	createdByActorId: text.nullish(),
	updatedByActorId: text.nullish(),
	createdByActorType: text.nullish(),
	updatedByActorType: text.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	accessType: text.nullish(),
	goalSourceType: text.nullish(),
	trackMetricType: text.nullish(),
	targetType: text.nullish(),
	goalSourceValue: text.nullish(),
	goalSourceOption: text.nullish(),
	trackMetricValue: text.nullish(),
	targetValue: count.nullish(),
	progressTotal: count.nullish(),
	progressCompleted: count.nullish(),
	endAt: text.nullish(),
	completedAt: text.nullish(),
	teamId: text.nullish(),
	ownerId: text.nullish(),
	goalGroupId: text.nullish(),
	owner: relatedReply.nullish(),
	goalGroup: relatedReply.nullish(),
	members: z.array(relatedReply).nullish(),
	tasks: z.array(relatedReply).nullish(),
	lists: z.array(relatedReply).nullish(),
	createdByActor: relatedReply.nullish(),
	updatedByActor: relatedReply.nullish(),
});
const goalGroupExpandedReply = z.looseObject({
	id: text.nullish(),
	createdAt: text.nullish(),
	updatedAt: text.nullish(),
	createdByActorId: text.nullish(),
	updatedByActorId: text.nullish(),
	createdByActorType: text.nullish(),
	updatedByActorType: text.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	goals: z.array(relatedReply).nullish(),
	createdByActor: relatedReply.nullish(),
});
const labelExpandedReply = z.looseObject({
	id: text.nullish(),
	createdAt: text.nullish(),
	updatedAt: text.nullish(),
	createdByActorId: text.nullish(),
	updatedByActorId: text.nullish(),
	createdByActorType: text.nullish(),
	updatedByActorType: text.nullish(),
	purgeAt: text.nullish(),
	deletedById: text.nullish(),
	name: text.nullish(),
	color: text.nullish(),
	default: flag.nullish(),
	type: text.nullish(),
	description: text.nullish(),
	createdByActor: relatedReply.nullish(),
	deletedBy: relatedReply.nullish(),
});
const listExpandedReply = z.looseObject({
	id: text.nullish(),
	createdAt: text.nullish(),
	updatedAt: text.nullish(),
	createdByActorId: text.nullish(),
	updatedByActorId: text.nullish(),
	createdByActorType: text.nullish(),
	updatedByActorType: text.nullish(),
	archived: flag.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	start: text.nullish(),
	end: text.nullish(),
	order: count.nullish(),
	color: text.nullish(),
	isMilestone: flag.nullish(),
	projectId: text.nullish(),
	dependencyId: text.nullish(),
	statusId: text.nullish(),
	createdByActor: relatedReply.nullish(),
	updatedByActor: relatedReply.nullish(),
	project: relatedReply.nullish(),
	dependency: relatedReply.nullish(),
	recurringRule: relatedReply.nullish(),
	status: relatedReply.nullish(),
	assignees: z.array(relatedReply).nullish(),
	hiddenFor: z.array(relatedReply).nullish(),
	goals: z.array(relatedReply).nullish(),
	customFields: z.array(relatedReply).nullish(),
	tasks: z.array(relatedReply).nullish(),
});
const roleReply = z.looseObject({
	id: text.nullish(),
	createdAt: text.nullish(),
	updatedAt: text.nullish(),
	createdByActorId: text.nullish(),
	updatedByActorId: text.nullish(),
	createdByActorType: text.nullish(),
	updatedByActorType: text.nullish(),
	name: text.nullish(),
	editable: flag.nullish(),
	permissions: z.array(text).nullish(),
	initialScreen: text.nullish(),
	seePeopleFromOtherProjects: flag.nullish(),
});
const goalReply = z.looseObject({
	id: text.nullish(),
	createdAt: text.nullish(),
	updatedAt: text.nullish(),
	createdByActorId: text.nullish(),
	updatedByActorId: text.nullish(),
	createdByActorType: text.nullish(),
	updatedByActorType: text.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	accessType: text.nullish(),
	goalSourceType: text.nullish(),
	trackMetricType: text.nullish(),
	targetType: text.nullish(),
	goalSourceValue: text.nullish(),
	goalSourceOption: text.nullish(),
	trackMetricValue: text.nullish(),
	targetValue: count.nullish(),
	progressTotal: count.nullish(),
	progressCompleted: count.nullish(),
	endAt: text.nullish(),
	completedAt: text.nullish(),
	teamId: text.nullish(),
	ownerId: text.nullish(),
	goalGroupId: text.nullish(),
});
const memberExpandedReply = z.looseObject({
	id: text.nullish(),
	userId: text.nullish(),
	name: text.nullish(),
	email: text.nullish(),
	avatar: text.nullish(),
	initials: text.nullish(),
	color: text.nullish(),
	online: flag.nullish(),
	tzIana: text.nullish(),
	pending: flag.nullish(),
	removed: flag.nullish(),
	roleId: text.nullish(),
	theme: text.nullish(),
	storyPointsCapacity: count.nullish(),
	workingHours: map.nullish(),
	customFields: z.array(relatedReply).nullish(),
});
const messageExpandedReply = z.looseObject({
	id: text.nullish(),
	createdAt: text.nullish(),
	updatedAt: text.nullish(),
	createdByActorId: text.nullish(),
	updatedByActorId: text.nullish(),
	createdByActorType: text.nullish(),
	updatedByActorType: text.nullish(),
	purgeAt: text.nullish(),
	deletedById: text.nullish(),
	teamId: text.nullish(),
	text: text.nullish(),
	url: text.nullish(),
	type: text.nullish(),
	subtype: text.nullish(),
	isEdited: flag.nullish(),
	hideLinkPreview: flag.nullish(),
	botName: text.nullish(),
	botAvatar: text.nullish(),
	viaApp: text.nullish(),
	audioDuration: count.nullish(),
	editHistory: z
		.array(
			z.looseObject({
				id: text.nullish(),
				timestamp: text.nullish(),
				actorId: text.nullish(),
				source: text.nullish(),
			}),
		)
		.nullish(),
	authorId: text.nullish(),
	chatId: text.nullish(),
	taskId: text.nullish(),
	documentId: text.nullish(),
	fileId: text.nullish(),
	annotationId: text.nullish(),
	parentMessageId: text.nullish(),
	sharedDocumentId: text.nullish(),
	replyToMessageId: text.nullish(),
	replyTo: z
		.looseObject({
			kind: text.nullish(),
			id: text.nullish(),
			authorId: text.nullish(),
			text: text.nullish(),
			type: text.nullish(),
			attachment: z
				.looseObject({
					id: text.nullish(),
					name: text.nullish(),
					mimeType: text.nullish(),
				})
				.nullish(),
			edited: flag.nullish(),
			deleted: flag.nullish(),
			unavailable: flag.nullish(),
			createdAt: text.nullish(),
		})
		.nullish(),
	sentToChatId: text.nullish(),
	sentToChatAt: text.nullish(),
	sentToChat: flag.nullish(),
	forwardedFrom: z
		.looseObject({
			authorName: text.nullish(),
			chatName: text.nullish(),
			sourceMessageId: text.nullish(),
			sourceChatId: text.nullish(),
		})
		.nullish(),
	mentions: z
		.array(
			z.looseObject({
				glyph: text.nullish(),
				type: text.nullish(),
				id: text.nullish(),
				name: text.nullish(),
			}),
		)
		.nullish(),
	repliesCount: count.nullish(),
	repliers: z.array(text).nullish(),
	author: relatedReply.nullish(),
	deletedBy: relatedReply.nullish(),
	createdByActor: relatedReply.nullish(),
	updatedByActor: relatedReply.nullish(),
	chat: relatedReply.nullish(),
	task: relatedReply.nullish(),
	document: relatedReply.nullish(),
	file: relatedReply.nullish(),
	annotation: relatedReply.nullish(),
	parentMessage: relatedReply.nullish(),
	sharedDocument: relatedReply.nullish(),
	tagged: z.array(relatedReply).nullish(),
	seenBy: z.array(relatedReply).nullish(),
	hiddenFor: z.array(relatedReply).nullish(),
	files: z.array(relatedReply).nullish(),
	replies: z.array(relatedReply).nullish(),
});
const notificationReply = z.looseObject({
	id: text.nullish(),
	type: text.nullish(),
	action: text.nullish(),
	title: text.nullish(),
	message: text.nullish(),
	url: text.nullish(),
	isRead: flag.nullish(),
	createdAt: text.nullish(),
	projectId: text.nullish(),
	triggeredById: text.nullish(),
	associationType: text.nullish(),
	associationId: text.nullish(),
	agentId: text.nullish(),
});
const portfolioExpandedReply = z.looseObject({
	id: text.nullish(),
	createdAt: text.nullish(),
	updatedAt: text.nullish(),
	createdByActorId: text.nullish(),
	updatedByActorId: text.nullish(),
	createdByActorType: text.nullish(),
	updatedByActorType: text.nullish(),
	purgeAt: text.nullish(),
	deletedById: text.nullish(),
	name: text.nullish(),
	icon: text.nullish(),
	initials: text.nullish(),
	color: text.nullish(),
	secondaryColor: text.nullish(),
	isGeneral: flag.nullish(),
	order: count.nullish(),
	ownerId: text.nullish(),
	description: text.nullish(),
	owner: relatedReply.nullish(),
	createdByActor: relatedReply.nullish(),
	updatedByActor: relatedReply.nullish(),
	deletedBy: relatedReply.nullish(),
	members: z.array(relatedReply).nullish(),
});
const projectExpandedReply = z.looseObject({
	id: text.nullish(),
	createdAt: text.nullish(),
	updatedAt: text.nullish(),
	createdByActorId: text.nullish(),
	updatedByActorId: text.nullish(),
	createdByActorType: text.nullish(),
	updatedByActorType: text.nullish(),
	purgeAt: text.nullish(),
	deletedById: text.nullish(),
	archived: flag.nullish(),
	niceId: text.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	icon: text.nullish(),
	initials: text.nullish(),
	color: text.nullish(),
	secondaryColor: text.nullish(),
	portfolioId: text.nullish(),
	url: text.nullish(),
	accessType: text.nullish(),
	modules: z.array(text).nullish(),
	defaultTasksView: text.nullish(),
	hiddenListColumns: z.array(text).nullish(),
	listColumnsOrder: z.array(text).nullish(),
	customFieldsOrder: z.array(text).nullish(),
	taskCustomFieldsOrder: z.array(text).nullish(),
	listCustomFieldsOrder: z.array(text).nullish(),
	autoMilestones: flag.nullish(),
	estimationUnit: text.nullish(),
	branchTemplate: text.nullish(),
	hideUsersFromGuests: flag.nullish(),
	subtaskStatusEnabled: flag.nullish(),
	queryAllFiles: flag.nullish(),
	projectFolderId: text.nullish(),
	ownerId: text.nullish(),
	discussionChatId: text.nullish(),
	defaultStatusId: text.nullish(),
	createdByActor: relatedReply.nullish(),
	updatedByActor: relatedReply.nullish(),
	deletedBy: relatedReply.nullish(),
	members: z.array(relatedReply).nullish(),
	portfolio: relatedReply.nullish(),
	discussionChat: z.array(relatedReply).nullish(),
	customFields: z.array(relatedReply).nullish(),
});
const projectActivityExpandedReply = z.looseObject({
	id: text.nullish(),
	createdAt: text.nullish(),
	projectId: text.nullish(),
	type: text.nullish(),
	taskId: text.nullish(),
	listId: text.nullish(),
	documentId: text.nullish(),
	fileId: text.nullish(),
	memberId: text.nullish(),
	triggeredById: text.nullish(),
	project: relatedReply.nullish(),
	task: relatedReply.nullish(),
	list: relatedReply.nullish(),
	document: relatedReply.nullish(),
	file: relatedReply.nullish(),
	triggeredBy: relatedReply.nullish(),
});
const projectFolderExpandedReply = z.looseObject({
	id: text.nullish(),
	createdAt: text.nullish(),
	updatedAt: text.nullish(),
	createdByActorId: text.nullish(),
	updatedByActorId: text.nullish(),
	createdByActorType: text.nullish(),
	updatedByActorType: text.nullish(),
	name: text.nullish(),
	order: count.nullish(),
	portfolioId: text.nullish(),
	portfolio: relatedReply.nullish(),
	projects: z.array(relatedReply).nullish(),
	createdByActor: relatedReply.nullish(),
	updatedByActor: relatedReply.nullish(),
});
const recurringRuleExpandedReply = z.looseObject({
	id: text.nullish(),
	createdAt: text.nullish(),
	updatedAt: text.nullish(),
	createdByActorId: text.nullish(),
	updatedByActorId: text.nullish(),
	createdByActorType: text.nullish(),
	updatedByActorType: text.nullish(),
	type: text.nullish(),
	cron: text.nullish(),
	schedule: z.union([map, z.array(open), text]).nullish(),
	cloneFields: z.union([z.array(text), z.array(open), map, text]).nullish(),
	dateOffsets: z
		.union([
			z.array(z.looseObject({ type: text.nullish(), offset: count.nullish() })),
			z.array(open),
			map,
			text,
		])
		.nullish(),
	end: text.nullish(),
	weekParity: text.nullish(),
	recurOnDateOnly: flag.nullish(),
	triggerStatusId: text.nullish(),
	onComplete: flag.nullish(),
	sourceTaskId: text.nullish(),
	nextRecurrenceAt: text.nullish(),
	targetStatusId: text.nullish(),
	tzIana: text.nullish(),
	tzOffset: count.nullish(),
	sourceTask: relatedReply.nullish(),
	targetStatus: relatedReply.nullish(),
	createdByActor: relatedReply.nullish(),
	updatedByActor: relatedReply.nullish(),
});
const reminderExpandedReply = z.looseObject({
	id: text.nullish(),
	createdAt: text.nullish(),
	updatedAt: text.nullish(),
	createdByActorId: text.nullish(),
	updatedByActorId: text.nullish(),
	createdByActorType: text.nullish(),
	updatedByActorType: text.nullish(),
	date: text.nullish(),
	type: text.nullish(),
	taskId: text.nullish(),
	createdById: text.nullish(),
	task: relatedReply.nullish(),
	createdByActor: relatedReply.nullish(),
	updatedByActor: relatedReply.nullish(),
});
const roleExpandedReply = z.looseObject({
	id: text.nullish(),
	createdAt: text.nullish(),
	updatedAt: text.nullish(),
	createdByActorId: text.nullish(),
	updatedByActorId: text.nullish(),
	createdByActorType: text.nullish(),
	updatedByActorType: text.nullish(),
	name: text.nullish(),
	editable: flag.nullish(),
	permissions: z.array(text).nullish(),
	initialScreen: text.nullish(),
	seePeopleFromOtherProjects: flag.nullish(),
	createdByActor: relatedReply.nullish(),
});
const statusExpandedReply = z.looseObject({
	id: text.nullish(),
	createdAt: text.nullish(),
	updatedAt: text.nullish(),
	createdByActorId: text.nullish(),
	updatedByActorId: text.nullish(),
	createdByActorType: text.nullish(),
	updatedByActorType: text.nullish(),
	name: text.nullish(),
	color: text.nullish(),
	order: count.nullish(),
	archived: flag.nullish(),
	requiresApproval: flag.nullish(),
	enterableFromIds: z.array(text).nullish(),
	description: text.nullish(),
	projectId: text.nullish(),
	listId: text.nullish(),
	createdByActor: relatedReply.nullish(),
	project: relatedReply.nullish(),
	assignees: z.array(relatedReply).nullish(),
	hiddenFor: z.array(relatedReply).nullish(),
	list: relatedReply.nullish(),
	tasks: z.array(relatedReply).nullish(),
	recurringRules: z.array(relatedReply).nullish(),
});
const taskExpandedReply = z.looseObject({
	id: text.nullish(),
	createdAt: text.nullish(),
	updatedAt: text.nullish(),
	createdByActorId: text.nullish(),
	updatedByActorId: text.nullish(),
	createdByActorType: text.nullish(),
	updatedByActorType: text.nullish(),
	archived: flag.nullish(),
	archivedAt: text.nullish(),
	archivedById: text.nullish(),
	niceId: text.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	completed: flag.nullish(),
	projectId: text.nullish(),
	listId: text.nullish(),
	statusId: text.nullish(),
	parentTaskId: text.nullish(),
	dependencyId: text.nullish(),
	recurringRuleId: text.nullish(),
	startAt: text.nullish(),
	dueAt: text.nullish(),
	completedAt: text.nullish(),
	remindAt: text.nullish(),
	storyPoints: count.nullish(),
	estimate: count.nullish(),
	order: count.nullish(),
	orderList: count.nullish(),
	banner: text.nullish(),
	embedUrl: text.nullish(),
	clientVisible: flag.nullish(),
	url: text.nullish(),
	identifier: text.nullish(),
	devLinks: z
		.looseObject({
			pullRequests: z
				.array(
					z.looseObject({
						url: text.nullish(),
						title: text.nullish(),
						number: count.nullish(),
						state: text.nullish(),
					}),
				)
				.nullish(),
			branches: z
				.array(z.looseObject({ name: text.nullish(), url: text.nullish() }))
				.nullish(),
			commits: z
				.array(
					z.looseObject({
						sha: text.nullish(),
						url: text.nullish(),
						message: text.nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
	approval: z
		.looseObject({
			state: text.nullish(),
			statusId: text.nullish(),
			requestId: text.nullish(),
		})
		.nullish(),
	sentByClient: text.nullish(),
	createdById: text.nullish(),
	completedById: text.nullish(),
	project: relatedReply.nullish(),
	status: relatedReply.nullish(),
	list: relatedReply.nullish(),
	parentTask: relatedReply.nullish(),
	dependency: relatedReply.nullish(),
	recurringRule: relatedReply.nullish(),
	createdBy: relatedReply.nullish(),
	archivedBy: relatedReply.nullish(),
	completedBy: relatedReply.nullish(),
	createdByActor: relatedReply.nullish(),
	updatedByActor: relatedReply.nullish(),
	assignees: z.array(relatedReply).nullish(),
	labels: z.array(relatedReply).nullish(),
	subscribers: z.array(relatedReply).nullish(),
	hiddenFor: z.array(relatedReply).nullish(),
	connectedTasks: z.array(relatedReply).nullish(),
	subtasks: z.array(relatedReply).nullish(),
	messages: z.array(relatedReply).nullish(),
	checklists: z.array(relatedReply).nullish(),
	files: z.array(relatedReply).nullish(),
	customFields: z.array(relatedReply).nullish(),
});
const taskReply = z.looseObject({
	id: text.nullish(),
	createdAt: text.nullish(),
	updatedAt: text.nullish(),
	createdByActorId: text.nullish(),
	updatedByActorId: text.nullish(),
	createdByActorType: text.nullish(),
	updatedByActorType: text.nullish(),
	archived: flag.nullish(),
	archivedAt: text.nullish(),
	archivedById: text.nullish(),
	niceId: text.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	completed: flag.nullish(),
	projectId: text.nullish(),
	listId: text.nullish(),
	statusId: text.nullish(),
	parentTaskId: text.nullish(),
	dependencyId: text.nullish(),
	recurringRuleId: text.nullish(),
	startAt: text.nullish(),
	dueAt: text.nullish(),
	completedAt: text.nullish(),
	remindAt: text.nullish(),
	storyPoints: count.nullish(),
	estimate: count.nullish(),
	order: count.nullish(),
	orderList: count.nullish(),
	banner: text.nullish(),
	embedUrl: text.nullish(),
	clientVisible: flag.nullish(),
	url: text.nullish(),
	identifier: text.nullish(),
	devLinks: z
		.looseObject({
			pullRequests: z
				.array(
					z.looseObject({
						url: text.nullish(),
						title: text.nullish(),
						number: count.nullish(),
						state: text.nullish(),
					}),
				)
				.nullish(),
			branches: z
				.array(z.looseObject({ name: text.nullish(), url: text.nullish() }))
				.nullish(),
			commits: z
				.array(
					z.looseObject({
						sha: text.nullish(),
						url: text.nullish(),
						message: text.nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
	approval: z
		.looseObject({
			state: text.nullish(),
			statusId: text.nullish(),
			requestId: text.nullish(),
		})
		.nullish(),
	sentByClient: text.nullish(),
	createdById: text.nullish(),
	completedById: text.nullish(),
});
const taskHandoffExpandedReply = z.looseObject({
	id: text.nullish(),
	createdAt: text.nullish(),
	updatedAt: text.nullish(),
	createdByActorId: text.nullish(),
	updatedByActorId: text.nullish(),
	createdByActorType: text.nullish(),
	updatedByActorType: text.nullish(),
	taskId: text.nullish(),
	schema: text.nullish(),
	summary: text.nullish(),
	body: map.nullish(),
	task: relatedReply.nullish(),
	createdByActor: relatedReply.nullish(),
	updatedByActor: relatedReply.nullish(),
});
const taskRequestExpandedReply = z.looseObject({
	id: text.nullish(),
	createdAt: text.nullish(),
	updatedAt: text.nullish(),
	taskId: text.nullish(),
	parentTaskId: text.nullish(),
	kind: text.nullish(),
	status: text.nullish(),
	effectiveStatus: text.nullish(),
	detail: text.nullish(),
	requestedSchema: z
		.looseObject({
			fields: z
				.array(
					z.union([
						z.looseObject({
							key: text.nullish(),
							label: text.nullish(),
							description: text.nullish(),
							required: flag.nullish(),
							type: text.nullish(),
						}),
						z.looseObject({
							key: text.nullish(),
							label: text.nullish(),
							description: text.nullish(),
							required: flag.nullish(),
							type: text.nullish(),
							slots: z
								.array(
									z.looseObject({
										key: open.nullish(),
										label: open.nullish(),
										maxFiles: open.nullish(),
										accept: open.nullish(),
									}),
								)
								.nullish(),
						}),
					]),
				)
				.nullish(),
			amount: z
				.looseObject({ value: count.nullish(), currency: text.nullish() })
				.nullish(),
			card: z
				.looseObject({
					category: text.nullish(),
					facts: z.array(text).nullish(),
					whatWillHappen: z.array(text).nullish(),
					whyNow: text.nullish(),
					preview: z
						.looseObject({
							label: text.nullish(),
							text: text.nullish(),
							byline: text.nullish(),
						})
						.nullish(),
					resource: z
						.looseObject({
							path: text.nullish(),
							items: z.array(text).nullish(),
						})
						.nullish(),
					diff: z
						.looseObject({
							label: text.nullish(),
							lines: z
								.array(
									z.looseObject({
										before: text.nullish(),
										after: text.nullish(),
									}),
								)
								.nullish(),
							limit: count.nullish(),
						})
						.nullish(),
					changes: z
						.array(
							z.looseObject({
								title: text.nullish(),
								reason: text.nullish(),
								source: text.nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
		})
		.nullish(),
	risk: text.nullish(),
	subject: z
		.looseObject({
			type: text.nullish(),
			id: text.nullish(),
			version: text.nullish(),
		})
		.nullish(),
	signOff: z
		.looseObject({ statusId: text.nullish(), returnStatusId: text.nullish() })
		.nullish(),
	cleared: z
		.looseObject({ at: text.nullish(), reason: text.nullish() })
		.nullish(),
	onApproveStatusId: text.nullish(),
	dueAt: text.nullish(),
	revision: count.nullish(),
	round: count.nullish(),
	requesterMemberId: text.nullish(),
	createdChannel: text.nullish(),
	recipients: z
		.array(
			z.looseObject({
				id: text.nullish(),
				memberId: text.nullish(),
				contactId: text.nullish(),
				email: text.nullish(),
				name: text.nullish(),
				state: text.nullish(),
				sentAt: text.nullish(),
				deliveredAt: text.nullish(),
				firstSeenAt: text.nullish(),
				lastSeenAt: text.nullish(),
				seenCount: count.nullish(),
				answeredAt: text.nullish(),
			}),
		)
		.nullish(),
	currentRound: z
		.looseObject({
			round: count.nullish(),
			name: text.nullish(),
			response: map.nullish(),
			respondedByMemberId: text.nullish(),
			respondedByContactId: text.nullish(),
			respondedAt: text.nullish(),
			respondedChannel: text.nullish(),
			approvedSubjectVersion: text.nullish(),
			sideEffectStatus: text.nullish(),
			sideEffectError: text.nullish(),
		})
		.nullish(),
	createdByActorId: text.nullish(),
	task: relatedReply.nullish(),
	createdByActor: relatedReply.nullish(),
});
const timeEntryExpandedReply = z.looseObject({
	id: text.nullish(),
	createdAt: text.nullish(),
	updatedAt: text.nullish(),
	description: text.nullish(),
	start: text.nullish(),
	end: text.nullish(),
	manual: flag.nullish(),
	projectId: text.nullish(),
	memberId: text.nullish(),
	taskId: text.nullish(),
	taskNiceId: text.nullish(),
	taskName: text.nullish(),
	member: relatedReply.nullish(),
});
const webhookExpandedReply = z.looseObject({
	id: text.nullish(),
	createdAt: text.nullish(),
	updatedAt: text.nullish(),
	createdByActorId: text.nullish(),
	updatedByActorId: text.nullish(),
	createdByActorType: text.nullish(),
	updatedByActorType: text.nullish(),
	purgeAt: text.nullish(),
	deletedById: text.nullish(),
	name: text.nullish(),
	url: text.nullish(),
	events: z.array(text).nullish(),
	apiVersion: text.nullish(),
	active: flag.nullish(),
	createdById: text.nullish(),
	lastDeliveredAt: text.nullish(),
	failCount: count.nullish(),
	createdByActor: relatedReply.nullish(),
	updatedByActor: relatedReply.nullish(),
});

export const niftyEndpointInputSchemas = {
	'activities.list': z.strictObject({
		projectId: id
			.optional()
			.describe(
				'Restrict the list to one project. An activity list must pass this, or filter by resourceId; a list with none of them is rejected with 400 project_not_specified.',
			),
		sort: z
			.enum(['createdAt', '-createdAt'])
			.optional()
			.describe(
				'Field to sort by. Put - in front for the opposite order. Default: -createdAt.',
			),
		cursor: z.string().optional().describe('nextCursor of the page before.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Rows per page, 1 to 200. Default: 50.'),
		includeTotal: z
			.boolean()
			.optional()
			.describe('Count all matching rows too, in total.'),
		expand: z
			.array(z.enum(['project', 'createdBy']))
			.min(1)
			.optional()
			.describe('Related records to return inline instead of only their ids.'),
		projectIdIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		resourceType: z.enum(['task', 'project', 'list']).optional(),
		resourceTypeIn: z
			.array(z.enum(['task', 'project', 'list']))
			.min(1)
			.optional()
			.describe('One or more of these.'),
		resourceId: id.optional(),
		resourceIdIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		action: z
			.enum([
				'hello',
				'joinProject',
				'joinChat',
				'createTask',
				'archiveTask',
				'unarchiveTask',
				'addTaskDeadline',
				'removeTaskDeadline',
				'completeTask',
				'moveTask',
				'moveSubtask',
				'convertToTask',
				'untieTask',
				'tieTask',
				'assignTask',
				'unassignTask',
				'moveProject',
				'meetingStart',
				'meetingEnd',
				'mentionTaskInCommit',
				'mentionTaskInPR',
				'addTaskStartDate',
				'removeTaskStartDate',
				'sendMessage',
				'unCompleteTask',
				'enableRecurringOnTask',
				'taskAddLabel',
				'taskRemoveLabel',
				'taskAddAssignee',
				'taskRemoveAssignee',
				'taskAddGoal',
				'taskRemoveGoal',
				'taskUpdateDependency',
				'taskUpdateField',
				'taskUpdateReminder',
				'taskUpdateStoryPoints',
				'timeEntryCreate',
				'taskOverdue',
				'taskAddChecklist',
				'taskRemoveChecklist',
				'taskUpdateChecklist',
				'taskAddChecklistItem',
				'taskRemoveChecklistItem',
				'taskUpdateChecklistItem',
				'taskCompleteChecklistItem',
				'taskUncompleteChecklistItem',
				'taskAddLabeledAssignee',
				'taskRemoveLabeledAssignee',
				'timeEntryEdited',
				'timeEntryRemoved',
				'taskAddSubscriber',
				'taskRemoveSubscriber',
				'tour',
				'inviteTeam',
				'joinTeam',
				'leaveTeam',
				'inviteProject',
				'createProject',
				'leaveProject',
				'inviteChat',
				'leaveChat',
				'convertToSubtask',
				'recordingCompleted',
				'changeTaskDeadline',
				'changeTaskStartDate',
				'removeChat',
				'disableRecurringOnTask',
				'googleMeetingStart',
				'googleMeetingEnd',
				'teamMeetingStart',
				'teamMeetingEnd',
				'zoomMeetingStart',
				'zoomMeetingEnd',
			])
			.optional(),
		actionIn: z
			.array(
				z.enum([
					'hello',
					'joinProject',
					'joinChat',
					'createTask',
					'archiveTask',
					'unarchiveTask',
					'addTaskDeadline',
					'removeTaskDeadline',
					'completeTask',
					'moveTask',
					'moveSubtask',
					'convertToTask',
					'untieTask',
					'tieTask',
					'assignTask',
					'unassignTask',
					'moveProject',
					'meetingStart',
					'meetingEnd',
					'mentionTaskInCommit',
					'mentionTaskInPR',
					'addTaskStartDate',
					'removeTaskStartDate',
					'sendMessage',
					'unCompleteTask',
					'enableRecurringOnTask',
					'taskAddLabel',
					'taskRemoveLabel',
					'taskAddAssignee',
					'taskRemoveAssignee',
					'taskAddGoal',
					'taskRemoveGoal',
					'taskUpdateDependency',
					'taskUpdateField',
					'taskUpdateReminder',
					'taskUpdateStoryPoints',
					'timeEntryCreate',
					'taskOverdue',
					'taskAddChecklist',
					'taskRemoveChecklist',
					'taskUpdateChecklist',
					'taskAddChecklistItem',
					'taskRemoveChecklistItem',
					'taskUpdateChecklistItem',
					'taskCompleteChecklistItem',
					'taskUncompleteChecklistItem',
					'taskAddLabeledAssignee',
					'taskRemoveLabeledAssignee',
					'timeEntryEdited',
					'timeEntryRemoved',
					'taskAddSubscriber',
					'taskRemoveSubscriber',
					'tour',
					'inviteTeam',
					'joinTeam',
					'leaveTeam',
					'inviteProject',
					'createProject',
					'leaveProject',
					'inviteChat',
					'leaveChat',
					'convertToSubtask',
					'recordingCompleted',
					'changeTaskDeadline',
					'changeTaskStartDate',
					'removeChat',
					'disableRecurringOnTask',
					'googleMeetingStart',
					'googleMeetingEnd',
					'teamMeetingStart',
					'teamMeetingEnd',
					'zoomMeetingStart',
					'zoomMeetingEnd',
				]),
			)
			.min(1)
			.optional()
			.describe('One or more of these.'),
		field: z.string().optional(),
		fieldIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		createdById: id.optional(),
		createdByIdIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		createdAtFrom: instant.optional().describe('At or after this.'),
		createdAtTo: instant.optional().describe('At or before this.'),
	}),
	'activities.get': z.strictObject({
		id: segment.describe('Id of the Activity.'),
		expand: z
			.array(z.enum(['project', 'createdBy']))
			.min(1)
			.optional()
			.describe('Related records to return inline instead of only their ids.'),
	}),
	'actors.list': z.strictObject({
		sort: z
			.enum(['displayName', 'type', '-displayName', '-type'])
			.optional()
			.describe(
				'Field to sort by. Put - in front for the opposite order. Default: displayName.',
			),
		cursor: z.string().optional().describe('nextCursor of the page before.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Rows per page, 1 to 200. Default: 50.'),
		includeTotal: z
			.boolean()
			.optional()
			.describe('Count all matching rows too, in total.'),
		id: id.optional(),
		idIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		type: z
			.enum([
				'human',
				'agent',
				'cron',
				'recurringTask',
				'automation',
				'outboxRetry',
				'systemDefault',
			])
			.optional(),
		typeIn: z
			.array(
				z.enum([
					'human',
					'agent',
					'cron',
					'recurringTask',
					'automation',
					'outboxRetry',
					'systemDefault',
				]),
			)
			.min(1)
			.optional()
			.describe('One or more of these.'),
		memberId: id.optional(),
		memberIdIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		agentId: id.optional(),
		agentIdIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
	}),
	'actors.get': z.strictObject({ id: segment.describe('Id of the Actor.') }),
	'chats.list': z.strictObject({
		sort: z
			.enum([
				'name',
				'lastMessageAt',
				'createdAt',
				'-name',
				'-lastMessageAt',
				'-createdAt',
			])
			.optional()
			.describe(
				'Field to sort by. Put - in front for the opposite order. Default: lastMessageAt.',
			),
		cursor: z.string().optional().describe('nextCursor of the page before.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Rows per page, 1 to 200. Default: 50.'),
		includeTotal: z
			.boolean()
			.optional()
			.describe('Count all matching rows too, in total.'),
		expand: z
			.array(z.enum(['members', 'project']))
			.min(1)
			.optional()
			.describe('Related records to return inline instead of only their ids.'),
		name: z.string().optional(),
		nameContains: z.string().optional().describe('Contains this text.'),
		nameStartsWith: z.string().optional().describe('Starts with this text.'),
		type: z.enum(['group', 'direct', 'project']).optional(),
		typeIn: z
			.array(z.enum(['group', 'direct', 'project']))
			.min(1)
			.optional()
			.describe('One or more of these.'),
		lastMessageAtFrom: instant.optional().describe('At or after this.'),
		lastMessageAtTo: instant.optional().describe('At or before this.'),
		createdAtFrom: instant.optional().describe('At or after this.'),
		createdAtTo: instant.optional().describe('At or before this.'),
		recipientMemberId: id.optional(),
	}),
	'chats.create': z.strictObject({
		name: z
			.string()
			.min(1)
			.describe(
				'Chat display name. Required for group chats (the only v3-creatable kind); NULL on direct chats and the team self-chat.',
			),
		description: z
			.string()
			.nullable()
			.optional()
			.describe('Optional free-text description.'),
		type: z
			.enum(['group'])
			.optional()
			.describe(
				"Chat type. Create accepts ONLY a group chat: pass 'group' (the same value reads emit). Direct and project chats are readable but are not created here: post a message with recipientMemberId for a direct message; a project's discussion is provisioned with its project.",
			),
		memberIds: z
			.array(id)
			.optional()
			.describe(
				'Team members to add to the chat, by id: you are always included as its owner. Members are set here, when the chat is created, and cannot be changed afterwards, so send the full roster now. Write-only; read the resulting membership back with expand members.',
			),
		idempotencyKey: z
			.string()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'Repeats of a call with the same key within 10 minutes do the work once.',
			),
	}),
	'chats.get': z.strictObject({
		id: segment.describe('Id of the Chat.'),
		expand: z
			.array(z.enum(['members', 'project']))
			.min(1)
			.optional()
			.describe('Related records to return inline instead of only their ids.'),
	}),
	'chats.update': z
		.strictObject({
			id: segment.describe('Id of the Chat.'),
			name: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Chat display name. Required for group chats (the only v3-creatable kind); NULL on direct chats and the team self-chat.',
				),
			description: z
				.string()
				.nullable()
				.optional()
				.describe('Optional free-text description.'),
			expectedUpdatedAt: instant
				.optional()
				.describe(
					'Optional concurrency guard: the updatedAt you last read. If the resource has changed since, the update is rejected with 409 instead of overwriting the other writer. Re-read, re-derive your change from the current values, and retry with the fresh updatedAt.',
				),
			idempotencyKey: z
				.string()
				.min(1)
				.max(250)
				.optional()
				.describe(
					'Repeats of a call with the same key within 10 minutes do the work once.',
				),
		})
		.refine(
			(value) =>
				Object.keys(value).some(
					(name) =>
						!['id', 'expectedUpdatedAt', 'idempotencyKey'].includes(name),
				),
			'Give at least one value to change',
		),
	'chats.delete': z.strictObject({
		id: segment.describe('Id of the Chat.'),
		idempotencyKey: z
			.string()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'Repeats of a call with the same key within 10 minutes do the work once.',
			),
	}),
	'chats.search': z.strictObject({
		q: z
			.string()
			.min(3)
			.max(200)
			.describe(
				'Full-text search query. Trimmed before matching; URLs, e-mail addresses and HTML markup are rejected.',
			),
		cursor: z.string().optional().describe('nextCursor of the page before.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Rows per page, 1 to 200. Default: 50.'),
		includeTotal: z
			.boolean()
			.optional()
			.describe('Count all matching rows too, in total.'),
		expand: z
			.array(z.enum(['members', 'project']))
			.min(1)
			.optional()
			.describe('Related records to return inline instead of only their ids.'),
		name: z.string().optional(),
		nameContains: z.string().optional().describe('Contains this text.'),
		nameStartsWith: z.string().optional().describe('Starts with this text.'),
		type: z.enum(['group', 'direct', 'project']).optional(),
		typeIn: z
			.array(z.enum(['group', 'direct', 'project']))
			.min(1)
			.optional()
			.describe('One or more of these.'),
		lastMessageAtFrom: instant.optional().describe('At or after this.'),
		lastMessageAtTo: instant.optional().describe('At or before this.'),
		createdAtFrom: instant.optional().describe('At or after this.'),
		createdAtTo: instant.optional().describe('At or before this.'),
		recipientMemberId: id.optional(),
	}),
	'checkIns.list': z.strictObject({
		sort: z
			.enum([
				'name',
				'createdAt',
				'updatedAt',
				'-name',
				'-createdAt',
				'-updatedAt',
			])
			.optional()
			.describe(
				'Field to sort by. Put - in front for the opposite order. Default: -createdAt.',
			),
		cursor: z.string().optional().describe('nextCursor of the page before.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Rows per page, 1 to 200. Default: 50.'),
		includeTotal: z
			.boolean()
			.optional()
			.describe('Count all matching rows too, in total.'),
		expand: z
			.array(
				z.enum([
					'form',
					'recurringRule',
					'assignees',
					'subscribers',
					'requests',
				]),
			)
			.min(1)
			.optional()
			.describe('Related records to return inline instead of only their ids.'),
		name: z.string().optional(),
		nameContains: z.string().optional().describe('Contains this text.'),
		nameStartsWith: z.string().optional().describe('Starts with this text.'),
		requestType: z.enum(['schedule', 'manual']).optional(),
		requestTypeIn: z
			.array(z.enum(['schedule', 'manual']))
			.min(1)
			.optional()
			.describe('One or more of these.'),
		formId: id.optional(),
		formIdIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		recurringRuleId: id.optional(),
		recurringRuleIdIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		createdByActorId: id.optional(),
		createdByActorIdIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		createdAtFrom: instant.optional().describe('At or after this.'),
		createdAtTo: instant.optional().describe('At or before this.'),
		updatedAtFrom: instant.optional().describe('At or after this.'),
		updatedAtTo: instant.optional().describe('At or before this.'),
	}),
	'checkIns.create': z.strictObject({
		name: z
			.string()
			.min(1)
			.max(100)
			.describe('Display name for the check-in. Capped at 100 characters.'),
		notifyTypes: z
			.array(z.enum(['email', 'message', 'notification']))
			.min(1)
			.describe(
				'How assignees are reminded: email, message (an in-app message) or notification (a push notification). Every channel you list fires, and at least one is required.',
			),
		requestType: z
			.enum(['schedule', 'manual'])
			.describe(
				'schedule asks at set times and needs recurringRuleId or schedule. manual asks when you create a check-in request, and takes neither.',
			),
		formId: id.describe(
			"The form holding this check-in's questions. Set once when the check-in is created.",
		),
		recurringRuleId: id
			.nullable()
			.optional()
			.describe(
				'Identifier of the recurrence rule that triggers this check-in, or null when requestType is manual. Create the rule first with recurringRules.create and pass its id here, or send an inline schedule object on the create body instead and one will be created for you.',
			),
		schedule: map
			.optional()
			.describe(
				'Define the recurrence inline instead of pre-creating a rule: send the same timetable object recurringRule.schedule carries and a recurringRule is created in the same transaction and linked, so a failure anywhere rolls both back. This is the one-call alternative to recurringRuleId and mutually exclusive with it.',
			),
		assignees: z
			.array(z.string().min(1))
			.optional()
			.describe(
				'Members who must answer. Change one later with checkIns.addAssignees or checkIns.removeAssignees.',
			),
		subscribers: z
			.array(z.string().min(1))
			.optional()
			.describe(
				'Team members notified when someone answers, without being asked themselves. Replaces the whole set on update; use checkIns.addSubscribers and checkIns.removeSubscribers for a single add or remove.',
			),
		idempotencyKey: z
			.string()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'Repeats of a call with the same key within 10 minutes do the work once.',
			),
	}),
	'checkIns.get': z.strictObject({
		id: segment.describe('Id of the Check-in.'),
		expand: z
			.array(
				z.enum([
					'form',
					'recurringRule',
					'assignees',
					'subscribers',
					'requests',
				]),
			)
			.min(1)
			.optional()
			.describe('Related records to return inline instead of only their ids.'),
	}),
	'checkIns.update': z
		.strictObject({
			id: segment.describe('Id of the Check-in.'),
			name: z
				.string()
				.min(1)
				.max(100)
				.optional()
				.describe('Display name for the check-in. Capped at 100 characters.'),
			notifyTypes: z
				.array(z.enum(['email', 'message', 'notification']))
				.min(1)
				.optional()
				.describe(
					'How assignees are reminded: email, message (an in-app message) or notification (a push notification). Every channel you list fires, and at least one is required.',
				),
			requestType: z
				.enum(['schedule', 'manual'])
				.optional()
				.describe(
					'What triggers this check-in. schedule runs it on a recurrence and REQUIRES recurringRuleId; manual runs it on demand and must omit recurringRuleId.',
				),
			recurringRuleId: id
				.nullable()
				.optional()
				.describe(
					'Identifier of the recurrence rule that triggers this check-in, or null when requestType is manual. Create the rule first with recurringRules.create and pass its id here, or send an inline schedule object on the create body instead and one will be created for you.',
				),
			assignees: z
				.array(z.string().min(1))
				.optional()
				.describe(
					'Team members who must answer this check-in. Replaces the whole set on update; use checkIns.addAssignees and checkIns.removeAssignees for a single add or remove.',
				),
			subscribers: z
				.array(z.string().min(1))
				.optional()
				.describe(
					'Team members notified when someone answers, without being asked themselves. Replaces the whole set on update; use checkIns.addSubscribers and checkIns.removeSubscribers for a single add or remove.',
				),
			expectedUpdatedAt: instant
				.optional()
				.describe(
					'Optional concurrency guard: the updatedAt you last read. If the resource has changed since, the update is rejected with 409 instead of overwriting the other writer. Re-read, re-derive your change from the current values, and retry with the fresh updatedAt.',
				),
			idempotencyKey: z
				.string()
				.min(1)
				.max(250)
				.optional()
				.describe(
					'Repeats of a call with the same key within 10 minutes do the work once.',
				),
		})
		.refine(
			(value) =>
				Object.keys(value).some(
					(name) =>
						!['id', 'expectedUpdatedAt', 'idempotencyKey'].includes(name),
				),
			'Give at least one value to change',
		),
	'checkIns.delete': z.strictObject({
		id: segment.describe('Id of the Check-in.'),
		idempotencyKey: z
			.string()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'Repeats of a call with the same key within 10 minutes do the work once.',
			),
	}),
	'checkIns.search': z.strictObject({
		q: z
			.string()
			.min(3)
			.max(200)
			.describe(
				'Full-text search query. Trimmed before matching; URLs, e-mail addresses and HTML markup are rejected.',
			),
		cursor: z.string().optional().describe('nextCursor of the page before.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Rows per page, 1 to 200. Default: 50.'),
		includeTotal: z
			.boolean()
			.optional()
			.describe('Count all matching rows too, in total.'),
		expand: z
			.array(
				z.enum([
					'form',
					'recurringRule',
					'assignees',
					'subscribers',
					'requests',
				]),
			)
			.min(1)
			.optional()
			.describe('Related records to return inline instead of only their ids.'),
		name: z.string().optional(),
		nameContains: z.string().optional().describe('Contains this text.'),
		nameStartsWith: z.string().optional().describe('Starts with this text.'),
		requestType: z.enum(['schedule', 'manual']).optional(),
		requestTypeIn: z
			.array(z.enum(['schedule', 'manual']))
			.min(1)
			.optional()
			.describe('One or more of these.'),
		formId: id.optional(),
		formIdIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		recurringRuleId: id.optional(),
		recurringRuleIdIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		createdByActorId: id.optional(),
		createdByActorIdIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		createdAtFrom: instant.optional().describe('At or after this.'),
		createdAtTo: instant.optional().describe('At or before this.'),
		updatedAtFrom: instant.optional().describe('At or after this.'),
		updatedAtTo: instant.optional().describe('At or before this.'),
	}),
	'checkIns.addAssignees': z.strictObject({
		id: segment.describe('Id of the Check-in.'),
		ids: z.array(id).min(1).describe('Team Members to add or remove, by id.'),
		idempotencyKey: z
			.string()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'Repeats of a call with the same key within 10 minutes do the work once.',
			),
	}),
	'checkIns.removeAssignees': z.strictObject({
		id: segment.describe('Id of the Check-in.'),
		ids: z.array(id).min(1).describe('Team Members to add or remove, by id.'),
		idempotencyKey: z
			.string()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'Repeats of a call with the same key within 10 minutes do the work once.',
			),
	}),
	'checkIns.addSubscribers': z.strictObject({
		id: segment.describe('Id of the Check-in.'),
		ids: z.array(id).min(1).describe('Team Members to add or remove, by id.'),
		idempotencyKey: z
			.string()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'Repeats of a call with the same key within 10 minutes do the work once.',
			),
	}),
	'checkIns.removeSubscribers': z.strictObject({
		id: segment.describe('Id of the Check-in.'),
		ids: z.array(id).min(1).describe('Team Members to add or remove, by id.'),
		idempotencyKey: z
			.string()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'Repeats of a call with the same key within 10 minutes do the work once.',
			),
	}),
	'checkInRequests.list': z.strictObject({
		sort: z
			.enum([
				'createdAt',
				'updatedAt',
				'reminderSentAt',
				'-createdAt',
				'-updatedAt',
				'-reminderSentAt',
			])
			.optional()
			.describe(
				'Field to sort by. Put - in front for the opposite order. Default: -createdAt.',
			),
		cursor: z.string().optional().describe('nextCursor of the page before.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Rows per page, 1 to 200. Default: 50.'),
		includeTotal: z
			.boolean()
			.optional()
			.describe('Count all matching rows too, in total.'),
		expand: z
			.array(z.enum(['checkIn', 'assignees', 'respondedBy']))
			.min(1)
			.optional()
			.describe('Related records to return inline instead of only their ids.'),
		checkInId: id.optional(),
		checkInIdIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		createdAtFrom: instant.optional().describe('At or after this.'),
		createdAtTo: instant.optional().describe('At or before this.'),
		updatedAtFrom: instant.optional().describe('At or after this.'),
		updatedAtTo: instant.optional().describe('At or before this.'),
		reminderSentAtFrom: instant.optional().describe('At or after this.'),
		reminderSentAtTo: instant.optional().describe('At or before this.'),
	}),
	'checkInRequests.create': z.strictObject({
		checkInId: id.describe(
			'The check-in this request belongs to. Required when creating one, and immutable afterwards: the parent check-in decides both the workspace it lives in and the form that is answered.',
		),
		assignees: z
			.array(z.string().min(1))
			.optional()
			.describe(
				'Members asked to answer. Copied from the check-in when left out. Change them later with checkInRequests.addAssignees and checkInRequests.removeAssignees.',
			),
		idempotencyKey: z
			.string()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'Repeats of a call with the same key within 10 minutes do the work once.',
			),
	}),
	'checkInRequests.get': z.strictObject({
		id: segment.describe('Id of the Check-in request.'),
		expand: z
			.array(z.enum(['checkIn', 'assignees', 'respondedBy']))
			.min(1)
			.optional()
			.describe('Related records to return inline instead of only their ids.'),
	}),
	'checkInRequests.delete': z.strictObject({
		id: segment.describe('Id of the Check-in request.'),
		idempotencyKey: z
			.string()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'Repeats of a call with the same key within 10 minutes do the work once.',
			),
	}),
	'checkInRequests.addAssignees': z.strictObject({
		id: segment.describe('Id of the Check-in request.'),
		ids: z.array(id).min(1).describe('Team Members to add or remove, by id.'),
		idempotencyKey: z
			.string()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'Repeats of a call with the same key within 10 minutes do the work once.',
			),
	}),
	'checkInRequests.removeAssignees': z.strictObject({
		id: segment.describe('Id of the Check-in request.'),
		ids: z.array(id).min(1).describe('Team Members to add or remove, by id.'),
		idempotencyKey: z
			.string()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'Repeats of a call with the same key within 10 minutes do the work once.',
			),
	}),
	'checklists.list': z.strictObject({
		projectId: id
			.optional()
			.describe(
				'Restrict the list to one project. Omit to list checklists across every project you can access.',
			),
		sort: z
			.enum(['name', 'order', 'createdAt', '-name', '-order', '-createdAt'])
			.optional()
			.describe(
				'Field to sort by. Put - in front for the opposite order. Default: order.',
			),
		cursor: z.string().optional().describe('nextCursor of the page before.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Rows per page, 1 to 200. Default: 50.'),
		includeTotal: z
			.boolean()
			.optional()
			.describe('Count all matching rows too, in total.'),
		expand: z
			.array(z.enum(['task', 'checklistItems']))
			.min(1)
			.optional()
			.describe('Related records to return inline instead of only their ids.'),
		name: z.string().optional(),
		nameContains: z.string().optional().describe('Contains this text.'),
		nameStartsWith: z.string().optional().describe('Starts with this text.'),
		taskId: id.optional(),
		taskIdIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		createdAtFrom: instant.optional().describe('At or after this.'),
		createdAtTo: instant.optional().describe('At or before this.'),
	}),
	'checklists.create': z.strictObject({
		name: z
			.string()
			.min(1)
			.describe('Checklist name: a group of steps on the task.'),
		order: z
			.number()
			.nullable()
			.optional()
			.describe(
				"Fractional rank of the checklist within its task. To reposition, send the midpoint of the two neighbours' ranks.",
			),
		taskId: id.describe(
			'Task this checklist belongs to. Required on create; immutable afterwards.',
		),
		idempotencyKey: z
			.string()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'Repeats of a call with the same key within 10 minutes do the work once.',
			),
	}),
	'checklists.get': z.strictObject({
		id: segment.describe('Id of the Checklist.'),
		expand: z
			.array(z.enum(['task', 'checklistItems']))
			.min(1)
			.optional()
			.describe('Related records to return inline instead of only their ids.'),
	}),
	'checklists.update': z
		.strictObject({
			id: segment.describe('Id of the Checklist.'),
			name: z
				.string()
				.min(1)
				.optional()
				.describe('Checklist name: a group of steps on the task.'),
			order: z
				.number()
				.nullable()
				.optional()
				.describe(
					"Fractional rank of the checklist within its task. To reposition, send the midpoint of the two neighbours' ranks.",
				),
			expectedUpdatedAt: instant
				.optional()
				.describe(
					'Optional concurrency guard: the updatedAt you last read. If the resource has changed since, the update is rejected with 409 instead of overwriting the other writer. Re-read, re-derive your change from the current values, and retry with the fresh updatedAt.',
				),
			idempotencyKey: z
				.string()
				.min(1)
				.max(250)
				.optional()
				.describe(
					'Repeats of a call with the same key within 10 minutes do the work once.',
				),
		})
		.refine(
			(value) =>
				Object.keys(value).some(
					(name) =>
						!['id', 'expectedUpdatedAt', 'idempotencyKey'].includes(name),
				),
			'Give at least one value to change',
		),
	'checklists.delete': z.strictObject({
		id: segment.describe('Id of the Checklist.'),
		idempotencyKey: z
			.string()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'Repeats of a call with the same key within 10 minutes do the work once.',
			),
	}),
	'checklistItems.list': z.strictObject({
		projectId: id
			.optional()
			.describe(
				'Restrict the list to one project. Omit to list checklistItems across every project you can access.',
			),
		sort: z
			.enum(['name', 'order', 'createdAt', '-name', '-order', '-createdAt'])
			.optional()
			.describe(
				'Field to sort by. Put - in front for the opposite order. Default: order.',
			),
		cursor: z.string().optional().describe('nextCursor of the page before.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Rows per page, 1 to 200. Default: 50.'),
		includeTotal: z
			.boolean()
			.optional()
			.describe('Count all matching rows too, in total.'),
		expand: z
			.array(z.enum(['checklist']))
			.min(1)
			.optional()
			.describe('Related records to return inline instead of only their ids.'),
		name: z.string().optional(),
		nameContains: z.string().optional().describe('Contains this text.'),
		nameStartsWith: z.string().optional().describe('Starts with this text.'),
		checklistId: id.optional(),
		checklistIdIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		completed: z.boolean().optional(),
		createdAtFrom: instant.optional().describe('At or after this.'),
		createdAtTo: instant.optional().describe('At or before this.'),
	}),
	'checklistItems.create': z.strictObject({
		name: z
			.string()
			.min(1)
			.describe(
				'The item text: a single completable checkbox line (no assignee, dates, or comments).',
			),
		order: z
			.number()
			.nullable()
			.optional()
			.describe(
				"Fractional rank of the item within its checklist. To reposition, send the midpoint of the two neighbours' ranks.",
			),
		completed: z
			.boolean()
			.optional()
			.describe('Whether the item is checked off. Defaults to false.'),
		checklistId: id.describe(
			'Checklist this item belongs to. Required on create; immutable afterwards.',
		),
		idempotencyKey: z
			.string()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'Repeats of a call with the same key within 10 minutes do the work once.',
			),
	}),
	'checklistItems.get': z.strictObject({
		id: segment.describe('Id of the Checklist Item.'),
		expand: z
			.array(z.enum(['checklist']))
			.min(1)
			.optional()
			.describe('Related records to return inline instead of only their ids.'),
	}),
	'checklistItems.update': z
		.strictObject({
			id: segment.describe('Id of the Checklist Item.'),
			name: z
				.string()
				.min(1)
				.optional()
				.describe(
					'The item text: a single completable checkbox line (no assignee, dates, or comments).',
				),
			order: z
				.number()
				.nullable()
				.optional()
				.describe(
					"Fractional rank of the item within its checklist. To reposition, send the midpoint of the two neighbours' ranks.",
				),
			completed: z
				.boolean()
				.optional()
				.describe(
					'Whether the item is checked off. Left out, it stays as it is.',
				),
			expectedUpdatedAt: instant
				.optional()
				.describe(
					'Optional concurrency guard: the updatedAt you last read. If the resource has changed since, the update is rejected with 409 instead of overwriting the other writer. Re-read, re-derive your change from the current values, and retry with the fresh updatedAt.',
				),
			idempotencyKey: z
				.string()
				.min(1)
				.max(250)
				.optional()
				.describe(
					'Repeats of a call with the same key within 10 minutes do the work once.',
				),
		})
		.refine(
			(value) =>
				Object.keys(value).some(
					(name) =>
						!['id', 'expectedUpdatedAt', 'idempotencyKey'].includes(name),
				),
			'Give at least one value to change',
		),
	'checklistItems.delete': z.strictObject({
		id: segment.describe('Id of the Checklist Item.'),
		idempotencyKey: z
			.string()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'Repeats of a call with the same key within 10 minutes do the work once.',
			),
	}),
	'customFields.list': z.strictObject({
		sort: z
			.enum(['name', 'createdAt', '-name', '-createdAt'])
			.optional()
			.describe(
				'Field to sort by. Put - in front for the opposite order. Default: name.',
			),
		cursor: z.string().optional().describe('nextCursor of the page before.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Rows per page, 1 to 200. Default: 50.'),
		includeTotal: z
			.boolean()
			.optional()
			.describe('Count all matching rows too, in total.'),
		expand: z
			.array(z.enum(['options', 'hiddenFor']))
			.min(1)
			.optional()
			.describe('Related records to return inline instead of only their ids.'),
		name: z.string().optional(),
		nameContains: z.string().optional().describe('Contains this text.'),
		nameStartsWith: z.string().optional().describe('Starts with this text.'),
		type: z
			.enum([
				'dropdown',
				'text',
				'reminder',
				'number',
				'url',
				'phone',
				'email',
				'location',
				'currency',
				'checkbox',
				'budget',
				'calc',
				'date',
				'user',
				'datesdiff',
			])
			.optional(),
		typeIn: z
			.array(
				z.enum([
					'dropdown',
					'text',
					'reminder',
					'number',
					'url',
					'phone',
					'email',
					'location',
					'currency',
					'checkbox',
					'budget',
					'calc',
					'date',
					'user',
					'datesdiff',
				]),
			)
			.min(1)
			.optional()
			.describe('One or more of these.'),
		inLibrary: z.boolean().optional(),
		projectId: id.optional(),
		projectIdIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		createdAtFrom: instant.optional().describe('At or after this.'),
		createdAtTo: instant.optional().describe('At or before this.'),
	}),
	'customFields.get': z.strictObject({
		id: segment.describe('Id of the Custom Field.'),
		expand: z
			.array(z.enum(['options', 'hiddenFor']))
			.min(1)
			.optional()
			.describe('Related records to return inline instead of only their ids.'),
	}),
	'documents.list': z.strictObject({
		projectId: id
			.optional()
			.describe(
				'Restrict the list to one project. Omit to list documents across every project you can access.',
			),
		sort: z
			.enum(['name', 'createdAt', '-name', '-createdAt'])
			.optional()
			.describe(
				'Field to sort by. Put - in front for the opposite order. Default: createdAt.',
			),
		cursor: z.string().optional().describe('nextCursor of the page before.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Rows per page, 1 to 200. Default: 50.'),
		includeTotal: z
			.boolean()
			.optional()
			.describe('Count all matching rows too, in total.'),
		expand: z
			.array(
				z.enum(['project', 'author', 'parentDocument', 'deletedBy', 'labels']),
			)
			.min(1)
			.optional()
			.describe('Related records to return inline instead of only their ids.'),
		id: id.optional(),
		idIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		purgeAtIsSet: z
			.boolean()
			.optional()
			.describe('true finds records that have it.'),
		purgeAtFrom: instant.optional().describe('At or after this.'),
		purgeAtTo: instant.optional().describe('At or before this.'),
		name: z.string().optional(),
		nameContains: z.string().optional().describe('Contains this text.'),
		nameStartsWith: z.string().optional().describe('Starts with this text.'),
		projectIdIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		parentDocumentId: id.optional(),
		parentDocumentIdIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		parentDocumentIdIsNull: z
			.boolean()
			.optional()
			.describe('true finds records without it.'),
		parentDocumentIdIsSet: z
			.boolean()
			.optional()
			.describe('true finds records that have it.'),
		type: z.enum(['nifty', 'google', 'dropbox', 'microsoft']).optional(),
		typeIn: z
			.array(z.enum(['nifty', 'google', 'dropbox', 'microsoft']))
			.min(1)
			.optional()
			.describe('One or more of these.'),
		accessType: z.enum(['public', 'limited', 'private']).optional(),
		accessTypeIn: z
			.array(z.enum(['public', 'limited', 'private']))
			.min(1)
			.optional()
			.describe('One or more of these.'),
		archived: z.boolean().optional(),
		editorVersion: z.number().optional(),
		editorVersionIn: z
			.array(z.number())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		createdAtFrom: instant.optional().describe('At or after this.'),
		createdAtTo: instant.optional().describe('At or before this.'),
	}),
	'documents.create': z.strictObject({
		name: z
			.string()
			.min(1)
			.describe('Document display name. Required on create; editable.'),
		description: z
			.string()
			.max(2000)
			.nullable()
			.optional()
			.describe(
				"1–3 sentence summary of what this document is for (max 2,000 chars; null = none). Surfaced in list results so agents can discover a project's knowledge without fetching bodies. Set it when creating a document; keep it short: it is metadata, not a second body.",
			),
		projectId: id.describe(
			'The project this document belongs to. Required on create, a document always lives in a project, and immutable afterwards.',
		),
		parentDocumentId: id
			.nullable()
			.optional()
			.describe(
				'The document this one is nested under: a parent in the same project. Set once at creation and immutable thereafter.',
			),
		folderId: id
			.nullable()
			.optional()
			.describe(
				'The folder this document sits in: a document folder in the same project. Omit or send null to place it at the project root. The folder path is derived by the server. Set once at creation; moving a document between folders is not part of the update surface yet.',
			),
		accessType: z
			.enum(['public', 'limited'])
			.optional()
			.describe(
				"Who can see this document. public (the default), everyone in the project. limited, only the document's own member list, which starts out as JUST THE RESOLVED AUTHOR: when an agent or integration creates a limited document, the author it resolves to is the one who can reach it, not the caller. private, a legacy state the API cannot set; those documents are readable and filterable but cannot be created here.",
			),
		content: z
			.string()
			.optional()
			.describe(
				'The first text of the document, as Markdown with headings, lists, tables, code blocks and the mention syntax of Nifty. Change it later with documents.append and documents.editText, and read it with documents.getContent.',
			),
		locked: z
			.boolean()
			.optional()
			.describe('Whether the document is locked against edits.'),
		archived: z
			.boolean()
			.optional()
			.describe(
				'Whether the document is archived. Archived documents stay in the project but are hidden from default views. Independent of deletion: an archived document is not deleted, and a deleted document is not archived.',
			),
		idempotencyKey: z
			.string()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'Repeats of a call with the same key within 10 minutes do the work once.',
			),
	}),
	'documents.get': z.strictObject({
		id: segment.describe('Id of the Document.'),
		expand: z
			.array(
				z.enum(['project', 'author', 'parentDocument', 'deletedBy', 'labels']),
			)
			.min(1)
			.optional()
			.describe('Related records to return inline instead of only their ids.'),
	}),
	'documents.update': z
		.strictObject({
			id: segment.describe('Id of the Document.'),
			name: z
				.string()
				.min(1)
				.optional()
				.describe('Document display name. Required on create; editable.'),
			description: z
				.string()
				.max(2000)
				.nullable()
				.optional()
				.describe(
					"1–3 sentence summary of what this document is for (max 2,000 chars; null = none). Surfaced in list results so agents can discover a project's knowledge without fetching bodies. Set it when creating a document; keep it short: it is metadata, not a second body.",
				),
			locked: z
				.boolean()
				.optional()
				.describe('Whether the document is locked against edits.'),
			archived: z
				.boolean()
				.optional()
				.describe(
					'Whether the document is archived. Archived documents stay in the project but are hidden from default views. Independent of deletion: an archived document is not deleted, and a deleted document is not archived.',
				),
			expectedUpdatedAt: instant
				.optional()
				.describe(
					'Optional concurrency guard: the updatedAt you last read. If the resource has changed since, the update is rejected with 409 instead of overwriting the other writer. Re-read, re-derive your change from the current values, and retry with the fresh updatedAt.',
				),
			idempotencyKey: z
				.string()
				.min(1)
				.max(250)
				.optional()
				.describe(
					'Repeats of a call with the same key within 10 minutes do the work once.',
				),
		})
		.refine(
			(value) =>
				Object.keys(value).some(
					(name) =>
						!['id', 'expectedUpdatedAt', 'idempotencyKey'].includes(name),
				),
			'Give at least one value to change',
		),
	'documents.delete': z.strictObject({
		id: segment.describe('Id of the Document.'),
		idempotencyKey: z
			.string()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'Repeats of a call with the same key within 10 minutes do the work once.',
			),
	}),
	'documents.search': z.strictObject({
		q: z
			.string()
			.min(3)
			.max(200)
			.describe(
				'Full-text search query. Trimmed before matching; URLs, e-mail addresses and HTML markup are rejected.',
			),
		projectId: id.describe(
			'The project to search within. Required: documents are project-scoped and search has no workspace-wide mode.',
		),
		cursor: z.string().optional().describe('nextCursor of the page before.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Rows per page, 1 to 200. Default: 50.'),
		includeTotal: z
			.boolean()
			.optional()
			.describe('Count all matching rows too, in total.'),
		expand: z
			.array(
				z.enum(['project', 'author', 'parentDocument', 'deletedBy', 'labels']),
			)
			.min(1)
			.optional()
			.describe('Related records to return inline instead of only their ids.'),
		id: id.optional(),
		idIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		purgeAtIsSet: z
			.boolean()
			.optional()
			.describe('true finds records that have it.'),
		purgeAtFrom: instant.optional().describe('At or after this.'),
		purgeAtTo: instant.optional().describe('At or before this.'),
		name: z.string().optional(),
		nameContains: z.string().optional().describe('Contains this text.'),
		nameStartsWith: z.string().optional().describe('Starts with this text.'),
		projectIdIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		parentDocumentId: id.optional(),
		parentDocumentIdIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		parentDocumentIdIsNull: z
			.boolean()
			.optional()
			.describe('true finds records without it.'),
		parentDocumentIdIsSet: z
			.boolean()
			.optional()
			.describe('true finds records that have it.'),
		type: z.enum(['nifty', 'google', 'dropbox', 'microsoft']).optional(),
		typeIn: z
			.array(z.enum(['nifty', 'google', 'dropbox', 'microsoft']))
			.min(1)
			.optional()
			.describe('One or more of these.'),
		accessType: z.enum(['public', 'limited', 'private']).optional(),
		accessTypeIn: z
			.array(z.enum(['public', 'limited', 'private']))
			.min(1)
			.optional()
			.describe('One or more of these.'),
		archived: z.boolean().optional(),
		editorVersion: z.number().optional(),
		editorVersionIn: z
			.array(z.number())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		createdAtFrom: instant.optional().describe('At or after this.'),
		createdAtTo: instant.optional().describe('At or before this.'),
	}),
	'documents.addLabels': z.strictObject({
		id: segment.describe('Id of the Document.'),
		ids: z.array(id).min(1).describe('Labels to add or remove, by id.'),
		idempotencyKey: z
			.string()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'Repeats of a call with the same key within 10 minutes do the work once.',
			),
	}),
	'documents.removeLabels': z.strictObject({
		id: segment.describe('Id of the Document.'),
		ids: z.array(id).min(1).describe('Labels to add or remove, by id.'),
		idempotencyKey: z
			.string()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'Repeats of a call with the same key within 10 minutes do the work once.',
			),
	}),
	'documents.getContent': z.strictObject({
		id: segment.describe('Id of the Document.'),
	}),
	'documents.append': z.strictObject({
		id: segment.describe('Id of the Document.'),
		content: z
			.string()
			.describe(
				'Markdown to append to the END of the document body. Never replaces or deletes existing content. Supports headings, lists, tables, code blocks and Nifty mention syntax. Empty content is an honest no-op: it returns blocksAppended: 0 and changes nothing, rather than being rejected: so a caller cannot mistake a rejected empty write for a failure.',
			),
		idempotencyKey: z
			.string()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'Repeats of a call with the same key within 10 minutes do the work once.',
			),
	}),
	'documents.editText': z.strictObject({
		id: segment.describe('Id of the Document.'),
		find: z
			.string()
			.min(1)
			.describe(
				'Exact text to locate in the document body (read it first with content: this must match verbatim, not a pattern). Must be non-empty.',
			),
		replace: z
			.string()
			.describe(
				"Text that replaces the located find match. May be empty to delete the matched text outright. Plain text only: unlike append's Markdown, no formatting/mentions are interpreted here; the replacement inherits the surrounding text's existing formatting.",
			),
		occurrence: z
			.number()
			.int()
			.optional()
			.describe(
				'When find matches more than once, replace only the Nth match (1-based). Omit to target the first match. Ignored when replaceAll is true.',
			),
		anchorBefore: z
			.string()
			.optional()
			.describe(
				'Disambiguate a non-unique find by requiring this exact text to immediately PRECEDE the match. Use when occurrence is inconvenient (e.g. the match position may shift).',
			),
		anchorAfter: z
			.string()
			.optional()
			.describe(
				'Disambiguate a non-unique find by requiring this exact text to immediately FOLLOW the match. Can be combined with anchorBefore to pin both sides of an ambiguous match.',
			),
		replaceAll: z
			.boolean()
			.optional()
			.describe(
				'Replace every occurrence of find in the document, not just one. When true, occurrence is ignored.',
			),
		idempotencyKey: z
			.string()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'Repeats of a call with the same key within 10 minutes do the work once.',
			),
	}),
	'documents.restore': z.strictObject({
		id: segment.describe('Id of the Document.'),
		idempotencyKey: z
			.string()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'Repeats of a call with the same key within 10 minutes do the work once.',
			),
	}),
	'files.list': z.strictObject({
		sort: z
			.enum([
				'name',
				'size',
				'createdAt',
				'updatedAt',
				'projectId',
				'taskId',
				'folderId',
				'messageId',
				'-name',
				'-size',
				'-createdAt',
				'-updatedAt',
				'-projectId',
				'-taskId',
				'-folderId',
				'-messageId',
			])
			.optional()
			.describe(
				'Field to sort by. Put - in front for the opposite order. Default: -createdAt.',
			),
		cursor: z.string().optional().describe('nextCursor of the page before.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Rows per page, 1 to 200. Default: 50.'),
		includeTotal: z
			.boolean()
			.optional()
			.describe('Count all matching rows too, in total.'),
		expand: z
			.array(
				z.enum([
					'uploader',
					'deletedBy',
					'project',
					'task',
					'document',
					'message',
					'annotationTask',
					'subscribers',
					'labels',
					'annotations',
				]),
			)
			.min(1)
			.optional()
			.describe('Related records to return inline instead of only their ids.'),
		id: id.optional(),
		idIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		purgeAtIsSet: z
			.boolean()
			.optional()
			.describe('true finds records that have it.'),
		purgeAtFrom: instant.optional().describe('At or after this.'),
		purgeAtTo: instant.optional().describe('At or before this.'),
		name: z.string().optional(),
		nameContains: z.string().optional().describe('Contains this text.'),
		nameStartsWith: z.string().optional().describe('Starts with this text.'),
		projectId: id.optional(),
		projectIdIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		taskId: id.optional(),
		taskIdIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		documentId: id.optional(),
		documentIdIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		messageId: id.optional(),
		messageIdIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		folderId: id.optional(),
		folderIdIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		annotationTaskId: id.optional(),
		annotationTaskIdIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		uploaderId: id.optional(),
		uploaderIdIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		processed: z.boolean().optional(),
		createdAtFrom: instant.optional().describe('At or after this.'),
		createdAtTo: instant.optional().describe('At or before this.'),
		updatedAtFrom: instant.optional().describe('At or after this.'),
		updatedAtTo: instant.optional().describe('At or before this.'),
	}),
	'files.upload': z
		.strictObject({
			file: FileInputSchema.describe('The file, up to 100 MB.'),
			name: z
				.string()
				.min(1)
				.max(255)
				.optional()
				.describe(
					'File name with its extension. Left out, the name of the file is used.',
				),
			projectId: id
				.nullable()
				.optional()
				.describe('Attach the file to this project (one context per file).'),
			taskId: id
				.nullable()
				.optional()
				.describe('Attach the file to this task (one context per file).'),
			documentId: id
				.nullable()
				.optional()
				.describe('Attach the file to this document (one context per file).'),
			messageId: id
				.nullable()
				.optional()
				.describe('Attach the file to this message (one context per file).'),
			folderId: id
				.nullable()
				.optional()
				.describe(
					"Place the file in this folder. A file's project / task / document / message parent is fixed at upload; only its folder can be changed afterwards.",
				),
			idempotencyKey: z
				.string()
				.min(1)
				.max(250)
				.optional()
				.describe(
					'Repeats of a call with the same key within 10 minutes do the work once.',
				),
		})
		.refine(
			({ projectId, taskId, documentId, messageId, folderId }) =>
				[projectId, taskId, documentId, messageId, folderId].some(
					(id) => id != null,
				),
			'Give projectId, taskId, documentId, messageId or folderId',
		),
	'files.get': z.strictObject({
		id: segment.describe('Id of the File.'),
		expand: z
			.array(
				z.enum([
					'uploader',
					'deletedBy',
					'project',
					'task',
					'document',
					'message',
					'annotationTask',
					'subscribers',
					'labels',
					'annotations',
				]),
			)
			.min(1)
			.optional()
			.describe('Related records to return inline instead of only their ids.'),
	}),
	'files.update': z
		.strictObject({
			id: segment.describe('Id of the File.'),
			name: z
				.string()
				.min(1)
				.max(255)
				.optional()
				.describe(
					'File name, WITH its extension: there is no content-type field, so the extension is how a consumer tells a PDF from a PNG.',
				),
			folderId: id
				.nullable()
				.optional()
				.describe(
					"Place the file in this folder. A file's project / task / document / message parent is fixed at upload; only its folder can be changed afterwards.",
				),
			expectedUpdatedAt: instant
				.optional()
				.describe(
					'Optional concurrency guard: the updatedAt you last read. If the resource has changed since, the update is rejected with 409 instead of overwriting the other writer. Re-read, re-derive your change from the current values, and retry with the fresh updatedAt.',
				),
			idempotencyKey: z
				.string()
				.min(1)
				.max(250)
				.optional()
				.describe(
					'Repeats of a call with the same key within 10 minutes do the work once.',
				),
		})
		.refine(
			(value) =>
				Object.keys(value).some(
					(name) =>
						!['id', 'expectedUpdatedAt', 'idempotencyKey'].includes(name),
				),
			'Give at least one value to change',
		),
	'files.delete': z.strictObject({
		id: segment.describe('Id of the File.'),
		idempotencyKey: z
			.string()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'Repeats of a call with the same key within 10 minutes do the work once.',
			),
	}),
	'files.search': z.strictObject({
		q: z
			.string()
			.min(3)
			.max(200)
			.describe(
				'Full-text search query. Trimmed before matching; URLs, e-mail addresses and HTML markup are rejected.',
			),
		cursor: z.string().optional().describe('nextCursor of the page before.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Rows per page, 1 to 200. Default: 50.'),
		includeTotal: z
			.boolean()
			.optional()
			.describe('Count all matching rows too, in total.'),
		expand: z
			.array(
				z.enum([
					'uploader',
					'deletedBy',
					'project',
					'task',
					'document',
					'message',
					'annotationTask',
					'subscribers',
					'labels',
					'annotations',
				]),
			)
			.min(1)
			.optional()
			.describe('Related records to return inline instead of only their ids.'),
		id: id.optional(),
		idIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		purgeAtIsSet: z
			.boolean()
			.optional()
			.describe('true finds records that have it.'),
		purgeAtFrom: instant.optional().describe('At or after this.'),
		purgeAtTo: instant.optional().describe('At or before this.'),
		name: z.string().optional(),
		nameContains: z.string().optional().describe('Contains this text.'),
		nameStartsWith: z.string().optional().describe('Starts with this text.'),
		projectId: id.optional(),
		projectIdIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		taskId: id.optional(),
		taskIdIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		documentId: id.optional(),
		documentIdIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		messageId: id.optional(),
		messageIdIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		folderId: id.optional(),
		folderIdIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		annotationTaskId: id.optional(),
		annotationTaskIdIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		uploaderId: id.optional(),
		uploaderIdIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		processed: z.boolean().optional(),
		createdAtFrom: instant.optional().describe('At or after this.'),
		createdAtTo: instant.optional().describe('At or before this.'),
		updatedAtFrom: instant.optional().describe('At or after this.'),
		updatedAtTo: instant.optional().describe('At or before this.'),
	}),
	'files.addSubscribers': z.strictObject({
		id: segment.describe('Id of the File.'),
		ids: z.array(id).min(1).describe('Team Members to add or remove, by id.'),
		idempotencyKey: z
			.string()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'Repeats of a call with the same key within 10 minutes do the work once.',
			),
	}),
	'files.removeSubscribers': z.strictObject({
		id: segment.describe('Id of the File.'),
		ids: z.array(id).min(1).describe('Team Members to add or remove, by id.'),
		idempotencyKey: z
			.string()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'Repeats of a call with the same key within 10 minutes do the work once.',
			),
	}),
	'files.addLabels': z.strictObject({
		id: segment.describe('Id of the File.'),
		ids: z.array(id).min(1).describe('Labels to add or remove, by id.'),
		idempotencyKey: z
			.string()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'Repeats of a call with the same key within 10 minutes do the work once.',
			),
	}),
	'files.removeLabels': z.strictObject({
		id: segment.describe('Id of the File.'),
		ids: z.array(id).min(1).describe('Labels to add or remove, by id.'),
		idempotencyKey: z
			.string()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'Repeats of a call with the same key within 10 minutes do the work once.',
			),
	}),
	'files.uploadFromUrl': z
		.strictObject({
			sourceUrl: z
				.string()
				.min(1)
				.max(2048)
				.describe(
					'Public http/https URL the SERVER fetches the bytes from. Up to 3 redirects are followed (every hop is re-validated); max 25 MB; default ports only. URLs with embedded credentials are refused, as are private/internal addresses.',
				),
			name: z
				.string()
				.min(1)
				.max(255)
				.optional()
				.describe(
					'File name WITH extension. Omit to use the basename of the final URL path (after redirects).',
				),
			contentType: z
				.string()
				.min(1)
				.max(255)
				.optional()
				.describe(
					'IANA media type to store, overriding the response Content-Type. Omit to use that header, then the name extension, then application/octet-stream.',
				),
			projectId: id.optional().describe('Attach the file to this project.'),
			taskId: id
				.optional()
				.describe(
					'Attach the file to this task (the project is derived from it).',
				),
			documentId: id.optional().describe('Attach the file to this document.'),
			messageId: id.optional().describe('Attach the file to this message.'),
			folderId: id.optional().describe('Place the file in this folder.'),
			idempotencyKey: z
				.string()
				.min(1)
				.max(250)
				.optional()
				.describe(
					'Repeats of a call with the same key within 10 minutes do the work once.',
				),
		})
		.refine(
			({ projectId, taskId, documentId, messageId, folderId }) =>
				[projectId, taskId, documentId, messageId, folderId].some(
					(id) => id != null,
				),
			'Give projectId, taskId, documentId, messageId or folderId',
		),
	'files.restore': z.strictObject({
		id: segment.describe('Id of the File.'),
		idempotencyKey: z
			.string()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'Repeats of a call with the same key within 10 minutes do the work once.',
			),
	}),
	'forms.list': z.strictObject({
		sort: z
			.enum(['createdAt', '-createdAt'])
			.optional()
			.describe(
				'Field to sort by. Put - in front for the opposite order. Default: createdAt.',
			),
		cursor: z.string().optional().describe('nextCursor of the page before.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Rows per page, 1 to 200. Default: 50.'),
		includeTotal: z
			.boolean()
			.optional()
			.describe('Count all matching rows too, in total.'),
		expand: z
			.array(z.enum(['project', 'deletedBy']))
			.min(1)
			.optional()
			.describe('Related records to return inline instead of only their ids.'),
		purgeAtIsSet: z
			.boolean()
			.optional()
			.describe('true finds records that have it.'),
		purgeAtFrom: instant.optional().describe('At or after this.'),
		purgeAtTo: instant.optional().describe('At or before this.'),
		automation: z.enum(['task', 'doc', 'message', 'checkin']).optional(),
		automationIn: z
			.array(z.enum(['task', 'doc', 'message', 'checkin']))
			.min(1)
			.optional()
			.describe('One or more of these.'),
		docAccessType: z.enum(['public', 'limited', 'private']).optional(),
		docAccessTypeIn: z
			.array(z.enum(['public', 'limited', 'private']))
			.min(1)
			.optional()
			.describe('One or more of these.'),
		projectId: id.optional(),
		projectIdIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		createdById: id.optional(),
		createdByIdIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		createdAtFrom: instant.optional().describe('At or after this.'),
		createdAtTo: instant.optional().describe('At or before this.'),
	}),
	'forms.get': z.strictObject({
		id: segment.describe('Id of the Form.'),
		expand: z
			.array(z.enum(['project', 'deletedBy']))
			.min(1)
			.optional()
			.describe('Related records to return inline instead of only their ids.'),
	}),
	'goals.list': z.strictObject({
		sort: z
			.enum(['name', 'endAt', 'createdAt', '-name', '-endAt', '-createdAt'])
			.optional()
			.describe(
				'Field to sort by. Put - in front for the opposite order. Default: createdAt.',
			),
		cursor: z.string().optional().describe('nextCursor of the page before.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Rows per page, 1 to 200. Default: 50.'),
		includeTotal: z
			.boolean()
			.optional()
			.describe('Count all matching rows too, in total.'),
		expand: z
			.array(z.enum(['owner', 'goalGroup', 'members', 'tasks', 'lists']))
			.min(1)
			.optional()
			.describe('Related records to return inline instead of only their ids.'),
		id: id.optional(),
		idIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		name: z.string().optional(),
		nameContains: z.string().optional().describe('Contains this text.'),
		nameStartsWith: z.string().optional().describe('Starts with this text.'),
		accessType: z.enum(['public', 'limited', 'private']).optional(),
		accessTypeIn: z
			.array(z.enum(['public', 'limited', 'private']))
			.min(1)
			.optional()
			.describe('One or more of these.'),
		goalGroupId: id.optional(),
		goalGroupIdIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		ownerId: id.optional(),
		ownerIdIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		endAt: instant.optional(),
		endAtFrom: instant.optional().describe('At or after this.'),
		endAtTo: instant.optional().describe('At or before this.'),
		createdAtFrom: instant.optional().describe('At or after this.'),
		createdAtTo: instant.optional().describe('At or before this.'),
	}),
	'goals.create': z
		.strictObject({
			name: z.string().min(1).describe('Goal name'),
			description: z
				.string()
				.nullable()
				.optional()
				.describe('Optional longer description'),
			accessType: z
				.enum(['public', 'limited', 'private'])
				.describe(
					'Who can see this goal: public (the whole team), limited (the team members listed in members), private (the owner only).',
				),
			endAt: instant.describe(
				'Target completion date (ISO 8601). Required on create; a goal always has a date it is aiming at.',
			),
			goalGroupId: id
				.nullable()
				.optional()
				.describe(
					'Goal group this goal is filed under (nullable: ON DELETE SET NULL). Writable: an id files the goal under that group; explicit null unlinks; omitted leaves it unchanged.',
				),
			members: z
				.array(z.string().min(1))
				.optional()
				.describe(
					'Team members this goal is shared with (this is who accessType: limited means). Set when the goal is created; ignored on update. Read them back with expand members.',
				),
			goalSourceType: z
				.enum(['customField', 'manual', 'label', 'assigneeLabel', 'assignee'])
				.optional()
				.describe(
					"What feeds the goal's task set: customField, manual, label, assigneeLabel, assignee.",
				),
			goalSourceValue: z
				.string()
				.nullable()
				.optional()
				.describe(
					'The id goalSourceType points at: for label a label id; for customField a custom-field id; for assignee and assigneeLabel a team-member id. Not used when goalSourceType is manual (send the task ids in tasks instead).',
				),
			goalSourceOption: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Narrows goalSourceValue when goalSourceType is customField: the id of the dropdown option to match. Ignored for every other source type.',
				),
			tasks: z
				.array(z.string().min(1))
				.optional()
				.describe(
					'Tasks linked to this goal, for goals whose goalSourceType is manual. Set when the goal is created; ignored on update. Read them back with expand tasks.',
				),
			lists: z
				.array(z.string().min(1))
				.optional()
				.describe(
					'Lists whose tasks feed this goal. Set when the goal is created; ignored on update. Read them back with expand lists.',
				),
			trackMetricType: z
				.enum(['taskCount', 'trackedTime', 'customFieldValue', 'storyPoints'])
				.optional()
				.describe(
					'How progress is measured: taskCount, trackedTime, customFieldValue, storyPoints.',
				),
			trackMetricValue: z
				.string()
				.nullable()
				.optional()
				.describe(
					'The id trackMetricType points at: for customFieldValue, the custom-field id whose values are summed. Not used by the other metric types.',
				),
			targetType: z
				.enum(['dynamic', 'static'])
				.optional()
				.describe(
					'Target mode: dynamic (the target tracks the live total of the goal task set) or static (a fixed targetValue).',
				),
			targetValue: z
				.number()
				.optional()
				.describe(
					'The fixed numeric target. Used only when targetType is static; when targetType is dynamic it is recomputed by the server from the goal task set and anything you send is overwritten.',
				),
			ownerId: id
				.nullable()
				.optional()
				.describe(
					'The team member who owns this goal: for a private goal, the only member who can see it. Defaults to the caller on create; send another team member id to hand it over.',
				),
			idempotencyKey: z
				.string()
				.min(1)
				.max(250)
				.optional()
				.describe(
					'Repeats of a call with the same key within 10 minutes do the work once.',
				),
		})
		.refine(
			({ accessType, members }) =>
				accessType !== 'limited' || Boolean(members?.length),
			'Give members, the people who can see a limited goal',
		),
	'goals.get': z.strictObject({
		id: segment.describe('Id of the Goal.'),
		expand: z
			.array(z.enum(['owner', 'goalGroup', 'members', 'tasks', 'lists']))
			.min(1)
			.optional()
			.describe('Related records to return inline instead of only their ids.'),
	}),
	'goals.update': z
		.strictObject({
			id: segment.describe('Id of the Goal.'),
			name: z.string().min(1).optional().describe('Goal name'),
			description: z
				.string()
				.nullable()
				.optional()
				.describe('Optional longer description'),
			endAt: instant
				.optional()
				.describe(
					'Target completion date (ISO 8601). Required on create; a goal always has a date it is aiming at.',
				),
			goalGroupId: id
				.nullable()
				.optional()
				.describe(
					'Goal group this goal is filed under (nullable: ON DELETE SET NULL). Writable: an id files the goal under that group; explicit null unlinks; omitted leaves it unchanged.',
				),
			goalSourceType: z
				.enum(['customField', 'manual', 'label', 'assigneeLabel', 'assignee'])
				.optional()
				.describe(
					"What feeds the goal's task set: customField, manual, label, assigneeLabel, assignee.",
				),
			goalSourceValue: z
				.string()
				.nullable()
				.optional()
				.describe(
					'The id goalSourceType points at: for label a label id; for customField a custom-field id; for assignee and assigneeLabel a team-member id. Not used when goalSourceType is manual (send the task ids in tasks instead).',
				),
			goalSourceOption: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Narrows goalSourceValue when goalSourceType is customField: the id of the dropdown option to match. Ignored for every other source type.',
				),
			trackMetricType: z
				.enum(['taskCount', 'trackedTime', 'customFieldValue', 'storyPoints'])
				.optional()
				.describe(
					'How progress is measured: taskCount, trackedTime, customFieldValue, storyPoints.',
				),
			trackMetricValue: z
				.string()
				.nullable()
				.optional()
				.describe(
					'The id trackMetricType points at: for customFieldValue, the custom-field id whose values are summed. Not used by the other metric types.',
				),
			targetType: z
				.enum(['dynamic', 'static'])
				.optional()
				.describe(
					'Target mode: dynamic (the target tracks the live total of the goal task set) or static (a fixed targetValue).',
				),
			targetValue: z
				.number()
				.optional()
				.describe(
					'The fixed numeric target. Used only when targetType is static; when targetType is dynamic it is recomputed by the server from the goal task set and anything you send is overwritten.',
				),
			expectedUpdatedAt: instant
				.optional()
				.describe(
					'Optional concurrency guard: the updatedAt you last read. If the resource has changed since, the update is rejected with 409 instead of overwriting the other writer. Re-read, re-derive your change from the current values, and retry with the fresh updatedAt.',
				),
			idempotencyKey: z
				.string()
				.min(1)
				.max(250)
				.optional()
				.describe(
					'Repeats of a call with the same key within 10 minutes do the work once.',
				),
		})
		.refine(
			(value) =>
				Object.keys(value).some(
					(name) =>
						!['id', 'expectedUpdatedAt', 'idempotencyKey'].includes(name),
				),
			'Give at least one value to change',
		),
	'goals.setAccess': z
		.strictObject({
			id: segment.describe('Id of the Goal.'),
			accessType: z
				.enum(['public', 'limited', 'private'])
				.optional()
				.describe(
					'Who can see this goal: public (the whole team), limited (the team members listed in members), private (the owner only).',
				),
			ownerId: id
				.nullable()
				.optional()
				.describe(
					'The team member who owns this goal: for a private goal, the only member who can see it. Defaults to the caller on create; send another team member id to hand it over.',
				),
			expectedUpdatedAt: instant
				.optional()
				.describe(
					'Optional concurrency guard: the updatedAt you last read. If the resource has changed since, the update is rejected with 409 instead of overwriting the other writer. Re-read, re-derive your change from the current values, and retry with the fresh updatedAt.',
				),
			idempotencyKey: z
				.string()
				.min(1)
				.max(250)
				.optional()
				.describe(
					'Repeats of a call with the same key within 10 minutes do the work once.',
				),
		})
		.refine(
			(value) =>
				Object.keys(value).some(
					(name) =>
						!['id', 'expectedUpdatedAt', 'idempotencyKey'].includes(name),
				),
			'Give at least one value to change',
		),
	'goals.delete': z.strictObject({
		id: segment.describe('Id of the Goal.'),
		idempotencyKey: z
			.string()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'Repeats of a call with the same key within 10 minutes do the work once.',
			),
	}),
	'goals.search': z.strictObject({
		q: z
			.string()
			.min(3)
			.max(200)
			.describe(
				'Full-text search query. Trimmed before matching; URLs, e-mail addresses and HTML markup are rejected.',
			),
		cursor: z.string().optional().describe('nextCursor of the page before.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Rows per page, 1 to 200. Default: 50.'),
		includeTotal: z
			.boolean()
			.optional()
			.describe('Count all matching rows too, in total.'),
		expand: z
			.array(z.enum(['owner', 'goalGroup', 'members', 'tasks', 'lists']))
			.min(1)
			.optional()
			.describe('Related records to return inline instead of only their ids.'),
		id: id.optional(),
		idIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		name: z.string().optional(),
		nameContains: z.string().optional().describe('Contains this text.'),
		nameStartsWith: z.string().optional().describe('Starts with this text.'),
		accessType: z.enum(['public', 'limited', 'private']).optional(),
		accessTypeIn: z
			.array(z.enum(['public', 'limited', 'private']))
			.min(1)
			.optional()
			.describe('One or more of these.'),
		goalGroupId: id.optional(),
		goalGroupIdIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		ownerId: id.optional(),
		ownerIdIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		endAt: instant.optional(),
		endAtFrom: instant.optional().describe('At or after this.'),
		endAtTo: instant.optional().describe('At or before this.'),
		createdAtFrom: instant.optional().describe('At or after this.'),
		createdAtTo: instant.optional().describe('At or before this.'),
	}),
	'goalGroups.list': z.strictObject({
		sort: z
			.enum(['name', 'createdAt', '-name', '-createdAt'])
			.optional()
			.describe(
				'Field to sort by. Put - in front for the opposite order. Default: createdAt.',
			),
		cursor: z.string().optional().describe('nextCursor of the page before.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Rows per page, 1 to 200. Default: 50.'),
		includeTotal: z
			.boolean()
			.optional()
			.describe('Count all matching rows too, in total.'),
		expand: z
			.array(z.enum(['goals']))
			.min(1)
			.optional()
			.describe('Related records to return inline instead of only their ids.'),
		name: z.string().optional(),
		nameContains: z.string().optional().describe('Contains this text.'),
		nameStartsWith: z.string().optional().describe('Starts with this text.'),
		createdAtFrom: instant.optional().describe('At or after this.'),
		createdAtTo: instant.optional().describe('At or before this.'),
	}),
	'goalGroups.create': z.strictObject({
		name: z
			.string()
			.min(1)
			.max(100)
			.describe(
				'Display name for this goal group. 1–100 characters; a blank name is rejected.',
			),
		description: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Free-text description of the group. Send null or "" to clear it; it always reads back as a string, empty when unset.',
			),
		idempotencyKey: z
			.string()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'Repeats of a call with the same key within 10 minutes do the work once.',
			),
	}),
	'goalGroups.get': z.strictObject({
		id: segment.describe('Id of the Goal Group.'),
		expand: z
			.array(z.enum(['goals']))
			.min(1)
			.optional()
			.describe('Related records to return inline instead of only their ids.'),
	}),
	'goalGroups.update': z
		.strictObject({
			id: segment.describe('Id of the Goal Group.'),
			name: z
				.string()
				.min(1)
				.max(100)
				.optional()
				.describe(
					'Display name for this goal group. 1–100 characters; a blank name is rejected.',
				),
			description: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Free-text description of the group. Send null or "" to clear it; it always reads back as a string, empty when unset.',
				),
			expectedUpdatedAt: instant
				.optional()
				.describe(
					'Optional concurrency guard: the updatedAt you last read. If the resource has changed since, the update is rejected with 409 instead of overwriting the other writer. Re-read, re-derive your change from the current values, and retry with the fresh updatedAt.',
				),
			idempotencyKey: z
				.string()
				.min(1)
				.max(250)
				.optional()
				.describe(
					'Repeats of a call with the same key within 10 minutes do the work once.',
				),
		})
		.refine(
			(value) =>
				Object.keys(value).some(
					(name) =>
						!['id', 'expectedUpdatedAt', 'idempotencyKey'].includes(name),
				),
			'Give at least one value to change',
		),
	'goalGroups.delete': z.strictObject({
		id: segment.describe('Id of the Goal Group.'),
		idempotencyKey: z
			.string()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'Repeats of a call with the same key within 10 minutes do the work once.',
			),
	}),
	'goalGroups.search': z.strictObject({
		q: z
			.string()
			.min(3)
			.max(200)
			.describe(
				'Full-text search query. Trimmed before matching; URLs, e-mail addresses and HTML markup are rejected.',
			),
		cursor: z.string().optional().describe('nextCursor of the page before.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Rows per page, 1 to 200. Default: 50.'),
		includeTotal: z
			.boolean()
			.optional()
			.describe('Count all matching rows too, in total.'),
		expand: z
			.array(z.enum(['goals']))
			.min(1)
			.optional()
			.describe('Related records to return inline instead of only their ids.'),
		name: z.string().optional(),
		nameContains: z.string().optional().describe('Contains this text.'),
		nameStartsWith: z.string().optional().describe('Starts with this text.'),
		createdAtFrom: instant.optional().describe('At or after this.'),
		createdAtTo: instant.optional().describe('At or before this.'),
	}),
	'labels.list': z.strictObject({
		sort: z
			.enum(['name', 'createdAt', '-name', '-createdAt'])
			.optional()
			.describe(
				'Field to sort by. Put - in front for the opposite order. Default: createdAt.',
			),
		cursor: z.string().optional().describe('nextCursor of the page before.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Rows per page, 1 to 200. Default: 50.'),
		includeTotal: z
			.boolean()
			.optional()
			.describe('Count all matching rows too, in total.'),
		expand: z
			.array(z.enum(['deletedBy']))
			.min(1)
			.optional()
			.describe('Related records to return inline instead of only their ids.'),
		id: id.optional(),
		idIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		purgeAtIsSet: z
			.boolean()
			.optional()
			.describe('true finds records that have it.'),
		purgeAtFrom: instant.optional().describe('At or after this.'),
		purgeAtTo: instant.optional().describe('At or before this.'),
		name: z.string().optional(),
		nameContains: z.string().optional().describe('Contains this text.'),
		nameStartsWith: z.string().optional().describe('Starts with this text.'),
		color: z.string().optional(),
		colorIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		type: z.enum(['others', 'member']).optional(),
		typeIn: z
			.array(z.enum(['others', 'member']))
			.min(1)
			.optional()
			.describe('One or more of these.'),
		createdAtFrom: instant.optional().describe('At or after this.'),
		createdAtTo: instant.optional().describe('At or before this.'),
	}),
	'labels.create': z
		.strictObject({
			name: z
				.string()
				.max(100)
				.optional()
				.describe(
					'The label text. Send at least one of name or color when creating a label: an empty body is rejected. Names are unique per workspace among live labels: reusing one returns 409.',
				),
			color: z
				.string()
				.optional()
				.describe(
					'Hex color, #RGB or #RRGGBB. Omit it and the server assigns a random palette color, so a label always has one. Stored lowercase and expanded to 6 digits, so #00A99B reads back as #00a99b. Send at least one of name or color when creating a label.',
				),
			type: z
				.enum(['others', 'member'])
				.optional()
				.describe(
					'What the label is for: others for an ordinary tag, member for the labels used to group people. Defaults to others, and cannot be changed afterwards.',
				),
			description: z
				.string()
				.min(1)
				.max(500)
				.nullable()
				.optional()
				.describe(
					'What this label means, in one line. Plain text, 1–500 characters after control characters are turned into spaces and the ends are trimmed. Send null to clear it.',
				),
			idempotencyKey: z
				.string()
				.min(1)
				.max(250)
				.optional()
				.describe(
					'Repeats of a call with the same key within 10 minutes do the work once.',
				),
		})
		.refine(
			({ name, color }) => name !== undefined || color !== undefined,
			'Give a name or a color',
		),
	'labels.get': z.strictObject({
		id: segment.describe('Id of the Label.'),
		expand: z
			.array(z.enum(['deletedBy']))
			.min(1)
			.optional()
			.describe('Related records to return inline instead of only their ids.'),
	}),
	'labels.update': z
		.strictObject({
			id: segment.describe('Id of the Label.'),
			name: z
				.string()
				.max(100)
				.optional()
				.describe(
					'The label text. Send at least one of name or color when creating a label: an empty body is rejected. Names are unique per workspace among live labels: reusing one returns 409.',
				),
			color: z
				.string()
				.optional()
				.describe(
					'Hex color, #RGB or #RRGGBB. Omit it and the server assigns a random palette color, so a label always has one. Stored lowercase and expanded to 6 digits, so #00A99B reads back as #00a99b. Send at least one of name or color when creating a label.',
				),
			description: z
				.string()
				.min(1)
				.max(500)
				.nullable()
				.optional()
				.describe(
					'What this label means, in one line. Plain text, 1–500 characters after control characters are turned into spaces and the ends are trimmed. Send null to clear it.',
				),
			expectedUpdatedAt: instant
				.optional()
				.describe(
					'Optional concurrency guard: the updatedAt you last read. If the resource has changed since, the update is rejected with 409 instead of overwriting the other writer. Re-read, re-derive your change from the current values, and retry with the fresh updatedAt.',
				),
			idempotencyKey: z
				.string()
				.min(1)
				.max(250)
				.optional()
				.describe(
					'Repeats of a call with the same key within 10 minutes do the work once.',
				),
		})
		.refine(
			(value) =>
				Object.keys(value).some(
					(name) =>
						!['id', 'expectedUpdatedAt', 'idempotencyKey'].includes(name),
				),
			'Give at least one value to change',
		),
	'labels.delete': z.strictObject({
		id: segment.describe('Id of the Label.'),
		idempotencyKey: z
			.string()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'Repeats of a call with the same key within 10 minutes do the work once.',
			),
	}),
	'labels.search': z.strictObject({
		q: z
			.string()
			.min(3)
			.max(200)
			.describe(
				'Full-text search query. Trimmed before matching; URLs, e-mail addresses and HTML markup are rejected.',
			),
		cursor: z.string().optional().describe('nextCursor of the page before.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Rows per page, 1 to 200. Default: 50.'),
		includeTotal: z
			.boolean()
			.optional()
			.describe('Count all matching rows too, in total.'),
		expand: z
			.array(z.enum(['deletedBy']))
			.min(1)
			.optional()
			.describe('Related records to return inline instead of only their ids.'),
		id: id.optional(),
		idIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		purgeAtIsSet: z
			.boolean()
			.optional()
			.describe('true finds records that have it.'),
		purgeAtFrom: instant.optional().describe('At or after this.'),
		purgeAtTo: instant.optional().describe('At or before this.'),
		name: z.string().optional(),
		nameContains: z.string().optional().describe('Contains this text.'),
		nameStartsWith: z.string().optional().describe('Starts with this text.'),
		color: z.string().optional(),
		colorIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		type: z.enum(['others', 'member']).optional(),
		typeIn: z
			.array(z.enum(['others', 'member']))
			.min(1)
			.optional()
			.describe('One or more of these.'),
		createdAtFrom: instant.optional().describe('At or after this.'),
		createdAtTo: instant.optional().describe('At or before this.'),
	}),
	'labels.restore': z.strictObject({
		id: segment.describe('Id of the Label.'),
		idempotencyKey: z
			.string()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'Repeats of a call with the same key within 10 minutes do the work once.',
			),
	}),
	'lists.list': z.strictObject({
		projectId: id
			.optional()
			.describe(
				'Restrict the list to one project. Omit to list lists across every project you can access.',
			),
		sort: z
			.enum([
				'name',
				'start',
				'end',
				'order',
				'createdAt',
				'updatedAt',
				'-name',
				'-start',
				'-end',
				'-order',
				'-createdAt',
				'-updatedAt',
			])
			.optional()
			.describe(
				'Field to sort by. Put - in front for the opposite order. Default: order. Listing without projectId orders by -updatedAt instead.',
			),
		cursor: z.string().optional().describe('nextCursor of the page before.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Rows per page, 1 to 200. Default: 50.'),
		includeTotal: z
			.boolean()
			.optional()
			.describe('Count all matching rows too, in total.'),
		expand: z
			.array(
				z.enum([
					'project',
					'dependency',
					'recurringRule',
					'status',
					'assignees',
					'hiddenFor',
					'goals',
					'customFields',
					'tasks',
				]),
			)
			.min(1)
			.optional()
			.describe('Related records to return inline instead of only their ids.'),
		id: id.optional(),
		idIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		name: z.string().optional(),
		nameContains: z.string().optional().describe('Contains this text.'),
		nameStartsWith: z.string().optional().describe('Starts with this text.'),
		archived: z.boolean().optional(),
		isMilestone: z.boolean().optional(),
		projectIdIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		dependencyId: id.optional(),
		dependencyIdIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		statusId: id.optional(),
		statusIdIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		ruleId: id.optional(),
		ruleIdIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		startFrom: instant.optional().describe('At or after this.'),
		startTo: instant.optional().describe('At or before this.'),
		endFrom: instant.optional().describe('At or after this.'),
		endTo: instant.optional().describe('At or before this.'),
		createdAtFrom: instant.optional().describe('At or after this.'),
		createdAtTo: instant.optional().describe('At or before this.'),
		updatedAtFrom: instant.optional().describe('At or after this.'),
		updatedAtTo: instant.optional().describe('At or before this.'),
	}),
	'lists.create': z.strictObject({
		name: z
			.string()
			.min(1)
			.max(255)
			.describe('List name. Trimmed; obvious spam is rejected with 400.'),
		description: z.string().nullable().optional().describe('List description'),
		start: instant
			.nullable()
			.optional()
			.describe(
				'Start date (ISO 8601). Required together with end whenever isMilestone is true: including when flipping it true in a change. end must be at least 2 days after start; use a task with a due date for single-day work. Forced to null when isMilestone is false.',
			),
		end: instant
			.nullable()
			.optional()
			.describe(
				'End date (ISO 8601). Required together with start whenever isMilestone is true: including when flipping it true in a change. Must be at least 2 days after start; use a task with a due date for single-day work. Forced to null when isMilestone is false.',
			),
		order: z
			.number()
			.nullable()
			.optional()
			.describe(
				'Sort order within the project timeline. Server-defaulted to MAX(order)+100 when omitted on create.',
			),
		color: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Hex color, #RGB or #RRGGBB. Stored lowercase and expanded to 6 digits, so #0A9 reads back as #00aa99. Omitted on create: the server assigns a random palette color, so a list always has one.',
			),
		archived: z
			.boolean()
			.optional()
			.describe(
				'Whether this list is archived (hidden from the active timeline but preserved). Regular field, NOT a soft-delete.',
			),
		isMilestone: z
			.boolean()
			.optional()
			.describe(
				'false (the default) = a flat list of tasks. true = a date-spanning milestone shown on the roadmap; it requires start and end at least 2 days apart.',
			),
		projectId: id.describe(
			'Project this list belongs to (scope). Immutable after creation.',
		),
		dependencyId: id
			.nullable()
			.optional()
			.describe(
				'Id of the list that must finish before this one starts (timeline dependency). The target must belong to the same project, otherwise the request is rejected with 400.',
			),
		statusId: id
			.nullable()
			.optional()
			.describe(
				'When set, this list also appears as a column on the project board, backed by the given status. Cannot be changed after creation.',
			),
		assignees: z
			.array(z.string().min(1))
			.optional()
			.describe(
				'Members assigned to the list. Change them later with lists.addAssignees and lists.removeAssignees.',
			),
		goals: z
			.array(z.string().min(1))
			.optional()
			.describe(
				'Goals the list counts toward. Change them later with lists.addGoals and lists.removeGoals.',
			),
		customFields: z
			.array(z.strictObject({ customFieldId: id, value: z.string() }))
			.max(50)
			.optional()
			.describe(
				'Set custom-field values on this list. Each entry is { customFieldId, value } and value is always a string: send "" to clear one. Max 50 entries per request. Read them back with expand customFields.',
			),
		idempotencyKey: z
			.string()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'Repeats of a call with the same key within 10 minutes do the work once.',
			),
	}),
	'lists.get': z.strictObject({
		id: segment.describe('Id of the List.'),
		expand: z
			.array(
				z.enum([
					'project',
					'dependency',
					'recurringRule',
					'status',
					'assignees',
					'hiddenFor',
					'goals',
					'customFields',
					'tasks',
				]),
			)
			.min(1)
			.optional()
			.describe('Related records to return inline instead of only their ids.'),
	}),
	'lists.update': z
		.strictObject({
			id: segment.describe('Id of the List.'),
			name: z
				.string()
				.min(1)
				.max(255)
				.optional()
				.describe('List name. Trimmed; obvious spam is rejected with 400.'),
			description: z
				.string()
				.nullable()
				.optional()
				.describe('List description'),
			start: instant
				.nullable()
				.optional()
				.describe(
					'Start date (ISO 8601). Required together with end whenever isMilestone is true: including when flipping it true in a change. end must be at least 2 days after start; use a task with a due date for single-day work. Forced to null when isMilestone is false.',
				),
			end: instant
				.nullable()
				.optional()
				.describe(
					'End date (ISO 8601). Required together with start whenever isMilestone is true: including when flipping it true in a change. Must be at least 2 days after start; use a task with a due date for single-day work. Forced to null when isMilestone is false.',
				),
			order: z
				.number()
				.nullable()
				.optional()
				.describe(
					'Sort order within the project timeline. Server-defaulted to MAX(order)+100 when omitted on create.',
				),
			color: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Hex color, #RGB or #RRGGBB. Stored lowercase and expanded to 6 digits, so #0A9 reads back as #00aa99. Omitted on create: the server assigns a random palette color, so a list always has one.',
				),
			archived: z
				.boolean()
				.optional()
				.describe(
					'Whether this list is archived (hidden from the active timeline but preserved). Regular field, NOT a soft-delete.',
				),
			isMilestone: z
				.boolean()
				.optional()
				.describe(
					'false (the default) = a flat list of tasks. true = a date-spanning milestone shown on the roadmap; it requires start and end at least 2 days apart.',
				),
			dependencyId: id
				.nullable()
				.optional()
				.describe(
					'Id of the list that must finish before this one starts (timeline dependency). The target must belong to the same project, otherwise the request is rejected with 400.',
				),
			customFields: z
				.array(z.strictObject({ customFieldId: id, value: z.string() }))
				.max(50)
				.optional()
				.describe(
					'Set custom-field values on this list. Each entry is { customFieldId, value } and value is always a string: send "" to clear one. Max 50 entries per request. Read them back with expand customFields.',
				),
			expectedUpdatedAt: instant
				.optional()
				.describe(
					'Optional concurrency guard: the updatedAt you last read. If the resource has changed since, the update is rejected with 409 instead of overwriting the other writer. Re-read, re-derive your change from the current values, and retry with the fresh updatedAt.',
				),
			idempotencyKey: z
				.string()
				.min(1)
				.max(250)
				.optional()
				.describe(
					'Repeats of a call with the same key within 10 minutes do the work once.',
				),
		})
		.refine(
			(value) =>
				Object.keys(value).some(
					(name) =>
						!['id', 'expectedUpdatedAt', 'idempotencyKey'].includes(name),
				),
			'Give at least one value to change',
		),
	'lists.delete': z.strictObject({
		id: segment.describe('Id of the List.'),
		idempotencyKey: z
			.string()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'Repeats of a call with the same key within 10 minutes do the work once.',
			),
	}),
	'lists.search': z.strictObject({
		q: z
			.string()
			.min(3)
			.max(200)
			.describe(
				'Full-text search query. Trimmed before matching; URLs, e-mail addresses and HTML markup are rejected.',
			),
		projectId: id.describe(
			'The project to search within. Required: lists are project-scoped and search has no workspace-wide mode.',
		),
		cursor: z.string().optional().describe('nextCursor of the page before.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Rows per page, 1 to 200. Default: 50.'),
		includeTotal: z
			.boolean()
			.optional()
			.describe('Count all matching rows too, in total.'),
		expand: z
			.array(
				z.enum([
					'project',
					'dependency',
					'recurringRule',
					'status',
					'assignees',
					'hiddenFor',
					'goals',
					'customFields',
					'tasks',
				]),
			)
			.min(1)
			.optional()
			.describe('Related records to return inline instead of only their ids.'),
		id: id.optional(),
		idIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		name: z.string().optional(),
		nameContains: z.string().optional().describe('Contains this text.'),
		nameStartsWith: z.string().optional().describe('Starts with this text.'),
		archived: z.boolean().optional(),
		isMilestone: z.boolean().optional(),
		projectIdIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		dependencyId: id.optional(),
		dependencyIdIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		statusId: id.optional(),
		statusIdIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		ruleId: id.optional(),
		ruleIdIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		startFrom: instant.optional().describe('At or after this.'),
		startTo: instant.optional().describe('At or before this.'),
		endFrom: instant.optional().describe('At or after this.'),
		endTo: instant.optional().describe('At or before this.'),
		createdAtFrom: instant.optional().describe('At or after this.'),
		createdAtTo: instant.optional().describe('At or before this.'),
		updatedAtFrom: instant.optional().describe('At or after this.'),
		updatedAtTo: instant.optional().describe('At or before this.'),
	}),
	'lists.addAssignees': z.strictObject({
		id: segment.describe('Id of the List.'),
		ids: z.array(id).min(1).describe('Team Members to add or remove, by id.'),
		idempotencyKey: z
			.string()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'Repeats of a call with the same key within 10 minutes do the work once.',
			),
	}),
	'lists.removeAssignees': z.strictObject({
		id: segment.describe('Id of the List.'),
		ids: z.array(id).min(1).describe('Team Members to add or remove, by id.'),
		idempotencyKey: z
			.string()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'Repeats of a call with the same key within 10 minutes do the work once.',
			),
	}),
	'lists.hideFromRoles': z.strictObject({
		id: segment.describe('Id of the List.'),
		ids: z.array(id).min(1).describe('Roles to add or remove, by id.'),
		idempotencyKey: z
			.string()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'Repeats of a call with the same key within 10 minutes do the work once.',
			),
	}),
	'lists.showToRoles': z.strictObject({
		id: segment.describe('Id of the List.'),
		ids: z.array(id).min(1).describe('Roles to add or remove, by id.'),
		idempotencyKey: z
			.string()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'Repeats of a call with the same key within 10 minutes do the work once.',
			),
	}),
	'lists.addGoals': z.strictObject({
		id: segment.describe('Id of the List.'),
		ids: z.array(id).min(1).describe('Goals to add or remove, by id.'),
		idempotencyKey: z
			.string()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'Repeats of a call with the same key within 10 minutes do the work once.',
			),
	}),
	'lists.removeGoals': z.strictObject({
		id: segment.describe('Id of the List.'),
		ids: z.array(id).min(1).describe('Goals to add or remove, by id.'),
		idempotencyKey: z
			.string()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'Repeats of a call with the same key within 10 minutes do the work once.',
			),
	}),
	'members.list': z.strictObject({
		sort: z
			.enum(['name', 'email', '-name', '-email'])
			.optional()
			.describe(
				'Field to sort by. Put - in front for the opposite order. Default: name.',
			),
		cursor: z.string().optional().describe('nextCursor of the page before.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Rows per page, 1 to 200. Default: 50.'),
		includeTotal: z
			.boolean()
			.optional()
			.describe('Count all matching rows too, in total.'),
		expand: z
			.array(z.enum(['customFields']))
			.min(1)
			.optional()
			.describe('Related records to return inline instead of only their ids.'),
		id: id.optional(),
		idIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		name: z.string().optional(),
		nameContains: z.string().optional().describe('Contains this text.'),
		nameStartsWith: z.string().optional().describe('Starts with this text.'),
		email: z.string().optional(),
		emailContains: z.string().optional().describe('Contains this text.'),
		online: z.boolean().optional(),
		pending: z.boolean().optional(),
	}),
	'members.invite': z.strictObject({
		email: z.string().describe("Member's email address."),
		name: z
			.string()
			.optional()
			.describe(
				"The invited person's display name. Defaults to the email address when omitted.",
			),
		roleId: id
			.optional()
			.describe(
				"The member's role, which decides what they may do. Changing it re-roles the member and can cascade permission changes across the workspace; it requires the editRole permission. A role name (for example manager) is accepted in place of an id.",
			),
		projectId: id
			.optional()
			.describe(
				'Optionally add the invited member to this project at invite time.',
			),
		idempotencyKey: z
			.string()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'Repeats of a call with the same key within 10 minutes do the work once.',
			),
	}),
	'members.get': z.strictObject({
		id: segment.describe('Id of the Team Member.'),
		expand: z
			.array(z.enum(['customFields']))
			.min(1)
			.optional()
			.describe('Related records to return inline instead of only their ids.'),
	}),
	'members.update': z
		.strictObject({
			id: segment.describe('Id of the Team Member.'),
			theme: z
				.enum(['light', 'dark', 'fullLight'])
				.optional()
				.describe(
					"The colour theme this member sees in the Nifty app. Writable only on your own member record: writing another member's returns 403 whatever your role.",
				),
			storyPointsCapacity: z
				.number()
				.optional()
				.describe(
					'How many story points this member is expected to carry in a sprint. Writable only on your own member record.',
				),
			workingHours: z
				.strictObject({
					zone: z.string().min(1).optional(),
					days: z.strictObject({
						mon: z.array(
							z.strictObject({ start: z.string(), end: z.string() }),
						),
						tue: z.array(
							z.strictObject({ start: z.string(), end: z.string() }),
						),
						wed: z.array(
							z.strictObject({ start: z.string(), end: z.string() }),
						),
						thu: z.array(
							z.strictObject({ start: z.string(), end: z.string() }),
						),
						fri: z.array(
							z.strictObject({ start: z.string(), end: z.string() }),
						),
						sat: z.array(
							z.strictObject({ start: z.string(), end: z.string() }),
						),
						sun: z.array(
							z.strictObject({ start: z.string(), end: z.string() }),
						),
					}),
				})
				.nullable()
				.optional()
				.describe(
					"This member's availability override: { zone?, days: { mon…sun: [{ start, end }] } }, each window in HH:mm 24-hour form (end may be 24:00), an empty day meaning a day off, and zone an IANA name that falls back to the team's when omitted. null means the member follows the team's schedule. Writable on your own member record and, for team admins, on any member's.",
				),
			customFields: z
				.array(z.strictObject({ customFieldId: id, value: z.string() }))
				.max(50)
				.optional()
				.describe(
					'Set custom-field values on this member. Each entry is { customFieldId, value } and value is always a string: send "" to clear one. Only on update: an invite rejects it with a 400. Read them back with expand customFields.',
				),
			idempotencyKey: z
				.string()
				.min(1)
				.max(250)
				.optional()
				.describe(
					'Repeats of a call with the same key within 10 minutes do the work once.',
				),
		})
		.refine(
			(value) =>
				Object.keys(value).some(
					(name) =>
						!['id', 'expectedUpdatedAt', 'idempotencyKey'].includes(name),
				),
			'Give at least one value to change',
		),
	'members.setRole': z
		.strictObject({
			id: segment.describe('Id of the Team Member.'),
			roleId: id.describe(
				"The member's role, which decides what they may do. Changing it re-roles the member and can cascade permission changes across the workspace; it requires the editRole permission. A role name (for example manager) is accepted in place of an id.",
			),
			idempotencyKey: z
				.string()
				.min(1)
				.max(250)
				.optional()
				.describe(
					'Repeats of a call with the same key within 10 minutes do the work once.',
				),
		})
		.refine(
			(value) =>
				Object.keys(value).some(
					(name) =>
						!['id', 'expectedUpdatedAt', 'idempotencyKey'].includes(name),
				),
			'Give at least one value to change',
		),
	'members.remove': z.strictObject({
		id: segment.describe('Id of the Team Member.'),
		idempotencyKey: z
			.string()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'Repeats of a call with the same key within 10 minutes do the work once.',
			),
	}),
	'members.me': z.strictObject({}),
	'messages.list': z.strictObject({
		sort: z
			.enum(['createdAt', 'updatedAt', '-createdAt', '-updatedAt'])
			.optional()
			.describe(
				'Field to sort by. Put - in front for the opposite order. Default: -createdAt.',
			),
		cursor: z.string().optional().describe('nextCursor of the page before.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Rows per page, 1 to 200. Default: 50.'),
		includeTotal: z
			.boolean()
			.optional()
			.describe('Count all matching rows too, in total.'),
		expand: z
			.array(
				z.enum([
					'author',
					'deletedBy',
					'chat',
					'task',
					'document',
					'file',
					'annotation',
					'parentMessage',
					'sharedDocument',
					'tagged',
					'seenBy',
					'hiddenFor',
					'files',
					'replies',
				]),
			)
			.min(1)
			.optional()
			.describe('Related records to return inline instead of only their ids.'),
		id: id.optional(),
		idIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		purgeAtIsSet: z
			.boolean()
			.optional()
			.describe('true finds records that have it.'),
		purgeAtFrom: instant.optional().describe('At or after this.'),
		purgeAtTo: instant.optional().describe('At or before this.'),
		authorId: id.optional(),
		authorIdIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		chatId: id.optional(),
		chatIdIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		taskId: id.optional(),
		taskIdIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		documentId: id.optional(),
		documentIdIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		fileId: id.optional(),
		fileIdIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		annotationId: id.optional(),
		annotationIdIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		parentMessageId: id.optional(),
		parentMessageIdIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		sharedDocumentId: id.optional(),
		sharedDocumentIdIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		type: z.enum(['text', 'gif', 'document', 'audio']).optional(),
		typeIn: z
			.array(z.enum(['text', 'gif', 'document', 'audio']))
			.min(1)
			.optional()
			.describe('One or more of these.'),
		subtype: z
			.enum([
				'hello',
				'joinProject',
				'joinChat',
				'createTask',
				'archiveTask',
				'unarchiveTask',
				'addTaskDeadline',
				'removeTaskDeadline',
				'completeTask',
				'moveTask',
				'moveSubtask',
				'convertToTask',
				'untieTask',
				'tieTask',
				'assignTask',
				'unassignTask',
				'moveProject',
				'meetingStart',
				'meetingEnd',
				'mentionTaskInCommit',
				'mentionTaskInPR',
				'addTaskStartDate',
				'removeTaskStartDate',
				'sendMessage',
				'unCompleteTask',
				'enableRecurringOnTask',
				'taskAddLabel',
				'taskRemoveLabel',
				'taskAddAssignee',
				'taskRemoveAssignee',
				'taskAddGoal',
				'taskRemoveGoal',
				'taskUpdateDependency',
				'taskUpdateField',
				'taskUpdateReminder',
				'taskUpdateStoryPoints',
				'timeEntryCreate',
				'taskOverdue',
				'taskAddChecklist',
				'taskRemoveChecklist',
				'taskUpdateChecklist',
				'taskAddChecklistItem',
				'taskRemoveChecklistItem',
				'taskUpdateChecklistItem',
				'taskCompleteChecklistItem',
				'taskUncompleteChecklistItem',
				'taskAddLabeledAssignee',
				'taskRemoveLabeledAssignee',
				'timeEntryEdited',
				'timeEntryRemoved',
				'taskAddSubscriber',
				'taskRemoveSubscriber',
			])
			.optional(),
		subtypeIn: z
			.array(
				z.enum([
					'hello',
					'joinProject',
					'joinChat',
					'createTask',
					'archiveTask',
					'unarchiveTask',
					'addTaskDeadline',
					'removeTaskDeadline',
					'completeTask',
					'moveTask',
					'moveSubtask',
					'convertToTask',
					'untieTask',
					'tieTask',
					'assignTask',
					'unassignTask',
					'moveProject',
					'meetingStart',
					'meetingEnd',
					'mentionTaskInCommit',
					'mentionTaskInPR',
					'addTaskStartDate',
					'removeTaskStartDate',
					'sendMessage',
					'unCompleteTask',
					'enableRecurringOnTask',
					'taskAddLabel',
					'taskRemoveLabel',
					'taskAddAssignee',
					'taskRemoveAssignee',
					'taskAddGoal',
					'taskRemoveGoal',
					'taskUpdateDependency',
					'taskUpdateField',
					'taskUpdateReminder',
					'taskUpdateStoryPoints',
					'timeEntryCreate',
					'taskOverdue',
					'taskAddChecklist',
					'taskRemoveChecklist',
					'taskUpdateChecklist',
					'taskAddChecklistItem',
					'taskRemoveChecklistItem',
					'taskUpdateChecklistItem',
					'taskCompleteChecklistItem',
					'taskUncompleteChecklistItem',
					'taskAddLabeledAssignee',
					'taskRemoveLabeledAssignee',
					'timeEntryEdited',
					'timeEntryRemoved',
					'taskAddSubscriber',
					'taskRemoveSubscriber',
				]),
			)
			.min(1)
			.optional()
			.describe('One or more of these.'),
		subtypeIsNull: z
			.boolean()
			.optional()
			.describe('true finds records without it.'),
		subtypeIsSet: z
			.boolean()
			.optional()
			.describe('true finds records that have it.'),
		isEdited: z.boolean().optional(),
		createdAtFrom: instant.optional().describe('At or after this.'),
		createdAtTo: instant.optional().describe('At or before this.'),
		updatedAtFrom: instant.optional().describe('At or after this.'),
		updatedAtTo: instant.optional().describe('At or before this.'),
	}),
	'messages.create': z
		.strictObject({
			text: z
				.string()
				.max(655350)
				.nullable()
				.optional()
				.describe(
					'Message body. Supports Markdown formatting, plus embedded mention tags (<@memberId> person, <?taskId> task, <#projectId> project, <??statusId> status, <^listId> list, <~labelId> label, <$portfolioId> portfolio, <!discussionId> discussion). Nullable for non-text messages (gif, audio).',
				),
			url: z
				.string()
				.nullable()
				.optional()
				.describe(
					'External URL: used for type=gif messages (GIF source URL). Null otherwise.',
				),
			type: z
				.enum(['text', 'gif', 'audio'])
				.optional()
				.describe(
					'Kind of message: text, the default, gif with url, or audio with url and audioDuration. It cannot be changed later.',
				),
			hideLinkPreview: z
				.boolean()
				.optional()
				.describe(
					'When true, link previews are not rendered for URLs in this message.',
				),
			audioDuration: z
				.number()
				.nullable()
				.optional()
				.describe(
					'Audio playback duration in seconds: populated for type=audio messages.',
				),
			chatId: id
				.nullable()
				.optional()
				.describe(
					'The chat this message belongs to (group, direct, or a project discussion). Exactly one parent context per message.',
				),
			taskId: id
				.nullable()
				.optional()
				.describe(
					'The task this message comments on. Exactly one parent context per message.',
				),
			documentId: id
				.nullable()
				.optional()
				.describe(
					'The document this message comments on. Exactly one parent context per message.',
				),
			fileId: id
				.nullable()
				.optional()
				.describe(
					'The file this message comments on. Exactly one parent context per message: fileId and annotationId may be sent together (a comment on an annotation drawn on a file).',
				),
			annotationId: id
				.nullable()
				.optional()
				.describe(
					'The annotation this message is threaded under. Exactly one parent context per message: fileId and annotationId may be sent together (a comment on an annotation drawn on a file).',
				),
			parentMessageId: id
				.nullable()
				.optional()
				.describe(
					'The discussion message this one replies to in its thread. Only a message in a chat discussion (it has chatId) can be a thread parent: to answer a task comment, post another task comment with taskId instead. Exactly one parent context per message.',
				),
			replyToMessageId: id
				.nullable()
				.optional()
				.describe(
					'The message this one answers inline, shown above it in the chat. Not a thread reply (that is parentMessageId): the message still needs chatId, and the original must be in that same chat and readable by you. Create only.',
				),
			notifyRepliedTo: z
				.boolean()
				.optional()
				.describe(
					'With replyToMessageId: whether the author of the original gets a "replied to your message" notification. Defaults to true. Replying to your own message never notifies. Create only, not stored.',
				),
			sentToChat: z
				.boolean()
				.optional()
				.describe(
					"True when this thread reply is also shown in its parent's chat discussion (sentToChatId is set). Write it on a thread reply (parentMessageId) to a message in a chat discussion: true also shows the reply there, false takes it out. Only the reply's author can change it. Not stored: it sets sentToChatId.",
				),
			recipientMemberId: id
				.optional()
				.describe(
					'Send a direct message: provide this instead of chatId, taskId or the other parent contexts. The 1:1 chat is created if it does not exist. Create-only, and must differ from the caller.',
				),
			tagged: z
				.array(z.string())
				.optional()
				.describe(
					'Team members to @-mention on this message, by id. Accepted when the message is created; the mention list of an existing message is not editable, so it is not part of the update body. At most 100 ids. An id that is not an active member of your team (removed, in another team, or unknown) is skipped and the message is still created. In a chat, every id must be a member of that chat. Read them back with expand tagged.',
				),
			files: z
				.array(z.string())
				.optional()
				.describe(
					'Existing files attached to this message, by id. Writable on create and on update: on update the array you send becomes the COMPLETE set, so a file dropped from it is detached (the file itself is not deleted). Omit the key to leave it untouched. Read them back with expand files.',
				),
			hiddenFor: z
				.array(z.string().min(1))
				.optional()
				.describe(
					'Roles to hide this message from, by role id or role name (e.g. ["client"] to hide it from guests). Requires the hideMessage permission. An unknown role, or a value that is not an array, is a 400. Applied before any notification goes out, so hidden roles are never notified. Create only: to hide an existing message use the hiddenFor sub-route.',
				),
			idempotencyKey: z
				.string()
				.min(1)
				.max(250)
				.optional()
				.describe(
					'Repeats of a call with the same key within 10 minutes do the work once.',
				),
		})
		.refine(
			({
				chatId,
				taskId,
				documentId,
				fileId,
				annotationId,
				recipientMemberId,
			}) =>
				[
					chatId,
					taskId,
					documentId,
					recipientMemberId,
					fileId ?? annotationId,
				].filter((id) => id != null).length === 1,
			'Give exactly one of chatId, taskId, documentId, fileId and recipientMemberId',
		),
	'messages.get': z.strictObject({
		id: segment.describe('Id of the Message.'),
		expand: z
			.array(
				z.enum([
					'author',
					'deletedBy',
					'chat',
					'task',
					'document',
					'file',
					'annotation',
					'parentMessage',
					'sharedDocument',
					'tagged',
					'seenBy',
					'hiddenFor',
					'files',
					'replies',
				]),
			)
			.min(1)
			.optional()
			.describe('Related records to return inline instead of only their ids.'),
	}),
	'messages.update': z
		.strictObject({
			id: segment.describe('Id of the Message.'),
			text: z
				.string()
				.max(655350)
				.nullable()
				.optional()
				.describe(
					'Message body. Supports Markdown formatting, plus embedded mention tags (<@memberId> person, <?taskId> task, <#projectId> project, <??statusId> status, <^listId> list, <~labelId> label, <$portfolioId> portfolio, <!discussionId> discussion). Nullable for non-text messages (gif, audio).',
				),
			hideLinkPreview: z
				.boolean()
				.optional()
				.describe(
					'When true, link previews are not rendered for URLs in this message.',
				),
			files: z
				.array(z.string())
				.optional()
				.describe(
					'Existing files attached to this message, by id. Writable on create and on update: on update the array you send becomes the COMPLETE set, so a file dropped from it is detached (the file itself is not deleted). Omit the key to leave it untouched. Read them back with expand files.',
				),
			expectedUpdatedAt: instant
				.optional()
				.describe(
					'Optional concurrency guard: the updatedAt you last read. If the resource has changed since, the update is rejected with 409 instead of overwriting the other writer. Re-read, re-derive your change from the current values, and retry with the fresh updatedAt.',
				),
			idempotencyKey: z
				.string()
				.min(1)
				.max(250)
				.optional()
				.describe(
					'Repeats of a call with the same key within 10 minutes do the work once.',
				),
		})
		.refine(
			(value) =>
				Object.keys(value).some(
					(name) =>
						!['id', 'expectedUpdatedAt', 'idempotencyKey'].includes(name),
				),
			'Give at least one value to change',
		),
	'messages.delete': z.strictObject({
		id: segment.describe('Id of the Message.'),
		idempotencyKey: z
			.string()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'Repeats of a call with the same key within 10 minutes do the work once.',
			),
	}),
	'messages.search': z.strictObject({
		q: z
			.string()
			.min(3)
			.max(200)
			.describe(
				'Full-text search query. Trimmed before matching; URLs, e-mail addresses and HTML markup are rejected.',
			),
		cursor: z.string().optional().describe('nextCursor of the page before.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Rows per page, 1 to 200. Default: 50.'),
		includeTotal: z
			.boolean()
			.optional()
			.describe('Count all matching rows too, in total.'),
		expand: z
			.array(
				z.enum([
					'author',
					'deletedBy',
					'chat',
					'task',
					'document',
					'file',
					'annotation',
					'parentMessage',
					'sharedDocument',
					'tagged',
					'seenBy',
					'hiddenFor',
					'files',
					'replies',
				]),
			)
			.min(1)
			.optional()
			.describe('Related records to return inline instead of only their ids.'),
		id: id.optional(),
		idIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		purgeAtIsSet: z
			.boolean()
			.optional()
			.describe('true finds records that have it.'),
		purgeAtFrom: instant.optional().describe('At or after this.'),
		purgeAtTo: instant.optional().describe('At or before this.'),
		authorId: id.optional(),
		authorIdIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		chatId: id.optional(),
		chatIdIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		taskId: id.optional(),
		taskIdIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		documentId: id.optional(),
		documentIdIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		fileId: id.optional(),
		fileIdIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		annotationId: id.optional(),
		annotationIdIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		parentMessageId: id.optional(),
		parentMessageIdIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		sharedDocumentId: id.optional(),
		sharedDocumentIdIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		type: z.enum(['text', 'gif', 'document', 'audio']).optional(),
		typeIn: z
			.array(z.enum(['text', 'gif', 'document', 'audio']))
			.min(1)
			.optional()
			.describe('One or more of these.'),
		subtype: z
			.enum([
				'hello',
				'joinProject',
				'joinChat',
				'createTask',
				'archiveTask',
				'unarchiveTask',
				'addTaskDeadline',
				'removeTaskDeadline',
				'completeTask',
				'moveTask',
				'moveSubtask',
				'convertToTask',
				'untieTask',
				'tieTask',
				'assignTask',
				'unassignTask',
				'moveProject',
				'meetingStart',
				'meetingEnd',
				'mentionTaskInCommit',
				'mentionTaskInPR',
				'addTaskStartDate',
				'removeTaskStartDate',
				'sendMessage',
				'unCompleteTask',
				'enableRecurringOnTask',
				'taskAddLabel',
				'taskRemoveLabel',
				'taskAddAssignee',
				'taskRemoveAssignee',
				'taskAddGoal',
				'taskRemoveGoal',
				'taskUpdateDependency',
				'taskUpdateField',
				'taskUpdateReminder',
				'taskUpdateStoryPoints',
				'timeEntryCreate',
				'taskOverdue',
				'taskAddChecklist',
				'taskRemoveChecklist',
				'taskUpdateChecklist',
				'taskAddChecklistItem',
				'taskRemoveChecklistItem',
				'taskUpdateChecklistItem',
				'taskCompleteChecklistItem',
				'taskUncompleteChecklistItem',
				'taskAddLabeledAssignee',
				'taskRemoveLabeledAssignee',
				'timeEntryEdited',
				'timeEntryRemoved',
				'taskAddSubscriber',
				'taskRemoveSubscriber',
			])
			.optional(),
		subtypeIn: z
			.array(
				z.enum([
					'hello',
					'joinProject',
					'joinChat',
					'createTask',
					'archiveTask',
					'unarchiveTask',
					'addTaskDeadline',
					'removeTaskDeadline',
					'completeTask',
					'moveTask',
					'moveSubtask',
					'convertToTask',
					'untieTask',
					'tieTask',
					'assignTask',
					'unassignTask',
					'moveProject',
					'meetingStart',
					'meetingEnd',
					'mentionTaskInCommit',
					'mentionTaskInPR',
					'addTaskStartDate',
					'removeTaskStartDate',
					'sendMessage',
					'unCompleteTask',
					'enableRecurringOnTask',
					'taskAddLabel',
					'taskRemoveLabel',
					'taskAddAssignee',
					'taskRemoveAssignee',
					'taskAddGoal',
					'taskRemoveGoal',
					'taskUpdateDependency',
					'taskUpdateField',
					'taskUpdateReminder',
					'taskUpdateStoryPoints',
					'timeEntryCreate',
					'taskOverdue',
					'taskAddChecklist',
					'taskRemoveChecklist',
					'taskUpdateChecklist',
					'taskAddChecklistItem',
					'taskRemoveChecklistItem',
					'taskUpdateChecklistItem',
					'taskCompleteChecklistItem',
					'taskUncompleteChecklistItem',
					'taskAddLabeledAssignee',
					'taskRemoveLabeledAssignee',
					'timeEntryEdited',
					'timeEntryRemoved',
					'taskAddSubscriber',
					'taskRemoveSubscriber',
				]),
			)
			.min(1)
			.optional()
			.describe('One or more of these.'),
		subtypeIsNull: z
			.boolean()
			.optional()
			.describe('true finds records without it.'),
		subtypeIsSet: z
			.boolean()
			.optional()
			.describe('true finds records that have it.'),
		isEdited: z.boolean().optional(),
		createdAtFrom: instant.optional().describe('At or after this.'),
		createdAtTo: instant.optional().describe('At or before this.'),
		updatedAtFrom: instant.optional().describe('At or after this.'),
		updatedAtTo: instant.optional().describe('At or before this.'),
	}),
	'messages.restore': z.strictObject({
		id: segment.describe('Id of the Message.'),
		idempotencyKey: z
			.string()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'Repeats of a call with the same key within 10 minutes do the work once.',
			),
	}),
	'notifications.list': z.strictObject({
		sort: z
			.enum(['createdAt', '-createdAt'])
			.optional()
			.describe(
				'Field to sort by. Put - in front for the opposite order. Default: -createdAt.',
			),
		cursor: z.string().optional().describe('nextCursor of the page before.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Rows per page, 1 to 200. Default: 50.'),
		includeTotal: z
			.boolean()
			.optional()
			.describe('Count all matching rows too, in total.'),
		isRead: z.boolean().optional(),
		type: z.string().optional(),
		typeIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		action: z.string().optional(),
		actionIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		projectId: id.optional(),
		projectIdIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		associationType: z.string().optional(),
		associationId: id.optional(),
		associationIdIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		createdAtFrom: instant.optional().describe('At or after this.'),
		createdAtTo: instant.optional().describe('At or before this.'),
		agentId: id.optional(),
	}),
	'notifications.get': z.strictObject({
		id: segment.describe('Id of the Notification.'),
	}),
	'notifications.countUnread': z.strictObject({
		projectId: id
			.optional()
			.describe('Count only the unread notifications about this project.'),
	}),
	'notifications.markRead': z
		.strictObject({
			ids: z
				.array(id)
				.min(1)
				.max(100)
				.optional()
				.describe(
					'Ids of your notifications to mark read, 1 to 100. Ids that are not yours or not in this workspace are ignored. Send this or all, not both.',
				),
			all: z
				.boolean()
				.optional()
				.describe(
					'Mark all your unread notifications in this workspace read. Send this or ids, not both.',
				),
			projectId: id
				.optional()
				.describe(
					'With all: mark read only your notifications about this project.',
				),
			idempotencyKey: z
				.string()
				.min(1)
				.max(250)
				.optional()
				.describe(
					'Repeats of a call with the same key within 10 minutes do the work once.',
				),
		})
		.refine(
			({ ids, all }) => (ids === undefined) !== (all === undefined),
			'Give ids or all, not both',
		),
	'portfolios.list': z.strictObject({
		sort: z
			.enum(['name', 'order', 'createdAt', '-name', '-order', '-createdAt'])
			.optional()
			.describe(
				'Field to sort by. Put - in front for the opposite order. Default: order.',
			),
		cursor: z.string().optional().describe('nextCursor of the page before.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Rows per page, 1 to 200. Default: 50.'),
		includeTotal: z
			.boolean()
			.optional()
			.describe('Count all matching rows too, in total.'),
		expand: z
			.array(z.enum(['owner', 'deletedBy', 'members']))
			.min(1)
			.optional()
			.describe('Related records to return inline instead of only their ids.'),
		purgeAtIsSet: z
			.boolean()
			.optional()
			.describe('true finds records that have it.'),
		purgeAtFrom: instant.optional().describe('At or after this.'),
		purgeAtTo: instant.optional().describe('At or before this.'),
		name: z.string().optional(),
		nameContains: z.string().optional().describe('Contains this text.'),
		nameStartsWith: z.string().optional().describe('Starts with this text.'),
		isGeneral: z.boolean().optional(),
		order: z.number().optional(),
		orderFrom: z.number().optional().describe('At or after this.'),
		orderTo: z.number().optional().describe('At or before this.'),
		createdAtFrom: instant.optional().describe('At or after this.'),
		createdAtTo: instant.optional().describe('At or before this.'),
	}),
	'portfolios.create': z.strictObject({
		name: z
			.string()
			.min(1)
			.max(100)
			.describe('Display name. Maximum 100 characters.'),
		icon: z
			.string()
			.nullable()
			.optional()
			.describe('Icon image URL for the portfolio.'),
		initials: z
			.string()
			.max(3)
			.optional()
			.describe(
				'Up to 3 characters shown when the portfolio has no icon. Derived from name when omitted on create.',
			),
		color: z
			.string()
			.optional()
			.describe(
				'Primary brand colour as a 6-digit hex value, e.g. #00A99B. Assigned from the Nifty palette when omitted on create.',
			),
		order: z
			.number()
			.nullable()
			.optional()
			.describe(
				'Sort order of this portfolio within the team. Auto-assigned on create; send a new value to reorder.',
			),
		description: z
			.string()
			.min(1)
			.max(500)
			.nullable()
			.optional()
			.describe(
				'What this portfolio is for, in one line. Plain text, 1–500 characters after control characters are turned into spaces and the ends are trimmed. Send null to clear it.',
			),
		idempotencyKey: z
			.string()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'Repeats of a call with the same key within 10 minutes do the work once.',
			),
	}),
	'portfolios.get': z.strictObject({
		id: segment.describe('Id of the Portfolio.'),
		expand: z
			.array(z.enum(['owner', 'deletedBy', 'members']))
			.min(1)
			.optional()
			.describe('Related records to return inline instead of only their ids.'),
	}),
	'portfolios.update': z
		.strictObject({
			id: segment.describe('Id of the Portfolio.'),
			name: z
				.string()
				.min(1)
				.max(100)
				.optional()
				.describe('Display name. Maximum 100 characters.'),
			icon: z
				.string()
				.nullable()
				.optional()
				.describe('Icon image URL for the portfolio.'),
			initials: z
				.string()
				.max(3)
				.optional()
				.describe(
					'Up to 3 characters shown when the portfolio has no icon. Derived from name when omitted on create.',
				),
			color: z
				.string()
				.optional()
				.describe(
					'Primary brand colour as a 6-digit hex value, e.g. #00A99B. Assigned from the Nifty palette when omitted on create.',
				),
			order: z
				.number()
				.nullable()
				.optional()
				.describe(
					'Sort order of this portfolio within the team. Auto-assigned on create; send a new value to reorder.',
				),
			description: z
				.string()
				.min(1)
				.max(500)
				.nullable()
				.optional()
				.describe(
					'What this portfolio is for, in one line. Plain text, 1–500 characters after control characters are turned into spaces and the ends are trimmed. Send null to clear it.',
				),
			expectedUpdatedAt: instant
				.optional()
				.describe(
					'Optional concurrency guard: the updatedAt you last read. If the resource has changed since, the update is rejected with 409 instead of overwriting the other writer. Re-read, re-derive your change from the current values, and retry with the fresh updatedAt.',
				),
			idempotencyKey: z
				.string()
				.min(1)
				.max(250)
				.optional()
				.describe(
					'Repeats of a call with the same key within 10 minutes do the work once.',
				),
		})
		.refine(
			(value) =>
				Object.keys(value).some(
					(name) =>
						!['id', 'expectedUpdatedAt', 'idempotencyKey'].includes(name),
				),
			'Give at least one value to change',
		),
	'portfolios.setOwner': z
		.strictObject({
			id: segment.describe('Id of the Portfolio.'),
			ownerId: id.describe(
				'Team member designated as the portfolio owner. Set with PATCH: on create the owner is always the caller (or the team owner for a non-member caller), so it is not part of the create body.',
			),
			expectedUpdatedAt: instant
				.optional()
				.describe(
					'Optional concurrency guard: the updatedAt you last read. If the resource has changed since, the update is rejected with 409 instead of overwriting the other writer. Re-read, re-derive your change from the current values, and retry with the fresh updatedAt.',
				),
			idempotencyKey: z
				.string()
				.min(1)
				.max(250)
				.optional()
				.describe(
					'Repeats of a call with the same key within 10 minutes do the work once.',
				),
		})
		.refine(
			(value) =>
				Object.keys(value).some(
					(name) =>
						!['id', 'expectedUpdatedAt', 'idempotencyKey'].includes(name),
				),
			'Give at least one value to change',
		),
	'portfolios.delete': z.strictObject({
		id: segment.describe('Id of the Portfolio.'),
		idempotencyKey: z
			.string()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'Repeats of a call with the same key within 10 minutes do the work once.',
			),
	}),
	'portfolios.search': z.strictObject({
		q: z
			.string()
			.min(3)
			.max(200)
			.describe(
				'Full-text search query. Trimmed before matching; URLs, e-mail addresses and HTML markup are rejected.',
			),
		cursor: z.string().optional().describe('nextCursor of the page before.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Rows per page, 1 to 200. Default: 50.'),
		includeTotal: z
			.boolean()
			.optional()
			.describe('Count all matching rows too, in total.'),
		expand: z
			.array(z.enum(['owner', 'deletedBy', 'members']))
			.min(1)
			.optional()
			.describe('Related records to return inline instead of only their ids.'),
		purgeAtIsSet: z
			.boolean()
			.optional()
			.describe('true finds records that have it.'),
		purgeAtFrom: instant.optional().describe('At or after this.'),
		purgeAtTo: instant.optional().describe('At or before this.'),
		name: z.string().optional(),
		nameContains: z.string().optional().describe('Contains this text.'),
		nameStartsWith: z.string().optional().describe('Starts with this text.'),
		isGeneral: z.boolean().optional(),
		order: z.number().optional(),
		orderFrom: z.number().optional().describe('At or after this.'),
		orderTo: z.number().optional().describe('At or before this.'),
		createdAtFrom: instant.optional().describe('At or after this.'),
		createdAtTo: instant.optional().describe('At or before this.'),
	}),
	'portfolios.addMembers': z.strictObject({
		id: segment.describe('Id of the Portfolio.'),
		ids: z.array(id).min(1).describe('Team Members to add or remove, by id.'),
		idempotencyKey: z
			.string()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'Repeats of a call with the same key within 10 minutes do the work once.',
			),
	}),
	'portfolios.removeMembers': z.strictObject({
		id: segment.describe('Id of the Portfolio.'),
		ids: z.array(id).min(1).describe('Team Members to add or remove, by id.'),
		idempotencyKey: z
			.string()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'Repeats of a call with the same key within 10 minutes do the work once.',
			),
	}),
	'portfolios.restore': z.strictObject({
		id: segment.describe('Id of the Portfolio.'),
		idempotencyKey: z
			.string()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'Repeats of a call with the same key within 10 minutes do the work once.',
			),
	}),
	'projects.list': z.strictObject({
		sort: z
			.enum([
				'name',
				'createdAt',
				'updatedAt',
				'order',
				'-name',
				'-createdAt',
				'-updatedAt',
				'-order',
			])
			.optional()
			.describe(
				'Field to sort by. Put - in front for the opposite order. Default: order.',
			),
		cursor: z.string().optional().describe('nextCursor of the page before.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Rows per page, 1 to 200. Default: 50.'),
		includeTotal: z
			.boolean()
			.optional()
			.describe('Count all matching rows too, in total.'),
		expand: z
			.array(
				z.enum([
					'deletedBy',
					'members',
					'portfolio',
					'discussionChat',
					'customFields',
				]),
			)
			.min(1)
			.optional()
			.describe('Related records to return inline instead of only their ids.'),
		id: id.optional(),
		idIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		purgeAtIsSet: z
			.boolean()
			.optional()
			.describe('true finds records that have it.'),
		purgeAtFrom: instant.optional().describe('At or after this.'),
		purgeAtTo: instant.optional().describe('At or before this.'),
		name: z.string().optional(),
		nameContains: z.string().optional().describe('Contains this text.'),
		nameStartsWith: z.string().optional().describe('Starts with this text.'),
		niceId: id.optional(),
		archived: z.boolean().optional(),
		accessType: z.enum(['public', 'limited', 'workspace']).optional(),
		accessTypeIn: z
			.array(z.enum(['public', 'limited', 'workspace']))
			.min(1)
			.optional()
			.describe('One or more of these.'),
		portfolioId: id.optional(),
		portfolioIdIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		createdAtFrom: instant.optional().describe('At or after this.'),
		createdAtTo: instant.optional().describe('At or before this.'),
	}),
	'projects.create': z.strictObject({
		name: z
			.string()
			.min(1)
			.max(100)
			.describe(
				'Display name. Must be unique among the projects in the same portfolio. Maximum 100 characters.',
			),
		description: z
			.string()
			.nullable()
			.optional()
			.describe('Optional project description. Supports Markdown formatting.'),
		icon: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Icon image URL for the project. Objects use icon; people use avatar.',
			),
		initials: z
			.string()
			.max(3)
			.optional()
			.describe(
				'Up to 3 characters shown when the project has no icon. Derived from name when omitted.',
			),
		color: z
			.string()
			.optional()
			.describe(
				'Primary brand colour as a 6-digit hex value, e.g. #00A99B. Assigned from the Nifty palette when omitted.',
			),
		secondaryColor: z
			.string()
			.optional()
			.describe(
				'Secondary brand colour as a 6-digit hex value. Derived from color when omitted.',
			),
		portfolioId: id
			.nullable()
			.optional()
			.describe(
				"The portfolio this project is grouped under. Defaults to the team's General portfolio when omitted on create. Immutable after create.",
			),
		modules: z
			.array(
				z.enum([
					'home',
					'milestones',
					'tasks',
					'discussion',
					'documents',
					'files',
					'forms',
					'calendar',
				]),
			)
			.optional()
			.describe(
				'Feature tabs the project exposes. Omitting the field enables all eight. Options: tasks (the task board), milestones (dated roadmap of lists), calendar (calendar of dated items), documents (collaborative docs), files (file storage), discussion (threaded project discussions), forms (intake/survey forms), home (project overview).',
			),
		defaultTasksView: z
			.enum(['table', 'calendar', 'swimlane', 'kanban', 'timeline', 'report'])
			.optional()
			.describe(
				'Default task board view: table | calendar | swimlane | kanban | timeline | report.',
			),
		hiddenListColumns: z
			.array(z.string())
			.nullable()
			.optional()
			.describe(
				'Columns hidden on the list view. Each entry is either a built-in column key (name, assignee, dueDate, status, list, labels, estimate) or the id of a custom field attached to the project.',
			),
		listColumnsOrder: z
			.array(z.string())
			.nullable()
			.optional()
			.describe(
				'List-view columns in display order, using the same vocabulary as hiddenListColumns: built-in column keys and/or attached custom-field ids.',
			),
		customFieldsOrder: z
			.array(z.string())
			.nullable()
			.optional()
			.describe('Project-level custom-field ids in display order.'),
		taskCustomFieldsOrder: z
			.array(z.string())
			.nullable()
			.optional()
			.describe('Task-level custom-field ids in display order.'),
		listCustomFieldsOrder: z
			.array(z.string())
			.nullable()
			.optional()
			.describe('List-level custom-field ids in display order.'),
		autoMilestones: z
			.boolean()
			.optional()
			.describe(
				'When true, monthly lists are created automatically for this project. Applied at create time.',
			),
		estimationUnit: z
			.enum(['points', 'hours', 'none'])
			.nullable()
			.optional()
			.describe(
				"How task effort is entered on this project: points (from storyPoints), hours (from estimate, minutes) or none (no derived durations). null means the project inherits the team's estimation unit, which always has a value (points unless the workspace changed it); a new project is created with the team's unit copied in.",
			),
		subtaskStatusEnabled: z
			.boolean()
			.optional()
			.describe('Enable per-subtask status tracking'),
		queryAllFiles: z
			.boolean()
			.optional()
			.describe('Query files across all tasks'),
		projectFolderId: id
			.nullable()
			.optional()
			.describe(
				'The project folder this project is filed under, within its portfolio. null = unfiled.',
			),
		customFields: z
			.array(z.strictObject({ customFieldId: id, value: z.string() }))
			.max(50)
			.optional()
			.describe(
				'Custom-field values on this project. READ: expand customFields returns the values attached to this project. WRITE: include customFields: [{ customFieldId, value }] in the create/update body to set values: each one is checked against its field definition before the write commits (value is always a string; a person field takes comma-separated team member ids; max 50 entries per request; "" clears).',
			),
		idempotencyKey: z
			.string()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'Repeats of a call with the same key within 10 minutes do the work once.',
			),
	}),
	'projects.get': z.strictObject({
		id: segment.describe('Id of the Project.'),
		expand: z
			.array(
				z.enum([
					'deletedBy',
					'members',
					'portfolio',
					'discussionChat',
					'customFields',
				]),
			)
			.min(1)
			.optional()
			.describe('Related records to return inline instead of only their ids.'),
	}),
	'projects.update': z
		.strictObject({
			id: segment.describe('Id of the Project.'),
			name: z
				.string()
				.min(1)
				.max(100)
				.optional()
				.describe(
					'Display name. Must be unique among the projects in the same portfolio. Maximum 100 characters.',
				),
			description: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Optional project description. Supports Markdown formatting.',
				),
			icon: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Icon image URL for the project. Objects use icon; people use avatar.',
				),
			initials: z
				.string()
				.max(3)
				.optional()
				.describe(
					'Up to 3 characters shown when the project has no icon. Derived from name when omitted.',
				),
			color: z
				.string()
				.optional()
				.describe(
					'Primary brand colour as a 6-digit hex value, e.g. #00A99B. Assigned from the Nifty palette when omitted.',
				),
			secondaryColor: z
				.string()
				.optional()
				.describe(
					'Secondary brand colour as a 6-digit hex value. Derived from color when omitted.',
				),
			archived: z
				.boolean()
				.optional()
				.describe(
					'Archived projects are hidden from default project lists. Archiving does NOT cascade: tasks and lists inside the project stay active. Set it with PATCH; a project cannot be created already archived.',
				),
			defaultTasksView: z
				.enum(['table', 'calendar', 'swimlane', 'kanban', 'timeline', 'report'])
				.optional()
				.describe(
					'Default task board view: table | calendar | swimlane | kanban | timeline | report.',
				),
			hiddenListColumns: z
				.array(z.string())
				.nullable()
				.optional()
				.describe(
					'Columns hidden on the list view. Each entry is either a built-in column key (name, assignee, dueDate, status, list, labels, estimate) or the id of a custom field attached to the project.',
				),
			listColumnsOrder: z
				.array(z.string())
				.nullable()
				.optional()
				.describe(
					'List-view columns in display order, using the same vocabulary as hiddenListColumns: built-in column keys and/or attached custom-field ids.',
				),
			customFieldsOrder: z
				.array(z.string())
				.nullable()
				.optional()
				.describe('Project-level custom-field ids in display order.'),
			taskCustomFieldsOrder: z
				.array(z.string())
				.nullable()
				.optional()
				.describe('Task-level custom-field ids in display order.'),
			listCustomFieldsOrder: z
				.array(z.string())
				.nullable()
				.optional()
				.describe('List-level custom-field ids in display order.'),
			estimationUnit: z
				.enum(['points', 'hours', 'none'])
				.nullable()
				.optional()
				.describe(
					"How task effort is entered on this project: points (from storyPoints), hours (from estimate, minutes) or none (no derived durations). null means the project inherits the team's estimation unit, which always has a value (points unless the workspace changed it); a new project is created with the team's unit copied in.",
				),
			branchTemplate: z
				.string()
				.max(100)
				.nullable()
				.optional()
				.describe(
					'Template for the branch name the task Development panel suggests, e.g. feature/{key}-{title}. Tokens: {key} (the task key, lower-cased), {number} (the task number) and {title} (the title as a slug). null means the default {key}-{title}. At most 100 characters.',
				),
			subtaskStatusEnabled: z
				.boolean()
				.optional()
				.describe('Enable per-subtask status tracking'),
			queryAllFiles: z
				.boolean()
				.optional()
				.describe('Query files across all tasks'),
			projectFolderId: id
				.nullable()
				.optional()
				.describe(
					'The project folder this project is filed under, within its portfolio. null = unfiled.',
				),
			customFields: z
				.array(z.strictObject({ customFieldId: id, value: z.string() }))
				.max(50)
				.optional()
				.describe(
					'Custom-field values on this project. READ: expand customFields returns the values attached to this project. WRITE: include customFields: [{ customFieldId, value }] in the create/update body to set values: each one is checked against its field definition before the write commits (value is always a string; a person field takes comma-separated team member ids; max 50 entries per request; "" clears).',
				),
			expectedUpdatedAt: instant
				.optional()
				.describe(
					'Optional concurrency guard: the updatedAt you last read. If the resource has changed since, the update is rejected with 409 instead of overwriting the other writer. Re-read, re-derive your change from the current values, and retry with the fresh updatedAt.',
				),
			idempotencyKey: z
				.string()
				.min(1)
				.max(250)
				.optional()
				.describe(
					'Repeats of a call with the same key within 10 minutes do the work once.',
				),
		})
		.refine(
			(value) =>
				Object.keys(value).some(
					(name) =>
						!['id', 'expectedUpdatedAt', 'idempotencyKey'].includes(name),
				),
			'Give at least one value to change',
		),
	'projects.setAccess': z
		.strictObject({
			id: segment.describe('Id of the Project.'),
			accessType: z
				.enum(['public', 'limited', 'workspace'])
				.optional()
				.describe(
					'Who can see the project: limited keeps it to its members, public adds everyone in the workspace, workspace lets every member who is not a guest open it.',
				),
			hideUsersFromGuests: z
				.boolean()
				.optional()
				.describe('Hide member list from guest role'),
			expectedUpdatedAt: instant
				.optional()
				.describe(
					'Optional concurrency guard: the updatedAt you last read. If the resource has changed since, the update is rejected with 409 instead of overwriting the other writer. Re-read, re-derive your change from the current values, and retry with the fresh updatedAt.',
				),
			idempotencyKey: z
				.string()
				.min(1)
				.max(250)
				.optional()
				.describe(
					'Repeats of a call with the same key within 10 minutes do the work once.',
				),
		})
		.refine(
			(value) =>
				Object.keys(value).some(
					(name) =>
						!['id', 'expectedUpdatedAt', 'idempotencyKey'].includes(name),
				),
			'Give at least one value to change',
		),
	'projects.delete': z.strictObject({
		id: segment.describe('Id of the Project.'),
		idempotencyKey: z
			.string()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'Repeats of a call with the same key within 10 minutes do the work once.',
			),
	}),
	'projects.search': z.strictObject({
		q: z
			.string()
			.min(3)
			.max(200)
			.describe(
				'Full-text search query. Trimmed before matching; URLs, e-mail addresses and HTML markup are rejected.',
			),
		cursor: z.string().optional().describe('nextCursor of the page before.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Rows per page, 1 to 200. Default: 50.'),
		includeTotal: z
			.boolean()
			.optional()
			.describe('Count all matching rows too, in total.'),
		expand: z
			.array(
				z.enum([
					'deletedBy',
					'members',
					'portfolio',
					'discussionChat',
					'customFields',
				]),
			)
			.min(1)
			.optional()
			.describe('Related records to return inline instead of only their ids.'),
		id: id.optional(),
		idIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		purgeAtIsSet: z
			.boolean()
			.optional()
			.describe('true finds records that have it.'),
		purgeAtFrom: instant.optional().describe('At or after this.'),
		purgeAtTo: instant.optional().describe('At or before this.'),
		name: z.string().optional(),
		nameContains: z.string().optional().describe('Contains this text.'),
		nameStartsWith: z.string().optional().describe('Starts with this text.'),
		niceId: id.optional(),
		archived: z.boolean().optional(),
		accessType: z.enum(['public', 'limited', 'workspace']).optional(),
		accessTypeIn: z
			.array(z.enum(['public', 'limited', 'workspace']))
			.min(1)
			.optional()
			.describe('One or more of these.'),
		portfolioId: id.optional(),
		portfolioIdIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		createdAtFrom: instant.optional().describe('At or after this.'),
		createdAtTo: instant.optional().describe('At or before this.'),
	}),
	'projects.transfer': z.strictObject({
		id: segment.describe('Id of the Project.'),
		memberId: id,
		idempotencyKey: z
			.string()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'Repeats of a call with the same key within 10 minutes do the work once.',
			),
	}),
	'projects.addMember': z.strictObject({
		id: segment.describe('Id of the Project.'),
		memberId: id,
		idempotencyKey: z
			.string()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'Repeats of a call with the same key within 10 minutes do the work once.',
			),
	}),
	'projects.removeMember': z.strictObject({
		id: segment.describe('Id of the Project.'),
		memberId: id,
		idempotencyKey: z
			.string()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'Repeats of a call with the same key within 10 minutes do the work once.',
			),
	}),
	'projects.listTemplates': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Rows per page, 1 to 200. Default: 50.'),
		cursor: z.string().optional().describe('nextCursor of the page before.'),
	}),
	'projects.createFromTemplate': z.strictObject({
		templateId: id.describe(
			'The template to copy, from projects.listTemplates.',
		),
		name: z.string().min(1).max(100).describe('The new project name.'),
		portfolioId: id
			.optional()
			.describe(
				'The portfolio to create the project in. Defaults to the workspace’s general portfolio.',
			),
		accessType: z
			.enum(['public', 'limited'])
			.describe('Who can see the project. Defaults to public.'),
		idempotencyKey: z
			.string()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'Repeats of a call with the same key within 10 minutes do the work once.',
			),
	}),
	'projects.restore': z.strictObject({
		id: segment.describe('Id of the Project.'),
		idempotencyKey: z
			.string()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'Repeats of a call with the same key within 10 minutes do the work once.',
			),
	}),
	'projectActivities.list': z.strictObject({
		projectId: id
			.optional()
			.describe(
				'Restrict the list to one project. Omit to list projectActivities across every project you can access.',
			),
		sort: z
			.enum(['createdAt', '-createdAt'])
			.optional()
			.describe(
				'Field to sort by. Put - in front for the opposite order. Default: -createdAt.',
			),
		cursor: z.string().optional().describe('nextCursor of the page before.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Rows per page, 1 to 200. Default: 50.'),
		includeTotal: z
			.boolean()
			.optional()
			.describe('Count all matching rows too, in total.'),
		expand: z
			.array(
				z.enum(['project', 'task', 'list', 'document', 'file', 'triggeredBy']),
			)
			.min(1)
			.optional()
			.describe('Related records to return inline instead of only their ids.'),
		type: z
			.enum([
				'projectCreated',
				'usersJoined',
				'usersLeft',
				'listCreated',
				'listMilestoneCreated',
				'listUnlocked',
				'taskCompleted',
				'fileUploaded',
				'docCreated',
			])
			.optional(),
		typeIn: z
			.array(
				z.enum([
					'projectCreated',
					'usersJoined',
					'usersLeft',
					'listCreated',
					'listMilestoneCreated',
					'listUnlocked',
					'taskCompleted',
					'fileUploaded',
					'docCreated',
				]),
			)
			.min(1)
			.optional()
			.describe('One or more of these.'),
		projectIdIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		taskId: id.optional(),
		taskIdIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		listId: id.optional(),
		listIdIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		documentId: id.optional(),
		documentIdIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		fileId: id.optional(),
		fileIdIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		triggeredById: id.optional(),
		triggeredByIdIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		createdAtFrom: instant.optional().describe('At or after this.'),
		createdAtTo: instant.optional().describe('At or before this.'),
	}),
	'projectActivities.get': z.strictObject({
		id: segment.describe('Id of the Project activity.'),
		expand: z
			.array(
				z.enum(['project', 'task', 'list', 'document', 'file', 'triggeredBy']),
			)
			.min(1)
			.optional()
			.describe('Related records to return inline instead of only their ids.'),
	}),
	'projectFolders.list': z.strictObject({
		sort: z
			.enum(['name', 'order', 'createdAt', '-name', '-order', '-createdAt'])
			.optional()
			.describe(
				'Field to sort by. Put - in front for the opposite order. Default: order.',
			),
		cursor: z.string().optional().describe('nextCursor of the page before.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Rows per page, 1 to 200. Default: 50.'),
		includeTotal: z
			.boolean()
			.optional()
			.describe('Count all matching rows too, in total.'),
		expand: z
			.array(z.enum(['portfolio', 'projects']))
			.min(1)
			.optional()
			.describe('Related records to return inline instead of only their ids.'),
		name: z.string().optional(),
		nameContains: z.string().optional().describe('Contains this text.'),
		nameStartsWith: z.string().optional().describe('Starts with this text.'),
		portfolioId: id.optional(),
		portfolioIdIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		createdAtFrom: instant.optional().describe('At or after this.'),
		createdAtTo: instant.optional().describe('At or before this.'),
	}),
	'projectFolders.create': z.strictObject({
		name: z
			.string()
			.min(1)
			.max(30)
			.describe('Folder display name. Maximum 30 characters.'),
		order: z
			.number()
			.nullable()
			.optional()
			.describe(
				'Sort order of this project folder within its portfolio. Server-assigned on create; send a new value to reorder.',
			),
		portfolioId: id.describe(
			'The portfolio that contains this project folder. Required on create and immutable after: a folder cannot be moved between portfolios.',
		),
		idempotencyKey: z
			.string()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'Repeats of a call with the same key within 10 minutes do the work once.',
			),
	}),
	'projectFolders.get': z.strictObject({
		id: segment.describe('Id of the Project Folder.'),
		expand: z
			.array(z.enum(['portfolio', 'projects']))
			.min(1)
			.optional()
			.describe('Related records to return inline instead of only their ids.'),
	}),
	'projectFolders.update': z
		.strictObject({
			id: segment.describe('Id of the Project Folder.'),
			name: z
				.string()
				.min(1)
				.max(30)
				.optional()
				.describe('Folder display name. Maximum 30 characters.'),
			order: z
				.number()
				.nullable()
				.optional()
				.describe(
					'Sort order of this project folder within its portfolio. Server-assigned on create; send a new value to reorder.',
				),
			expectedUpdatedAt: instant
				.optional()
				.describe(
					'Optional concurrency guard: the updatedAt you last read. If the resource has changed since, the update is rejected with 409 instead of overwriting the other writer. Re-read, re-derive your change from the current values, and retry with the fresh updatedAt.',
				),
			idempotencyKey: z
				.string()
				.min(1)
				.max(250)
				.optional()
				.describe(
					'Repeats of a call with the same key within 10 minutes do the work once.',
				),
		})
		.refine(
			(value) =>
				Object.keys(value).some(
					(name) =>
						!['id', 'expectedUpdatedAt', 'idempotencyKey'].includes(name),
				),
			'Give at least one value to change',
		),
	'projectFolders.delete': z.strictObject({
		id: segment.describe('Id of the Project Folder.'),
		idempotencyKey: z
			.string()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'Repeats of a call with the same key within 10 minutes do the work once.',
			),
	}),
	'recurringRules.list': z.strictObject({
		projectId: id
			.optional()
			.describe(
				'Restrict the list to one project. Omit to list recurringRules across every project you can access.',
			),
		sort: z
			.enum([
				'nextRecurrenceAt',
				'createdAt',
				'-nextRecurrenceAt',
				'-createdAt',
			])
			.optional()
			.describe(
				'Field to sort by. Put - in front for the opposite order. Default: createdAt.',
			),
		cursor: z.string().optional().describe('nextCursor of the page before.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Rows per page, 1 to 200. Default: 50.'),
		includeTotal: z
			.boolean()
			.optional()
			.describe('Count all matching rows too, in total.'),
		expand: z
			.array(z.enum(['sourceTask', 'targetStatus']))
			.min(1)
			.optional()
			.describe('Related records to return inline instead of only their ids.'),
		type: z.enum(['date', 'status', 'completion', 'checkIn']).optional(),
		typeIn: z
			.array(z.enum(['date', 'status', 'completion', 'checkIn']))
			.min(1)
			.optional()
			.describe('One or more of these.'),
		sourceTaskId: id.optional(),
		sourceTaskIdIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		nextRecurrenceAtFrom: instant.optional().describe('At or after this.'),
		nextRecurrenceAtTo: instant.optional().describe('At or before this.'),
		createdAtFrom: instant.optional().describe('At or after this.'),
		createdAtTo: instant.optional().describe('At or before this.'),
	}),
	'recurringRules.create': z.strictObject({
		type: z
			.enum(['date', 'status', 'completion'])
			.describe(
				'What makes this rule fire. date, a cron or schedule timetable. status, the anchored task moving into triggerStatusId. completion, the anchored task being completed. Set once when the rule is created; it cannot be changed afterwards.',
			),
		sourceTaskId: id.describe(
			'The task this rule is anchored to. Required when the rule is created, and server-managed afterwards: each time the rule spawns, the engine repoints it at the newly created task, and it becomes null once end has passed: so a read can return a different task than you sent, or none.',
		),
		cron: z
			.string()
			.min(1)
			.nullable()
			.optional()
			.describe(
				'Standard 5-field cron for date rules: minute, hour, day-of-month, month, day-of-week (no seconds field). It must resolve to a SINGLE minute and a SINGLE hour: ranges, lists and steps in those two positions are rejected. Occurrences are computed in the timezone reported by tzIana.',
			),
		schedule: map
			.nullable()
			.optional()
			.describe(
				'Recurrence timetable for date rules, as an alternative to cron. Send one or the other: if both are present, cron wins and schedule is ignored.',
			),
		cloneFields: z
			.array(
				z.enum([
					'description',
					'embedUrl',
					'startAt',
					'dueAt',
					'labels',
					'fields',
					'subtasks',
				]),
			)
			.nullable()
			.optional()
			.describe(
				'Restricts what each spawned task copies from the anchored task. Omit it (or send null) and everything is copied: this is an allowlist, not a set of extras. Allowed entries: description, embedUrl, startAt, dueAt, labels, fields (custom-field values), subtasks.',
			),
		dateOffsets: z
			.array(
				z.strictObject({
					type: z.enum(['dueAt', 'startAt']),
					offset: z.number().int(),
				}),
			)
			.nullable()
			.optional()
			.describe(
				'Shifts dates on each spawned task, relative to the date it is spawned on: [{ "type": "dueAt", "offset": 3 }] gives every new task a due date 3 days out. offset is a whole number of days and may be negative.',
			),
		end: instant
			.nullable()
			.optional()
			.describe(
				'When the recurrence stops (ISO 8601 timestamp). It must fall after the next occurrence. Once passed, the rule stops spawning: nextRecurrenceAt and sourceTaskId are both cleared.',
			),
		weekParity: z
			.enum(['off', 'skipEvenWeeks', 'skipOddWeeks'])
			.optional()
			.describe(
				'Thins a date recurrence out to every other ISO week. off (the default) fires every matching week; skipEvenWeeks fires only in odd ISO weeks; skipOddWeeks fires only in even ones.',
			),
		recurOnDateOnly: z
			.boolean()
			.optional()
			.describe(
				'For date rules: when true the rule fires strictly on its timetable, instead of also spawning early if the anchored task is completed ahead of schedule.',
			),
		triggerStatusId: id
			.nullable()
			.optional()
			.describe(
				'For status rules: the status whose arrival fires the rule: the next task is spawned when the anchored task moves into it. Required on a status rule and rejected on any other type. Set once when the rule is created.',
			),
		idempotencyKey: z
			.string()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'Repeats of a call with the same key within 10 minutes do the work once.',
			),
	}),
	'recurringRules.get': z.strictObject({
		id: segment.describe('Id of the Recurring Rule.'),
		expand: z
			.array(z.enum(['sourceTask', 'targetStatus']))
			.min(1)
			.optional()
			.describe('Related records to return inline instead of only their ids.'),
	}),
	'recurringRules.update': z
		.strictObject({
			id: segment.describe('Id of the Recurring Rule.'),
			cron: z
				.string()
				.min(1)
				.nullable()
				.optional()
				.describe(
					'Standard 5-field cron for date rules: minute, hour, day-of-month, month, day-of-week (no seconds field). It must resolve to a SINGLE minute and a SINGLE hour: ranges, lists and steps in those two positions are rejected. Occurrences are computed in the timezone reported by tzIana.',
				),
			schedule: map
				.nullable()
				.optional()
				.describe(
					'Recurrence timetable for date rules, as an alternative to cron. Send one or the other: if both are present, cron wins and schedule is ignored.',
				),
			cloneFields: z
				.array(
					z.enum([
						'description',
						'embedUrl',
						'startAt',
						'dueAt',
						'labels',
						'fields',
						'subtasks',
					]),
				)
				.nullable()
				.optional()
				.describe(
					'Restricts what each spawned task copies from the anchored task. Omit it (or send null) and everything is copied: this is an allowlist, not a set of extras. Allowed entries: description, embedUrl, startAt, dueAt, labels, fields (custom-field values), subtasks.',
				),
			dateOffsets: z
				.array(
					z.strictObject({
						type: z.enum(['dueAt', 'startAt']),
						offset: z.number().int(),
					}),
				)
				.nullable()
				.optional()
				.describe(
					'Shifts dates on each spawned task, relative to the date it is spawned on: [{ "type": "dueAt", "offset": 3 }] gives every new task a due date 3 days out. offset is a whole number of days and may be negative.',
				),
			end: instant
				.nullable()
				.optional()
				.describe(
					'When the recurrence stops (ISO 8601 timestamp). It must fall after the next occurrence. Once passed, the rule stops spawning: nextRecurrenceAt and sourceTaskId are both cleared.',
				),
			weekParity: z
				.enum(['off', 'skipEvenWeeks', 'skipOddWeeks'])
				.optional()
				.describe(
					'Thins a date recurrence out to every other ISO week. off (the default) fires every matching week; skipEvenWeeks fires only in odd ISO weeks; skipOddWeeks fires only in even ones.',
				),
			recurOnDateOnly: z
				.boolean()
				.optional()
				.describe(
					'For date rules: when true the rule fires strictly on its timetable, instead of also spawning early if the anchored task is completed ahead of schedule.',
				),
			expectedUpdatedAt: instant
				.optional()
				.describe(
					'Optional concurrency guard: the updatedAt you last read. If the resource has changed since, the update is rejected with 409 instead of overwriting the other writer. Re-read, re-derive your change from the current values, and retry with the fresh updatedAt.',
				),
			idempotencyKey: z
				.string()
				.min(1)
				.max(250)
				.optional()
				.describe(
					'Repeats of a call with the same key within 10 minutes do the work once.',
				),
		})
		.refine(
			(value) =>
				Object.keys(value).some(
					(name) =>
						!['id', 'expectedUpdatedAt', 'idempotencyKey'].includes(name),
				),
			'Give at least one value to change',
		),
	'recurringRules.delete': z.strictObject({
		id: segment.describe('Id of the Recurring Rule.'),
		idempotencyKey: z
			.string()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'Repeats of a call with the same key within 10 minutes do the work once.',
			),
	}),
	'reminders.list': z.strictObject({
		projectId: id
			.optional()
			.describe(
				'Restrict the list to one project. Omit to list reminders across every project you can access.',
			),
		sort: z
			.enum(['date', 'createdAt', '-date', '-createdAt'])
			.optional()
			.describe(
				'Field to sort by. Put - in front for the opposite order. Default: date.',
			),
		cursor: z.string().optional().describe('nextCursor of the page before.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Rows per page, 1 to 200. Default: 50.'),
		includeTotal: z
			.boolean()
			.optional()
			.describe('Count all matching rows too, in total.'),
		expand: z
			.array(z.enum(['task']))
			.min(1)
			.optional()
			.describe('Related records to return inline instead of only their ids.'),
		taskId: id.optional(),
		taskIdIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		type: z.enum(['overdue', 'custom']).optional(),
		typeIn: z
			.array(z.enum(['overdue', 'custom']))
			.min(1)
			.optional()
			.describe('One or more of these.'),
		date: instant.optional(),
		dateFrom: instant.optional().describe('At or after this.'),
		dateTo: instant.optional().describe('At or before this.'),
		createdAtFrom: instant.optional().describe('At or after this.'),
		createdAtTo: instant.optional().describe('At or before this.'),
	}),
	'reminders.create': z.strictObject({
		date: instant.describe(
			'When the reminder fires, as an ISO 8601 instant (not a calendar date). Must be at least five minutes in the future. This is the only updatable field.',
		),
		type: z
			.enum(['custom'])
			.optional()
			.describe(
				'Reminder kind. custom is the only kind you can create: omit this field and you get it. overdue reminders also exist but Nifty creates them from task due dates; they are read-only and cannot be created, changed, or deleted through the API.',
			),
		taskId: id.describe(
			'The task this reminder is attached to. Required on create; immutable afterwards.',
		),
		idempotencyKey: z
			.string()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'Repeats of a call with the same key within 10 minutes do the work once.',
			),
	}),
	'reminders.get': z.strictObject({
		id: segment.describe('Id of the Reminder.'),
		expand: z
			.array(z.enum(['task']))
			.min(1)
			.optional()
			.describe('Related records to return inline instead of only their ids.'),
	}),
	'reminders.update': z
		.strictObject({
			id: segment.describe('Id of the Reminder.'),
			date: instant
				.optional()
				.describe(
					'When the reminder fires, as an ISO 8601 instant (not a calendar date). Must be at least five minutes in the future. This is the only updatable field.',
				),
			expectedUpdatedAt: instant
				.optional()
				.describe(
					'Optional concurrency guard: the updatedAt you last read. If the resource has changed since, the update is rejected with 409 instead of overwriting the other writer. Re-read, re-derive your change from the current values, and retry with the fresh updatedAt.',
				),
			idempotencyKey: z
				.string()
				.min(1)
				.max(250)
				.optional()
				.describe(
					'Repeats of a call with the same key within 10 minutes do the work once.',
				),
		})
		.refine(
			(value) =>
				Object.keys(value).some(
					(name) =>
						!['id', 'expectedUpdatedAt', 'idempotencyKey'].includes(name),
				),
			'Give at least one value to change',
		),
	'reminders.delete': z.strictObject({
		id: segment.describe('Id of the Reminder.'),
		idempotencyKey: z
			.string()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'Repeats of a call with the same key within 10 minutes do the work once.',
			),
	}),
	'roles.list': z.strictObject({
		sort: z
			.enum(['name', 'createdAt', '-name', '-createdAt'])
			.optional()
			.describe(
				'Field to sort by. Put - in front for the opposite order. Default: name.',
			),
		cursor: z.string().optional().describe('nextCursor of the page before.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Rows per page, 1 to 200. Default: 50.'),
		includeTotal: z
			.boolean()
			.optional()
			.describe('Count all matching rows too, in total.'),
		expand: z
			.array(z.enum(['createdByActor']))
			.min(1)
			.optional()
			.describe('Related records to return inline instead of only their ids.'),
		name: z.string().optional(),
		nameContains: z.string().optional().describe('Contains this text.'),
		nameStartsWith: z.string().optional().describe('Starts with this text.'),
		editable: z.boolean().optional(),
		createdAtFrom: instant.optional().describe('At or after this.'),
		createdAtTo: instant.optional().describe('At or before this.'),
	}),
	'roles.create': z.strictObject({
		name: z
			.string()
			.min(1)
			.max(100)
			.describe(
				"The role's name, unique within the workspace. Cannot be owner, manager, regular or client: those four are built in.",
			),
		permissions: z
			.array(
				z.enum([
					'editTeam',
					'inviteToTeam',
					'removeFromTeam',
					'viewTeamSettings',
					'viewTeamOverview',
					'editRole',
					'editBilling',
					'createSubteam',
					'editSubteam',
					'removeSubteam',
					'createProject',
					'editProject',
					'removeProject',
					'inviteToProject',
					'removeFromProject',
					'viewProjectSettings',
					'createMilestone',
					'editMilestone',
					'removeMilestone',
					'createTaskGroup',
					'editTaskGroup',
					'removeTaskGroup',
					'createTask',
					'editTask',
					'removeTask',
					'assignToTask',
					'unassignFromTask',
					'createSubtask',
					'editSubtask',
					'removeSubtask',
					'assignToSubtask',
					'unassignFromSubtask',
					'addFile',
					'removeFile',
					'createDoc',
					'getUserReport',
					'getProjectReport',
					'getTeamReport',
					'startStopTimer',
					'addManualTime',
					'editTimer',
					'removeTimer',
					'viewChat',
					'viewAllTasks',
					'viewMemberEmail',
					'viewTeamClients',
					'leaveTeam',
					'editUser',
					'viewUserActivity',
					'viewUserLabels',
					'viewClientUserLabels',
					'viewSubteam',
					'leaveProject',
					'viewProjectClients',
					'createProjectTemplate',
					'publicShareMilestones',
					'publicShareTasks',
					'fullChat',
					'pinMessage',
					'createCustomFields',
					'editCustomFields',
					'removeCustomFields',
					'canPlayTour',
					'seeUpgradeFeatures',
					'viewTimeReports',
					'moveTask',
					'hideTask',
					'createFolder',
					'editFolder',
					'removeFolder',
					'editFile',
					'ownerChat',
					'projectAutomations',
					'createLabel',
					'editLabel',
					'removeLabel',
					'guestChat',
					'completeTask',
					'completeSubtask',
					'createForm',
					'createTemplate',
					'viewTemplate',
					'editTemplate',
					'removeTemplate',
					'editForm',
					'removeForm',
					'createGoal',
					'editGoal',
					'removeGoal',
					'viewGoal',
					'viewInbox',
					'viewFavorites',
					'editTaskDates',
					'createApps',
					'editMessage',
					'saveUserStatusTemplate',
					'removeUserStatusTemplate',
					'createUserEvent',
					'editUserEvent',
					'removeUserEvent',
					'inviteToChat',
					'removeFromChat',
					'editChat',
					'removeChat',
					'editTeamRootProps',
					'createProjectFolder',
					'editProjectFolder',
					'removeProjectFolder',
					'createCheckIn',
					'editCheckIn',
					'removeCheckIn',
					'viewCheckIn',
					'createChart',
					'editChart',
					'removeChart',
					'createDashboard',
					'editDashboard',
					'removeDashboard',
					'manageAgents',
					'manageWebhooks',
					'hideMessage',
				]),
			)
			.optional()
			.describe(
				'The permissions this role grants. Send names; an unknown name is rejected with 400, and omitting the field (or sending []) means the role grants nothing. You may only grant permissions you hold yourself; on update this is judged on the delta, so permissions the role already had can be carried forward untouched.',
			),
		initialScreen: z
			.enum([
				'default',
				'allTasks',
				'createTask',
				'calendar',
				'overview',
				'workloads',
			])
			.optional()
			.describe(
				'The screen members holding this role land on when they open the workspace.',
			),
		seePeopleFromOtherProjects: z
			.boolean()
			.optional()
			.describe(
				"Whether members holding this role can find and assign members and guests from projects they're not part of. On by default, except that a role created by a member whose own role has it off is stored with it off. Built-in roles cannot change it: off for guests (client), on for owner, manager and regular; use a custom role to limit members. You cannot turn it on for a role if your own role has it off.",
			),
		idempotencyKey: z
			.string()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'Repeats of a call with the same key within 10 minutes do the work once.',
			),
	}),
	'roles.get': z.strictObject({
		id: segment.describe('Id of the Role.'),
		expand: z
			.array(z.enum(['createdByActor']))
			.min(1)
			.optional()
			.describe('Related records to return inline instead of only their ids.'),
	}),
	'roles.update': z
		.strictObject({
			id: segment.describe('Id of the Role.'),
			name: z
				.string()
				.min(1)
				.max(100)
				.optional()
				.describe(
					"The role's name, unique within the workspace. Cannot be owner, manager, regular or client: those four are built in.",
				),
			permissions: z
				.array(
					z.enum([
						'editTeam',
						'inviteToTeam',
						'removeFromTeam',
						'viewTeamSettings',
						'viewTeamOverview',
						'editRole',
						'editBilling',
						'createSubteam',
						'editSubteam',
						'removeSubteam',
						'createProject',
						'editProject',
						'removeProject',
						'inviteToProject',
						'removeFromProject',
						'viewProjectSettings',
						'createMilestone',
						'editMilestone',
						'removeMilestone',
						'createTaskGroup',
						'editTaskGroup',
						'removeTaskGroup',
						'createTask',
						'editTask',
						'removeTask',
						'assignToTask',
						'unassignFromTask',
						'createSubtask',
						'editSubtask',
						'removeSubtask',
						'assignToSubtask',
						'unassignFromSubtask',
						'addFile',
						'removeFile',
						'createDoc',
						'getUserReport',
						'getProjectReport',
						'getTeamReport',
						'startStopTimer',
						'addManualTime',
						'editTimer',
						'removeTimer',
						'viewChat',
						'viewAllTasks',
						'viewMemberEmail',
						'viewTeamClients',
						'leaveTeam',
						'editUser',
						'viewUserActivity',
						'viewUserLabels',
						'viewClientUserLabels',
						'viewSubteam',
						'leaveProject',
						'viewProjectClients',
						'createProjectTemplate',
						'publicShareMilestones',
						'publicShareTasks',
						'fullChat',
						'pinMessage',
						'createCustomFields',
						'editCustomFields',
						'removeCustomFields',
						'canPlayTour',
						'seeUpgradeFeatures',
						'viewTimeReports',
						'moveTask',
						'hideTask',
						'createFolder',
						'editFolder',
						'removeFolder',
						'editFile',
						'ownerChat',
						'projectAutomations',
						'createLabel',
						'editLabel',
						'removeLabel',
						'guestChat',
						'completeTask',
						'completeSubtask',
						'createForm',
						'createTemplate',
						'viewTemplate',
						'editTemplate',
						'removeTemplate',
						'editForm',
						'removeForm',
						'createGoal',
						'editGoal',
						'removeGoal',
						'viewGoal',
						'viewInbox',
						'viewFavorites',
						'editTaskDates',
						'createApps',
						'editMessage',
						'saveUserStatusTemplate',
						'removeUserStatusTemplate',
						'createUserEvent',
						'editUserEvent',
						'removeUserEvent',
						'inviteToChat',
						'removeFromChat',
						'editChat',
						'removeChat',
						'editTeamRootProps',
						'createProjectFolder',
						'editProjectFolder',
						'removeProjectFolder',
						'createCheckIn',
						'editCheckIn',
						'removeCheckIn',
						'viewCheckIn',
						'createChart',
						'editChart',
						'removeChart',
						'createDashboard',
						'editDashboard',
						'removeDashboard',
						'manageAgents',
						'manageWebhooks',
						'hideMessage',
					]),
				)
				.optional()
				.describe(
					'The permissions this role grants. Send names; an unknown name is rejected with 400, and omitting the field (or sending []) means the role grants nothing. You may only grant permissions you hold yourself; on update this is judged on the delta, so permissions the role already had can be carried forward untouched.',
				),
			initialScreen: z
				.enum([
					'default',
					'allTasks',
					'createTask',
					'calendar',
					'overview',
					'workloads',
				])
				.optional()
				.describe(
					'The screen members holding this role land on when they open the workspace.',
				),
			seePeopleFromOtherProjects: z
				.boolean()
				.optional()
				.describe(
					"Whether members holding this role can find and assign members and guests from projects they're not part of. On by default, except that a role created by a member whose own role has it off is stored with it off. Built-in roles cannot change it: off for guests (client), on for owner, manager and regular; use a custom role to limit members. You cannot turn it on for a role if your own role has it off.",
				),
			expectedUpdatedAt: instant
				.optional()
				.describe(
					'Optional concurrency guard: the updatedAt you last read. If the resource has changed since, the update is rejected with 409 instead of overwriting the other writer. Re-read, re-derive your change from the current values, and retry with the fresh updatedAt.',
				),
			idempotencyKey: z
				.string()
				.min(1)
				.max(250)
				.optional()
				.describe(
					'Repeats of a call with the same key within 10 minutes do the work once.',
				),
		})
		.refine(
			(value) =>
				Object.keys(value).some(
					(name) =>
						!['id', 'expectedUpdatedAt', 'idempotencyKey'].includes(name),
				),
			'Give at least one value to change',
		),
	'roles.delete': z.strictObject({
		id: segment.describe('Id of the Role.'),
		idempotencyKey: z
			.string()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'Repeats of a call with the same key within 10 minutes do the work once.',
			),
	}),
	'roles.search': z.strictObject({
		q: z
			.string()
			.min(3)
			.max(200)
			.describe(
				'Full-text search query. Trimmed before matching; URLs, e-mail addresses and HTML markup are rejected.',
			),
		cursor: z.string().optional().describe('nextCursor of the page before.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Rows per page, 1 to 200. Default: 50.'),
		includeTotal: z
			.boolean()
			.optional()
			.describe('Count all matching rows too, in total.'),
		expand: z
			.array(z.enum(['createdByActor']))
			.min(1)
			.optional()
			.describe('Related records to return inline instead of only their ids.'),
		name: z.string().optional(),
		nameContains: z.string().optional().describe('Contains this text.'),
		nameStartsWith: z.string().optional().describe('Starts with this text.'),
		editable: z.boolean().optional(),
		createdAtFrom: instant.optional().describe('At or after this.'),
		createdAtTo: instant.optional().describe('At or before this.'),
	}),
	'statuses.list': z.strictObject({
		projectId: id
			.optional()
			.describe(
				'Restrict the list to one project. Omit to list statuses across every project you can access.',
			),
		sort: z
			.enum([
				'name',
				'order',
				'createdAt',
				'updatedAt',
				'-name',
				'-order',
				'-createdAt',
				'-updatedAt',
			])
			.optional()
			.describe(
				'Field to sort by. Put - in front for the opposite order. Default: order. Listing without projectId orders by -updatedAt instead.',
			),
		cursor: z.string().optional().describe('nextCursor of the page before.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Rows per page, 1 to 200. Default: 50.'),
		includeTotal: z
			.boolean()
			.optional()
			.describe('Count all matching rows too, in total.'),
		expand: z
			.array(
				z.enum([
					'project',
					'assignees',
					'hiddenFor',
					'list',
					'tasks',
					'recurringRules',
				]),
			)
			.min(1)
			.optional()
			.describe('Related records to return inline instead of only their ids.'),
		id: id.optional(),
		idIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		name: z.string().optional(),
		nameContains: z.string().optional().describe('Contains this text.'),
		nameStartsWith: z.string().optional().describe('Starts with this text.'),
		archived: z.boolean().optional(),
		projectIdIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		createdAtFrom: instant.optional().describe('At or after this.'),
		createdAtTo: instant.optional().describe('At or before this.'),
		updatedAtFrom: instant.optional().describe('At or after this.'),
		updatedAtTo: instant.optional().describe('At or before this.'),
	}),
	'statuses.create': z.strictObject({
		name: z
			.string()
			.min(1)
			.max(100)
			.describe(
				'Status column name (e.g. "To Do", "In Progress"). 1–100 characters after trimming.',
			),
		color: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Hex color (#RGB or #RRGGBB, case-insensitive). Omit it on create and Nifty assigns one from its palette, so a status created through the API is never colorless.',
			),
		order: z
			.number()
			.nullable()
			.optional()
			.describe(
				"Fractional rank of the column within the project. Omit it on create and the server appends the column at the end. To reposition, send the midpoint of the two neighbours' ranks.",
			),
		archived: z
			.boolean()
			.optional()
			.describe(
				'Whether this status column is archived (hidden from active boards but not deleted). Regular field, NOT a soft-delete. Unlike an archived task, an archived status carries no archivedAt/archivedById stamp: use the audit log if you need to know who archived it and when.',
			),
		description: z
			.string()
			.min(1)
			.max(500)
			.nullable()
			.optional()
			.describe(
				'What this status means, in one line. Plain text, 1–500 characters after control characters are turned into spaces and the ends are trimmed. Send null to clear it.',
			),
		projectId: id.describe(
			'Project this status column belongs to. Set once on create: a status cannot be moved to another project.',
		),
		idempotencyKey: z
			.string()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'Repeats of a call with the same key within 10 minutes do the work once.',
			),
	}),
	'statuses.get': z.strictObject({
		id: segment.describe('Id of the Status.'),
		expand: z
			.array(
				z.enum([
					'project',
					'assignees',
					'hiddenFor',
					'list',
					'tasks',
					'recurringRules',
				]),
			)
			.min(1)
			.optional()
			.describe('Related records to return inline instead of only their ids.'),
	}),
	'statuses.update': z
		.strictObject({
			id: segment.describe('Id of the Status.'),
			name: z
				.string()
				.min(1)
				.max(100)
				.optional()
				.describe(
					'Status column name (e.g. "To Do", "In Progress"). 1–100 characters after trimming.',
				),
			color: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Hex color (#RGB or #RRGGBB, case-insensitive). Omit it on create and Nifty assigns one from its palette, so a status created through the API is never colorless.',
				),
			order: z
				.number()
				.nullable()
				.optional()
				.describe(
					"Fractional rank of the column within the project. Omit it on create and the server appends the column at the end. To reposition, send the midpoint of the two neighbours' ranks.",
				),
			archived: z
				.boolean()
				.optional()
				.describe(
					'Whether this status column is archived (hidden from active boards but not deleted). Regular field, NOT a soft-delete. Unlike an archived task, an archived status carries no archivedAt/archivedById stamp: use the audit log if you need to know who archived it and when.',
				),
			description: z
				.string()
				.min(1)
				.max(500)
				.nullable()
				.optional()
				.describe(
					'What this status means, in one line. Plain text, 1–500 characters after control characters are turned into spaces and the ends are trimmed. Send null to clear it.',
				),
			expectedUpdatedAt: instant
				.optional()
				.describe(
					'Optional concurrency guard: the updatedAt you last read. If the resource has changed since, the update is rejected with 409 instead of overwriting the other writer. Re-read, re-derive your change from the current values, and retry with the fresh updatedAt.',
				),
			idempotencyKey: z
				.string()
				.min(1)
				.max(250)
				.optional()
				.describe(
					'Repeats of a call with the same key within 10 minutes do the work once.',
				),
		})
		.refine(
			(value) =>
				Object.keys(value).some(
					(name) =>
						!['id', 'expectedUpdatedAt', 'idempotencyKey'].includes(name),
				),
			'Give at least one value to change',
		),
	'statuses.setRules': z
		.strictObject({
			id: segment.describe('Id of the Status.'),
			requiresApproval: z
				.boolean()
				.optional()
				.describe(
					"Whether tasks entering this status need a sign-off from the status's assignees before they move on. Set by whoever can edit the status. Turning it off asks no new sign-offs; open ones keep gating the task until decided or skipped.",
				),
			enterableFromIds: z
				.array(id)
				.max(100)
				.nullable()
				.optional()
				.describe(
					'The statuses a task may move into this one from: ids of other statuses of the same project. Null means no rule. A move from any other status of the project is refused with 409 status_entry_restricted, whose meta names allowedFromIds. Creating a task here, or moving it in from another project, is not restricted. Set by whoever can edit the status.',
				),
			expectedUpdatedAt: instant
				.optional()
				.describe(
					'Optional concurrency guard: the updatedAt you last read. If the resource has changed since, the update is rejected with 409 instead of overwriting the other writer. Re-read, re-derive your change from the current values, and retry with the fresh updatedAt.',
				),
			idempotencyKey: z
				.string()
				.min(1)
				.max(250)
				.optional()
				.describe(
					'Repeats of a call with the same key within 10 minutes do the work once.',
				),
		})
		.refine(
			(value) =>
				Object.keys(value).some(
					(name) =>
						!['id', 'expectedUpdatedAt', 'idempotencyKey'].includes(name),
				),
			'Give at least one value to change',
		),
	'statuses.delete': z.strictObject({
		id: segment.describe('Id of the Status.'),
		idempotencyKey: z
			.string()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'Repeats of a call with the same key within 10 minutes do the work once.',
			),
	}),
	'statuses.search': z.strictObject({
		q: z
			.string()
			.min(3)
			.max(200)
			.describe(
				'Full-text search query. Trimmed before matching; URLs, e-mail addresses and HTML markup are rejected.',
			),
		projectId: id.describe(
			'The project to search within. Required: statuses are project-scoped and search has no workspace-wide mode.',
		),
		cursor: z.string().optional().describe('nextCursor of the page before.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Rows per page, 1 to 200. Default: 50.'),
		includeTotal: z
			.boolean()
			.optional()
			.describe('Count all matching rows too, in total.'),
		expand: z
			.array(
				z.enum([
					'project',
					'assignees',
					'hiddenFor',
					'list',
					'tasks',
					'recurringRules',
				]),
			)
			.min(1)
			.optional()
			.describe('Related records to return inline instead of only their ids.'),
		id: id.optional(),
		idIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		name: z.string().optional(),
		nameContains: z.string().optional().describe('Contains this text.'),
		nameStartsWith: z.string().optional().describe('Starts with this text.'),
		archived: z.boolean().optional(),
		projectIdIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		createdAtFrom: instant.optional().describe('At or after this.'),
		createdAtTo: instant.optional().describe('At or before this.'),
		updatedAtFrom: instant.optional().describe('At or after this.'),
		updatedAtTo: instant.optional().describe('At or before this.'),
	}),
	'statuses.addApprovers': z.strictObject({
		id: segment.describe('Id of the Status.'),
		ids: z.array(id).min(1).describe('Team Members to add or remove, by id.'),
		idempotencyKey: z
			.string()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'Repeats of a call with the same key within 10 minutes do the work once.',
			),
	}),
	'statuses.removeApprovers': z.strictObject({
		id: segment.describe('Id of the Status.'),
		ids: z.array(id).min(1).describe('Team Members to add or remove, by id.'),
		idempotencyKey: z
			.string()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'Repeats of a call with the same key within 10 minutes do the work once.',
			),
	}),
	'statuses.hideFromRoles': z.strictObject({
		id: segment.describe('Id of the Status.'),
		ids: z.array(id).min(1).describe('Roles to add or remove, by id.'),
		idempotencyKey: z
			.string()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'Repeats of a call with the same key within 10 minutes do the work once.',
			),
	}),
	'statuses.showToRoles': z.strictObject({
		id: segment.describe('Id of the Status.'),
		ids: z.array(id).min(1).describe('Roles to add or remove, by id.'),
		idempotencyKey: z
			.string()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'Repeats of a call with the same key within 10 minutes do the work once.',
			),
	}),
	'tasks.list': z.strictObject({
		projectId: id
			.optional()
			.describe(
				'Restrict the list to one project. Omit to list tasks across every project you can access.',
			),
		scope: z
			.enum(['both', 'project', 'personal'])
			.optional()
			.describe(
				'Which tasks a workspace-wide list returns: project (rows that belong to a project you can access), personal (your own rows, which belong to no project), or both. Ignored when you pass projectId. Default: both.',
			),
		sort: z
			.enum([
				'name',
				'niceId',
				'order',
				'orderList',
				'startAt',
				'dueAt',
				'createdAt',
				'updatedAt',
				'completedAt',
				'-name',
				'-niceId',
				'-order',
				'-orderList',
				'-startAt',
				'-dueAt',
				'-createdAt',
				'-updatedAt',
				'-completedAt',
			])
			.optional()
			.describe(
				'Field to sort by. Put - in front for the opposite order. Default: order. Listing without projectId orders by -updatedAt instead.',
			),
		cursor: z.string().optional().describe('nextCursor of the page before.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Rows per page, 1 to 200. Default: 50.'),
		includeTotal: z
			.boolean()
			.optional()
			.describe('Count all matching rows too, in total.'),
		expand: z
			.array(
				z.enum([
					'project',
					'status',
					'list',
					'parentTask',
					'dependency',
					'recurringRule',
					'createdBy',
					'archivedBy',
					'completedBy',
					'assignees',
					'labels',
					'subscribers',
					'hiddenFor',
					'connectedTasks',
					'subtasks',
					'messages',
					'checklists',
					'files',
					'customFields',
				]),
			)
			.min(1)
			.optional()
			.describe('Related records to return inline instead of only their ids.'),
		id: id.optional(),
		idIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		name: z.string().optional(),
		nameContains: z.string().optional().describe('Contains this text.'),
		nameStartsWith: z.string().optional().describe('Starts with this text.'),
		niceId: id.optional(),
		niceIdIn: z
			.array(z.number().int())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		archived: z.boolean().optional(),
		completed: z.boolean().optional(),
		projectIdIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		listId: id.optional(),
		listIdIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		statusId: id.optional(),
		statusIdIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		parentTaskId: id.optional(),
		parentTaskIdIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		dependencyId: id.optional(),
		dependencyIdIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		recurringRuleId: id.optional(),
		recurringRuleIdIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		createdById: id.optional(),
		createdByIdIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		labelId: id.optional(),
		labelIdIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		assigneeId: id.optional(),
		assigneeIdIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		agentId: id.optional(),
		agentIdIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		subscriberId: id.optional(),
		subscriberIdIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		createdByActorId: id.optional(),
		createdByActorIdIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		updatedByActorId: id.optional(),
		updatedByActorIdIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		startAtFrom: instant.optional().describe('At or after this.'),
		startAtTo: instant.optional().describe('At or before this.'),
		dueAtFrom: instant.optional().describe('At or after this.'),
		dueAtTo: instant.optional().describe('At or before this.'),
		completedAtFrom: instant.optional().describe('At or after this.'),
		completedAtTo: instant.optional().describe('At or before this.'),
		archivedAtFrom: instant.optional().describe('At or after this.'),
		archivedAtTo: instant.optional().describe('At or before this.'),
		createdAtFrom: instant.optional().describe('At or after this.'),
		createdAtTo: instant.optional().describe('At or before this.'),
		updatedAtFrom: instant.optional().describe('At or after this.'),
		updatedAtTo: instant.optional().describe('At or before this.'),
	}),
	'tasks.create': z.strictObject({
		name: z
			.string()
			.min(1)
			.max(1024)
			.describe(
				'Task name. 1–1024 characters after trimming. Content that reads as promotional (link-farm text, bulk marketing copy) is rejected with a 400.',
			),
		description: z
			.string()
			.nullable()
			.optional()
			.describe('Task description. Supports Markdown formatting.'),
		archived: z
			.boolean()
			.optional()
			.describe('Whether this resource is archived.'),
		completed: z
			.boolean()
			.optional()
			.describe(
				'Whether this task is marked complete. Set true to mark a task done: Nifty renders completed tasks in a virtual "Completed" column, so prefer this over creating a separate "Done" status. Pairs with completedAt (timestamp) and completedById (who completed it).',
			),
		projectId: id
			.optional()
			.describe(
				'Project this task belongs to; null on a personal task. Omit it on create to make a personal task (visible only to you). Changing it moves the task, and its subtasks, into another project; a personal task cannot be moved into a project, nor a project task made personal.',
			),
		listId: id
			.nullable()
			.optional()
			.describe(
				'The list this task belongs to. Null when the task is not on a list. Legal ids come from lists.list.',
			),
		statusId: id
			.nullable()
			.optional()
			.describe(
				'The status column this task sits in. Null when the task has no status (e.g. a backlog item). Legal ids come from statuses.list.',
			),
		parentTaskId: id
			.nullable()
			.optional()
			.describe(
				'The parent task, when this task is a subtask. Null on top-level tasks. Subtask siblings are ranked by order.',
			),
		dependencyId: id
			.nullable()
			.optional()
			.describe(
				'The single task this one waits on. Nifty models one predecessor per task, so this is an id and not an array. Null when the task has no predecessor.',
			),
		startAt: instant
			.nullable()
			.optional()
			.describe('When work on this task is scheduled to start.'),
		dueAt: instant.nullable().optional().describe('When this task is due.'),
		remindAt: instant
			.nullable()
			.optional()
			.describe(
				'A single reminder time for this task. Recurring or multiple reminders are separate objects on the reminder resource (reminders.list).',
			),
		storyPoints: z
			.number()
			.nullable()
			.optional()
			.describe('Story points used for agile estimation; client-supplied.'),
		estimate: z
			.number()
			.int()
			.min(0)
			.max(2147483647)
			.nullable()
			.optional()
			.describe(
				"Effort estimate in minutes, used when the project's estimationUnit is hours (enter 20m / 1h 30m as 20 / 90); points projects keep storyPoints and convert through the team's points-per-day at read. null means unestimated. Not a rank and not time already spent.",
			),
		order: z
			.number()
			.nullable()
			.optional()
			.describe(
				"Fractional rank of the task in its default ordering. To reposition, send the midpoint of the two neighbours' ranks. Two subtasks under the same parent cannot share a rank.",
			),
		orderList: z
			.number()
			.nullable()
			.optional()
			.describe(
				'Fractional rank of the task within its list. Same read/write shape and midpoint recipe as order.',
			),
		banner: z
			.string()
			.nullable()
			.optional()
			.describe('Cover image URL rendered at the top of the task detail view.'),
		embedUrl: z
			.string()
			.nullable()
			.optional()
			.describe(
				'External URL embedded in the task body (e.g. Loom recording, Figma frame).',
			),
		customFields: z
			.array(z.strictObject({ customFieldId: id, value: z.string() }))
			.max(50)
			.optional()
			.describe(
				'Custom-field values on this task. READ: expand customFields returns the values attached to this task. WRITE: include customFields: [{ customFieldId, value }] in the create/update body to set values: each one is checked against its field definition before the write commits (value is always a string; a person field takes comma-separated team member ids; max 50 entries per request; "" clears).',
			),
		assignees: z
			.array(z.string().min(1))
			.max(50)
			.optional()
			.describe(
				'Team member ids of the people assigned to this task. On create, seeds the set. On update, REPLACES the whole set: members you leave out are unassigned. For additive changes use tasks.addAssignees. Read the current set with expand assignees.',
			),
		labels: z
			.array(z.string().min(1))
			.max(50)
			.optional()
			.describe(
				'Label ids attached to this task. On create, seeds the set. On update, REPLACES the whole set: labels you leave out are detached. For additive changes use tasks.addLabels. Read the current set with expand labels.',
			),
		subscribers: z
			.array(z.string().min(1))
			.max(50)
			.optional()
			.describe(
				'Team-member ids subscribed to this task (they receive notifications on changes). On create, seeds the set. On update, REPLACES the whole set: members you leave out are unsubscribed. For additive changes use tasks.addSubscribers. Read the current set with expand subscribers.',
			),
		idempotencyKey: z
			.string()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'Repeats of a call with the same key within 10 minutes do the work once.',
			),
	}),
	'tasks.get': z.strictObject({
		id: segment.describe('Id of the Task.'),
		expand: z
			.array(
				z.enum([
					'project',
					'status',
					'list',
					'parentTask',
					'dependency',
					'recurringRule',
					'createdBy',
					'archivedBy',
					'completedBy',
					'assignees',
					'labels',
					'subscribers',
					'hiddenFor',
					'connectedTasks',
					'subtasks',
					'messages',
					'checklists',
					'files',
					'customFields',
				]),
			)
			.min(1)
			.optional()
			.describe('Related records to return inline instead of only their ids.'),
	}),
	'tasks.update': z
		.strictObject({
			id: segment.describe('Id of the Task.'),
			name: z
				.string()
				.min(1)
				.max(1024)
				.optional()
				.describe(
					'Task name. 1–1024 characters after trimming. Content that reads as promotional (link-farm text, bulk marketing copy) is rejected with a 400.',
				),
			description: z
				.string()
				.nullable()
				.optional()
				.describe('Task description. Supports Markdown formatting.'),
			archived: z
				.boolean()
				.optional()
				.describe('Whether this resource is archived.'),
			completed: z
				.boolean()
				.optional()
				.describe(
					'Whether this task is marked complete. Set true to mark a task done: Nifty renders completed tasks in a virtual "Completed" column, so prefer this over creating a separate "Done" status. Pairs with completedAt (timestamp) and completedById (who completed it).',
				),
			listId: id
				.nullable()
				.optional()
				.describe(
					'The list this task belongs to. Null when the task is not on a list. Legal ids come from lists.list.',
				),
			statusId: id
				.nullable()
				.optional()
				.describe(
					'The status column this task sits in. Null when the task has no status (e.g. a backlog item). Legal ids come from statuses.list.',
				),
			parentTaskId: id
				.nullable()
				.optional()
				.describe(
					'The parent task, when this task is a subtask. Null on top-level tasks. Subtask siblings are ranked by order.',
				),
			dependencyId: id
				.nullable()
				.optional()
				.describe(
					'The single task this one waits on. Nifty models one predecessor per task, so this is an id and not an array. Null when the task has no predecessor.',
				),
			startAt: instant
				.nullable()
				.optional()
				.describe('When work on this task is scheduled to start.'),
			dueAt: instant.nullable().optional().describe('When this task is due.'),
			remindAt: instant
				.nullable()
				.optional()
				.describe(
					'A single reminder time for this task. Recurring or multiple reminders are separate objects on the reminder resource (reminders.list).',
				),
			storyPoints: z
				.number()
				.nullable()
				.optional()
				.describe('Story points used for agile estimation; client-supplied.'),
			estimate: z
				.number()
				.int()
				.min(0)
				.max(2147483647)
				.nullable()
				.optional()
				.describe(
					"Effort estimate in minutes, used when the project's estimationUnit is hours (enter 20m / 1h 30m as 20 / 90); points projects keep storyPoints and convert through the team's points-per-day at read. null means unestimated. Not a rank and not time already spent.",
				),
			order: z
				.number()
				.nullable()
				.optional()
				.describe(
					"Fractional rank of the task in its default ordering. To reposition, send the midpoint of the two neighbours' ranks. Two subtasks under the same parent cannot share a rank.",
				),
			orderList: z
				.number()
				.nullable()
				.optional()
				.describe(
					'Fractional rank of the task within its list. Same read/write shape and midpoint recipe as order.',
				),
			banner: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Cover image URL rendered at the top of the task detail view.',
				),
			embedUrl: z
				.string()
				.nullable()
				.optional()
				.describe(
					'External URL embedded in the task body (e.g. Loom recording, Figma frame).',
				),
			customFields: z
				.array(z.strictObject({ customFieldId: id, value: z.string() }))
				.max(50)
				.optional()
				.describe(
					'Custom-field values on this task. READ: expand customFields returns the values attached to this task. WRITE: include customFields: [{ customFieldId, value }] in the create/update body to set values: each one is checked against its field definition before the write commits (value is always a string; a person field takes comma-separated team member ids; max 50 entries per request; "" clears).',
				),
			expectedUpdatedAt: instant
				.optional()
				.describe(
					'Optional concurrency guard: the updatedAt you last read. If the resource has changed since, the update is rejected with 409 instead of overwriting the other writer. Re-read, re-derive your change from the current values, and retry with the fresh updatedAt.',
				),
			idempotencyKey: z
				.string()
				.min(1)
				.max(250)
				.optional()
				.describe(
					'Repeats of a call with the same key within 10 minutes do the work once.',
				),
		})
		.refine(
			(value) =>
				Object.keys(value).some(
					(name) =>
						!['id', 'expectedUpdatedAt', 'idempotencyKey'].includes(name),
				),
			'Give at least one value to change',
		),
	'tasks.replaceLinks': z
		.strictObject({
			id: segment.describe('Id of the Task.'),
			assignees: z
				.array(z.string().min(1))
				.max(50)
				.optional()
				.describe(
					'Team member ids of the people assigned to this task. On create, seeds the set. On update, REPLACES the whole set: members you leave out are unassigned. For additive changes use tasks.addAssignees. Read the current set with expand assignees.',
				),
			labels: z
				.array(z.string().min(1))
				.max(50)
				.optional()
				.describe(
					'Label ids attached to this task. On create, seeds the set. On update, REPLACES the whole set: labels you leave out are detached. For additive changes use tasks.addLabels. Read the current set with expand labels.',
				),
			subscribers: z
				.array(z.string().min(1))
				.max(50)
				.optional()
				.describe(
					'Team-member ids subscribed to this task (they receive notifications on changes). On create, seeds the set. On update, REPLACES the whole set: members you leave out are unsubscribed. For additive changes use tasks.addSubscribers. Read the current set with expand subscribers.',
				),
			expectedUpdatedAt: instant
				.optional()
				.describe(
					'Optional concurrency guard: the updatedAt you last read. If the resource has changed since, the update is rejected with 409 instead of overwriting the other writer. Re-read, re-derive your change from the current values, and retry with the fresh updatedAt.',
				),
			idempotencyKey: z
				.string()
				.min(1)
				.max(250)
				.optional()
				.describe(
					'Repeats of a call with the same key within 10 minutes do the work once.',
				),
		})
		.refine(
			(value) =>
				Object.keys(value).some(
					(name) =>
						!['id', 'expectedUpdatedAt', 'idempotencyKey'].includes(name),
				),
			'Give at least one value to change',
		),
	'tasks.move': z
		.strictObject({
			id: segment.describe('Id of the Task.'),
			projectId: id.describe(
				'Project this task belongs to; null on a personal task. Omit it on create to make a personal task (visible only to you). Changing it moves the task, and its subtasks, into another project; a personal task cannot be moved into a project, nor a project task made personal.',
			),
			listId: id
				.nullable()
				.optional()
				.describe(
					'The list this task belongs to. Null when the task is not on a list. Legal ids come from lists.list.',
				),
			statusId: id
				.nullable()
				.optional()
				.describe(
					'The status column this task sits in. Null when the task has no status (e.g. a backlog item). Legal ids come from statuses.list.',
				),
			expectedUpdatedAt: instant
				.optional()
				.describe(
					'Optional concurrency guard: the updatedAt you last read. If the resource has changed since, the update is rejected with 409 instead of overwriting the other writer. Re-read, re-derive your change from the current values, and retry with the fresh updatedAt.',
				),
			idempotencyKey: z
				.string()
				.min(1)
				.max(250)
				.optional()
				.describe(
					'Repeats of a call with the same key within 10 minutes do the work once.',
				),
		})
		.refine(
			(value) =>
				Object.keys(value).some(
					(name) =>
						!['id', 'expectedUpdatedAt', 'idempotencyKey'].includes(name),
				),
			'Give at least one value to change',
		),
	'tasks.setClientVisible': z
		.strictObject({
			id: segment.describe('Id of the Task.'),
			clientVisible: z
				.boolean()
				.describe(
					"Whether the project's external portal contacts (clients) can see this task. false by default, so a task stays internal until a team member sets true.",
				),
			expectedUpdatedAt: instant
				.optional()
				.describe(
					'Optional concurrency guard: the updatedAt you last read. If the resource has changed since, the update is rejected with 409 instead of overwriting the other writer. Re-read, re-derive your change from the current values, and retry with the fresh updatedAt.',
				),
			idempotencyKey: z
				.string()
				.min(1)
				.max(250)
				.optional()
				.describe(
					'Repeats of a call with the same key within 10 minutes do the work once.',
				),
		})
		.refine(
			(value) =>
				Object.keys(value).some(
					(name) =>
						!['id', 'expectedUpdatedAt', 'idempotencyKey'].includes(name),
				),
			'Give at least one value to change',
		),
	'tasks.delete': z.strictObject({
		id: segment.describe('Id of the Task.'),
		idempotencyKey: z
			.string()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'Repeats of a call with the same key within 10 minutes do the work once.',
			),
	}),
	'tasks.search': z.strictObject({
		q: z
			.string()
			.min(3)
			.max(200)
			.describe(
				'Full-text search query. Trimmed before matching; URLs, e-mail addresses and HTML markup are rejected.',
			),
		projectId: id.describe(
			'The project to search within. Required: tasks are project-scoped and search has no workspace-wide mode.',
		),
		cursor: z.string().optional().describe('nextCursor of the page before.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Rows per page, 1 to 200. Default: 50.'),
		includeTotal: z
			.boolean()
			.optional()
			.describe('Count all matching rows too, in total.'),
		expand: z
			.array(
				z.enum([
					'project',
					'status',
					'list',
					'parentTask',
					'dependency',
					'recurringRule',
					'createdBy',
					'archivedBy',
					'completedBy',
					'assignees',
					'labels',
					'subscribers',
					'hiddenFor',
					'connectedTasks',
					'subtasks',
					'messages',
					'checklists',
					'files',
					'customFields',
				]),
			)
			.min(1)
			.optional()
			.describe('Related records to return inline instead of only their ids.'),
		id: id.optional(),
		idIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		name: z.string().optional(),
		nameContains: z.string().optional().describe('Contains this text.'),
		nameStartsWith: z.string().optional().describe('Starts with this text.'),
		niceId: id.optional(),
		niceIdIn: z
			.array(z.number().int())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		archived: z.boolean().optional(),
		completed: z.boolean().optional(),
		projectIdIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		listId: id.optional(),
		listIdIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		statusId: id.optional(),
		statusIdIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		parentTaskId: id.optional(),
		parentTaskIdIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		dependencyId: id.optional(),
		dependencyIdIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		recurringRuleId: id.optional(),
		recurringRuleIdIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		createdById: id.optional(),
		createdByIdIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		labelId: id.optional(),
		labelIdIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		assigneeId: id.optional(),
		assigneeIdIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		agentId: id.optional(),
		agentIdIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		subscriberId: id.optional(),
		subscriberIdIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		createdByActorId: id.optional(),
		createdByActorIdIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		updatedByActorId: id.optional(),
		updatedByActorIdIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		startAtFrom: instant.optional().describe('At or after this.'),
		startAtTo: instant.optional().describe('At or before this.'),
		dueAtFrom: instant.optional().describe('At or after this.'),
		dueAtTo: instant.optional().describe('At or before this.'),
		completedAtFrom: instant.optional().describe('At or after this.'),
		completedAtTo: instant.optional().describe('At or before this.'),
		archivedAtFrom: instant.optional().describe('At or after this.'),
		archivedAtTo: instant.optional().describe('At or before this.'),
		createdAtFrom: instant.optional().describe('At or after this.'),
		createdAtTo: instant.optional().describe('At or before this.'),
		updatedAtFrom: instant.optional().describe('At or after this.'),
		updatedAtTo: instant.optional().describe('At or before this.'),
	}),
	'tasks.addAssignees': z.strictObject({
		id: segment.describe('Id of the Task.'),
		ids: z.array(id).min(1).describe('Team Members to add or remove, by id.'),
		idempotencyKey: z
			.string()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'Repeats of a call with the same key within 10 minutes do the work once.',
			),
	}),
	'tasks.removeAssignees': z.strictObject({
		id: segment.describe('Id of the Task.'),
		ids: z.array(id).min(1).describe('Team Members to add or remove, by id.'),
		idempotencyKey: z
			.string()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'Repeats of a call with the same key within 10 minutes do the work once.',
			),
	}),
	'tasks.addLabels': z.strictObject({
		id: segment.describe('Id of the Task.'),
		ids: z.array(id).min(1).describe('Labels to add or remove, by id.'),
		idempotencyKey: z
			.string()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'Repeats of a call with the same key within 10 minutes do the work once.',
			),
	}),
	'tasks.removeLabels': z.strictObject({
		id: segment.describe('Id of the Task.'),
		ids: z.array(id).min(1).describe('Labels to add or remove, by id.'),
		idempotencyKey: z
			.string()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'Repeats of a call with the same key within 10 minutes do the work once.',
			),
	}),
	'tasks.addSubscribers': z.strictObject({
		id: segment.describe('Id of the Task.'),
		ids: z.array(id).min(1).describe('Team Members to add or remove, by id.'),
		idempotencyKey: z
			.string()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'Repeats of a call with the same key within 10 minutes do the work once.',
			),
	}),
	'tasks.removeSubscribers': z.strictObject({
		id: segment.describe('Id of the Task.'),
		ids: z.array(id).min(1).describe('Team Members to add or remove, by id.'),
		idempotencyKey: z
			.string()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'Repeats of a call with the same key within 10 minutes do the work once.',
			),
	}),
	'tasks.hideFromRoles': z.strictObject({
		id: segment.describe('Id of the Task.'),
		ids: z.array(id).min(1).describe('Roles to add or remove, by id.'),
		idempotencyKey: z
			.string()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'Repeats of a call with the same key within 10 minutes do the work once.',
			),
	}),
	'tasks.showToRoles': z.strictObject({
		id: segment.describe('Id of the Task.'),
		ids: z.array(id).min(1).describe('Roles to add or remove, by id.'),
		idempotencyKey: z
			.string()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'Repeats of a call with the same key within 10 minutes do the work once.',
			),
	}),
	'tasks.addConnectedTasks': z.strictObject({
		id: segment.describe('Id of the Task.'),
		ids: z.array(id).min(1).describe('Tasks to add or remove, by id.'),
		idempotencyKey: z
			.string()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'Repeats of a call with the same key within 10 minutes do the work once.',
			),
	}),
	'tasks.removeConnectedTasks': z.strictObject({
		id: segment.describe('Id of the Task.'),
		ids: z.array(id).min(1).describe('Tasks to add or remove, by id.'),
		idempotencyKey: z
			.string()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'Repeats of a call with the same key within 10 minutes do the work once.',
			),
	}),
	'tasks.createTree': z.strictObject({
		name: z.string().min(1),
		description: z.string().optional(),
		assignees: z.array(z.string().min(1)).optional(),
		labels: z.array(z.string().min(1)).optional(),
		startAt: instant.optional(),
		dueAt: instant.optional(),
		completed: z.boolean().optional(),
		statusId: id.optional(),
		customFields: z
			.array(z.strictObject({ customFieldId: id, value: z.string() }))
			.max(50)
			.optional(),
		projectId: id,
		subtasks: z
			.array(
				z.strictObject({
					name: z.string().min(1),
					description: z.string().optional(),
					assignees: z.array(z.string().min(1)).optional(),
					labels: z.array(z.string().min(1)).optional(),
					startAt: instant.optional(),
					dueAt: instant.optional(),
					completed: z.boolean().optional(),
					statusId: id.optional(),
					customFields: z
						.array(z.strictObject({ customFieldId: id, value: z.string() }))
						.max(50)
						.optional(),
					checklists: z
						.array(
							z.strictObject({
								name: z.string().min(1).optional(),
								items: z.array(z.string().min(1)).min(1).max(100),
							}),
						)
						.max(20)
						.optional(),
				}),
			)
			.max(100)
			.optional(),
		idempotencyKey: z
			.string()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'Repeats of a call with the same key within 10 minutes do the work once.',
			),
	}),
	'tasks.attachDocument': z.strictObject({
		id: segment.describe('Id of the Task.'),
		documentId: id,
		idempotencyKey: z
			.string()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'Repeats of a call with the same key within 10 minutes do the work once.',
			),
	}),
	'tasks.detachDocument': z.strictObject({
		id: segment.describe('Id of the Task.'),
		documentId: id,
		idempotencyKey: z
			.string()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'Repeats of a call with the same key within 10 minutes do the work once.',
			),
	}),
	'tasks.getInputSchema': z.strictObject({
		projectId: id.describe('The project whose task fields to describe.'),
	}),
	'taskHandoffs.list': z.strictObject({
		projectId: id
			.optional()
			.describe(
				'Restrict the list to one project. Omit to list taskHandoffs across every project you can access.',
			),
		sort: z
			.enum(['createdAt', '-createdAt'])
			.optional()
			.describe(
				'Field to sort by. Put - in front for the opposite order. Default: -createdAt.',
			),
		cursor: z.string().optional().describe('nextCursor of the page before.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Rows per page, 1 to 200. Default: 50.'),
		includeTotal: z
			.boolean()
			.optional()
			.describe('Count all matching rows too, in total.'),
		expand: z
			.array(z.enum(['task']))
			.min(1)
			.optional()
			.describe('Related records to return inline instead of only their ids.'),
		taskId: id.optional(),
		taskIdIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		schema: z.string().optional(),
		schemaIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		createdAtFrom: instant.optional().describe('At or after this.'),
		createdAtTo: instant.optional().describe('At or before this.'),
	}),
	'taskHandoffs.create': z.strictObject({
		taskId: id.describe(
			'Task this hand-off belongs to. Required on create; immutable afterwards.',
		),
		summary: z
			.string()
			.min(1)
			.max(500)
			.describe(
				'One line a person reads on the task: what changed and what is next. Plain text, at most 500 characters, no markdown.',
			),
		body: z
			.union([
				z.strictObject({
					schema: z.enum(['nifty.checkpoint/1']),
					requirements: z.strictObject({
						source: z.string().min(1).max(10000),
						acceptanceCriteria: z.array(z.string().max(10000)).min(1),
					}),
					invariantRegister: z.array(z.string().max(10000)),
					decisions: z.array(
						z.strictObject({
							decision: z.string().min(1).max(10000),
							reason: z.string().min(1).max(10000),
						}),
					),
					hypothesesEvaluated: z.array(
						z.strictObject({
							idea: z.string().min(1).max(10000),
							result: z.string().min(1).max(10000),
						}),
					),
					deltaState: z.strictObject({
						filesModified: z.array(z.string().max(10000)),
						checksRun: z.array(
							z.strictObject({
								cmd: z.string().min(1).max(10000),
								revision: z.string().min(1).max(10000),
								result: z.string().min(1).max(10000),
								stackTrace: z.string().max(10000).optional(),
							}),
						),
					}),
					openQuestions: z.array(z.string().max(10000)),
					executionPointer: z.strictObject({
						nextAction: z.string().min(1).max(10000),
						blockedBy: z.string().max(10000).nullable(),
					}),
					repos: z.array(
						z.strictObject({
							name: z.string().min(1).max(10000),
							sha: z.string().min(1).max(10000),
							branch: z.string().min(1).max(10000),
							pushed: z.boolean(),
							dirty: z.boolean(),
						}),
					),
					writer: z.strictObject({
						tool: z.string().min(1).max(10000),
						model: z.string().max(10000).optional(),
						sessionId: id.optional(),
					}),
					precededBy: z.string().max(10000).nullable(),
					truncatedFields: z.array(z.string().max(10000)).optional(),
					mirrorSkipped: z
						.array(
							z.strictObject({
								rung: z.string().min(1).max(10000),
								reason: z.string().min(1).max(10000),
							}),
						)
						.optional(),
				}),
				z.strictObject({ schema: z.string() }).catchall(z.json()),
			])
			.describe(
				'Working context for whoever picks this task up next: a person or an agent. JSON at most 20,000 UTF-8 bytes, no string over 10,000 characters. body.schema names the kind: nifty.checkpoint/1 is validated, any other {vendor}.{kind}/{version} is stored as-is (the nifty. namespace is reserved). Newest of a kind wins; never edit an old one.',
			),
		idempotencyKey: z
			.string()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'Repeats of a call with the same key within 10 minutes do the work once.',
			),
	}),
	'taskHandoffs.get': z.strictObject({
		id: segment.describe('Id of the Handoff.'),
		expand: z
			.array(z.enum(['task']))
			.min(1)
			.optional()
			.describe('Related records to return inline instead of only their ids.'),
	}),
	'taskHandoffs.delete': z.strictObject({
		id: segment.describe('Id of the Handoff.'),
		idempotencyKey: z
			.string()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'Repeats of a call with the same key within 10 minutes do the work once.',
			),
	}),
	'taskRequests.list': z.strictObject({
		projectId: id
			.optional()
			.describe(
				'Restrict the list to one project. Omit to list taskRequests across every project you can access.',
			),
		sort: z
			.enum(['createdAt', '-createdAt'])
			.optional()
			.describe(
				'Field to sort by. Put - in front for the opposite order. Default: -createdAt.',
			),
		cursor: z.string().optional().describe('nextCursor of the page before.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Rows per page, 1 to 200. Default: 50.'),
		includeTotal: z
			.boolean()
			.optional()
			.describe('Count all matching rows too, in total.'),
		expand: z
			.array(z.enum(['task']))
			.min(1)
			.optional()
			.describe('Related records to return inline instead of only their ids.'),
		taskId: id.optional(),
		taskIdIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		status: z
			.enum(['held', 'open', 'needsInfo', 'answered', 'withdrawn'])
			.optional(),
		statusIn: z
			.array(z.enum(['held', 'open', 'needsInfo', 'answered', 'withdrawn']))
			.min(1)
			.optional()
			.describe('One or more of these.'),
		kind: z
			.enum([
				'approve',
				'choose',
				'answer',
				'provide',
				'do',
				'takeOver',
				'acknowledge',
			])
			.optional(),
		kindIn: z
			.array(
				z.enum([
					'approve',
					'choose',
					'answer',
					'provide',
					'do',
					'takeOver',
					'acknowledge',
				]),
			)
			.min(1)
			.optional()
			.describe('One or more of these.'),
	}),
	'taskRequests.get': z.strictObject({
		id: segment.describe('Id of the Request.'),
		expand: z
			.array(z.enum(['task']))
			.min(1)
			.optional()
			.describe('Related records to return inline instead of only their ids.'),
	}),
	'taskRequests.ask': z
		.strictObject({
			parentTaskId: id
				.optional()
				.describe('Ask on this task: the request becomes its subtask.'),
			projectId: id
				.optional()
				.describe('Ask without a parent task, in this project.'),
			subjectTaskId: id
				.optional()
				.describe(
					'A subtask the request is about; the people asked must be able to read it.',
				),
			kind: z
				.enum(['approve', 'answer', 'provide', 'acknowledge'])
				.describe(
					'approve (a verdict), answer (typed fields), provide (files) or acknowledge (one tap).',
				),
			ask: z
				.string()
				.min(1)
				.max(200)
				.describe(
					"The ask: it becomes the request subtask's name. 1 to 200 characters.",
				),
			detail: z
				.string()
				.optional()
				.describe(
					'Markdown context for the person asked, at most 4096 UTF-8 bytes.',
				),
			requestedSchema: z
				.strictObject({
					fields: z
						.array(
							z.union([
								z.strictObject({
									key: z.string(),
									label: z.string().min(1).max(200),
									description: z.string().max(1000).optional(),
									required: z.boolean().optional(),
									type: z.enum(['text', 'textarea', 'number', 'date']),
								}),
								z.strictObject({
									key: z.string(),
									label: z.string().min(1).max(200),
									description: z.string().max(1000).optional(),
									required: z.boolean().optional(),
									type: z.enum(['file']),
									slots: z
										.array(
											z.strictObject({
												key: open,
												label: open,
												maxFiles: open,
												accept: open,
											}),
										)
										.min(1)
										.max(10),
								}),
								z.strictObject({
									key: z.string(),
									label: z.string().min(1).max(200),
									description: z.string().max(1000).optional(),
									required: z.boolean().optional(),
									type: z.enum(['verdict']),
								}),
								z.strictObject({
									key: z.string(),
									label: z.string().min(1).max(200),
									description: z.string().max(1000).optional(),
									required: z.boolean().optional(),
									type: z.enum(['acknowledge']),
								}),
							]),
						)
						.min(1)
						.max(20)
						.optional(),
					amount: z
						.strictObject({
							value: z.number(),
							currency: z.string().describe('ISO 4217 code, e.g. USD.'),
						})
						.optional(),
					card: z
						.strictObject({
							category: z
								.enum(['scope', 'access', 'othersWork'])
								.optional()
								.describe(
									'The Inbox group beyond what risk derives: a change of scope, an access grant, or an edit of someone else’s work.',
								),
							facts: z
								.array(z.string().min(1).max(60))
								.min(1)
								.max(4)
								.optional()
								.describe(
									'Short pills under the title ("+3 tasks", "Read only").',
								),
							whatWillHappen: z
								.array(z.string().min(1).max(300))
								.min(1)
								.max(5)
								.optional()
								.describe('Numbered steps the answer sets off.'),
							whyNow: z.string().min(1).max(600).optional(),
							preview: z
								.strictObject({
									label: z.string().min(1).max(80).optional(),
									text: z.string().min(1).max(2000),
									byline: z.string().min(1).max(200).optional(),
								})
								.optional(),
							resource: z
								.strictObject({
									path: z.string().min(1).max(200),
									items: z
										.array(z.string().min(1).max(200))
										.min(1)
										.max(10)
										.optional(),
								})
								.optional(),
							diff: z
								.strictObject({
									label: z.string().min(1).max(80).optional(),
									lines: z
										.array(
											z.strictObject({
												before: z.string().min(1).max(1000).optional(),
												after: z.string().min(1).max(1000).optional(),
											}),
										)
										.min(1)
										.max(20),
									limit: z.number().int().max(100000).optional(),
								})
								.optional(),
							changes: z
								.array(
									z.strictObject({
										title: z.string().min(1).max(200),
										reason: z.string().min(1).max(600).optional(),
										source: z.string().min(1).max(200).optional(),
									}),
								)
								.min(1)
								.max(10)
								.optional(),
						})
						.optional(),
				})
				.optional()
				.describe(
					'The answer shape. Omit for the kind default; provide needs a file field.',
				),
			subject: z
				.strictObject({
					type: z.enum(['file', 'doc', 'handoff', 'task', 'hostedRunStep']),
					id: id,
					version: z.string().min(1).max(255).optional(),
				})
				.optional()
				.describe(
					'What the request is about: a file, doc, hand-off or task, optionally at a version.',
				),
			onApproveStatusId: id
				.optional()
				.describe(
					'Approve only: move the parent task to this status when approved.',
				),
			dueAt: instant.optional(),
			askeeMemberIds: z
				.array(id)
				.min(1)
				.max(10)
				.optional()
				.describe('Members to ask, 1 to 10; the first answer wins.'),
			askeeContact: z
				.strictObject({
					email: z.string().max(254).describe('Their email address.'),
					name: z
						.string()
						.min(1)
						.max(100)
						.optional()
						.describe('Their name, 1 to 100 characters.'),
				})
				.optional()
				.describe(
					'Ask one external contact by email instead of teammates; they answer in the client portal.',
				),
			includeDescription: z
				.boolean()
				.optional()
				.describe(
					"With askeeContact only: true shows the subject task's description to the contact and the task's other clients, false hides it; omitted leaves it as it is.",
				),
			idempotencyKey: z
				.string()
				.min(1)
				.max(250)
				.optional()
				.describe(
					'Repeats of a call with the same key within 10 minutes do the work once.',
				),
		})
		.refine(
			({ parentTaskId, projectId }) =>
				parentTaskId !== undefined || projectId !== undefined,
			'Give parentTaskId or projectId',
		)
		.refine(
			({ askeeMemberIds, askeeContact }) =>
				(askeeMemberIds === undefined) !== (askeeContact === undefined),
			'Give askeeMemberIds or askeeContact, not both',
		),
	'taskRequests.edit': z.strictObject({
		id: segment.describe('Id of the Request.'),
		revision: z
			.number()
			.int()
			.min(0)
			.describe(
				'The revision you read; if the requester edited since, the call is refused with 409.',
			),
		ask: z
			.string()
			.min(1)
			.max(200)
			.optional()
			.describe(
				"The ask: it becomes the request subtask's name. 1 to 200 characters.",
			),
		detail: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Markdown context for the person asked, at most 4096 UTF-8 bytes.',
			),
		requestedSchema: z
			.strictObject({
				fields: z
					.array(
						z.union([
							z.strictObject({
								key: z.string(),
								label: z.string().min(1).max(200),
								description: z.string().max(1000).optional(),
								required: z.boolean().optional(),
								type: z.enum(['text', 'textarea', 'number', 'date']),
							}),
							z.strictObject({
								key: z.string(),
								label: z.string().min(1).max(200),
								description: z.string().max(1000).optional(),
								required: z.boolean().optional(),
								type: z.enum(['file']),
								slots: z
									.array(
										z.strictObject({
											key: open,
											label: open,
											maxFiles: open,
											accept: open,
										}),
									)
									.min(1)
									.max(10),
							}),
							z.strictObject({
								key: z.string(),
								label: z.string().min(1).max(200),
								description: z.string().max(1000).optional(),
								required: z.boolean().optional(),
								type: z.enum(['verdict']),
							}),
							z.strictObject({
								key: z.string(),
								label: z.string().min(1).max(200),
								description: z.string().max(1000).optional(),
								required: z.boolean().optional(),
								type: z.enum(['acknowledge']),
							}),
						]),
					)
					.min(1)
					.max(20)
					.optional(),
				amount: z
					.strictObject({
						value: z.number(),
						currency: z.string().describe('ISO 4217 code, e.g. USD.'),
					})
					.optional(),
				card: z
					.strictObject({
						category: z
							.enum(['scope', 'access', 'othersWork'])
							.optional()
							.describe(
								'The Inbox group beyond what risk derives: a change of scope, an access grant, or an edit of someone else’s work.',
							),
						facts: z
							.array(z.string().min(1).max(60))
							.min(1)
							.max(4)
							.optional()
							.describe(
								'Short pills under the title ("+3 tasks", "Read only").',
							),
						whatWillHappen: z
							.array(z.string().min(1).max(300))
							.min(1)
							.max(5)
							.optional()
							.describe('Numbered steps the answer sets off.'),
						whyNow: z.string().min(1).max(600).optional(),
						preview: z
							.strictObject({
								label: z.string().min(1).max(80).optional(),
								text: z.string().min(1).max(2000),
								byline: z.string().min(1).max(200).optional(),
							})
							.optional(),
						resource: z
							.strictObject({
								path: z.string().min(1).max(200),
								items: z
									.array(z.string().min(1).max(200))
									.min(1)
									.max(10)
									.optional(),
							})
							.optional(),
						diff: z
							.strictObject({
								label: z.string().min(1).max(80).optional(),
								lines: z
									.array(
										z.strictObject({
											before: z.string().min(1).max(1000).optional(),
											after: z.string().min(1).max(1000).optional(),
										}),
									)
									.min(1)
									.max(20),
								limit: z.number().int().max(100000).optional(),
							})
							.optional(),
						changes: z
							.array(
								z.strictObject({
									title: z.string().min(1).max(200),
									reason: z.string().min(1).max(600).optional(),
									source: z.string().min(1).max(200).optional(),
								}),
							)
							.min(1)
							.max(10)
							.optional(),
					})
					.optional(),
			})
			.optional(),
		dueAt: instant.nullable().optional(),
		subject: z
			.strictObject({
				type: z.enum(['file', 'doc', 'handoff', 'task', 'hostedRunStep']),
				id: id,
				version: z.string().min(1).max(255).optional(),
			})
			.nullable()
			.optional()
			.describe(
				'What the request is about: a file, doc, hand-off or task, optionally at a version.',
			),
		idempotencyKey: z
			.string()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'Repeats of a call with the same key within 10 minutes do the work once.',
			),
	}),
	'taskRequests.respond': z.strictObject({
		id: segment.describe('Id of the Request.'),
		revision: z
			.number()
			.int()
			.min(0)
			.describe(
				'The revision you read; if the requester edited since, the call is refused with 409.',
			),
		round: z
			.number()
			.int()
			.min(1)
			.describe(
				'The round you are acting on (round on the request); a stale round is refused.',
			),
		channel: z
			.enum(['inline', 'opened', 'quick', 'batch', 'mcp'])
			.describe(
				'Where the answer was given. From the Nifty app: opened when the whole request detail was on screen, quick for one click from the title, batch from a batch card, inline when not known (older apps). mcp from an agent. An API token or agent always counts as mcp.',
			),
		response: map.describe(
			'The answer, keyed by the requested schema field keys.',
		),
		subjectVersion: z
			.string()
			.min(1)
			.max(255)
			.optional()
			.describe(
				'The subject version you reviewed; refused with 409 when the subject has changed.',
			),
		comment: z
			.string()
			.optional()
			.describe(
				'Request changes on a status sign-off: required there, posted as a normal task comment. At most 4096 UTF-8 bytes.',
			),
		backTo: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Request changes on a status sign-off only: an earlier status of the project to send the task back to. Default: the status it came from.',
			),
		idempotencyKey: z
			.string()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'Repeats of a call with the same key within 10 minutes do the work once.',
			),
	}),
	'taskRequests.askAgain': z.strictObject({
		id: segment.describe('Id of the Request.'),
		idempotencyKey: z
			.string()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'Repeats of a call with the same key within 10 minutes do the work once.',
			),
	}),
	'taskRequests.decline': z.strictObject({
		id: segment.describe('Id of the Request.'),
		round: z
			.number()
			.int()
			.min(1)
			.describe(
				'The round you are acting on (round on the request); a stale round is refused.',
			),
		reassignToMemberId: id
			.optional()
			.describe('Hand the request to this member instead.'),
		idempotencyKey: z
			.string()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'Repeats of a call with the same key within 10 minutes do the work once.',
			),
	}),
	'taskRequests.askForInfo': z.strictObject({
		id: segment.describe('Id of the Request.'),
		round: z
			.number()
			.int()
			.min(1)
			.describe(
				'The round you are acting on (round on the request); a stale round is refused.',
			),
		note: z
			.string()
			.optional()
			.describe('What you need to know, posted to the requester.'),
		idempotencyKey: z
			.string()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'Repeats of a call with the same key within 10 minutes do the work once.',
			),
	}),
	'taskRequests.withdraw': z.strictObject({
		id: segment.describe('Id of the Request.'),
		idempotencyKey: z
			.string()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'Repeats of a call with the same key within 10 minutes do the work once.',
			),
	}),
	'taskRequests.discard': z.strictObject({
		id: segment.describe('Id of the Request.'),
		idempotencyKey: z
			.string()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'Repeats of a call with the same key within 10 minutes do the work once.',
			),
	}),
	'taskRequests.retryStep': z.strictObject({
		id: segment.describe('Id of the Request.'),
		round: z
			.number()
			.int()
			.min(1)
			.describe(
				'The round you are acting on (round on the request); a stale round is refused.',
			),
		idempotencyKey: z
			.string()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'Repeats of a call with the same key within 10 minutes do the work once.',
			),
	}),
	'taskRequests.stageUpload': z.strictObject({
		id: segment.describe('Id of the Request.'),
		round: z
			.number()
			.int()
			.min(1)
			.describe(
				'The round you are acting on (round on the request); a stale round is refused.',
			),
		slot: z
			.string()
			.min(1)
			.max(64)
			.describe('The requested schema slot key this file fills.'),
		name: z
			.string()
			.min(1)
			.max(255)
			.optional()
			.describe(
				'File name with its extension. Left out, the name of the file is used.',
			),
		file: FileInputSchema.describe('The file, up to 3 MB.'),
		idempotencyKey: z
			.string()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'Repeats of a call with the same key within 10 minutes do the work once.',
			),
	}),
	'taskRequests.listEligiblePeople': z.strictObject({
		parentTaskId: id,
		subjectTaskId: id.optional(),
		kind: z.enum(['approve', 'answer', 'provide', 'acknowledge']),
	}),
	'taskRequests.listReceived': z.strictObject({
		cursor: z.string().optional().describe('nextCursor of the page before.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(50)
			.optional()
			.describe('Rows per page, 1 to 200. Default: 50.'),
	}),
	'taskRequests.listSent': z.strictObject({
		cursor: z.string().optional().describe('nextCursor of the page before.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(50)
			.optional()
			.describe('Rows per page, 1 to 200. Default: 50.'),
		status: z
			.enum(['held', 'open', 'needsInfo', 'answered', 'withdrawn'])
			.optional(),
	}),
	'timeEntries.list': z.strictObject({
		sort: z
			.enum(['start', 'createdAt', '-start', '-createdAt'])
			.optional()
			.describe(
				'Field to sort by. Put - in front for the opposite order. Default: start.',
			),
		cursor: z.string().optional().describe('nextCursor of the page before.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Rows per page, 1 to 200. Default: 50.'),
		includeTotal: z
			.boolean()
			.optional()
			.describe('Count all matching rows too, in total.'),
		expand: z
			.array(z.enum(['member']))
			.min(1)
			.optional()
			.describe('Related records to return inline instead of only their ids.'),
		id: id.optional(),
		idIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		manual: z.boolean().optional(),
		startFrom: instant.optional().describe('At or after this.'),
		startTo: instant.optional().describe('At or before this.'),
		endIsNull: z
			.boolean()
			.optional()
			.describe('true finds records without it.'),
		endIsSet: z
			.boolean()
			.optional()
			.describe('true finds records that have it.'),
		createdAtFrom: instant.optional().describe('At or after this.'),
		createdAtTo: instant.optional().describe('At or before this.'),
		projectId: id.optional(),
		projectIdIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		taskId: id.optional(),
		taskIdIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		memberId: id.optional(),
		memberIdIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
	}),
	'timeEntries.create': z.strictObject({
		description: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Free-text note about what the time was spent on. This is the field timeEntries.search matches against.',
			),
		start: instant.describe('When the tracked interval began (ISO 8601).'),
		end: instant
			.nullable()
			.optional()
			.describe(
				'When the tracked interval ended (ISO 8601); null while the entry is running. Start a timer with timeEntries.start. Creating an entry without end (or with null) makes a running entry without stopping your current one. PATCH end to stop a running entry; a stopped entry cannot be reopened, so PATCH with end: null is refused.',
			),
		projectId: id
			.nullable()
			.optional()
			.describe(
				'The project this time is booked against. Set once when the entry is created: an entry cannot be moved to another project afterwards.',
			),
		taskId: id.describe(
			'The task this time is tracked against. Set once when the entry is created: an entry cannot be moved to another task afterwards. Null if that task has since been deleted: the entry is kept, and taskNiceId and taskName then say which task it was.',
		),
		idempotencyKey: z
			.string()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'Repeats of a call with the same key within 10 minutes do the work once.',
			),
	}),
	'timeEntries.get': z.strictObject({
		id: segment.describe('Id of the Time Entry.'),
		expand: z
			.array(z.enum(['member']))
			.min(1)
			.optional()
			.describe('Related records to return inline instead of only their ids.'),
	}),
	'timeEntries.update': z
		.strictObject({
			id: segment.describe('Id of the Time Entry.'),
			description: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Free-text note about what the time was spent on. This is the field timeEntries.search matches against.',
				),
			start: instant
				.optional()
				.describe('When the tracked interval began (ISO 8601).'),
			end: instant
				.optional()
				.describe(
					'When the tracked interval ended (ISO 8601). Set it to stop a running entry. A stopped entry cannot be reopened, so null is refused: start a new timer with timeEntries.start.',
				),
			expectedUpdatedAt: instant
				.optional()
				.describe(
					'Optional concurrency guard: the updatedAt you last read. If the resource has changed since, the update is rejected with 409 instead of overwriting the other writer. Re-read, re-derive your change from the current values, and retry with the fresh updatedAt.',
				),
			idempotencyKey: z
				.string()
				.min(1)
				.max(250)
				.optional()
				.describe(
					'Repeats of a call with the same key within 10 minutes do the work once.',
				),
		})
		.refine(
			(value) =>
				Object.keys(value).some(
					(name) =>
						!['id', 'expectedUpdatedAt', 'idempotencyKey'].includes(name),
				),
			'Give at least one value to change',
		),
	'timeEntries.delete': z.strictObject({
		id: segment.describe('Id of the Time Entry.'),
		idempotencyKey: z
			.string()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'Repeats of a call with the same key within 10 minutes do the work once.',
			),
	}),
	'timeEntries.search': z.strictObject({
		q: z
			.string()
			.min(3)
			.max(200)
			.describe(
				'Full-text search query. Trimmed before matching; URLs, e-mail addresses and HTML markup are rejected.',
			),
		cursor: z.string().optional().describe('nextCursor of the page before.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Rows per page, 1 to 200. Default: 50.'),
		includeTotal: z
			.boolean()
			.optional()
			.describe('Count all matching rows too, in total.'),
		expand: z
			.array(z.enum(['member']))
			.min(1)
			.optional()
			.describe('Related records to return inline instead of only their ids.'),
		id: id.optional(),
		idIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		manual: z.boolean().optional(),
		startFrom: instant.optional().describe('At or after this.'),
		startTo: instant.optional().describe('At or before this.'),
		endIsNull: z
			.boolean()
			.optional()
			.describe('true finds records without it.'),
		endIsSet: z
			.boolean()
			.optional()
			.describe('true finds records that have it.'),
		createdAtFrom: instant.optional().describe('At or after this.'),
		createdAtTo: instant.optional().describe('At or before this.'),
		projectId: id.optional(),
		projectIdIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		taskId: id.optional(),
		taskIdIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
		memberId: id.optional(),
		memberIdIn: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('One or more of these.'),
	}),
	'timeEntries.start': z.strictObject({
		taskId: id.describe('The task to track time against.'),
		description: z
			.string()
			.nullable()
			.optional()
			.describe('Free-text note about what the time is spent on.'),
		idempotencyKey: z
			.string()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'Repeats of a call with the same key within 10 minutes do the work once.',
			),
	}),
	'timeEntries.stop': z.strictObject({
		idempotencyKey: z
			.string()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'Repeats of a call with the same key within 10 minutes do the work once.',
			),
	}),
	'webhooks.list': z.strictObject({
		sort: z
			.enum(['name', 'createdAt', '-name', '-createdAt'])
			.optional()
			.describe(
				'Field to sort by. Put - in front for the opposite order. Default: -createdAt.',
			),
		cursor: z.string().optional().describe('nextCursor of the page before.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Rows per page, 1 to 200. Default: 50.'),
		includeTotal: z
			.boolean()
			.optional()
			.describe('Count all matching rows too, in total.'),
		expand: z
			.array(z.enum(['createdByActor', 'updatedByActor']))
			.min(1)
			.optional()
			.describe('Related records to return inline instead of only their ids.'),
		purgeAtIsSet: z
			.boolean()
			.optional()
			.describe('true finds records that have it.'),
		purgeAtFrom: instant.optional().describe('At or after this.'),
		purgeAtTo: instant.optional().describe('At or before this.'),
		name: z.string().optional(),
		nameContains: z.string().optional().describe('Contains this text.'),
		nameStartsWith: z.string().optional().describe('Starts with this text.'),
		active: z.boolean().optional(),
		url: z.string().optional(),
		createdAtFrom: instant.optional().describe('At or after this.'),
		createdAtTo: instant.optional().describe('At or before this.'),
	}),
	'webhooks.create': z.strictObject({
		name: z
			.string()
			.min(1)
			.max(255)
			.describe(
				'Human-readable label for this endpoint, shown in the integrations UI.',
			),
		url: z
			.string()
			.max(2048)
			.describe(
				"The HTTPS endpoint each matching event is POSTed to. Verifying a delivery. Every request carries an X-Webhook-Signature header of the form t= ,v1= , where the hex is an HMAC-SHA256 of ${t}.${rawBody} keyed with this webhook's secret. Reject a request whose t is more than 300 seconds away from your own clock: that window is what stops a captured request being replayed at you. Delivery semantics.",
			),
		events: z
			.array(z.string().min(1).max(128))
			.min(1)
			.max(100)
			.describe(
				'Event names such as task.created, or patterns in which each * stands for one part: task.* covers task.created, and task.*.* covers task.assignees.added. A * alone stands for every event. An entry takes up to four of them.',
			),
		apiVersion: z
			.enum(['latest', '2026-03-20'])
			.optional()
			.describe(
				'Which payload format your endpoint receives, echoed back to you as the X-Api-Version request header. Defaults to latest. latest and 2026-03-20 deliver the same body and are frozen: neither changes format.',
			),
		active: z
			.boolean()
			.optional()
			.describe(
				'Whether deliveries are attempted. Set it false to pause the webhook without deleting it. The server also flips it false by itself after 10 consecutive failed deliveries; any success resets that counter.',
			),
		idempotencyKey: z
			.string()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'Repeats of a call with the same key within 10 minutes do the work once.',
			),
	}),
	'webhooks.get': z.strictObject({
		id: segment.describe('Id of the Webhook.'),
		expand: z
			.array(z.enum(['createdByActor', 'updatedByActor']))
			.min(1)
			.optional()
			.describe('Related records to return inline instead of only their ids.'),
	}),
	'webhooks.update': z
		.strictObject({
			id: segment.describe('Id of the Webhook.'),
			name: z
				.string()
				.min(1)
				.max(255)
				.optional()
				.describe(
					'Human-readable label for this endpoint, shown in the integrations UI.',
				),
			url: z
				.string()
				.max(2048)
				.optional()
				.describe(
					"The HTTPS endpoint each matching event is POSTed to. Verifying a delivery. Every request carries an X-Webhook-Signature header of the form t= ,v1= , where the hex is an HMAC-SHA256 of ${t}.${rawBody} keyed with this webhook's secret. Reject a request whose t is more than 300 seconds away from your own clock: that window is what stops a captured request being replayed at you. Delivery semantics.",
				),
			events: z
				.array(z.string().min(1).max(128))
				.min(1)
				.max(100)
				.optional()
				.describe(
					'Event names such as task.created, or patterns in which each * stands for one part: task.* covers task.created, and task.*.* covers task.assignees.added. A * alone stands for every event. An entry takes up to four of them.',
				),
			apiVersion: z
				.enum(['latest', '2026-03-20'])
				.optional()
				.describe(
					'Which payload format your endpoint receives, echoed back to you as the X-Api-Version request header. Defaults to latest. latest and 2026-03-20 deliver the same body and are frozen: neither changes format.',
				),
			active: z
				.boolean()
				.optional()
				.describe(
					'Whether deliveries are attempted. Set it false to pause the webhook without deleting it. The server also flips it false by itself after 10 consecutive failed deliveries; any success resets that counter.',
				),
			expectedUpdatedAt: instant
				.optional()
				.describe(
					'Optional concurrency guard: the updatedAt you last read. If the resource has changed since, the update is rejected with 409 instead of overwriting the other writer. Re-read, re-derive your change from the current values, and retry with the fresh updatedAt.',
				),
			idempotencyKey: z
				.string()
				.min(1)
				.max(250)
				.optional()
				.describe(
					'Repeats of a call with the same key within 10 minutes do the work once.',
				),
		})
		.refine(
			(value) =>
				Object.keys(value).some(
					(name) =>
						!['id', 'expectedUpdatedAt', 'idempotencyKey'].includes(name),
				),
			'Give at least one value to change',
		),
	'webhooks.delete': z.strictObject({
		id: segment.describe('Id of the Webhook.'),
		idempotencyKey: z
			.string()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'Repeats of a call with the same key within 10 minutes do the work once.',
			),
	}),
	'webhooks.test': z.strictObject({
		id: segment.describe('Id of the Webhook.'),
		idempotencyKey: z
			.string()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'Repeats of a call with the same key within 10 minutes do the work once.',
			),
	}),
	'webhooks.rotateSecret': z.strictObject({
		id: segment.describe('Id of the Webhook.'),
		idempotencyKey: z
			.string()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'Repeats of a call with the same key within 10 minutes do the work once.',
			),
	}),
	'webhooks.listDeliveries': z.strictObject({
		id: segment.describe('Id of the Webhook.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Rows per page, 1 to 200. Default: 50.'),
	}),
	'webhooks.restore': z.strictObject({
		id: segment.describe('Id of the Webhook.'),
		idempotencyKey: z
			.string()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'Repeats of a call with the same key within 10 minutes do the work once.',
			),
	}),
};

export const niftyEndpointOutputSchemas = {
	'activities.list': z.looseObject({
		data: z.array(activityExpandedReply),
		total: count.nullish(),
		limit: count.nullish(),
		hasMore: flag.nullish(),
		nextCursor: text.nullish(),
	}),
	'activities.get': z.looseObject({
		id: text,
		createdAt: text.nullish(),
		projectId: text.nullish(),
		resourceType: text.nullish(),
		resourceId: text.nullish(),
		action: text.nullish(),
		field: text.nullish(),
		actionResourceId: text.nullish(),
		previousValue: open.nullish(),
		nextValue: open.nullish(),
		text: text.nullish(),
		createdById: text.nullish(),
		createdByType: text.nullish(),
		project: relatedReply.nullish(),
		createdBy: relatedReply.nullish(),
	}),
	'actors.list': z.looseObject({
		data: z.array(actorReply),
		total: count.nullish(),
		limit: count.nullish(),
		hasMore: flag.nullish(),
		nextCursor: text.nullish(),
	}),
	'actors.get': z.looseObject({
		id: text,
		type: text.nullish(),
		displayName: text.nullish(),
		memberId: text.nullish(),
		agentId: text.nullish(),
		tombstonedAt: text.nullish(),
	}),
	'chats.list': z.looseObject({
		data: z.array(chatExpandedReply),
		total: count.nullish(),
		limit: count.nullish(),
		hasMore: flag.nullish(),
		nextCursor: text.nullish(),
	}),
	'chats.create': z.looseObject({
		id: text,
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		createdByActorId: text.nullish(),
		updatedByActorId: text.nullish(),
		createdByActorType: text.nullish(),
		updatedByActorType: text.nullish(),
		name: text.nullish(),
		description: text.nullish(),
		type: text.nullish(),
		teamId: text.nullish(),
		projectId: text.nullish(),
		pinnedMessageId: text.nullish(),
		lastMessageAt: text.nullish(),
		members: z
			.array(
				z.looseObject({
					id: text.nullish(),
					memberId: text.nullish(),
					isOwner: flag.nullish(),
					isMuted: flag.nullish(),
					joined: text.nullish(),
				}),
			)
			.nullish(),
		project: relatedReply.nullish(),
		createdByActor: relatedReply.nullish(),
		updatedByActor: relatedReply.nullish(),
	}),
	'chats.get': z.looseObject({
		id: text,
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		createdByActorId: text.nullish(),
		updatedByActorId: text.nullish(),
		createdByActorType: text.nullish(),
		updatedByActorType: text.nullish(),
		name: text.nullish(),
		description: text.nullish(),
		type: text.nullish(),
		teamId: text.nullish(),
		projectId: text.nullish(),
		pinnedMessageId: text.nullish(),
		lastMessageAt: text.nullish(),
		members: z
			.array(
				z.looseObject({
					id: text.nullish(),
					memberId: text.nullish(),
					isOwner: flag.nullish(),
					isMuted: flag.nullish(),
					joined: text.nullish(),
				}),
			)
			.nullish(),
		project: relatedReply.nullish(),
		createdByActor: relatedReply.nullish(),
		updatedByActor: relatedReply.nullish(),
	}),
	'chats.update': z.looseObject({
		id: text,
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		createdByActorId: text.nullish(),
		updatedByActorId: text.nullish(),
		createdByActorType: text.nullish(),
		updatedByActorType: text.nullish(),
		name: text.nullish(),
		description: text.nullish(),
		type: text.nullish(),
		teamId: text.nullish(),
		projectId: text.nullish(),
		pinnedMessageId: text.nullish(),
		lastMessageAt: text.nullish(),
		members: z
			.array(
				z.looseObject({
					id: text.nullish(),
					memberId: text.nullish(),
					isOwner: flag.nullish(),
					isMuted: flag.nullish(),
					joined: text.nullish(),
				}),
			)
			.nullish(),
		project: relatedReply.nullish(),
		createdByActor: relatedReply.nullish(),
		updatedByActor: relatedReply.nullish(),
	}),
	'chats.delete': z.null(),
	'chats.search': z.looseObject({
		data: z.array(chatExpandedReply),
		total: count.nullish(),
		limit: count.nullish(),
		hasMore: flag.nullish(),
		nextCursor: text.nullish(),
	}),
	'checkIns.list': z.looseObject({
		data: z.array(checkInExpandedReply),
		total: count.nullish(),
		limit: count.nullish(),
		hasMore: flag.nullish(),
		nextCursor: text.nullish(),
	}),
	'checkIns.create': z.looseObject({
		id: text,
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		createdByActorId: text.nullish(),
		updatedByActorId: text.nullish(),
		createdByActorType: text.nullish(),
		updatedByActorType: text.nullish(),
		name: text.nullish(),
		notifyTypes: z.array(text).nullish(),
		requestType: text.nullish(),
		formId: text.nullish(),
		recurringRuleId: text.nullish(),
		form: relatedReply.nullish(),
		recurringRule: relatedReply.nullish(),
		createdByActor: relatedReply.nullish(),
		assignees: z.array(relatedReply).nullish(),
		subscribers: z.array(relatedReply).nullish(),
		requests: z.array(relatedReply).nullish(),
	}),
	'checkIns.get': z.looseObject({
		id: text,
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		createdByActorId: text.nullish(),
		updatedByActorId: text.nullish(),
		createdByActorType: text.nullish(),
		updatedByActorType: text.nullish(),
		name: text.nullish(),
		notifyTypes: z.array(text).nullish(),
		requestType: text.nullish(),
		formId: text.nullish(),
		recurringRuleId: text.nullish(),
		form: relatedReply.nullish(),
		recurringRule: relatedReply.nullish(),
		createdByActor: relatedReply.nullish(),
		assignees: z.array(relatedReply).nullish(),
		subscribers: z.array(relatedReply).nullish(),
		requests: z.array(relatedReply).nullish(),
	}),
	'checkIns.update': z.looseObject({
		id: text,
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		createdByActorId: text.nullish(),
		updatedByActorId: text.nullish(),
		createdByActorType: text.nullish(),
		updatedByActorType: text.nullish(),
		name: text.nullish(),
		notifyTypes: z.array(text).nullish(),
		requestType: text.nullish(),
		formId: text.nullish(),
		recurringRuleId: text.nullish(),
		form: relatedReply.nullish(),
		recurringRule: relatedReply.nullish(),
		createdByActor: relatedReply.nullish(),
		assignees: z.array(relatedReply).nullish(),
		subscribers: z.array(relatedReply).nullish(),
		requests: z.array(relatedReply).nullish(),
	}),
	'checkIns.delete': z.null(),
	'checkIns.search': z.looseObject({
		data: z.array(checkInExpandedReply),
		total: count.nullish(),
		limit: count.nullish(),
		hasMore: flag.nullish(),
		nextCursor: text.nullish(),
	}),
	'checkIns.addAssignees': z.looseObject({
		data: z.array(memberReply),
		affectedIds: z.array(text).nullish(),
		missingIds: z.array(text).nullish(),
	}),
	'checkIns.removeAssignees': z.looseObject({
		data: z.array(memberReply),
		affectedIds: z.array(text).nullish(),
	}),
	'checkIns.addSubscribers': z.looseObject({
		data: z.array(memberReply),
		affectedIds: z.array(text).nullish(),
		missingIds: z.array(text).nullish(),
	}),
	'checkIns.removeSubscribers': z.looseObject({
		data: z.array(memberReply),
		affectedIds: z.array(text).nullish(),
	}),
	'checkInRequests.list': z.looseObject({
		data: z.array(checkInRequestExpandedReply),
		total: count.nullish(),
		limit: count.nullish(),
		hasMore: flag.nullish(),
		nextCursor: text.nullish(),
	}),
	'checkInRequests.create': z.looseObject({
		id: text,
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		checkInId: text.nullish(),
		reminderSentAt: text.nullish(),
		assignees: z
			.array(
				z.looseObject({
					id: text.nullish(),
					name: text.nullish(),
					email: text.nullish(),
					avatar: text.nullish(),
					initials: text.nullish(),
					color: text.nullish(),
					online: flag.nullish(),
					tzIana: text.nullish(),
				}),
			)
			.nullish(),
		respondedBy: z
			.array(
				z.looseObject({
					id: text.nullish(),
					name: text.nullish(),
					email: text.nullish(),
					avatar: text.nullish(),
					initials: text.nullish(),
					color: text.nullish(),
					online: flag.nullish(),
					tzIana: text.nullish(),
				}),
			)
			.nullish(),
		checkIn: relatedReply.nullish(),
	}),
	'checkInRequests.get': z.looseObject({
		id: text,
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		checkInId: text.nullish(),
		reminderSentAt: text.nullish(),
		assignees: z
			.array(
				z.looseObject({
					id: text.nullish(),
					name: text.nullish(),
					email: text.nullish(),
					avatar: text.nullish(),
					initials: text.nullish(),
					color: text.nullish(),
					online: flag.nullish(),
					tzIana: text.nullish(),
				}),
			)
			.nullish(),
		respondedBy: z
			.array(
				z.looseObject({
					id: text.nullish(),
					name: text.nullish(),
					email: text.nullish(),
					avatar: text.nullish(),
					initials: text.nullish(),
					color: text.nullish(),
					online: flag.nullish(),
					tzIana: text.nullish(),
				}),
			)
			.nullish(),
		checkIn: relatedReply.nullish(),
	}),
	'checkInRequests.delete': z.null(),
	'checkInRequests.addAssignees': z.looseObject({
		data: z.array(memberReply),
		affectedIds: z.array(text).nullish(),
		missingIds: z.array(text).nullish(),
	}),
	'checkInRequests.removeAssignees': z.looseObject({
		data: z.array(memberReply),
		affectedIds: z.array(text).nullish(),
	}),
	'checklists.list': z.looseObject({
		data: z.array(checklistExpandedReply),
		total: count.nullish(),
		limit: count.nullish(),
		hasMore: flag.nullish(),
		nextCursor: text.nullish(),
	}),
	'checklists.create': z.looseObject({
		id: text,
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		createdByActorId: text.nullish(),
		updatedByActorId: text.nullish(),
		createdByActorType: text.nullish(),
		updatedByActorType: text.nullish(),
		name: text.nullish(),
		order: count.nullish(),
		taskId: text.nullish(),
		task: relatedReply.nullish(),
		checklistItems: z.array(relatedReply).nullish(),
		createdByActor: relatedReply.nullish(),
		updatedByActor: relatedReply.nullish(),
	}),
	'checklists.get': z.looseObject({
		id: text,
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		createdByActorId: text.nullish(),
		updatedByActorId: text.nullish(),
		createdByActorType: text.nullish(),
		updatedByActorType: text.nullish(),
		name: text.nullish(),
		order: count.nullish(),
		taskId: text.nullish(),
		task: relatedReply.nullish(),
		checklistItems: z.array(relatedReply).nullish(),
		createdByActor: relatedReply.nullish(),
		updatedByActor: relatedReply.nullish(),
	}),
	'checklists.update': z.looseObject({
		id: text,
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		createdByActorId: text.nullish(),
		updatedByActorId: text.nullish(),
		createdByActorType: text.nullish(),
		updatedByActorType: text.nullish(),
		name: text.nullish(),
		order: count.nullish(),
		taskId: text.nullish(),
		task: relatedReply.nullish(),
		checklistItems: z.array(relatedReply).nullish(),
		createdByActor: relatedReply.nullish(),
		updatedByActor: relatedReply.nullish(),
	}),
	'checklists.delete': z.null(),
	'checklistItems.list': z.looseObject({
		data: z.array(checklistItemExpandedReply),
		total: count.nullish(),
		limit: count.nullish(),
		hasMore: flag.nullish(),
		nextCursor: text.nullish(),
	}),
	'checklistItems.create': z.looseObject({
		id: text,
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		createdByActorId: text.nullish(),
		updatedByActorId: text.nullish(),
		createdByActorType: text.nullish(),
		updatedByActorType: text.nullish(),
		name: text.nullish(),
		order: count.nullish(),
		completed: flag.nullish(),
		checklistId: text.nullish(),
		checklist: relatedReply.nullish(),
		createdByActor: relatedReply.nullish(),
		updatedByActor: relatedReply.nullish(),
	}),
	'checklistItems.get': z.looseObject({
		id: text,
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		createdByActorId: text.nullish(),
		updatedByActorId: text.nullish(),
		createdByActorType: text.nullish(),
		updatedByActorType: text.nullish(),
		name: text.nullish(),
		order: count.nullish(),
		completed: flag.nullish(),
		checklistId: text.nullish(),
		checklist: relatedReply.nullish(),
		createdByActor: relatedReply.nullish(),
		updatedByActor: relatedReply.nullish(),
	}),
	'checklistItems.update': z.looseObject({
		id: text,
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		createdByActorId: text.nullish(),
		updatedByActorId: text.nullish(),
		createdByActorType: text.nullish(),
		updatedByActorType: text.nullish(),
		name: text.nullish(),
		order: count.nullish(),
		completed: flag.nullish(),
		checklistId: text.nullish(),
		checklist: relatedReply.nullish(),
		createdByActor: relatedReply.nullish(),
		updatedByActor: relatedReply.nullish(),
	}),
	'checklistItems.delete': z.null(),
	'customFields.list': z.looseObject({
		data: z.array(customFieldReply),
		total: count.nullish(),
		limit: count.nullish(),
		hasMore: flag.nullish(),
		nextCursor: text.nullish(),
	}),
	'customFields.get': z.looseObject({
		id: text,
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		name: text.nullish(),
		description: text.nullish(),
		type: text.nullish(),
		associations: z.array(text).nullish(),
		currency: text.nullish(),
		inLibrary: flag.nullish(),
		teamId: text.nullish(),
		options: z
			.array(
				z.looseObject({
					id: text.nullish(),
					value: text.nullish(),
					color: text.nullish(),
				}),
			)
			.nullish(),
		hiddenFor: z
			.array(z.looseObject({ id: text.nullish(), name: text.nullish() }))
			.nullish(),
	}),
	'documents.list': z.looseObject({
		data: z.array(documentExpandedReply),
		total: count.nullish(),
		limit: count.nullish(),
		hasMore: flag.nullish(),
		nextCursor: text.nullish(),
	}),
	'documents.create': z.looseObject({
		id: text,
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		createdByActorId: text.nullish(),
		updatedByActorId: text.nullish(),
		createdByActorType: text.nullish(),
		updatedByActorType: text.nullish(),
		purgeAt: text.nullish(),
		deletedById: text.nullish(),
		name: text.nullish(),
		description: text.nullish(),
		archived: flag.nullish(),
		accessType: text.nullish(),
		type: text.nullish(),
		subtype: text.nullish(),
		projectId: text.nullish(),
		authorId: text.nullish(),
		parentDocumentId: text.nullish(),
		folderId: text.nullish(),
		locked: flag.nullish(),
		externalId: text.nullish(),
		externalEmbedUrl: text.nullish(),
		url: text.nullish(),
		project: relatedReply.nullish(),
		author: relatedReply.nullish(),
		parentDocument: relatedReply.nullish(),
		deletedBy: relatedReply.nullish(),
		createdByActor: relatedReply.nullish(),
		updatedByActor: relatedReply.nullish(),
		labels: z.array(relatedReply).nullish(),
	}),
	'documents.get': z.looseObject({
		id: text,
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		createdByActorId: text.nullish(),
		updatedByActorId: text.nullish(),
		createdByActorType: text.nullish(),
		updatedByActorType: text.nullish(),
		purgeAt: text.nullish(),
		deletedById: text.nullish(),
		name: text.nullish(),
		description: text.nullish(),
		archived: flag.nullish(),
		accessType: text.nullish(),
		type: text.nullish(),
		subtype: text.nullish(),
		projectId: text.nullish(),
		authorId: text.nullish(),
		parentDocumentId: text.nullish(),
		folderId: text.nullish(),
		locked: flag.nullish(),
		externalId: text.nullish(),
		externalEmbedUrl: text.nullish(),
		url: text.nullish(),
		project: relatedReply.nullish(),
		author: relatedReply.nullish(),
		parentDocument: relatedReply.nullish(),
		deletedBy: relatedReply.nullish(),
		createdByActor: relatedReply.nullish(),
		updatedByActor: relatedReply.nullish(),
		labels: z.array(relatedReply).nullish(),
	}),
	'documents.update': z.looseObject({
		id: text,
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		createdByActorId: text.nullish(),
		updatedByActorId: text.nullish(),
		createdByActorType: text.nullish(),
		updatedByActorType: text.nullish(),
		purgeAt: text.nullish(),
		deletedById: text.nullish(),
		name: text.nullish(),
		description: text.nullish(),
		archived: flag.nullish(),
		accessType: text.nullish(),
		type: text.nullish(),
		subtype: text.nullish(),
		projectId: text.nullish(),
		authorId: text.nullish(),
		parentDocumentId: text.nullish(),
		folderId: text.nullish(),
		locked: flag.nullish(),
		externalId: text.nullish(),
		externalEmbedUrl: text.nullish(),
		url: text.nullish(),
		project: relatedReply.nullish(),
		author: relatedReply.nullish(),
		parentDocument: relatedReply.nullish(),
		deletedBy: relatedReply.nullish(),
		createdByActor: relatedReply.nullish(),
		updatedByActor: relatedReply.nullish(),
		labels: z.array(relatedReply).nullish(),
	}),
	'documents.delete': z.null(),
	'documents.search': z.looseObject({
		data: z.array(documentExpandedReply),
		total: count.nullish(),
		limit: count.nullish(),
		hasMore: flag.nullish(),
		nextCursor: text.nullish(),
	}),
	'documents.addLabels': z.looseObject({
		data: z.array(labelReply),
		affectedIds: z.array(text).nullish(),
		missingIds: z.array(text).nullish(),
	}),
	'documents.removeLabels': z.looseObject({
		data: z.array(labelReply),
		affectedIds: z.array(text).nullish(),
	}),
	'documents.getContent': z.looseObject({
		format: text.nullish(),
		content: text.nullish(),
		truncated: flag.nullish(),
		byteSize: count.nullish(),
		lossy: flag.nullish(),
	}),
	'documents.append': z.looseObject({
		documentId: text.nullish(),
		blocksAppended: count.nullish(),
		byteSize: count.nullish(),
		sanitized: flag.nullish(),
		idempotentReplay: flag.nullish(),
	}),
	'documents.editText': z.looseObject({
		documentId: text.nullish(),
		replacements: count.nullish(),
		byteSize: count.nullish(),
		idempotentReplay: flag.nullish(),
	}),
	'documents.restore': z.looseObject({
		id: text,
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		createdByActorId: text.nullish(),
		updatedByActorId: text.nullish(),
		createdByActorType: text.nullish(),
		updatedByActorType: text.nullish(),
		purgeAt: text.nullish(),
		deletedById: text.nullish(),
		name: text.nullish(),
		description: text.nullish(),
		archived: flag.nullish(),
		accessType: text.nullish(),
		type: text.nullish(),
		subtype: text.nullish(),
		projectId: text.nullish(),
		authorId: text.nullish(),
		parentDocumentId: text.nullish(),
		folderId: text.nullish(),
		locked: flag.nullish(),
		externalId: text.nullish(),
		externalEmbedUrl: text.nullish(),
		url: text.nullish(),
	}),
	'files.list': z.looseObject({
		data: z.array(fileExpandedReply),
		total: count.nullish(),
		limit: count.nullish(),
		hasMore: flag.nullish(),
		nextCursor: text.nullish(),
	}),
	'files.upload': z.looseObject({
		id: text,
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		createdByActorId: text.nullish(),
		updatedByActorId: text.nullish(),
		createdByActorType: text.nullish(),
		updatedByActorType: text.nullish(),
		purgeAt: text.nullish(),
		deletedById: text.nullish(),
		name: text.nullish(),
		size: count.nullish(),
		url: text.nullish(),
		processed: flag.nullish(),
		download: text.nullish(),
		thumbnail: text.nullish(),
		folderStack: z.array(text).nullish(),
		subscribers: z.array(z.looseObject({ id: text.nullish() })).nullish(),
		labels: z.array(z.looseObject({ id: text.nullish() })).nullish(),
		uploaderId: text.nullish(),
		projectId: text.nullish(),
		taskId: text.nullish(),
		documentId: text.nullish(),
		messageId: text.nullish(),
		folderId: text.nullish(),
		annotationTaskId: text.nullish(),
		uploader: relatedReply.nullish(),
		deletedBy: relatedReply.nullish(),
		createdByActor: relatedReply.nullish(),
		updatedByActor: relatedReply.nullish(),
		project: relatedReply.nullish(),
		task: relatedReply.nullish(),
		document: relatedReply.nullish(),
		message: relatedReply.nullish(),
		annotationTask: relatedReply.nullish(),
		annotations: z.array(relatedReply).nullish(),
	}),
	'files.get': z.looseObject({
		id: text,
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		createdByActorId: text.nullish(),
		updatedByActorId: text.nullish(),
		createdByActorType: text.nullish(),
		updatedByActorType: text.nullish(),
		purgeAt: text.nullish(),
		deletedById: text.nullish(),
		name: text.nullish(),
		size: count.nullish(),
		url: text.nullish(),
		processed: flag.nullish(),
		download: text.nullish(),
		thumbnail: text.nullish(),
		folderStack: z.array(text).nullish(),
		subscribers: z.array(z.looseObject({ id: text.nullish() })).nullish(),
		labels: z.array(z.looseObject({ id: text.nullish() })).nullish(),
		uploaderId: text.nullish(),
		projectId: text.nullish(),
		taskId: text.nullish(),
		documentId: text.nullish(),
		messageId: text.nullish(),
		folderId: text.nullish(),
		annotationTaskId: text.nullish(),
		uploader: relatedReply.nullish(),
		deletedBy: relatedReply.nullish(),
		createdByActor: relatedReply.nullish(),
		updatedByActor: relatedReply.nullish(),
		project: relatedReply.nullish(),
		task: relatedReply.nullish(),
		document: relatedReply.nullish(),
		message: relatedReply.nullish(),
		annotationTask: relatedReply.nullish(),
		annotations: z.array(relatedReply).nullish(),
	}),
	'files.update': z.looseObject({
		id: text,
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		createdByActorId: text.nullish(),
		updatedByActorId: text.nullish(),
		createdByActorType: text.nullish(),
		updatedByActorType: text.nullish(),
		purgeAt: text.nullish(),
		deletedById: text.nullish(),
		name: text.nullish(),
		size: count.nullish(),
		url: text.nullish(),
		processed: flag.nullish(),
		download: text.nullish(),
		thumbnail: text.nullish(),
		folderStack: z.array(text).nullish(),
		subscribers: z.array(z.looseObject({ id: text.nullish() })).nullish(),
		labels: z.array(z.looseObject({ id: text.nullish() })).nullish(),
		uploaderId: text.nullish(),
		projectId: text.nullish(),
		taskId: text.nullish(),
		documentId: text.nullish(),
		messageId: text.nullish(),
		folderId: text.nullish(),
		annotationTaskId: text.nullish(),
		uploader: relatedReply.nullish(),
		deletedBy: relatedReply.nullish(),
		createdByActor: relatedReply.nullish(),
		updatedByActor: relatedReply.nullish(),
		project: relatedReply.nullish(),
		task: relatedReply.nullish(),
		document: relatedReply.nullish(),
		message: relatedReply.nullish(),
		annotationTask: relatedReply.nullish(),
		annotations: z.array(relatedReply).nullish(),
	}),
	'files.delete': z.null(),
	'files.search': z.looseObject({
		data: z.array(fileExpandedReply),
		total: count.nullish(),
		limit: count.nullish(),
		hasMore: flag.nullish(),
		nextCursor: text.nullish(),
	}),
	'files.addSubscribers': z.looseObject({
		data: z.array(memberReply),
		affectedIds: z.array(text).nullish(),
		missingIds: z.array(text).nullish(),
	}),
	'files.removeSubscribers': z.looseObject({
		data: z.array(memberReply),
		affectedIds: z.array(text).nullish(),
	}),
	'files.addLabels': z.looseObject({
		data: z.array(labelReply),
		affectedIds: z.array(text).nullish(),
		missingIds: z.array(text).nullish(),
	}),
	'files.removeLabels': z.looseObject({
		data: z.array(labelReply),
		affectedIds: z.array(text).nullish(),
	}),
	'files.uploadFromUrl': z.looseObject({
		id: text,
		name: text.nullish(),
		size: count.nullish(),
		url: text.nullish(),
		idempotentReplay: flag.nullish(),
	}),
	'files.restore': z.looseObject({
		id: text,
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		createdByActorId: text.nullish(),
		updatedByActorId: text.nullish(),
		createdByActorType: text.nullish(),
		updatedByActorType: text.nullish(),
		purgeAt: text.nullish(),
		deletedById: text.nullish(),
		name: text.nullish(),
		size: count.nullish(),
		url: text.nullish(),
		processed: flag.nullish(),
		download: text.nullish(),
		thumbnail: text.nullish(),
		folderStack: z.array(text).nullish(),
		subscribers: z.array(z.looseObject({ id: text.nullish() })).nullish(),
		labels: z.array(z.looseObject({ id: text.nullish() })).nullish(),
		uploaderId: text.nullish(),
		projectId: text.nullish(),
		taskId: text.nullish(),
		documentId: text.nullish(),
		messageId: text.nullish(),
		folderId: text.nullish(),
		annotationTaskId: text.nullish(),
	}),
	'forms.list': z.looseObject({
		data: z.array(formExpandedReply),
		total: count.nullish(),
		limit: count.nullish(),
		hasMore: flag.nullish(),
		nextCursor: text.nullish(),
	}),
	'forms.get': z.looseObject({
		id: text,
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		createdByActorId: text.nullish(),
		updatedByActorId: text.nullish(),
		createdByActorType: text.nullish(),
		updatedByActorType: text.nullish(),
		purgeAt: text.nullish(),
		deletedById: text.nullish(),
		name: text.nullish(),
		automation: text.nullish(),
		targetStatusId: text.nullish(),
		targetListId: text.nullish(),
		meta: z
			.looseObject({ title: text.nullish(), description: text.nullish() })
			.nullish(),
		success: z
			.looseObject({
				title: text.nullish(),
				description: text.nullish(),
				image: text.nullish(),
				redirect_url: text.nullish(),
				email: z
					.looseObject({
						email_field_fe_id: text.nullish(),
						subject: text.nullish(),
						content: text.nullish(),
					})
					.nullish(),
			})
			.nullish(),
		multiSubmit: flag.nullish(),
		collectPartial: flag.nullish(),
		docAccessType: text.nullish(),
		url: text.nullish(),
		projectId: text.nullish(),
		createdById: text.nullish(),
		fields: z
			.array(
				z.looseObject({
					id: text.nullish(),
					type: text.nullish(),
					label: text.nullish(),
					required: flag.nullish(),
					useAsTaskName: flag.nullish(),
					order: z.union([count, text]).nullish(),
					clientKey: text.nullish(),
					description: text.nullish(),
					randomize: flag.nullish(),
					withOther: flag.nullish(),
					minChoices: count.nullish(),
					maxChoices: count.nullish(),
					taskField: z
						.looseObject({ id: text.nullish(), type: text.nullish() })
						.nullish(),
					condition: z
						.looseObject({
							field_fe_id: text.nullish(),
							type: text.nullish(),
							value: text.nullish(),
						})
						.nullish(),
					statusCondition: z
						.looseObject({
							resource_type: text.nullish(),
							match_resource_id: text.nullish(),
							no_match_resource_id: text.nullish(),
							value: text.nullish(),
							type: text.nullish(),
						})
						.nullish(),
					listCondition: z
						.looseObject({
							resource_type: text.nullish(),
							match_resource_id: text.nullish(),
							no_match_resource_id: text.nullish(),
							value: text.nullish(),
							type: text.nullish(),
						})
						.nullish(),
					createdAt: text.nullish(),
					updatedAt: text.nullish(),
					options: z
						.array(
							z.looseObject({
								id: text.nullish(),
								value: text.nullish(),
								createdAt: text.nullish(),
								updatedAt: text.nullish(),
							}),
						)
						.nullish(),
				}),
			)
			.nullish(),
		project: relatedReply.nullish(),
		createdByActor: relatedReply.nullish(),
		updatedByActor: relatedReply.nullish(),
		deletedBy: relatedReply.nullish(),
	}),
	'goals.list': z.looseObject({
		data: z.array(goalExpandedReply),
		total: count.nullish(),
		limit: count.nullish(),
		hasMore: flag.nullish(),
		nextCursor: text.nullish(),
	}),
	'goals.create': z.looseObject({
		id: text,
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		createdByActorId: text.nullish(),
		updatedByActorId: text.nullish(),
		createdByActorType: text.nullish(),
		updatedByActorType: text.nullish(),
		name: text.nullish(),
		description: text.nullish(),
		accessType: text.nullish(),
		goalSourceType: text.nullish(),
		trackMetricType: text.nullish(),
		targetType: text.nullish(),
		goalSourceValue: text.nullish(),
		goalSourceOption: text.nullish(),
		trackMetricValue: text.nullish(),
		targetValue: count.nullish(),
		progressTotal: count.nullish(),
		progressCompleted: count.nullish(),
		endAt: text.nullish(),
		completedAt: text.nullish(),
		teamId: text.nullish(),
		ownerId: text.nullish(),
		goalGroupId: text.nullish(),
		owner: relatedReply.nullish(),
		goalGroup: relatedReply.nullish(),
		members: z.array(relatedReply).nullish(),
		tasks: z.array(relatedReply).nullish(),
		lists: z.array(relatedReply).nullish(),
		createdByActor: relatedReply.nullish(),
		updatedByActor: relatedReply.nullish(),
	}),
	'goals.get': z.looseObject({
		id: text,
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		createdByActorId: text.nullish(),
		updatedByActorId: text.nullish(),
		createdByActorType: text.nullish(),
		updatedByActorType: text.nullish(),
		name: text.nullish(),
		description: text.nullish(),
		accessType: text.nullish(),
		goalSourceType: text.nullish(),
		trackMetricType: text.nullish(),
		targetType: text.nullish(),
		goalSourceValue: text.nullish(),
		goalSourceOption: text.nullish(),
		trackMetricValue: text.nullish(),
		targetValue: count.nullish(),
		progressTotal: count.nullish(),
		progressCompleted: count.nullish(),
		endAt: text.nullish(),
		completedAt: text.nullish(),
		teamId: text.nullish(),
		ownerId: text.nullish(),
		goalGroupId: text.nullish(),
		owner: relatedReply.nullish(),
		goalGroup: relatedReply.nullish(),
		members: z.array(relatedReply).nullish(),
		tasks: z.array(relatedReply).nullish(),
		lists: z.array(relatedReply).nullish(),
		createdByActor: relatedReply.nullish(),
		updatedByActor: relatedReply.nullish(),
	}),
	'goals.update': z.looseObject({
		id: text,
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		createdByActorId: text.nullish(),
		updatedByActorId: text.nullish(),
		createdByActorType: text.nullish(),
		updatedByActorType: text.nullish(),
		name: text.nullish(),
		description: text.nullish(),
		accessType: text.nullish(),
		goalSourceType: text.nullish(),
		trackMetricType: text.nullish(),
		targetType: text.nullish(),
		goalSourceValue: text.nullish(),
		goalSourceOption: text.nullish(),
		trackMetricValue: text.nullish(),
		targetValue: count.nullish(),
		progressTotal: count.nullish(),
		progressCompleted: count.nullish(),
		endAt: text.nullish(),
		completedAt: text.nullish(),
		teamId: text.nullish(),
		ownerId: text.nullish(),
		goalGroupId: text.nullish(),
		owner: relatedReply.nullish(),
		goalGroup: relatedReply.nullish(),
		members: z.array(relatedReply).nullish(),
		tasks: z.array(relatedReply).nullish(),
		lists: z.array(relatedReply).nullish(),
		createdByActor: relatedReply.nullish(),
		updatedByActor: relatedReply.nullish(),
	}),
	'goals.setAccess': z.looseObject({
		id: text,
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		createdByActorId: text.nullish(),
		updatedByActorId: text.nullish(),
		createdByActorType: text.nullish(),
		updatedByActorType: text.nullish(),
		name: text.nullish(),
		description: text.nullish(),
		accessType: text.nullish(),
		goalSourceType: text.nullish(),
		trackMetricType: text.nullish(),
		targetType: text.nullish(),
		goalSourceValue: text.nullish(),
		goalSourceOption: text.nullish(),
		trackMetricValue: text.nullish(),
		targetValue: count.nullish(),
		progressTotal: count.nullish(),
		progressCompleted: count.nullish(),
		endAt: text.nullish(),
		completedAt: text.nullish(),
		teamId: text.nullish(),
		ownerId: text.nullish(),
		goalGroupId: text.nullish(),
		owner: relatedReply.nullish(),
		goalGroup: relatedReply.nullish(),
		members: z.array(relatedReply).nullish(),
		tasks: z.array(relatedReply).nullish(),
		lists: z.array(relatedReply).nullish(),
		createdByActor: relatedReply.nullish(),
		updatedByActor: relatedReply.nullish(),
	}),
	'goals.delete': z.null(),
	'goals.search': z.looseObject({
		data: z.array(goalExpandedReply),
		total: count.nullish(),
		limit: count.nullish(),
		hasMore: flag.nullish(),
		nextCursor: text.nullish(),
	}),
	'goalGroups.list': z.looseObject({
		data: z.array(goalGroupExpandedReply),
		total: count.nullish(),
		limit: count.nullish(),
		hasMore: flag.nullish(),
		nextCursor: text.nullish(),
	}),
	'goalGroups.create': z.looseObject({
		id: text,
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		createdByActorId: text.nullish(),
		updatedByActorId: text.nullish(),
		createdByActorType: text.nullish(),
		updatedByActorType: text.nullish(),
		name: text.nullish(),
		description: text.nullish(),
		goals: z.array(relatedReply).nullish(),
		createdByActor: relatedReply.nullish(),
	}),
	'goalGroups.get': z.looseObject({
		id: text,
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		createdByActorId: text.nullish(),
		updatedByActorId: text.nullish(),
		createdByActorType: text.nullish(),
		updatedByActorType: text.nullish(),
		name: text.nullish(),
		description: text.nullish(),
		goals: z.array(relatedReply).nullish(),
		createdByActor: relatedReply.nullish(),
	}),
	'goalGroups.update': z.looseObject({
		id: text,
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		createdByActorId: text.nullish(),
		updatedByActorId: text.nullish(),
		createdByActorType: text.nullish(),
		updatedByActorType: text.nullish(),
		name: text.nullish(),
		description: text.nullish(),
		goals: z.array(relatedReply).nullish(),
		createdByActor: relatedReply.nullish(),
	}),
	'goalGroups.delete': z.null(),
	'goalGroups.search': z.looseObject({
		data: z.array(goalGroupExpandedReply),
		total: count.nullish(),
		limit: count.nullish(),
		hasMore: flag.nullish(),
		nextCursor: text.nullish(),
	}),
	'labels.list': z.looseObject({
		data: z.array(labelExpandedReply),
		total: count.nullish(),
		limit: count.nullish(),
		hasMore: flag.nullish(),
		nextCursor: text.nullish(),
	}),
	'labels.create': z.looseObject({
		id: text,
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		createdByActorId: text.nullish(),
		updatedByActorId: text.nullish(),
		createdByActorType: text.nullish(),
		updatedByActorType: text.nullish(),
		purgeAt: text.nullish(),
		deletedById: text.nullish(),
		name: text.nullish(),
		color: text.nullish(),
		default: flag.nullish(),
		type: text.nullish(),
		description: text.nullish(),
		createdByActor: relatedReply.nullish(),
		deletedBy: relatedReply.nullish(),
	}),
	'labels.get': z.looseObject({
		id: text,
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		createdByActorId: text.nullish(),
		updatedByActorId: text.nullish(),
		createdByActorType: text.nullish(),
		updatedByActorType: text.nullish(),
		purgeAt: text.nullish(),
		deletedById: text.nullish(),
		name: text.nullish(),
		color: text.nullish(),
		default: flag.nullish(),
		type: text.nullish(),
		description: text.nullish(),
		createdByActor: relatedReply.nullish(),
		deletedBy: relatedReply.nullish(),
	}),
	'labels.update': z.looseObject({
		id: text,
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		createdByActorId: text.nullish(),
		updatedByActorId: text.nullish(),
		createdByActorType: text.nullish(),
		updatedByActorType: text.nullish(),
		purgeAt: text.nullish(),
		deletedById: text.nullish(),
		name: text.nullish(),
		color: text.nullish(),
		default: flag.nullish(),
		type: text.nullish(),
		description: text.nullish(),
		createdByActor: relatedReply.nullish(),
		deletedBy: relatedReply.nullish(),
	}),
	'labels.delete': z.null(),
	'labels.search': z.looseObject({
		data: z.array(labelExpandedReply),
		total: count.nullish(),
		limit: count.nullish(),
		hasMore: flag.nullish(),
		nextCursor: text.nullish(),
	}),
	'labels.restore': z.looseObject({
		id: text,
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		createdByActorId: text.nullish(),
		updatedByActorId: text.nullish(),
		createdByActorType: text.nullish(),
		updatedByActorType: text.nullish(),
		purgeAt: text.nullish(),
		deletedById: text.nullish(),
		name: text.nullish(),
		color: text.nullish(),
		default: flag.nullish(),
		type: text.nullish(),
		description: text.nullish(),
	}),
	'lists.list': z.looseObject({
		data: z.array(listExpandedReply),
		total: count.nullish(),
		limit: count.nullish(),
		hasMore: flag.nullish(),
		nextCursor: text.nullish(),
	}),
	'lists.create': z.looseObject({
		id: text,
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		createdByActorId: text.nullish(),
		updatedByActorId: text.nullish(),
		createdByActorType: text.nullish(),
		updatedByActorType: text.nullish(),
		archived: flag.nullish(),
		name: text.nullish(),
		description: text.nullish(),
		start: text.nullish(),
		end: text.nullish(),
		order: count.nullish(),
		color: text.nullish(),
		isMilestone: flag.nullish(),
		projectId: text.nullish(),
		dependencyId: text.nullish(),
		statusId: text.nullish(),
		createdByActor: relatedReply.nullish(),
		updatedByActor: relatedReply.nullish(),
		project: relatedReply.nullish(),
		dependency: relatedReply.nullish(),
		recurringRule: relatedReply.nullish(),
		status: relatedReply.nullish(),
		assignees: z.array(relatedReply).nullish(),
		hiddenFor: z.array(relatedReply).nullish(),
		goals: z.array(relatedReply).nullish(),
		customFields: z.array(relatedReply).nullish(),
		tasks: z.array(relatedReply).nullish(),
	}),
	'lists.get': z.looseObject({
		id: text,
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		createdByActorId: text.nullish(),
		updatedByActorId: text.nullish(),
		createdByActorType: text.nullish(),
		updatedByActorType: text.nullish(),
		archived: flag.nullish(),
		name: text.nullish(),
		description: text.nullish(),
		start: text.nullish(),
		end: text.nullish(),
		order: count.nullish(),
		color: text.nullish(),
		isMilestone: flag.nullish(),
		projectId: text.nullish(),
		dependencyId: text.nullish(),
		statusId: text.nullish(),
		createdByActor: relatedReply.nullish(),
		updatedByActor: relatedReply.nullish(),
		project: relatedReply.nullish(),
		dependency: relatedReply.nullish(),
		recurringRule: relatedReply.nullish(),
		status: relatedReply.nullish(),
		assignees: z.array(relatedReply).nullish(),
		hiddenFor: z.array(relatedReply).nullish(),
		goals: z.array(relatedReply).nullish(),
		customFields: z.array(relatedReply).nullish(),
		tasks: z.array(relatedReply).nullish(),
	}),
	'lists.update': z.looseObject({
		id: text,
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		createdByActorId: text.nullish(),
		updatedByActorId: text.nullish(),
		createdByActorType: text.nullish(),
		updatedByActorType: text.nullish(),
		archived: flag.nullish(),
		name: text.nullish(),
		description: text.nullish(),
		start: text.nullish(),
		end: text.nullish(),
		order: count.nullish(),
		color: text.nullish(),
		isMilestone: flag.nullish(),
		projectId: text.nullish(),
		dependencyId: text.nullish(),
		statusId: text.nullish(),
		createdByActor: relatedReply.nullish(),
		updatedByActor: relatedReply.nullish(),
		project: relatedReply.nullish(),
		dependency: relatedReply.nullish(),
		recurringRule: relatedReply.nullish(),
		status: relatedReply.nullish(),
		assignees: z.array(relatedReply).nullish(),
		hiddenFor: z.array(relatedReply).nullish(),
		goals: z.array(relatedReply).nullish(),
		customFields: z.array(relatedReply).nullish(),
		tasks: z.array(relatedReply).nullish(),
	}),
	'lists.delete': z.null(),
	'lists.search': z.looseObject({
		data: z.array(listExpandedReply),
		total: count.nullish(),
		limit: count.nullish(),
		hasMore: flag.nullish(),
		nextCursor: text.nullish(),
	}),
	'lists.addAssignees': z.looseObject({
		data: z.array(memberReply),
		affectedIds: z.array(text).nullish(),
		missingIds: z.array(text).nullish(),
	}),
	'lists.removeAssignees': z.looseObject({
		data: z.array(memberReply),
		affectedIds: z.array(text).nullish(),
	}),
	'lists.hideFromRoles': z.looseObject({
		data: z.array(roleReply),
		affectedIds: z.array(text).nullish(),
		missingIds: z.array(text).nullish(),
	}),
	'lists.showToRoles': z.looseObject({
		data: z.array(roleReply),
		affectedIds: z.array(text).nullish(),
	}),
	'lists.addGoals': z.looseObject({
		data: z.array(goalReply),
		affectedIds: z.array(text).nullish(),
		missingIds: z.array(text).nullish(),
	}),
	'lists.removeGoals': z.looseObject({
		data: z.array(goalReply),
		affectedIds: z.array(text).nullish(),
	}),
	'members.list': z.looseObject({
		data: z.array(memberExpandedReply),
		total: count.nullish(),
		limit: count.nullish(),
		hasMore: flag.nullish(),
		nextCursor: text.nullish(),
	}),
	'members.invite': z.looseObject({
		id: text,
		userId: text.nullish(),
		name: text.nullish(),
		email: text.nullish(),
		avatar: text.nullish(),
		initials: text.nullish(),
		color: text.nullish(),
		online: flag.nullish(),
		tzIana: text.nullish(),
		pending: flag.nullish(),
		removed: flag.nullish(),
		roleId: text.nullish(),
		theme: text.nullish(),
		storyPointsCapacity: count.nullish(),
		workingHours: map.nullish(),
		customFields: z.array(relatedReply).nullish(),
	}),
	'members.get': z.looseObject({
		id: text,
		userId: text.nullish(),
		name: text.nullish(),
		email: text.nullish(),
		avatar: text.nullish(),
		initials: text.nullish(),
		color: text.nullish(),
		online: flag.nullish(),
		tzIana: text.nullish(),
		pending: flag.nullish(),
		removed: flag.nullish(),
		roleId: text.nullish(),
		theme: text.nullish(),
		storyPointsCapacity: count.nullish(),
		workingHours: map.nullish(),
		customFields: z.array(relatedReply).nullish(),
	}),
	'members.update': z.looseObject({
		id: text,
		userId: text.nullish(),
		name: text.nullish(),
		email: text.nullish(),
		avatar: text.nullish(),
		initials: text.nullish(),
		color: text.nullish(),
		online: flag.nullish(),
		tzIana: text.nullish(),
		pending: flag.nullish(),
		removed: flag.nullish(),
		roleId: text.nullish(),
		theme: text.nullish(),
		storyPointsCapacity: count.nullish(),
		workingHours: map.nullish(),
		customFields: z.array(relatedReply).nullish(),
	}),
	'members.setRole': z.looseObject({
		id: text,
		userId: text.nullish(),
		name: text.nullish(),
		email: text.nullish(),
		avatar: text.nullish(),
		initials: text.nullish(),
		color: text.nullish(),
		online: flag.nullish(),
		tzIana: text.nullish(),
		pending: flag.nullish(),
		removed: flag.nullish(),
		roleId: text.nullish(),
		theme: text.nullish(),
		storyPointsCapacity: count.nullish(),
		workingHours: map.nullish(),
		customFields: z.array(relatedReply).nullish(),
	}),
	'members.remove': z.null(),
	'members.me': z.looseObject({
		id: text,
		userId: text.nullish(),
		name: text.nullish(),
		email: text.nullish(),
		avatar: text.nullish(),
		initials: text.nullish(),
		color: text.nullish(),
		online: flag.nullish(),
		tzIana: text.nullish(),
		pending: flag.nullish(),
		removed: flag.nullish(),
		roleId: text.nullish(),
		theme: text.nullish(),
		state: map.nullish(),
		storyPointsCapacity: count.nullish(),
		workingHours: map.nullish(),
		team: z.looseObject({ id: text.nullish(), name: text.nullish() }).nullish(),
	}),
	'messages.list': z.looseObject({
		data: z.array(messageExpandedReply),
		total: count.nullish(),
		limit: count.nullish(),
		hasMore: flag.nullish(),
		nextCursor: text.nullish(),
	}),
	'messages.create': z.looseObject({
		id: text,
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		createdByActorId: text.nullish(),
		updatedByActorId: text.nullish(),
		createdByActorType: text.nullish(),
		updatedByActorType: text.nullish(),
		purgeAt: text.nullish(),
		deletedById: text.nullish(),
		teamId: text.nullish(),
		text: text.nullish(),
		url: text.nullish(),
		type: text.nullish(),
		subtype: text.nullish(),
		isEdited: flag.nullish(),
		hideLinkPreview: flag.nullish(),
		botName: text.nullish(),
		botAvatar: text.nullish(),
		viaApp: text.nullish(),
		audioDuration: count.nullish(),
		editHistory: z
			.array(
				z.looseObject({
					id: text.nullish(),
					timestamp: text.nullish(),
					actorId: text.nullish(),
					source: text.nullish(),
				}),
			)
			.nullish(),
		authorId: text.nullish(),
		chatId: text.nullish(),
		taskId: text.nullish(),
		documentId: text.nullish(),
		fileId: text.nullish(),
		annotationId: text.nullish(),
		parentMessageId: text.nullish(),
		sharedDocumentId: text.nullish(),
		replyToMessageId: text.nullish(),
		replyTo: z
			.looseObject({
				kind: text.nullish(),
				id: text.nullish(),
				authorId: text.nullish(),
				text: text.nullish(),
				type: text.nullish(),
				attachment: z
					.looseObject({
						id: text.nullish(),
						name: text.nullish(),
						mimeType: text.nullish(),
					})
					.nullish(),
				edited: flag.nullish(),
				deleted: flag.nullish(),
				unavailable: flag.nullish(),
				createdAt: text.nullish(),
			})
			.nullish(),
		sentToChatId: text.nullish(),
		sentToChatAt: text.nullish(),
		sentToChat: flag.nullish(),
		forwardedFrom: z
			.looseObject({
				authorName: text.nullish(),
				chatName: text.nullish(),
				sourceMessageId: text.nullish(),
				sourceChatId: text.nullish(),
			})
			.nullish(),
		mentions: z
			.array(
				z.looseObject({
					glyph: text.nullish(),
					type: text.nullish(),
					id: text.nullish(),
					name: text.nullish(),
				}),
			)
			.nullish(),
		repliesCount: count.nullish(),
		repliers: z.array(text).nullish(),
		created: flag.nullish(),
	}),
	'messages.get': z.looseObject({
		id: text,
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		createdByActorId: text.nullish(),
		updatedByActorId: text.nullish(),
		createdByActorType: text.nullish(),
		updatedByActorType: text.nullish(),
		purgeAt: text.nullish(),
		deletedById: text.nullish(),
		teamId: text.nullish(),
		text: text.nullish(),
		url: text.nullish(),
		type: text.nullish(),
		subtype: text.nullish(),
		isEdited: flag.nullish(),
		hideLinkPreview: flag.nullish(),
		botName: text.nullish(),
		botAvatar: text.nullish(),
		viaApp: text.nullish(),
		audioDuration: count.nullish(),
		editHistory: z
			.array(
				z.looseObject({
					id: text.nullish(),
					timestamp: text.nullish(),
					actorId: text.nullish(),
					source: text.nullish(),
				}),
			)
			.nullish(),
		authorId: text.nullish(),
		chatId: text.nullish(),
		taskId: text.nullish(),
		documentId: text.nullish(),
		fileId: text.nullish(),
		annotationId: text.nullish(),
		parentMessageId: text.nullish(),
		sharedDocumentId: text.nullish(),
		replyToMessageId: text.nullish(),
		replyTo: z
			.looseObject({
				kind: text.nullish(),
				id: text.nullish(),
				authorId: text.nullish(),
				text: text.nullish(),
				type: text.nullish(),
				attachment: z
					.looseObject({
						id: text.nullish(),
						name: text.nullish(),
						mimeType: text.nullish(),
					})
					.nullish(),
				edited: flag.nullish(),
				deleted: flag.nullish(),
				unavailable: flag.nullish(),
				createdAt: text.nullish(),
			})
			.nullish(),
		sentToChatId: text.nullish(),
		sentToChatAt: text.nullish(),
		sentToChat: flag.nullish(),
		forwardedFrom: z
			.looseObject({
				authorName: text.nullish(),
				chatName: text.nullish(),
				sourceMessageId: text.nullish(),
				sourceChatId: text.nullish(),
			})
			.nullish(),
		mentions: z
			.array(
				z.looseObject({
					glyph: text.nullish(),
					type: text.nullish(),
					id: text.nullish(),
					name: text.nullish(),
				}),
			)
			.nullish(),
		repliesCount: count.nullish(),
		repliers: z.array(text).nullish(),
		author: relatedReply.nullish(),
		deletedBy: relatedReply.nullish(),
		createdByActor: relatedReply.nullish(),
		updatedByActor: relatedReply.nullish(),
		chat: relatedReply.nullish(),
		task: relatedReply.nullish(),
		document: relatedReply.nullish(),
		file: relatedReply.nullish(),
		annotation: relatedReply.nullish(),
		parentMessage: relatedReply.nullish(),
		sharedDocument: relatedReply.nullish(),
		tagged: z.array(relatedReply).nullish(),
		seenBy: z.array(relatedReply).nullish(),
		hiddenFor: z.array(relatedReply).nullish(),
		files: z.array(relatedReply).nullish(),
		replies: z.array(relatedReply).nullish(),
	}),
	'messages.update': z.looseObject({
		id: text,
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		createdByActorId: text.nullish(),
		updatedByActorId: text.nullish(),
		createdByActorType: text.nullish(),
		updatedByActorType: text.nullish(),
		purgeAt: text.nullish(),
		deletedById: text.nullish(),
		teamId: text.nullish(),
		text: text.nullish(),
		url: text.nullish(),
		type: text.nullish(),
		subtype: text.nullish(),
		isEdited: flag.nullish(),
		hideLinkPreview: flag.nullish(),
		botName: text.nullish(),
		botAvatar: text.nullish(),
		viaApp: text.nullish(),
		audioDuration: count.nullish(),
		editHistory: z
			.array(
				z.looseObject({
					id: text.nullish(),
					timestamp: text.nullish(),
					actorId: text.nullish(),
					source: text.nullish(),
				}),
			)
			.nullish(),
		authorId: text.nullish(),
		chatId: text.nullish(),
		taskId: text.nullish(),
		documentId: text.nullish(),
		fileId: text.nullish(),
		annotationId: text.nullish(),
		parentMessageId: text.nullish(),
		sharedDocumentId: text.nullish(),
		replyToMessageId: text.nullish(),
		replyTo: z
			.looseObject({
				kind: text.nullish(),
				id: text.nullish(),
				authorId: text.nullish(),
				text: text.nullish(),
				type: text.nullish(),
				attachment: z
					.looseObject({
						id: text.nullish(),
						name: text.nullish(),
						mimeType: text.nullish(),
					})
					.nullish(),
				edited: flag.nullish(),
				deleted: flag.nullish(),
				unavailable: flag.nullish(),
				createdAt: text.nullish(),
			})
			.nullish(),
		sentToChatId: text.nullish(),
		sentToChatAt: text.nullish(),
		sentToChat: flag.nullish(),
		forwardedFrom: z
			.looseObject({
				authorName: text.nullish(),
				chatName: text.nullish(),
				sourceMessageId: text.nullish(),
				sourceChatId: text.nullish(),
			})
			.nullish(),
		mentions: z
			.array(
				z.looseObject({
					glyph: text.nullish(),
					type: text.nullish(),
					id: text.nullish(),
					name: text.nullish(),
				}),
			)
			.nullish(),
		repliesCount: count.nullish(),
		repliers: z.array(text).nullish(),
		author: relatedReply.nullish(),
		deletedBy: relatedReply.nullish(),
		createdByActor: relatedReply.nullish(),
		updatedByActor: relatedReply.nullish(),
		chat: relatedReply.nullish(),
		task: relatedReply.nullish(),
		document: relatedReply.nullish(),
		file: relatedReply.nullish(),
		annotation: relatedReply.nullish(),
		parentMessage: relatedReply.nullish(),
		sharedDocument: relatedReply.nullish(),
		tagged: z.array(relatedReply).nullish(),
		seenBy: z.array(relatedReply).nullish(),
		hiddenFor: z.array(relatedReply).nullish(),
		files: z.array(relatedReply).nullish(),
		replies: z.array(relatedReply).nullish(),
	}),
	'messages.delete': z.null(),
	'messages.search': z.looseObject({
		data: z.array(messageExpandedReply),
		total: count.nullish(),
		limit: count.nullish(),
		hasMore: flag.nullish(),
		nextCursor: text.nullish(),
	}),
	'messages.restore': z.looseObject({
		id: text,
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		createdByActorId: text.nullish(),
		updatedByActorId: text.nullish(),
		createdByActorType: text.nullish(),
		updatedByActorType: text.nullish(),
		purgeAt: text.nullish(),
		deletedById: text.nullish(),
		teamId: text.nullish(),
		text: text.nullish(),
		url: text.nullish(),
		type: text.nullish(),
		subtype: text.nullish(),
		isEdited: flag.nullish(),
		hideLinkPreview: flag.nullish(),
		botName: text.nullish(),
		botAvatar: text.nullish(),
		viaApp: text.nullish(),
		audioDuration: count.nullish(),
		editHistory: z
			.array(
				z.looseObject({
					id: text.nullish(),
					timestamp: text.nullish(),
					actorId: text.nullish(),
					source: text.nullish(),
				}),
			)
			.nullish(),
		authorId: text.nullish(),
		chatId: text.nullish(),
		taskId: text.nullish(),
		documentId: text.nullish(),
		fileId: text.nullish(),
		annotationId: text.nullish(),
		parentMessageId: text.nullish(),
		sharedDocumentId: text.nullish(),
		replyToMessageId: text.nullish(),
		replyTo: z
			.looseObject({
				kind: text.nullish(),
				id: text.nullish(),
				authorId: text.nullish(),
				text: text.nullish(),
				type: text.nullish(),
				attachment: z
					.looseObject({
						id: text.nullish(),
						name: text.nullish(),
						mimeType: text.nullish(),
					})
					.nullish(),
				edited: flag.nullish(),
				deleted: flag.nullish(),
				unavailable: flag.nullish(),
				createdAt: text.nullish(),
			})
			.nullish(),
		sentToChatId: text.nullish(),
		sentToChatAt: text.nullish(),
		sentToChat: flag.nullish(),
		forwardedFrom: z
			.looseObject({
				authorName: text.nullish(),
				chatName: text.nullish(),
				sourceMessageId: text.nullish(),
				sourceChatId: text.nullish(),
			})
			.nullish(),
		mentions: z
			.array(
				z.looseObject({
					glyph: text.nullish(),
					type: text.nullish(),
					id: text.nullish(),
					name: text.nullish(),
				}),
			)
			.nullish(),
		repliesCount: count.nullish(),
		repliers: z.array(text).nullish(),
	}),
	'notifications.list': z.looseObject({
		data: z.array(notificationReply),
		total: count.nullish(),
		limit: count.nullish(),
		hasMore: flag.nullish(),
		nextCursor: text.nullish(),
	}),
	'notifications.get': z.looseObject({
		id: text,
		type: text.nullish(),
		action: text.nullish(),
		title: text.nullish(),
		message: text.nullish(),
		url: text.nullish(),
		isRead: flag.nullish(),
		createdAt: text.nullish(),
		projectId: text.nullish(),
		triggeredById: text.nullish(),
		associationType: text.nullish(),
		associationId: text.nullish(),
		agentId: text.nullish(),
	}),
	'notifications.countUnread': z.looseObject({ count: count }),
	'notifications.markRead': z.looseObject({
		idempotentReplay: flag.nullish(),
		count: count.nullish(),
		ids: z.array(text).nullish(),
	}),
	'portfolios.list': z.looseObject({
		data: z.array(portfolioExpandedReply),
		total: count.nullish(),
		limit: count.nullish(),
		hasMore: flag.nullish(),
		nextCursor: text.nullish(),
	}),
	'portfolios.create': z.looseObject({
		id: text,
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		createdByActorId: text.nullish(),
		updatedByActorId: text.nullish(),
		createdByActorType: text.nullish(),
		updatedByActorType: text.nullish(),
		purgeAt: text.nullish(),
		deletedById: text.nullish(),
		name: text.nullish(),
		icon: text.nullish(),
		initials: text.nullish(),
		color: text.nullish(),
		secondaryColor: text.nullish(),
		isGeneral: flag.nullish(),
		order: count.nullish(),
		ownerId: text.nullish(),
		description: text.nullish(),
		owner: relatedReply.nullish(),
		createdByActor: relatedReply.nullish(),
		updatedByActor: relatedReply.nullish(),
		deletedBy: relatedReply.nullish(),
		members: z.array(relatedReply).nullish(),
	}),
	'portfolios.get': z.looseObject({
		id: text,
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		createdByActorId: text.nullish(),
		updatedByActorId: text.nullish(),
		createdByActorType: text.nullish(),
		updatedByActorType: text.nullish(),
		purgeAt: text.nullish(),
		deletedById: text.nullish(),
		name: text.nullish(),
		icon: text.nullish(),
		initials: text.nullish(),
		color: text.nullish(),
		secondaryColor: text.nullish(),
		isGeneral: flag.nullish(),
		order: count.nullish(),
		ownerId: text.nullish(),
		description: text.nullish(),
		owner: relatedReply.nullish(),
		createdByActor: relatedReply.nullish(),
		updatedByActor: relatedReply.nullish(),
		deletedBy: relatedReply.nullish(),
		members: z.array(relatedReply).nullish(),
	}),
	'portfolios.update': z.looseObject({
		id: text,
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		createdByActorId: text.nullish(),
		updatedByActorId: text.nullish(),
		createdByActorType: text.nullish(),
		updatedByActorType: text.nullish(),
		purgeAt: text.nullish(),
		deletedById: text.nullish(),
		name: text.nullish(),
		icon: text.nullish(),
		initials: text.nullish(),
		color: text.nullish(),
		secondaryColor: text.nullish(),
		isGeneral: flag.nullish(),
		order: count.nullish(),
		ownerId: text.nullish(),
		description: text.nullish(),
		owner: relatedReply.nullish(),
		createdByActor: relatedReply.nullish(),
		updatedByActor: relatedReply.nullish(),
		deletedBy: relatedReply.nullish(),
		members: z.array(relatedReply).nullish(),
	}),
	'portfolios.setOwner': z.looseObject({
		id: text,
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		createdByActorId: text.nullish(),
		updatedByActorId: text.nullish(),
		createdByActorType: text.nullish(),
		updatedByActorType: text.nullish(),
		purgeAt: text.nullish(),
		deletedById: text.nullish(),
		name: text.nullish(),
		icon: text.nullish(),
		initials: text.nullish(),
		color: text.nullish(),
		secondaryColor: text.nullish(),
		isGeneral: flag.nullish(),
		order: count.nullish(),
		ownerId: text.nullish(),
		description: text.nullish(),
		owner: relatedReply.nullish(),
		createdByActor: relatedReply.nullish(),
		updatedByActor: relatedReply.nullish(),
		deletedBy: relatedReply.nullish(),
		members: z.array(relatedReply).nullish(),
	}),
	'portfolios.delete': z.null(),
	'portfolios.search': z.looseObject({
		data: z.array(portfolioExpandedReply),
		total: count.nullish(),
		limit: count.nullish(),
		hasMore: flag.nullish(),
		nextCursor: text.nullish(),
	}),
	'portfolios.addMembers': z.looseObject({
		data: z.array(memberReply),
		affectedIds: z.array(text).nullish(),
		missingIds: z.array(text).nullish(),
	}),
	'portfolios.removeMembers': z.looseObject({
		data: z.array(memberReply),
		affectedIds: z.array(text).nullish(),
	}),
	'portfolios.restore': z.looseObject({
		id: text,
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		createdByActorId: text.nullish(),
		updatedByActorId: text.nullish(),
		createdByActorType: text.nullish(),
		updatedByActorType: text.nullish(),
		purgeAt: text.nullish(),
		deletedById: text.nullish(),
		name: text.nullish(),
		icon: text.nullish(),
		initials: text.nullish(),
		color: text.nullish(),
		secondaryColor: text.nullish(),
		isGeneral: flag.nullish(),
		order: count.nullish(),
		ownerId: text.nullish(),
		description: text.nullish(),
	}),
	'projects.list': z.looseObject({
		data: z.array(projectExpandedReply),
		total: count.nullish(),
		limit: count.nullish(),
		hasMore: flag.nullish(),
		nextCursor: text.nullish(),
	}),
	'projects.create': z.looseObject({
		id: text,
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		createdByActorId: text.nullish(),
		updatedByActorId: text.nullish(),
		createdByActorType: text.nullish(),
		updatedByActorType: text.nullish(),
		purgeAt: text.nullish(),
		deletedById: text.nullish(),
		archived: flag.nullish(),
		niceId: text.nullish(),
		name: text.nullish(),
		description: text.nullish(),
		icon: text.nullish(),
		initials: text.nullish(),
		color: text.nullish(),
		secondaryColor: text.nullish(),
		portfolioId: text.nullish(),
		url: text.nullish(),
		accessType: text.nullish(),
		modules: z.array(text).nullish(),
		defaultTasksView: text.nullish(),
		hiddenListColumns: z.array(text).nullish(),
		listColumnsOrder: z.array(text).nullish(),
		customFieldsOrder: z.array(text).nullish(),
		taskCustomFieldsOrder: z.array(text).nullish(),
		listCustomFieldsOrder: z.array(text).nullish(),
		autoMilestones: flag.nullish(),
		estimationUnit: text.nullish(),
		branchTemplate: text.nullish(),
		hideUsersFromGuests: flag.nullish(),
		subtaskStatusEnabled: flag.nullish(),
		queryAllFiles: flag.nullish(),
		projectFolderId: text.nullish(),
		ownerId: text.nullish(),
		discussionChatId: text.nullish(),
		defaultStatusId: text.nullish(),
		createdByActor: relatedReply.nullish(),
		updatedByActor: relatedReply.nullish(),
		deletedBy: relatedReply.nullish(),
		members: z.array(relatedReply).nullish(),
		portfolio: relatedReply.nullish(),
		discussionChat: z.array(relatedReply).nullish(),
		customFields: z.array(relatedReply).nullish(),
	}),
	'projects.get': z.looseObject({
		id: text,
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		createdByActorId: text.nullish(),
		updatedByActorId: text.nullish(),
		createdByActorType: text.nullish(),
		updatedByActorType: text.nullish(),
		purgeAt: text.nullish(),
		deletedById: text.nullish(),
		archived: flag.nullish(),
		niceId: text.nullish(),
		name: text.nullish(),
		description: text.nullish(),
		icon: text.nullish(),
		initials: text.nullish(),
		color: text.nullish(),
		secondaryColor: text.nullish(),
		portfolioId: text.nullish(),
		url: text.nullish(),
		accessType: text.nullish(),
		modules: z.array(text).nullish(),
		defaultTasksView: text.nullish(),
		hiddenListColumns: z.array(text).nullish(),
		listColumnsOrder: z.array(text).nullish(),
		customFieldsOrder: z.array(text).nullish(),
		taskCustomFieldsOrder: z.array(text).nullish(),
		listCustomFieldsOrder: z.array(text).nullish(),
		autoMilestones: flag.nullish(),
		estimationUnit: text.nullish(),
		branchTemplate: text.nullish(),
		hideUsersFromGuests: flag.nullish(),
		subtaskStatusEnabled: flag.nullish(),
		queryAllFiles: flag.nullish(),
		projectFolderId: text.nullish(),
		ownerId: text.nullish(),
		discussionChatId: text.nullish(),
		defaultStatusId: text.nullish(),
		createdByActor: relatedReply.nullish(),
		updatedByActor: relatedReply.nullish(),
		deletedBy: relatedReply.nullish(),
		members: z.array(relatedReply).nullish(),
		portfolio: relatedReply.nullish(),
		discussionChat: z.array(relatedReply).nullish(),
		customFields: z.array(relatedReply).nullish(),
	}),
	'projects.update': z.looseObject({
		id: text,
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		createdByActorId: text.nullish(),
		updatedByActorId: text.nullish(),
		createdByActorType: text.nullish(),
		updatedByActorType: text.nullish(),
		purgeAt: text.nullish(),
		deletedById: text.nullish(),
		archived: flag.nullish(),
		niceId: text.nullish(),
		name: text.nullish(),
		description: text.nullish(),
		icon: text.nullish(),
		initials: text.nullish(),
		color: text.nullish(),
		secondaryColor: text.nullish(),
		portfolioId: text.nullish(),
		url: text.nullish(),
		accessType: text.nullish(),
		modules: z.array(text).nullish(),
		defaultTasksView: text.nullish(),
		hiddenListColumns: z.array(text).nullish(),
		listColumnsOrder: z.array(text).nullish(),
		customFieldsOrder: z.array(text).nullish(),
		taskCustomFieldsOrder: z.array(text).nullish(),
		listCustomFieldsOrder: z.array(text).nullish(),
		autoMilestones: flag.nullish(),
		estimationUnit: text.nullish(),
		branchTemplate: text.nullish(),
		hideUsersFromGuests: flag.nullish(),
		subtaskStatusEnabled: flag.nullish(),
		queryAllFiles: flag.nullish(),
		projectFolderId: text.nullish(),
		ownerId: text.nullish(),
		discussionChatId: text.nullish(),
		defaultStatusId: text.nullish(),
		createdByActor: relatedReply.nullish(),
		updatedByActor: relatedReply.nullish(),
		deletedBy: relatedReply.nullish(),
		members: z.array(relatedReply).nullish(),
		portfolio: relatedReply.nullish(),
		discussionChat: z.array(relatedReply).nullish(),
		customFields: z.array(relatedReply).nullish(),
	}),
	'projects.setAccess': z.looseObject({
		id: text,
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		createdByActorId: text.nullish(),
		updatedByActorId: text.nullish(),
		createdByActorType: text.nullish(),
		updatedByActorType: text.nullish(),
		purgeAt: text.nullish(),
		deletedById: text.nullish(),
		archived: flag.nullish(),
		niceId: text.nullish(),
		name: text.nullish(),
		description: text.nullish(),
		icon: text.nullish(),
		initials: text.nullish(),
		color: text.nullish(),
		secondaryColor: text.nullish(),
		portfolioId: text.nullish(),
		url: text.nullish(),
		accessType: text.nullish(),
		modules: z.array(text).nullish(),
		defaultTasksView: text.nullish(),
		hiddenListColumns: z.array(text).nullish(),
		listColumnsOrder: z.array(text).nullish(),
		customFieldsOrder: z.array(text).nullish(),
		taskCustomFieldsOrder: z.array(text).nullish(),
		listCustomFieldsOrder: z.array(text).nullish(),
		autoMilestones: flag.nullish(),
		estimationUnit: text.nullish(),
		branchTemplate: text.nullish(),
		hideUsersFromGuests: flag.nullish(),
		subtaskStatusEnabled: flag.nullish(),
		queryAllFiles: flag.nullish(),
		projectFolderId: text.nullish(),
		ownerId: text.nullish(),
		discussionChatId: text.nullish(),
		defaultStatusId: text.nullish(),
		createdByActor: relatedReply.nullish(),
		updatedByActor: relatedReply.nullish(),
		deletedBy: relatedReply.nullish(),
		members: z.array(relatedReply).nullish(),
		portfolio: relatedReply.nullish(),
		discussionChat: z.array(relatedReply).nullish(),
		customFields: z.array(relatedReply).nullish(),
	}),
	'projects.delete': z.null(),
	'projects.search': z.looseObject({
		data: z.array(projectExpandedReply),
		total: count.nullish(),
		limit: count.nullish(),
		hasMore: flag.nullish(),
		nextCursor: text.nullish(),
	}),
	'projects.transfer': z.looseObject({ id: text, message: text.nullish() }),
	'projects.addMember': z.looseObject({ id: text, message: text.nullish() }),
	'projects.removeMember': z.looseObject({ message: text }),
	'projects.listTemplates': z.looseObject({
		data: z.array(z.looseObject({ id: text.nullish(), name: text.nullish() })),
		limit: count.nullish(),
		hasMore: flag.nullish(),
		nextCursor: text.nullish(),
	}),
	'projects.createFromTemplate': z.looseObject({
		id: text,
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		createdByActorId: text.nullish(),
		updatedByActorId: text.nullish(),
		createdByActorType: text.nullish(),
		updatedByActorType: text.nullish(),
		purgeAt: text.nullish(),
		deletedById: text.nullish(),
		archived: flag.nullish(),
		niceId: text.nullish(),
		name: text.nullish(),
		description: text.nullish(),
		icon: text.nullish(),
		initials: text.nullish(),
		color: text.nullish(),
		secondaryColor: text.nullish(),
		portfolioId: text.nullish(),
		url: text.nullish(),
		accessType: text.nullish(),
		modules: z.array(text).nullish(),
		defaultTasksView: text.nullish(),
		disabledWidgets: z.array(z.union([count, text])).nullish(),
		hiddenTaskboardFields: z.array(z.union([count, text])).nullish(),
		hiddenListColumns: z.array(text).nullish(),
		listColumnsOrder: z.array(text).nullish(),
		listsRollup: map.nullish(),
		integrations: z.array(open).nullish(),
		customFieldsOrder: z.array(text).nullish(),
		taskCustomFieldsOrder: z.array(text).nullish(),
		listCustomFieldsOrder: z.array(text).nullish(),
		demo: flag.nullish(),
		autoMilestones: flag.nullish(),
		estimationUnit: text.nullish(),
		branchTemplate: text.nullish(),
		hideUsersFromGuests: flag.nullish(),
		subtaskStatusEnabled: flag.nullish(),
		queryAllFiles: flag.nullish(),
		order: count.nullish(),
		docRootFolderId: text.nullish(),
		fileRootFolderId: text.nullish(),
		projectFolderId: text.nullish(),
		ownerId: text.nullish(),
		discussionChatId: text.nullish(),
		defaultStatusId: text.nullish(),
	}),
	'projects.restore': z.looseObject({
		id: text,
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		createdByActorId: text.nullish(),
		updatedByActorId: text.nullish(),
		createdByActorType: text.nullish(),
		updatedByActorType: text.nullish(),
		purgeAt: text.nullish(),
		deletedById: text.nullish(),
		archived: flag.nullish(),
		niceId: text.nullish(),
		name: text.nullish(),
		description: text.nullish(),
		icon: text.nullish(),
		initials: text.nullish(),
		color: text.nullish(),
		secondaryColor: text.nullish(),
		portfolioId: text.nullish(),
		url: text.nullish(),
		accessType: text.nullish(),
		modules: z.array(text).nullish(),
		defaultTasksView: text.nullish(),
		hiddenListColumns: z.array(text).nullish(),
		listColumnsOrder: z.array(text).nullish(),
		customFieldsOrder: z.array(text).nullish(),
		taskCustomFieldsOrder: z.array(text).nullish(),
		listCustomFieldsOrder: z.array(text).nullish(),
		autoMilestones: flag.nullish(),
		estimationUnit: text.nullish(),
		branchTemplate: text.nullish(),
		hideUsersFromGuests: flag.nullish(),
		subtaskStatusEnabled: flag.nullish(),
		queryAllFiles: flag.nullish(),
		projectFolderId: text.nullish(),
		ownerId: text.nullish(),
		discussionChatId: text.nullish(),
		defaultStatusId: text.nullish(),
	}),
	'projectActivities.list': z.looseObject({
		data: z.array(projectActivityExpandedReply),
		total: count.nullish(),
		limit: count.nullish(),
		hasMore: flag.nullish(),
		nextCursor: text.nullish(),
	}),
	'projectActivities.get': z.looseObject({
		id: text,
		createdAt: text.nullish(),
		projectId: text.nullish(),
		type: text.nullish(),
		taskId: text.nullish(),
		listId: text.nullish(),
		documentId: text.nullish(),
		fileId: text.nullish(),
		memberId: text.nullish(),
		triggeredById: text.nullish(),
		project: relatedReply.nullish(),
		task: relatedReply.nullish(),
		list: relatedReply.nullish(),
		document: relatedReply.nullish(),
		file: relatedReply.nullish(),
		triggeredBy: relatedReply.nullish(),
	}),
	'projectFolders.list': z.looseObject({
		data: z.array(projectFolderExpandedReply),
		total: count.nullish(),
		limit: count.nullish(),
		hasMore: flag.nullish(),
		nextCursor: text.nullish(),
	}),
	'projectFolders.create': z.looseObject({
		id: text,
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		createdByActorId: text.nullish(),
		updatedByActorId: text.nullish(),
		createdByActorType: text.nullish(),
		updatedByActorType: text.nullish(),
		name: text.nullish(),
		order: count.nullish(),
		portfolioId: text.nullish(),
		portfolio: relatedReply.nullish(),
		projects: z.array(relatedReply).nullish(),
		createdByActor: relatedReply.nullish(),
		updatedByActor: relatedReply.nullish(),
	}),
	'projectFolders.get': z.looseObject({
		id: text,
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		createdByActorId: text.nullish(),
		updatedByActorId: text.nullish(),
		createdByActorType: text.nullish(),
		updatedByActorType: text.nullish(),
		name: text.nullish(),
		order: count.nullish(),
		portfolioId: text.nullish(),
		portfolio: relatedReply.nullish(),
		projects: z.array(relatedReply).nullish(),
		createdByActor: relatedReply.nullish(),
		updatedByActor: relatedReply.nullish(),
	}),
	'projectFolders.update': z.looseObject({
		id: text,
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		createdByActorId: text.nullish(),
		updatedByActorId: text.nullish(),
		createdByActorType: text.nullish(),
		updatedByActorType: text.nullish(),
		name: text.nullish(),
		order: count.nullish(),
		portfolioId: text.nullish(),
		portfolio: relatedReply.nullish(),
		projects: z.array(relatedReply).nullish(),
		createdByActor: relatedReply.nullish(),
		updatedByActor: relatedReply.nullish(),
	}),
	'projectFolders.delete': z.null(),
	'recurringRules.list': z.looseObject({
		data: z.array(recurringRuleExpandedReply),
		total: count.nullish(),
		limit: count.nullish(),
		hasMore: flag.nullish(),
		nextCursor: text.nullish(),
	}),
	'recurringRules.create': z.looseObject({
		id: text,
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		createdByActorId: text.nullish(),
		updatedByActorId: text.nullish(),
		createdByActorType: text.nullish(),
		updatedByActorType: text.nullish(),
		type: text.nullish(),
		cron: text.nullish(),
		schedule: z.union([map, z.array(open), text]).nullish(),
		cloneFields: z.union([z.array(text), z.array(open), map, text]).nullish(),
		dateOffsets: z
			.union([
				z.array(
					z.looseObject({ type: text.nullish(), offset: count.nullish() }),
				),
				z.array(open),
				map,
				text,
			])
			.nullish(),
		end: text.nullish(),
		weekParity: text.nullish(),
		recurOnDateOnly: flag.nullish(),
		triggerStatusId: text.nullish(),
		onComplete: flag.nullish(),
		sourceTaskId: text.nullish(),
		nextRecurrenceAt: text.nullish(),
		targetStatusId: text.nullish(),
		tzIana: text.nullish(),
		tzOffset: count.nullish(),
		sourceTask: relatedReply.nullish(),
		targetStatus: relatedReply.nullish(),
		createdByActor: relatedReply.nullish(),
		updatedByActor: relatedReply.nullish(),
	}),
	'recurringRules.get': z.looseObject({
		id: text,
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		createdByActorId: text.nullish(),
		updatedByActorId: text.nullish(),
		createdByActorType: text.nullish(),
		updatedByActorType: text.nullish(),
		type: text.nullish(),
		cron: text.nullish(),
		schedule: z.union([map, z.array(open), text]).nullish(),
		cloneFields: z.union([z.array(text), z.array(open), map, text]).nullish(),
		dateOffsets: z
			.union([
				z.array(
					z.looseObject({ type: text.nullish(), offset: count.nullish() }),
				),
				z.array(open),
				map,
				text,
			])
			.nullish(),
		end: text.nullish(),
		weekParity: text.nullish(),
		recurOnDateOnly: flag.nullish(),
		triggerStatusId: text.nullish(),
		onComplete: flag.nullish(),
		sourceTaskId: text.nullish(),
		nextRecurrenceAt: text.nullish(),
		targetStatusId: text.nullish(),
		tzIana: text.nullish(),
		tzOffset: count.nullish(),
		sourceTask: relatedReply.nullish(),
		targetStatus: relatedReply.nullish(),
		createdByActor: relatedReply.nullish(),
		updatedByActor: relatedReply.nullish(),
	}),
	'recurringRules.update': z.looseObject({
		id: text,
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		createdByActorId: text.nullish(),
		updatedByActorId: text.nullish(),
		createdByActorType: text.nullish(),
		updatedByActorType: text.nullish(),
		type: text.nullish(),
		cron: text.nullish(),
		schedule: z.union([map, z.array(open), text]).nullish(),
		cloneFields: z.union([z.array(text), z.array(open), map, text]).nullish(),
		dateOffsets: z
			.union([
				z.array(
					z.looseObject({ type: text.nullish(), offset: count.nullish() }),
				),
				z.array(open),
				map,
				text,
			])
			.nullish(),
		end: text.nullish(),
		weekParity: text.nullish(),
		recurOnDateOnly: flag.nullish(),
		triggerStatusId: text.nullish(),
		onComplete: flag.nullish(),
		sourceTaskId: text.nullish(),
		nextRecurrenceAt: text.nullish(),
		targetStatusId: text.nullish(),
		tzIana: text.nullish(),
		tzOffset: count.nullish(),
		sourceTask: relatedReply.nullish(),
		targetStatus: relatedReply.nullish(),
		createdByActor: relatedReply.nullish(),
		updatedByActor: relatedReply.nullish(),
	}),
	'recurringRules.delete': z.null(),
	'reminders.list': z.looseObject({
		data: z.array(reminderExpandedReply),
		total: count.nullish(),
		limit: count.nullish(),
		hasMore: flag.nullish(),
		nextCursor: text.nullish(),
	}),
	'reminders.create': z.looseObject({
		id: text,
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		createdByActorId: text.nullish(),
		updatedByActorId: text.nullish(),
		createdByActorType: text.nullish(),
		updatedByActorType: text.nullish(),
		date: text.nullish(),
		type: text.nullish(),
		taskId: text.nullish(),
		createdById: text.nullish(),
		task: relatedReply.nullish(),
		createdByActor: relatedReply.nullish(),
		updatedByActor: relatedReply.nullish(),
	}),
	'reminders.get': z.looseObject({
		id: text,
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		createdByActorId: text.nullish(),
		updatedByActorId: text.nullish(),
		createdByActorType: text.nullish(),
		updatedByActorType: text.nullish(),
		date: text.nullish(),
		type: text.nullish(),
		taskId: text.nullish(),
		createdById: text.nullish(),
		task: relatedReply.nullish(),
		createdByActor: relatedReply.nullish(),
		updatedByActor: relatedReply.nullish(),
	}),
	'reminders.update': z.looseObject({
		id: text,
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		createdByActorId: text.nullish(),
		updatedByActorId: text.nullish(),
		createdByActorType: text.nullish(),
		updatedByActorType: text.nullish(),
		date: text.nullish(),
		type: text.nullish(),
		taskId: text.nullish(),
		createdById: text.nullish(),
		task: relatedReply.nullish(),
		createdByActor: relatedReply.nullish(),
		updatedByActor: relatedReply.nullish(),
	}),
	'reminders.delete': z.null(),
	'roles.list': z.looseObject({
		data: z.array(roleExpandedReply),
		total: count.nullish(),
		limit: count.nullish(),
		hasMore: flag.nullish(),
		nextCursor: text.nullish(),
	}),
	'roles.create': z.looseObject({
		id: text,
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		createdByActorId: text.nullish(),
		updatedByActorId: text.nullish(),
		createdByActorType: text.nullish(),
		updatedByActorType: text.nullish(),
		name: text.nullish(),
		editable: flag.nullish(),
		permissions: z.array(text).nullish(),
		initialScreen: text.nullish(),
		seePeopleFromOtherProjects: flag.nullish(),
		createdByActor: relatedReply.nullish(),
	}),
	'roles.get': z.looseObject({
		id: text,
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		createdByActorId: text.nullish(),
		updatedByActorId: text.nullish(),
		createdByActorType: text.nullish(),
		updatedByActorType: text.nullish(),
		name: text.nullish(),
		editable: flag.nullish(),
		permissions: z.array(text).nullish(),
		initialScreen: text.nullish(),
		seePeopleFromOtherProjects: flag.nullish(),
		createdByActor: relatedReply.nullish(),
	}),
	'roles.update': z.looseObject({
		id: text,
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		createdByActorId: text.nullish(),
		updatedByActorId: text.nullish(),
		createdByActorType: text.nullish(),
		updatedByActorType: text.nullish(),
		name: text.nullish(),
		editable: flag.nullish(),
		permissions: z.array(text).nullish(),
		initialScreen: text.nullish(),
		seePeopleFromOtherProjects: flag.nullish(),
		createdByActor: relatedReply.nullish(),
	}),
	'roles.delete': z.null(),
	'roles.search': z.looseObject({
		data: z.array(roleExpandedReply),
		total: count.nullish(),
		limit: count.nullish(),
		hasMore: flag.nullish(),
		nextCursor: text.nullish(),
	}),
	'statuses.list': z.looseObject({
		data: z.array(statusExpandedReply),
		total: count.nullish(),
		limit: count.nullish(),
		hasMore: flag.nullish(),
		nextCursor: text.nullish(),
	}),
	'statuses.create': z.looseObject({
		id: text,
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		createdByActorId: text.nullish(),
		updatedByActorId: text.nullish(),
		createdByActorType: text.nullish(),
		updatedByActorType: text.nullish(),
		name: text.nullish(),
		color: text.nullish(),
		order: count.nullish(),
		archived: flag.nullish(),
		requiresApproval: flag.nullish(),
		enterableFromIds: z.array(text).nullish(),
		description: text.nullish(),
		projectId: text.nullish(),
		listId: text.nullish(),
		createdByActor: relatedReply.nullish(),
		project: relatedReply.nullish(),
		assignees: z.array(relatedReply).nullish(),
		hiddenFor: z.array(relatedReply).nullish(),
		list: relatedReply.nullish(),
		tasks: z.array(relatedReply).nullish(),
		recurringRules: z.array(relatedReply).nullish(),
	}),
	'statuses.get': z.looseObject({
		id: text,
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		createdByActorId: text.nullish(),
		updatedByActorId: text.nullish(),
		createdByActorType: text.nullish(),
		updatedByActorType: text.nullish(),
		name: text.nullish(),
		color: text.nullish(),
		order: count.nullish(),
		archived: flag.nullish(),
		requiresApproval: flag.nullish(),
		enterableFromIds: z.array(text).nullish(),
		description: text.nullish(),
		projectId: text.nullish(),
		listId: text.nullish(),
		createdByActor: relatedReply.nullish(),
		project: relatedReply.nullish(),
		assignees: z.array(relatedReply).nullish(),
		hiddenFor: z.array(relatedReply).nullish(),
		list: relatedReply.nullish(),
		tasks: z.array(relatedReply).nullish(),
		recurringRules: z.array(relatedReply).nullish(),
	}),
	'statuses.update': z.looseObject({
		id: text,
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		createdByActorId: text.nullish(),
		updatedByActorId: text.nullish(),
		createdByActorType: text.nullish(),
		updatedByActorType: text.nullish(),
		name: text.nullish(),
		color: text.nullish(),
		order: count.nullish(),
		archived: flag.nullish(),
		requiresApproval: flag.nullish(),
		enterableFromIds: z.array(text).nullish(),
		description: text.nullish(),
		projectId: text.nullish(),
		listId: text.nullish(),
		createdByActor: relatedReply.nullish(),
		project: relatedReply.nullish(),
		assignees: z.array(relatedReply).nullish(),
		hiddenFor: z.array(relatedReply).nullish(),
		list: relatedReply.nullish(),
		tasks: z.array(relatedReply).nullish(),
		recurringRules: z.array(relatedReply).nullish(),
	}),
	'statuses.setRules': z.looseObject({
		id: text,
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		createdByActorId: text.nullish(),
		updatedByActorId: text.nullish(),
		createdByActorType: text.nullish(),
		updatedByActorType: text.nullish(),
		name: text.nullish(),
		color: text.nullish(),
		order: count.nullish(),
		archived: flag.nullish(),
		requiresApproval: flag.nullish(),
		enterableFromIds: z.array(text).nullish(),
		description: text.nullish(),
		projectId: text.nullish(),
		listId: text.nullish(),
		createdByActor: relatedReply.nullish(),
		project: relatedReply.nullish(),
		assignees: z.array(relatedReply).nullish(),
		hiddenFor: z.array(relatedReply).nullish(),
		list: relatedReply.nullish(),
		tasks: z.array(relatedReply).nullish(),
		recurringRules: z.array(relatedReply).nullish(),
	}),
	'statuses.delete': z.null(),
	'statuses.search': z.looseObject({
		data: z.array(statusExpandedReply),
		total: count.nullish(),
		limit: count.nullish(),
		hasMore: flag.nullish(),
		nextCursor: text.nullish(),
	}),
	'statuses.addApprovers': z.looseObject({
		data: z.array(memberReply),
		affectedIds: z.array(text).nullish(),
		missingIds: z.array(text).nullish(),
	}),
	'statuses.removeApprovers': z.looseObject({
		data: z.array(memberReply),
		affectedIds: z.array(text).nullish(),
	}),
	'statuses.hideFromRoles': z.looseObject({
		data: z.array(roleReply),
		affectedIds: z.array(text).nullish(),
		missingIds: z.array(text).nullish(),
	}),
	'statuses.showToRoles': z.looseObject({
		data: z.array(roleReply),
		affectedIds: z.array(text).nullish(),
	}),
	'tasks.list': z.looseObject({
		data: z.array(taskExpandedReply),
		total: count.nullish(),
		limit: count.nullish(),
		hasMore: flag.nullish(),
		nextCursor: text.nullish(),
	}),
	'tasks.create': z.looseObject({
		id: text,
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		createdByActorId: text.nullish(),
		updatedByActorId: text.nullish(),
		createdByActorType: text.nullish(),
		updatedByActorType: text.nullish(),
		archived: flag.nullish(),
		archivedAt: text.nullish(),
		archivedById: text.nullish(),
		niceId: text.nullish(),
		name: text.nullish(),
		description: text.nullish(),
		completed: flag.nullish(),
		projectId: text.nullish(),
		listId: text.nullish(),
		statusId: text.nullish(),
		parentTaskId: text.nullish(),
		dependencyId: text.nullish(),
		recurringRuleId: text.nullish(),
		startAt: text.nullish(),
		dueAt: text.nullish(),
		completedAt: text.nullish(),
		remindAt: text.nullish(),
		storyPoints: count.nullish(),
		estimate: count.nullish(),
		order: count.nullish(),
		orderList: count.nullish(),
		banner: text.nullish(),
		embedUrl: text.nullish(),
		clientVisible: flag.nullish(),
		url: text.nullish(),
		identifier: text.nullish(),
		devLinks: z
			.looseObject({
				pullRequests: z
					.array(
						z.looseObject({
							url: text.nullish(),
							title: text.nullish(),
							number: count.nullish(),
							state: text.nullish(),
						}),
					)
					.nullish(),
				branches: z
					.array(z.looseObject({ name: text.nullish(), url: text.nullish() }))
					.nullish(),
				commits: z
					.array(
						z.looseObject({
							sha: text.nullish(),
							url: text.nullish(),
							message: text.nullish(),
						}),
					)
					.nullish(),
			})
			.nullish(),
		approval: z
			.looseObject({
				state: text.nullish(),
				statusId: text.nullish(),
				requestId: text.nullish(),
			})
			.nullish(),
		sentByClient: text.nullish(),
		createdById: text.nullish(),
		completedById: text.nullish(),
		project: relatedReply.nullish(),
		status: relatedReply.nullish(),
		list: relatedReply.nullish(),
		parentTask: relatedReply.nullish(),
		dependency: relatedReply.nullish(),
		recurringRule: relatedReply.nullish(),
		createdBy: relatedReply.nullish(),
		archivedBy: relatedReply.nullish(),
		completedBy: relatedReply.nullish(),
		createdByActor: relatedReply.nullish(),
		updatedByActor: relatedReply.nullish(),
		assignees: z.array(relatedReply).nullish(),
		labels: z.array(relatedReply).nullish(),
		subscribers: z.array(relatedReply).nullish(),
		hiddenFor: z.array(relatedReply).nullish(),
		connectedTasks: z.array(relatedReply).nullish(),
		subtasks: z.array(relatedReply).nullish(),
		messages: z.array(relatedReply).nullish(),
		checklists: z.array(relatedReply).nullish(),
		files: z.array(relatedReply).nullish(),
		customFields: z.array(relatedReply).nullish(),
	}),
	'tasks.get': z.looseObject({
		id: text,
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		createdByActorId: text.nullish(),
		updatedByActorId: text.nullish(),
		createdByActorType: text.nullish(),
		updatedByActorType: text.nullish(),
		archived: flag.nullish(),
		archivedAt: text.nullish(),
		archivedById: text.nullish(),
		niceId: text.nullish(),
		name: text.nullish(),
		description: text.nullish(),
		completed: flag.nullish(),
		projectId: text.nullish(),
		listId: text.nullish(),
		statusId: text.nullish(),
		parentTaskId: text.nullish(),
		dependencyId: text.nullish(),
		recurringRuleId: text.nullish(),
		startAt: text.nullish(),
		dueAt: text.nullish(),
		completedAt: text.nullish(),
		remindAt: text.nullish(),
		storyPoints: count.nullish(),
		estimate: count.nullish(),
		order: count.nullish(),
		orderList: count.nullish(),
		banner: text.nullish(),
		embedUrl: text.nullish(),
		clientVisible: flag.nullish(),
		url: text.nullish(),
		identifier: text.nullish(),
		devLinks: z
			.looseObject({
				pullRequests: z
					.array(
						z.looseObject({
							url: text.nullish(),
							title: text.nullish(),
							number: count.nullish(),
							state: text.nullish(),
						}),
					)
					.nullish(),
				branches: z
					.array(z.looseObject({ name: text.nullish(), url: text.nullish() }))
					.nullish(),
				commits: z
					.array(
						z.looseObject({
							sha: text.nullish(),
							url: text.nullish(),
							message: text.nullish(),
						}),
					)
					.nullish(),
			})
			.nullish(),
		approval: z
			.looseObject({
				state: text.nullish(),
				statusId: text.nullish(),
				requestId: text.nullish(),
			})
			.nullish(),
		sentByClient: text.nullish(),
		createdById: text.nullish(),
		completedById: text.nullish(),
		project: relatedReply.nullish(),
		status: relatedReply.nullish(),
		list: relatedReply.nullish(),
		parentTask: relatedReply.nullish(),
		dependency: relatedReply.nullish(),
		recurringRule: relatedReply.nullish(),
		createdBy: relatedReply.nullish(),
		archivedBy: relatedReply.nullish(),
		completedBy: relatedReply.nullish(),
		createdByActor: relatedReply.nullish(),
		updatedByActor: relatedReply.nullish(),
		assignees: z.array(relatedReply).nullish(),
		labels: z.array(relatedReply).nullish(),
		subscribers: z.array(relatedReply).nullish(),
		hiddenFor: z.array(relatedReply).nullish(),
		connectedTasks: z.array(relatedReply).nullish(),
		subtasks: z.array(relatedReply).nullish(),
		messages: z.array(relatedReply).nullish(),
		checklists: z.array(relatedReply).nullish(),
		files: z.array(relatedReply).nullish(),
		customFields: z.array(relatedReply).nullish(),
	}),
	'tasks.update': z.looseObject({
		id: text,
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		createdByActorId: text.nullish(),
		updatedByActorId: text.nullish(),
		createdByActorType: text.nullish(),
		updatedByActorType: text.nullish(),
		archived: flag.nullish(),
		archivedAt: text.nullish(),
		archivedById: text.nullish(),
		niceId: text.nullish(),
		name: text.nullish(),
		description: text.nullish(),
		completed: flag.nullish(),
		projectId: text.nullish(),
		listId: text.nullish(),
		statusId: text.nullish(),
		parentTaskId: text.nullish(),
		dependencyId: text.nullish(),
		recurringRuleId: text.nullish(),
		startAt: text.nullish(),
		dueAt: text.nullish(),
		completedAt: text.nullish(),
		remindAt: text.nullish(),
		storyPoints: count.nullish(),
		estimate: count.nullish(),
		order: count.nullish(),
		orderList: count.nullish(),
		banner: text.nullish(),
		embedUrl: text.nullish(),
		clientVisible: flag.nullish(),
		url: text.nullish(),
		identifier: text.nullish(),
		devLinks: z
			.looseObject({
				pullRequests: z
					.array(
						z.looseObject({
							url: text.nullish(),
							title: text.nullish(),
							number: count.nullish(),
							state: text.nullish(),
						}),
					)
					.nullish(),
				branches: z
					.array(z.looseObject({ name: text.nullish(), url: text.nullish() }))
					.nullish(),
				commits: z
					.array(
						z.looseObject({
							sha: text.nullish(),
							url: text.nullish(),
							message: text.nullish(),
						}),
					)
					.nullish(),
			})
			.nullish(),
		approval: z
			.looseObject({
				state: text.nullish(),
				statusId: text.nullish(),
				requestId: text.nullish(),
			})
			.nullish(),
		sentByClient: text.nullish(),
		createdById: text.nullish(),
		completedById: text.nullish(),
		project: relatedReply.nullish(),
		status: relatedReply.nullish(),
		list: relatedReply.nullish(),
		parentTask: relatedReply.nullish(),
		dependency: relatedReply.nullish(),
		recurringRule: relatedReply.nullish(),
		createdBy: relatedReply.nullish(),
		archivedBy: relatedReply.nullish(),
		completedBy: relatedReply.nullish(),
		createdByActor: relatedReply.nullish(),
		updatedByActor: relatedReply.nullish(),
		assignees: z.array(relatedReply).nullish(),
		labels: z.array(relatedReply).nullish(),
		subscribers: z.array(relatedReply).nullish(),
		hiddenFor: z.array(relatedReply).nullish(),
		connectedTasks: z.array(relatedReply).nullish(),
		subtasks: z.array(relatedReply).nullish(),
		messages: z.array(relatedReply).nullish(),
		checklists: z.array(relatedReply).nullish(),
		files: z.array(relatedReply).nullish(),
		customFields: z.array(relatedReply).nullish(),
	}),
	'tasks.replaceLinks': z.looseObject({
		id: text,
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		createdByActorId: text.nullish(),
		updatedByActorId: text.nullish(),
		createdByActorType: text.nullish(),
		updatedByActorType: text.nullish(),
		archived: flag.nullish(),
		archivedAt: text.nullish(),
		archivedById: text.nullish(),
		niceId: text.nullish(),
		name: text.nullish(),
		description: text.nullish(),
		completed: flag.nullish(),
		projectId: text.nullish(),
		listId: text.nullish(),
		statusId: text.nullish(),
		parentTaskId: text.nullish(),
		dependencyId: text.nullish(),
		recurringRuleId: text.nullish(),
		startAt: text.nullish(),
		dueAt: text.nullish(),
		completedAt: text.nullish(),
		remindAt: text.nullish(),
		storyPoints: count.nullish(),
		estimate: count.nullish(),
		order: count.nullish(),
		orderList: count.nullish(),
		banner: text.nullish(),
		embedUrl: text.nullish(),
		clientVisible: flag.nullish(),
		url: text.nullish(),
		identifier: text.nullish(),
		devLinks: z
			.looseObject({
				pullRequests: z
					.array(
						z.looseObject({
							url: text.nullish(),
							title: text.nullish(),
							number: count.nullish(),
							state: text.nullish(),
						}),
					)
					.nullish(),
				branches: z
					.array(z.looseObject({ name: text.nullish(), url: text.nullish() }))
					.nullish(),
				commits: z
					.array(
						z.looseObject({
							sha: text.nullish(),
							url: text.nullish(),
							message: text.nullish(),
						}),
					)
					.nullish(),
			})
			.nullish(),
		approval: z
			.looseObject({
				state: text.nullish(),
				statusId: text.nullish(),
				requestId: text.nullish(),
			})
			.nullish(),
		sentByClient: text.nullish(),
		createdById: text.nullish(),
		completedById: text.nullish(),
		project: relatedReply.nullish(),
		status: relatedReply.nullish(),
		list: relatedReply.nullish(),
		parentTask: relatedReply.nullish(),
		dependency: relatedReply.nullish(),
		recurringRule: relatedReply.nullish(),
		createdBy: relatedReply.nullish(),
		archivedBy: relatedReply.nullish(),
		completedBy: relatedReply.nullish(),
		createdByActor: relatedReply.nullish(),
		updatedByActor: relatedReply.nullish(),
		assignees: z.array(relatedReply).nullish(),
		labels: z.array(relatedReply).nullish(),
		subscribers: z.array(relatedReply).nullish(),
		hiddenFor: z.array(relatedReply).nullish(),
		connectedTasks: z.array(relatedReply).nullish(),
		subtasks: z.array(relatedReply).nullish(),
		messages: z.array(relatedReply).nullish(),
		checklists: z.array(relatedReply).nullish(),
		files: z.array(relatedReply).nullish(),
		customFields: z.array(relatedReply).nullish(),
	}),
	'tasks.move': z.looseObject({
		id: text,
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		createdByActorId: text.nullish(),
		updatedByActorId: text.nullish(),
		createdByActorType: text.nullish(),
		updatedByActorType: text.nullish(),
		archived: flag.nullish(),
		archivedAt: text.nullish(),
		archivedById: text.nullish(),
		niceId: text.nullish(),
		name: text.nullish(),
		description: text.nullish(),
		completed: flag.nullish(),
		projectId: text.nullish(),
		listId: text.nullish(),
		statusId: text.nullish(),
		parentTaskId: text.nullish(),
		dependencyId: text.nullish(),
		recurringRuleId: text.nullish(),
		startAt: text.nullish(),
		dueAt: text.nullish(),
		completedAt: text.nullish(),
		remindAt: text.nullish(),
		storyPoints: count.nullish(),
		estimate: count.nullish(),
		order: count.nullish(),
		orderList: count.nullish(),
		banner: text.nullish(),
		embedUrl: text.nullish(),
		clientVisible: flag.nullish(),
		url: text.nullish(),
		identifier: text.nullish(),
		devLinks: z
			.looseObject({
				pullRequests: z
					.array(
						z.looseObject({
							url: text.nullish(),
							title: text.nullish(),
							number: count.nullish(),
							state: text.nullish(),
						}),
					)
					.nullish(),
				branches: z
					.array(z.looseObject({ name: text.nullish(), url: text.nullish() }))
					.nullish(),
				commits: z
					.array(
						z.looseObject({
							sha: text.nullish(),
							url: text.nullish(),
							message: text.nullish(),
						}),
					)
					.nullish(),
			})
			.nullish(),
		approval: z
			.looseObject({
				state: text.nullish(),
				statusId: text.nullish(),
				requestId: text.nullish(),
			})
			.nullish(),
		sentByClient: text.nullish(),
		createdById: text.nullish(),
		completedById: text.nullish(),
		project: relatedReply.nullish(),
		status: relatedReply.nullish(),
		list: relatedReply.nullish(),
		parentTask: relatedReply.nullish(),
		dependency: relatedReply.nullish(),
		recurringRule: relatedReply.nullish(),
		createdBy: relatedReply.nullish(),
		archivedBy: relatedReply.nullish(),
		completedBy: relatedReply.nullish(),
		createdByActor: relatedReply.nullish(),
		updatedByActor: relatedReply.nullish(),
		assignees: z.array(relatedReply).nullish(),
		labels: z.array(relatedReply).nullish(),
		subscribers: z.array(relatedReply).nullish(),
		hiddenFor: z.array(relatedReply).nullish(),
		connectedTasks: z.array(relatedReply).nullish(),
		subtasks: z.array(relatedReply).nullish(),
		messages: z.array(relatedReply).nullish(),
		checklists: z.array(relatedReply).nullish(),
		files: z.array(relatedReply).nullish(),
		customFields: z.array(relatedReply).nullish(),
	}),
	'tasks.setClientVisible': z.looseObject({
		id: text,
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		createdByActorId: text.nullish(),
		updatedByActorId: text.nullish(),
		createdByActorType: text.nullish(),
		updatedByActorType: text.nullish(),
		archived: flag.nullish(),
		archivedAt: text.nullish(),
		archivedById: text.nullish(),
		niceId: text.nullish(),
		name: text.nullish(),
		description: text.nullish(),
		completed: flag.nullish(),
		projectId: text.nullish(),
		listId: text.nullish(),
		statusId: text.nullish(),
		parentTaskId: text.nullish(),
		dependencyId: text.nullish(),
		recurringRuleId: text.nullish(),
		startAt: text.nullish(),
		dueAt: text.nullish(),
		completedAt: text.nullish(),
		remindAt: text.nullish(),
		storyPoints: count.nullish(),
		estimate: count.nullish(),
		order: count.nullish(),
		orderList: count.nullish(),
		banner: text.nullish(),
		embedUrl: text.nullish(),
		clientVisible: flag.nullish(),
		url: text.nullish(),
		identifier: text.nullish(),
		devLinks: z
			.looseObject({
				pullRequests: z
					.array(
						z.looseObject({
							url: text.nullish(),
							title: text.nullish(),
							number: count.nullish(),
							state: text.nullish(),
						}),
					)
					.nullish(),
				branches: z
					.array(z.looseObject({ name: text.nullish(), url: text.nullish() }))
					.nullish(),
				commits: z
					.array(
						z.looseObject({
							sha: text.nullish(),
							url: text.nullish(),
							message: text.nullish(),
						}),
					)
					.nullish(),
			})
			.nullish(),
		approval: z
			.looseObject({
				state: text.nullish(),
				statusId: text.nullish(),
				requestId: text.nullish(),
			})
			.nullish(),
		sentByClient: text.nullish(),
		createdById: text.nullish(),
		completedById: text.nullish(),
		project: relatedReply.nullish(),
		status: relatedReply.nullish(),
		list: relatedReply.nullish(),
		parentTask: relatedReply.nullish(),
		dependency: relatedReply.nullish(),
		recurringRule: relatedReply.nullish(),
		createdBy: relatedReply.nullish(),
		archivedBy: relatedReply.nullish(),
		completedBy: relatedReply.nullish(),
		createdByActor: relatedReply.nullish(),
		updatedByActor: relatedReply.nullish(),
		assignees: z.array(relatedReply).nullish(),
		labels: z.array(relatedReply).nullish(),
		subscribers: z.array(relatedReply).nullish(),
		hiddenFor: z.array(relatedReply).nullish(),
		connectedTasks: z.array(relatedReply).nullish(),
		subtasks: z.array(relatedReply).nullish(),
		messages: z.array(relatedReply).nullish(),
		checklists: z.array(relatedReply).nullish(),
		files: z.array(relatedReply).nullish(),
		customFields: z.array(relatedReply).nullish(),
	}),
	'tasks.delete': z.null(),
	'tasks.search': z.looseObject({
		data: z.array(taskExpandedReply),
		total: count.nullish(),
		limit: count.nullish(),
		hasMore: flag.nullish(),
		nextCursor: text.nullish(),
	}),
	'tasks.addAssignees': z.looseObject({
		data: z.array(memberReply),
		affectedIds: z.array(text).nullish(),
		missingIds: z.array(text).nullish(),
	}),
	'tasks.removeAssignees': z.looseObject({
		data: z.array(memberReply),
		affectedIds: z.array(text).nullish(),
	}),
	'tasks.addLabels': z.looseObject({
		data: z.array(labelReply),
		affectedIds: z.array(text).nullish(),
		missingIds: z.array(text).nullish(),
	}),
	'tasks.removeLabels': z.looseObject({
		data: z.array(labelReply),
		affectedIds: z.array(text).nullish(),
	}),
	'tasks.addSubscribers': z.looseObject({
		data: z.array(memberReply),
		affectedIds: z.array(text).nullish(),
		missingIds: z.array(text).nullish(),
	}),
	'tasks.removeSubscribers': z.looseObject({
		data: z.array(memberReply),
		affectedIds: z.array(text).nullish(),
	}),
	'tasks.hideFromRoles': z.looseObject({
		data: z.array(roleReply),
		affectedIds: z.array(text).nullish(),
		missingIds: z.array(text).nullish(),
	}),
	'tasks.showToRoles': z.looseObject({
		data: z.array(roleReply),
		affectedIds: z.array(text).nullish(),
	}),
	'tasks.addConnectedTasks': z.looseObject({
		data: z.array(taskReply),
		affectedIds: z.array(text).nullish(),
		missingIds: z.array(text).nullish(),
	}),
	'tasks.removeConnectedTasks': z.looseObject({
		data: z.array(taskReply),
		affectedIds: z.array(text).nullish(),
	}),
	'tasks.createTree': z.looseObject({
		id: text,
		niceId: text.nullish(),
		subtasks: z
			.array(
				z.looseObject({
					id: text.nullish(),
					checklists: z
						.array(
							z.looseObject({
								id: text.nullish(),
								itemIds: z.array(text).nullish(),
							}),
						)
						.nullish(),
				}),
			)
			.nullish(),
	}),
	'tasks.attachDocument': z.looseObject({
		taskId: text.nullish(),
		documentId: text.nullish(),
	}),
	'tasks.detachDocument': z.looseObject({
		taskId: text.nullish(),
		documentId: text.nullish(),
	}),
	'tasks.getInputSchema': z.looseObject({
		type: text.nullish(),
		properties: z
			.record(
				z.string(),
				z.looseObject({
					type: text.nullish(),
					title: text.nullish(),
					description: text.nullish(),
					format: text.nullish(),
					oneOf: z
						.array(
							z.looseObject({ const: text.nullish(), title: text.nullish() }),
						)
						.nullish(),
					items: z
						.looseObject({
							type: text.nullish(),
							format: text.nullish(),
							oneOf: z
								.array(
									z.looseObject({
										const: text.nullish(),
										title: text.nullish(),
									}),
								)
								.nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
		required: z.array(text),
	}),
	'taskHandoffs.list': z.looseObject({
		data: z.array(taskHandoffExpandedReply),
		total: count.nullish(),
		limit: count.nullish(),
		hasMore: flag.nullish(),
		nextCursor: text.nullish(),
	}),
	'taskHandoffs.create': z.looseObject({
		id: text,
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		createdByActorId: text.nullish(),
		updatedByActorId: text.nullish(),
		createdByActorType: text.nullish(),
		updatedByActorType: text.nullish(),
		taskId: text.nullish(),
		schema: text.nullish(),
		summary: text.nullish(),
		body: map.nullish(),
		task: relatedReply.nullish(),
		createdByActor: relatedReply.nullish(),
		updatedByActor: relatedReply.nullish(),
	}),
	'taskHandoffs.get': z.looseObject({
		id: text,
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		createdByActorId: text.nullish(),
		updatedByActorId: text.nullish(),
		createdByActorType: text.nullish(),
		updatedByActorType: text.nullish(),
		taskId: text.nullish(),
		schema: text.nullish(),
		summary: text.nullish(),
		body: map.nullish(),
		task: relatedReply.nullish(),
		createdByActor: relatedReply.nullish(),
		updatedByActor: relatedReply.nullish(),
	}),
	'taskHandoffs.delete': z.null(),
	'taskRequests.list': z.looseObject({
		data: z.array(taskRequestExpandedReply),
		total: count.nullish(),
		limit: count.nullish(),
		hasMore: flag.nullish(),
		nextCursor: text.nullish(),
	}),
	'taskRequests.get': z.looseObject({
		id: text,
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		taskId: text.nullish(),
		parentTaskId: text.nullish(),
		kind: text.nullish(),
		status: text.nullish(),
		effectiveStatus: text.nullish(),
		detail: text.nullish(),
		requestedSchema: z
			.looseObject({
				fields: z
					.array(
						z.union([
							z.looseObject({
								key: text.nullish(),
								label: text.nullish(),
								description: text.nullish(),
								required: flag.nullish(),
								type: text.nullish(),
							}),
							z.looseObject({
								key: text.nullish(),
								label: text.nullish(),
								description: text.nullish(),
								required: flag.nullish(),
								type: text.nullish(),
								slots: z
									.array(
										z.looseObject({
											key: open.nullish(),
											label: open.nullish(),
											maxFiles: open.nullish(),
											accept: open.nullish(),
										}),
									)
									.nullish(),
							}),
						]),
					)
					.nullish(),
				amount: z
					.looseObject({ value: count.nullish(), currency: text.nullish() })
					.nullish(),
				card: z
					.looseObject({
						category: text.nullish(),
						facts: z.array(text).nullish(),
						whatWillHappen: z.array(text).nullish(),
						whyNow: text.nullish(),
						preview: z
							.looseObject({
								label: text.nullish(),
								text: text.nullish(),
								byline: text.nullish(),
							})
							.nullish(),
						resource: z
							.looseObject({
								path: text.nullish(),
								items: z.array(text).nullish(),
							})
							.nullish(),
						diff: z
							.looseObject({
								label: text.nullish(),
								lines: z
									.array(
										z.looseObject({
											before: text.nullish(),
											after: text.nullish(),
										}),
									)
									.nullish(),
								limit: count.nullish(),
							})
							.nullish(),
						changes: z
							.array(
								z.looseObject({
									title: text.nullish(),
									reason: text.nullish(),
									source: text.nullish(),
								}),
							)
							.nullish(),
					})
					.nullish(),
			})
			.nullish(),
		risk: text.nullish(),
		subject: z
			.looseObject({
				type: text.nullish(),
				id: text.nullish(),
				version: text.nullish(),
			})
			.nullish(),
		signOff: z
			.looseObject({ statusId: text.nullish(), returnStatusId: text.nullish() })
			.nullish(),
		cleared: z
			.looseObject({ at: text.nullish(), reason: text.nullish() })
			.nullish(),
		onApproveStatusId: text.nullish(),
		dueAt: text.nullish(),
		revision: count.nullish(),
		round: count.nullish(),
		requesterMemberId: text.nullish(),
		createdChannel: text.nullish(),
		recipients: z
			.array(
				z.looseObject({
					id: text.nullish(),
					memberId: text.nullish(),
					contactId: text.nullish(),
					email: text.nullish(),
					name: text.nullish(),
					state: text.nullish(),
					sentAt: text.nullish(),
					deliveredAt: text.nullish(),
					firstSeenAt: text.nullish(),
					lastSeenAt: text.nullish(),
					seenCount: count.nullish(),
					answeredAt: text.nullish(),
				}),
			)
			.nullish(),
		currentRound: z
			.looseObject({
				round: count.nullish(),
				name: text.nullish(),
				response: map.nullish(),
				respondedByMemberId: text.nullish(),
				respondedByContactId: text.nullish(),
				respondedAt: text.nullish(),
				respondedChannel: text.nullish(),
				approvedSubjectVersion: text.nullish(),
				sideEffectStatus: text.nullish(),
				sideEffectError: text.nullish(),
			})
			.nullish(),
		createdByActorId: text.nullish(),
		task: relatedReply.nullish(),
		createdByActor: relatedReply.nullish(),
	}),
	'taskRequests.ask': z.looseObject({
		id: text,
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		taskId: text.nullish(),
		parentTaskId: text.nullish(),
		kind: text.nullish(),
		status: text.nullish(),
		effectiveStatus: text.nullish(),
		detail: text.nullish(),
		requestedSchema: z
			.looseObject({
				fields: z
					.array(
						z.union([
							z.looseObject({
								key: text.nullish(),
								label: text.nullish(),
								description: text.nullish(),
								required: flag.nullish(),
								type: text.nullish(),
							}),
							z.looseObject({
								key: text.nullish(),
								label: text.nullish(),
								description: text.nullish(),
								required: flag.nullish(),
								type: text.nullish(),
								slots: z
									.array(
										z.looseObject({
											key: open.nullish(),
											label: open.nullish(),
											maxFiles: open.nullish(),
											accept: open.nullish(),
										}),
									)
									.nullish(),
							}),
						]),
					)
					.nullish(),
				amount: z
					.looseObject({ value: count.nullish(), currency: text.nullish() })
					.nullish(),
				card: z
					.looseObject({
						category: text.nullish(),
						facts: z.array(text).nullish(),
						whatWillHappen: z.array(text).nullish(),
						whyNow: text.nullish(),
						preview: z
							.looseObject({
								label: text.nullish(),
								text: text.nullish(),
								byline: text.nullish(),
							})
							.nullish(),
						resource: z
							.looseObject({
								path: text.nullish(),
								items: z.array(text).nullish(),
							})
							.nullish(),
						diff: z
							.looseObject({
								label: text.nullish(),
								lines: z
									.array(
										z.looseObject({
											before: text.nullish(),
											after: text.nullish(),
										}),
									)
									.nullish(),
								limit: count.nullish(),
							})
							.nullish(),
						changes: z
							.array(
								z.looseObject({
									title: text.nullish(),
									reason: text.nullish(),
									source: text.nullish(),
								}),
							)
							.nullish(),
					})
					.nullish(),
			})
			.nullish(),
		risk: text.nullish(),
		subject: z
			.looseObject({
				type: text.nullish(),
				id: text.nullish(),
				version: text.nullish(),
			})
			.nullish(),
		signOff: z
			.looseObject({ statusId: text.nullish(), returnStatusId: text.nullish() })
			.nullish(),
		cleared: z
			.looseObject({ at: text.nullish(), reason: text.nullish() })
			.nullish(),
		onApproveStatusId: text.nullish(),
		dueAt: text.nullish(),
		revision: count.nullish(),
		round: count.nullish(),
		requesterMemberId: text.nullish(),
		createdChannel: text.nullish(),
		recipients: z
			.array(
				z.looseObject({
					id: text.nullish(),
					memberId: text.nullish(),
					contactId: text.nullish(),
					email: text.nullish(),
					name: text.nullish(),
					state: text.nullish(),
					sentAt: text.nullish(),
					deliveredAt: text.nullish(),
					firstSeenAt: text.nullish(),
					lastSeenAt: text.nullish(),
					seenCount: count.nullish(),
					answeredAt: text.nullish(),
				}),
			)
			.nullish(),
		currentRound: z
			.looseObject({
				round: count.nullish(),
				name: text.nullish(),
				response: map.nullish(),
				respondedByMemberId: text.nullish(),
				respondedByContactId: text.nullish(),
				respondedAt: text.nullish(),
				respondedChannel: text.nullish(),
				approvedSubjectVersion: text.nullish(),
				sideEffectStatus: text.nullish(),
				sideEffectError: text.nullish(),
			})
			.nullish(),
		createdByActorId: text.nullish(),
	}),
	'taskRequests.edit': z.looseObject({
		id: text,
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		taskId: text.nullish(),
		parentTaskId: text.nullish(),
		kind: text.nullish(),
		status: text.nullish(),
		effectiveStatus: text.nullish(),
		detail: text.nullish(),
		requestedSchema: z
			.looseObject({
				fields: z
					.array(
						z.union([
							z.looseObject({
								key: text.nullish(),
								label: text.nullish(),
								description: text.nullish(),
								required: flag.nullish(),
								type: text.nullish(),
							}),
							z.looseObject({
								key: text.nullish(),
								label: text.nullish(),
								description: text.nullish(),
								required: flag.nullish(),
								type: text.nullish(),
								slots: z
									.array(
										z.looseObject({
											key: open.nullish(),
											label: open.nullish(),
											maxFiles: open.nullish(),
											accept: open.nullish(),
										}),
									)
									.nullish(),
							}),
						]),
					)
					.nullish(),
				amount: z
					.looseObject({ value: count.nullish(), currency: text.nullish() })
					.nullish(),
				card: z
					.looseObject({
						category: text.nullish(),
						facts: z.array(text).nullish(),
						whatWillHappen: z.array(text).nullish(),
						whyNow: text.nullish(),
						preview: z
							.looseObject({
								label: text.nullish(),
								text: text.nullish(),
								byline: text.nullish(),
							})
							.nullish(),
						resource: z
							.looseObject({
								path: text.nullish(),
								items: z.array(text).nullish(),
							})
							.nullish(),
						diff: z
							.looseObject({
								label: text.nullish(),
								lines: z
									.array(
										z.looseObject({
											before: text.nullish(),
											after: text.nullish(),
										}),
									)
									.nullish(),
								limit: count.nullish(),
							})
							.nullish(),
						changes: z
							.array(
								z.looseObject({
									title: text.nullish(),
									reason: text.nullish(),
									source: text.nullish(),
								}),
							)
							.nullish(),
					})
					.nullish(),
			})
			.nullish(),
		risk: text.nullish(),
		subject: z
			.looseObject({
				type: text.nullish(),
				id: text.nullish(),
				version: text.nullish(),
			})
			.nullish(),
		signOff: z
			.looseObject({ statusId: text.nullish(), returnStatusId: text.nullish() })
			.nullish(),
		cleared: z
			.looseObject({ at: text.nullish(), reason: text.nullish() })
			.nullish(),
		onApproveStatusId: text.nullish(),
		dueAt: text.nullish(),
		revision: count.nullish(),
		round: count.nullish(),
		requesterMemberId: text.nullish(),
		createdChannel: text.nullish(),
		recipients: z
			.array(
				z.looseObject({
					id: text.nullish(),
					memberId: text.nullish(),
					contactId: text.nullish(),
					email: text.nullish(),
					name: text.nullish(),
					state: text.nullish(),
					sentAt: text.nullish(),
					deliveredAt: text.nullish(),
					firstSeenAt: text.nullish(),
					lastSeenAt: text.nullish(),
					seenCount: count.nullish(),
					answeredAt: text.nullish(),
				}),
			)
			.nullish(),
		currentRound: z
			.looseObject({
				round: count.nullish(),
				name: text.nullish(),
				response: map.nullish(),
				respondedByMemberId: text.nullish(),
				respondedByContactId: text.nullish(),
				respondedAt: text.nullish(),
				respondedChannel: text.nullish(),
				approvedSubjectVersion: text.nullish(),
				sideEffectStatus: text.nullish(),
				sideEffectError: text.nullish(),
			})
			.nullish(),
		createdByActorId: text.nullish(),
	}),
	'taskRequests.respond': z.looseObject({
		id: text,
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		taskId: text.nullish(),
		parentTaskId: text.nullish(),
		kind: text.nullish(),
		status: text.nullish(),
		effectiveStatus: text.nullish(),
		detail: text.nullish(),
		requestedSchema: z
			.looseObject({
				fields: z
					.array(
						z.union([
							z.looseObject({
								key: text.nullish(),
								label: text.nullish(),
								description: text.nullish(),
								required: flag.nullish(),
								type: text.nullish(),
							}),
							z.looseObject({
								key: text.nullish(),
								label: text.nullish(),
								description: text.nullish(),
								required: flag.nullish(),
								type: text.nullish(),
								slots: z
									.array(
										z.looseObject({
											key: open.nullish(),
											label: open.nullish(),
											maxFiles: open.nullish(),
											accept: open.nullish(),
										}),
									)
									.nullish(),
							}),
						]),
					)
					.nullish(),
				amount: z
					.looseObject({ value: count.nullish(), currency: text.nullish() })
					.nullish(),
				card: z
					.looseObject({
						category: text.nullish(),
						facts: z.array(text).nullish(),
						whatWillHappen: z.array(text).nullish(),
						whyNow: text.nullish(),
						preview: z
							.looseObject({
								label: text.nullish(),
								text: text.nullish(),
								byline: text.nullish(),
							})
							.nullish(),
						resource: z
							.looseObject({
								path: text.nullish(),
								items: z.array(text).nullish(),
							})
							.nullish(),
						diff: z
							.looseObject({
								label: text.nullish(),
								lines: z
									.array(
										z.looseObject({
											before: text.nullish(),
											after: text.nullish(),
										}),
									)
									.nullish(),
								limit: count.nullish(),
							})
							.nullish(),
						changes: z
							.array(
								z.looseObject({
									title: text.nullish(),
									reason: text.nullish(),
									source: text.nullish(),
								}),
							)
							.nullish(),
					})
					.nullish(),
			})
			.nullish(),
		risk: text.nullish(),
		subject: z
			.looseObject({
				type: text.nullish(),
				id: text.nullish(),
				version: text.nullish(),
			})
			.nullish(),
		signOff: z
			.looseObject({ statusId: text.nullish(), returnStatusId: text.nullish() })
			.nullish(),
		cleared: z
			.looseObject({ at: text.nullish(), reason: text.nullish() })
			.nullish(),
		onApproveStatusId: text.nullish(),
		dueAt: text.nullish(),
		revision: count.nullish(),
		round: count.nullish(),
		requesterMemberId: text.nullish(),
		createdChannel: text.nullish(),
		recipients: z
			.array(
				z.looseObject({
					id: text.nullish(),
					memberId: text.nullish(),
					contactId: text.nullish(),
					email: text.nullish(),
					name: text.nullish(),
					state: text.nullish(),
					sentAt: text.nullish(),
					deliveredAt: text.nullish(),
					firstSeenAt: text.nullish(),
					lastSeenAt: text.nullish(),
					seenCount: count.nullish(),
					answeredAt: text.nullish(),
				}),
			)
			.nullish(),
		currentRound: z
			.looseObject({
				round: count.nullish(),
				name: text.nullish(),
				response: map.nullish(),
				respondedByMemberId: text.nullish(),
				respondedByContactId: text.nullish(),
				respondedAt: text.nullish(),
				respondedChannel: text.nullish(),
				approvedSubjectVersion: text.nullish(),
				sideEffectStatus: text.nullish(),
				sideEffectError: text.nullish(),
			})
			.nullish(),
		createdByActorId: text.nullish(),
	}),
	'taskRequests.askAgain': z.looseObject({
		id: text,
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		taskId: text.nullish(),
		parentTaskId: text.nullish(),
		kind: text.nullish(),
		status: text.nullish(),
		effectiveStatus: text.nullish(),
		detail: text.nullish(),
		requestedSchema: z
			.looseObject({
				fields: z
					.array(
						z.union([
							z.looseObject({
								key: text.nullish(),
								label: text.nullish(),
								description: text.nullish(),
								required: flag.nullish(),
								type: text.nullish(),
							}),
							z.looseObject({
								key: text.nullish(),
								label: text.nullish(),
								description: text.nullish(),
								required: flag.nullish(),
								type: text.nullish(),
								slots: z
									.array(
										z.looseObject({
											key: open.nullish(),
											label: open.nullish(),
											maxFiles: open.nullish(),
											accept: open.nullish(),
										}),
									)
									.nullish(),
							}),
						]),
					)
					.nullish(),
				amount: z
					.looseObject({ value: count.nullish(), currency: text.nullish() })
					.nullish(),
				card: z
					.looseObject({
						category: text.nullish(),
						facts: z.array(text).nullish(),
						whatWillHappen: z.array(text).nullish(),
						whyNow: text.nullish(),
						preview: z
							.looseObject({
								label: text.nullish(),
								text: text.nullish(),
								byline: text.nullish(),
							})
							.nullish(),
						resource: z
							.looseObject({
								path: text.nullish(),
								items: z.array(text).nullish(),
							})
							.nullish(),
						diff: z
							.looseObject({
								label: text.nullish(),
								lines: z
									.array(
										z.looseObject({
											before: text.nullish(),
											after: text.nullish(),
										}),
									)
									.nullish(),
								limit: count.nullish(),
							})
							.nullish(),
						changes: z
							.array(
								z.looseObject({
									title: text.nullish(),
									reason: text.nullish(),
									source: text.nullish(),
								}),
							)
							.nullish(),
					})
					.nullish(),
			})
			.nullish(),
		risk: text.nullish(),
		subject: z
			.looseObject({
				type: text.nullish(),
				id: text.nullish(),
				version: text.nullish(),
			})
			.nullish(),
		signOff: z
			.looseObject({ statusId: text.nullish(), returnStatusId: text.nullish() })
			.nullish(),
		cleared: z
			.looseObject({ at: text.nullish(), reason: text.nullish() })
			.nullish(),
		onApproveStatusId: text.nullish(),
		dueAt: text.nullish(),
		revision: count.nullish(),
		round: count.nullish(),
		requesterMemberId: text.nullish(),
		createdChannel: text.nullish(),
		recipients: z
			.array(
				z.looseObject({
					id: text.nullish(),
					memberId: text.nullish(),
					contactId: text.nullish(),
					email: text.nullish(),
					name: text.nullish(),
					state: text.nullish(),
					sentAt: text.nullish(),
					deliveredAt: text.nullish(),
					firstSeenAt: text.nullish(),
					lastSeenAt: text.nullish(),
					seenCount: count.nullish(),
					answeredAt: text.nullish(),
				}),
			)
			.nullish(),
		currentRound: z
			.looseObject({
				round: count.nullish(),
				name: text.nullish(),
				response: map.nullish(),
				respondedByMemberId: text.nullish(),
				respondedByContactId: text.nullish(),
				respondedAt: text.nullish(),
				respondedChannel: text.nullish(),
				approvedSubjectVersion: text.nullish(),
				sideEffectStatus: text.nullish(),
				sideEffectError: text.nullish(),
			})
			.nullish(),
		createdByActorId: text.nullish(),
	}),
	'taskRequests.decline': z.looseObject({
		id: text,
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		taskId: text.nullish(),
		parentTaskId: text.nullish(),
		kind: text.nullish(),
		status: text.nullish(),
		effectiveStatus: text.nullish(),
		detail: text.nullish(),
		requestedSchema: z
			.looseObject({
				fields: z
					.array(
						z.union([
							z.looseObject({
								key: text.nullish(),
								label: text.nullish(),
								description: text.nullish(),
								required: flag.nullish(),
								type: text.nullish(),
							}),
							z.looseObject({
								key: text.nullish(),
								label: text.nullish(),
								description: text.nullish(),
								required: flag.nullish(),
								type: text.nullish(),
								slots: z
									.array(
										z.looseObject({
											key: open.nullish(),
											label: open.nullish(),
											maxFiles: open.nullish(),
											accept: open.nullish(),
										}),
									)
									.nullish(),
							}),
						]),
					)
					.nullish(),
				amount: z
					.looseObject({ value: count.nullish(), currency: text.nullish() })
					.nullish(),
				card: z
					.looseObject({
						category: text.nullish(),
						facts: z.array(text).nullish(),
						whatWillHappen: z.array(text).nullish(),
						whyNow: text.nullish(),
						preview: z
							.looseObject({
								label: text.nullish(),
								text: text.nullish(),
								byline: text.nullish(),
							})
							.nullish(),
						resource: z
							.looseObject({
								path: text.nullish(),
								items: z.array(text).nullish(),
							})
							.nullish(),
						diff: z
							.looseObject({
								label: text.nullish(),
								lines: z
									.array(
										z.looseObject({
											before: text.nullish(),
											after: text.nullish(),
										}),
									)
									.nullish(),
								limit: count.nullish(),
							})
							.nullish(),
						changes: z
							.array(
								z.looseObject({
									title: text.nullish(),
									reason: text.nullish(),
									source: text.nullish(),
								}),
							)
							.nullish(),
					})
					.nullish(),
			})
			.nullish(),
		risk: text.nullish(),
		subject: z
			.looseObject({
				type: text.nullish(),
				id: text.nullish(),
				version: text.nullish(),
			})
			.nullish(),
		signOff: z
			.looseObject({ statusId: text.nullish(), returnStatusId: text.nullish() })
			.nullish(),
		cleared: z
			.looseObject({ at: text.nullish(), reason: text.nullish() })
			.nullish(),
		onApproveStatusId: text.nullish(),
		dueAt: text.nullish(),
		revision: count.nullish(),
		round: count.nullish(),
		requesterMemberId: text.nullish(),
		createdChannel: text.nullish(),
		recipients: z
			.array(
				z.looseObject({
					id: text.nullish(),
					memberId: text.nullish(),
					contactId: text.nullish(),
					email: text.nullish(),
					name: text.nullish(),
					state: text.nullish(),
					sentAt: text.nullish(),
					deliveredAt: text.nullish(),
					firstSeenAt: text.nullish(),
					lastSeenAt: text.nullish(),
					seenCount: count.nullish(),
					answeredAt: text.nullish(),
				}),
			)
			.nullish(),
		currentRound: z
			.looseObject({
				round: count.nullish(),
				name: text.nullish(),
				response: map.nullish(),
				respondedByMemberId: text.nullish(),
				respondedByContactId: text.nullish(),
				respondedAt: text.nullish(),
				respondedChannel: text.nullish(),
				approvedSubjectVersion: text.nullish(),
				sideEffectStatus: text.nullish(),
				sideEffectError: text.nullish(),
			})
			.nullish(),
		createdByActorId: text.nullish(),
	}),
	'taskRequests.askForInfo': z.looseObject({
		id: text,
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		taskId: text.nullish(),
		parentTaskId: text.nullish(),
		kind: text.nullish(),
		status: text.nullish(),
		effectiveStatus: text.nullish(),
		detail: text.nullish(),
		requestedSchema: z
			.looseObject({
				fields: z
					.array(
						z.union([
							z.looseObject({
								key: text.nullish(),
								label: text.nullish(),
								description: text.nullish(),
								required: flag.nullish(),
								type: text.nullish(),
							}),
							z.looseObject({
								key: text.nullish(),
								label: text.nullish(),
								description: text.nullish(),
								required: flag.nullish(),
								type: text.nullish(),
								slots: z
									.array(
										z.looseObject({
											key: open.nullish(),
											label: open.nullish(),
											maxFiles: open.nullish(),
											accept: open.nullish(),
										}),
									)
									.nullish(),
							}),
						]),
					)
					.nullish(),
				amount: z
					.looseObject({ value: count.nullish(), currency: text.nullish() })
					.nullish(),
				card: z
					.looseObject({
						category: text.nullish(),
						facts: z.array(text).nullish(),
						whatWillHappen: z.array(text).nullish(),
						whyNow: text.nullish(),
						preview: z
							.looseObject({
								label: text.nullish(),
								text: text.nullish(),
								byline: text.nullish(),
							})
							.nullish(),
						resource: z
							.looseObject({
								path: text.nullish(),
								items: z.array(text).nullish(),
							})
							.nullish(),
						diff: z
							.looseObject({
								label: text.nullish(),
								lines: z
									.array(
										z.looseObject({
											before: text.nullish(),
											after: text.nullish(),
										}),
									)
									.nullish(),
								limit: count.nullish(),
							})
							.nullish(),
						changes: z
							.array(
								z.looseObject({
									title: text.nullish(),
									reason: text.nullish(),
									source: text.nullish(),
								}),
							)
							.nullish(),
					})
					.nullish(),
			})
			.nullish(),
		risk: text.nullish(),
		subject: z
			.looseObject({
				type: text.nullish(),
				id: text.nullish(),
				version: text.nullish(),
			})
			.nullish(),
		signOff: z
			.looseObject({ statusId: text.nullish(), returnStatusId: text.nullish() })
			.nullish(),
		cleared: z
			.looseObject({ at: text.nullish(), reason: text.nullish() })
			.nullish(),
		onApproveStatusId: text.nullish(),
		dueAt: text.nullish(),
		revision: count.nullish(),
		round: count.nullish(),
		requesterMemberId: text.nullish(),
		createdChannel: text.nullish(),
		recipients: z
			.array(
				z.looseObject({
					id: text.nullish(),
					memberId: text.nullish(),
					contactId: text.nullish(),
					email: text.nullish(),
					name: text.nullish(),
					state: text.nullish(),
					sentAt: text.nullish(),
					deliveredAt: text.nullish(),
					firstSeenAt: text.nullish(),
					lastSeenAt: text.nullish(),
					seenCount: count.nullish(),
					answeredAt: text.nullish(),
				}),
			)
			.nullish(),
		currentRound: z
			.looseObject({
				round: count.nullish(),
				name: text.nullish(),
				response: map.nullish(),
				respondedByMemberId: text.nullish(),
				respondedByContactId: text.nullish(),
				respondedAt: text.nullish(),
				respondedChannel: text.nullish(),
				approvedSubjectVersion: text.nullish(),
				sideEffectStatus: text.nullish(),
				sideEffectError: text.nullish(),
			})
			.nullish(),
		createdByActorId: text.nullish(),
	}),
	'taskRequests.withdraw': z.looseObject({
		id: text,
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		taskId: text.nullish(),
		parentTaskId: text.nullish(),
		kind: text.nullish(),
		status: text.nullish(),
		effectiveStatus: text.nullish(),
		detail: text.nullish(),
		requestedSchema: z
			.looseObject({
				fields: z
					.array(
						z.union([
							z.looseObject({
								key: text.nullish(),
								label: text.nullish(),
								description: text.nullish(),
								required: flag.nullish(),
								type: text.nullish(),
							}),
							z.looseObject({
								key: text.nullish(),
								label: text.nullish(),
								description: text.nullish(),
								required: flag.nullish(),
								type: text.nullish(),
								slots: z
									.array(
										z.looseObject({
											key: open.nullish(),
											label: open.nullish(),
											maxFiles: open.nullish(),
											accept: open.nullish(),
										}),
									)
									.nullish(),
							}),
						]),
					)
					.nullish(),
				amount: z
					.looseObject({ value: count.nullish(), currency: text.nullish() })
					.nullish(),
				card: z
					.looseObject({
						category: text.nullish(),
						facts: z.array(text).nullish(),
						whatWillHappen: z.array(text).nullish(),
						whyNow: text.nullish(),
						preview: z
							.looseObject({
								label: text.nullish(),
								text: text.nullish(),
								byline: text.nullish(),
							})
							.nullish(),
						resource: z
							.looseObject({
								path: text.nullish(),
								items: z.array(text).nullish(),
							})
							.nullish(),
						diff: z
							.looseObject({
								label: text.nullish(),
								lines: z
									.array(
										z.looseObject({
											before: text.nullish(),
											after: text.nullish(),
										}),
									)
									.nullish(),
								limit: count.nullish(),
							})
							.nullish(),
						changes: z
							.array(
								z.looseObject({
									title: text.nullish(),
									reason: text.nullish(),
									source: text.nullish(),
								}),
							)
							.nullish(),
					})
					.nullish(),
			})
			.nullish(),
		risk: text.nullish(),
		subject: z
			.looseObject({
				type: text.nullish(),
				id: text.nullish(),
				version: text.nullish(),
			})
			.nullish(),
		signOff: z
			.looseObject({ statusId: text.nullish(), returnStatusId: text.nullish() })
			.nullish(),
		cleared: z
			.looseObject({ at: text.nullish(), reason: text.nullish() })
			.nullish(),
		onApproveStatusId: text.nullish(),
		dueAt: text.nullish(),
		revision: count.nullish(),
		round: count.nullish(),
		requesterMemberId: text.nullish(),
		createdChannel: text.nullish(),
		recipients: z
			.array(
				z.looseObject({
					id: text.nullish(),
					memberId: text.nullish(),
					contactId: text.nullish(),
					email: text.nullish(),
					name: text.nullish(),
					state: text.nullish(),
					sentAt: text.nullish(),
					deliveredAt: text.nullish(),
					firstSeenAt: text.nullish(),
					lastSeenAt: text.nullish(),
					seenCount: count.nullish(),
					answeredAt: text.nullish(),
				}),
			)
			.nullish(),
		currentRound: z
			.looseObject({
				round: count.nullish(),
				name: text.nullish(),
				response: map.nullish(),
				respondedByMemberId: text.nullish(),
				respondedByContactId: text.nullish(),
				respondedAt: text.nullish(),
				respondedChannel: text.nullish(),
				approvedSubjectVersion: text.nullish(),
				sideEffectStatus: text.nullish(),
				sideEffectError: text.nullish(),
			})
			.nullish(),
		createdByActorId: text.nullish(),
	}),
	'taskRequests.discard': z.looseObject({
		id: text,
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		taskId: text.nullish(),
		parentTaskId: text.nullish(),
		kind: text.nullish(),
		status: text.nullish(),
		effectiveStatus: text.nullish(),
		detail: text.nullish(),
		requestedSchema: z
			.looseObject({
				fields: z
					.array(
						z.union([
							z.looseObject({
								key: text.nullish(),
								label: text.nullish(),
								description: text.nullish(),
								required: flag.nullish(),
								type: text.nullish(),
							}),
							z.looseObject({
								key: text.nullish(),
								label: text.nullish(),
								description: text.nullish(),
								required: flag.nullish(),
								type: text.nullish(),
								slots: z
									.array(
										z.looseObject({
											key: open.nullish(),
											label: open.nullish(),
											maxFiles: open.nullish(),
											accept: open.nullish(),
										}),
									)
									.nullish(),
							}),
						]),
					)
					.nullish(),
				amount: z
					.looseObject({ value: count.nullish(), currency: text.nullish() })
					.nullish(),
				card: z
					.looseObject({
						category: text.nullish(),
						facts: z.array(text).nullish(),
						whatWillHappen: z.array(text).nullish(),
						whyNow: text.nullish(),
						preview: z
							.looseObject({
								label: text.nullish(),
								text: text.nullish(),
								byline: text.nullish(),
							})
							.nullish(),
						resource: z
							.looseObject({
								path: text.nullish(),
								items: z.array(text).nullish(),
							})
							.nullish(),
						diff: z
							.looseObject({
								label: text.nullish(),
								lines: z
									.array(
										z.looseObject({
											before: text.nullish(),
											after: text.nullish(),
										}),
									)
									.nullish(),
								limit: count.nullish(),
							})
							.nullish(),
						changes: z
							.array(
								z.looseObject({
									title: text.nullish(),
									reason: text.nullish(),
									source: text.nullish(),
								}),
							)
							.nullish(),
					})
					.nullish(),
			})
			.nullish(),
		risk: text.nullish(),
		subject: z
			.looseObject({
				type: text.nullish(),
				id: text.nullish(),
				version: text.nullish(),
			})
			.nullish(),
		signOff: z
			.looseObject({ statusId: text.nullish(), returnStatusId: text.nullish() })
			.nullish(),
		cleared: z
			.looseObject({ at: text.nullish(), reason: text.nullish() })
			.nullish(),
		onApproveStatusId: text.nullish(),
		dueAt: text.nullish(),
		revision: count.nullish(),
		round: count.nullish(),
		requesterMemberId: text.nullish(),
		createdChannel: text.nullish(),
		recipients: z
			.array(
				z.looseObject({
					id: text.nullish(),
					memberId: text.nullish(),
					contactId: text.nullish(),
					email: text.nullish(),
					name: text.nullish(),
					state: text.nullish(),
					sentAt: text.nullish(),
					deliveredAt: text.nullish(),
					firstSeenAt: text.nullish(),
					lastSeenAt: text.nullish(),
					seenCount: count.nullish(),
					answeredAt: text.nullish(),
				}),
			)
			.nullish(),
		currentRound: z
			.looseObject({
				round: count.nullish(),
				name: text.nullish(),
				response: map.nullish(),
				respondedByMemberId: text.nullish(),
				respondedByContactId: text.nullish(),
				respondedAt: text.nullish(),
				respondedChannel: text.nullish(),
				approvedSubjectVersion: text.nullish(),
				sideEffectStatus: text.nullish(),
				sideEffectError: text.nullish(),
			})
			.nullish(),
		createdByActorId: text.nullish(),
	}),
	'taskRequests.retryStep': z.looseObject({
		id: text,
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		taskId: text.nullish(),
		parentTaskId: text.nullish(),
		kind: text.nullish(),
		status: text.nullish(),
		effectiveStatus: text.nullish(),
		detail: text.nullish(),
		requestedSchema: z
			.looseObject({
				fields: z
					.array(
						z.union([
							z.looseObject({
								key: text.nullish(),
								label: text.nullish(),
								description: text.nullish(),
								required: flag.nullish(),
								type: text.nullish(),
							}),
							z.looseObject({
								key: text.nullish(),
								label: text.nullish(),
								description: text.nullish(),
								required: flag.nullish(),
								type: text.nullish(),
								slots: z
									.array(
										z.looseObject({
											key: open.nullish(),
											label: open.nullish(),
											maxFiles: open.nullish(),
											accept: open.nullish(),
										}),
									)
									.nullish(),
							}),
						]),
					)
					.nullish(),
				amount: z
					.looseObject({ value: count.nullish(), currency: text.nullish() })
					.nullish(),
				card: z
					.looseObject({
						category: text.nullish(),
						facts: z.array(text).nullish(),
						whatWillHappen: z.array(text).nullish(),
						whyNow: text.nullish(),
						preview: z
							.looseObject({
								label: text.nullish(),
								text: text.nullish(),
								byline: text.nullish(),
							})
							.nullish(),
						resource: z
							.looseObject({
								path: text.nullish(),
								items: z.array(text).nullish(),
							})
							.nullish(),
						diff: z
							.looseObject({
								label: text.nullish(),
								lines: z
									.array(
										z.looseObject({
											before: text.nullish(),
											after: text.nullish(),
										}),
									)
									.nullish(),
								limit: count.nullish(),
							})
							.nullish(),
						changes: z
							.array(
								z.looseObject({
									title: text.nullish(),
									reason: text.nullish(),
									source: text.nullish(),
								}),
							)
							.nullish(),
					})
					.nullish(),
			})
			.nullish(),
		risk: text.nullish(),
		subject: z
			.looseObject({
				type: text.nullish(),
				id: text.nullish(),
				version: text.nullish(),
			})
			.nullish(),
		signOff: z
			.looseObject({ statusId: text.nullish(), returnStatusId: text.nullish() })
			.nullish(),
		cleared: z
			.looseObject({ at: text.nullish(), reason: text.nullish() })
			.nullish(),
		onApproveStatusId: text.nullish(),
		dueAt: text.nullish(),
		revision: count.nullish(),
		round: count.nullish(),
		requesterMemberId: text.nullish(),
		createdChannel: text.nullish(),
		recipients: z
			.array(
				z.looseObject({
					id: text.nullish(),
					memberId: text.nullish(),
					contactId: text.nullish(),
					email: text.nullish(),
					name: text.nullish(),
					state: text.nullish(),
					sentAt: text.nullish(),
					deliveredAt: text.nullish(),
					firstSeenAt: text.nullish(),
					lastSeenAt: text.nullish(),
					seenCount: count.nullish(),
					answeredAt: text.nullish(),
				}),
			)
			.nullish(),
		currentRound: z
			.looseObject({
				round: count.nullish(),
				name: text.nullish(),
				response: map.nullish(),
				respondedByMemberId: text.nullish(),
				respondedByContactId: text.nullish(),
				respondedAt: text.nullish(),
				respondedChannel: text.nullish(),
				approvedSubjectVersion: text.nullish(),
				sideEffectStatus: text.nullish(),
				sideEffectError: text.nullish(),
			})
			.nullish(),
		createdByActorId: text.nullish(),
	}),
	'taskRequests.stageUpload': z.looseObject({
		uploadId: text.nullish(),
		slot: text.nullish(),
		name: text.nullish(),
		size: count.nullish(),
	}),
	'taskRequests.listEligiblePeople': z.looseObject({
		askees: z.array(
			z.looseObject({
				memberId: text.nullish(),
				name: text.nullish(),
				eligible: flag.nullish(),
				reason: text.nullish(),
			}),
		),
	}),
	'taskRequests.listReceived': z.looseObject({
		items: z.array(
			z.looseObject({
				id: text.nullish(),
				createdAt: text.nullish(),
				updatedAt: text.nullish(),
				taskId: text.nullish(),
				parentTaskId: text.nullish(),
				kind: text.nullish(),
				status: text.nullish(),
				effectiveStatus: text.nullish(),
				detail: text.nullish(),
				requestedSchema: z
					.looseObject({
						fields: z
							.array(
								z.union([
									z.looseObject({
										key: open.nullish(),
										label: open.nullish(),
										description: open.nullish(),
										required: open.nullish(),
										type: open.nullish(),
									}),
									z.looseObject({
										key: open.nullish(),
										label: open.nullish(),
										description: open.nullish(),
										required: open.nullish(),
										type: open.nullish(),
										slots: open.nullish(),
									}),
								]),
							)
							.nullish(),
						amount: z
							.looseObject({ value: count.nullish(), currency: text.nullish() })
							.nullish(),
						card: z
							.looseObject({
								category: text.nullish(),
								facts: z.array(text).nullish(),
								whatWillHappen: z.array(text).nullish(),
								whyNow: text.nullish(),
								preview: z
									.looseObject({
										label: text.nullish(),
										text: text.nullish(),
										byline: text.nullish(),
									})
									.nullish(),
								resource: z
									.looseObject({
										path: text.nullish(),
										items: z.array(open).nullish(),
									})
									.nullish(),
								diff: z
									.looseObject({
										label: text.nullish(),
										lines: z.array(open).nullish(),
										limit: count.nullish(),
									})
									.nullish(),
								changes: z
									.array(
										z.looseObject({
											title: open.nullish(),
											reason: open.nullish(),
											source: open.nullish(),
										}),
									)
									.nullish(),
							})
							.nullish(),
					})
					.nullish(),
				risk: text.nullish(),
				subject: z
					.looseObject({
						type: text.nullish(),
						id: text.nullish(),
						version: text.nullish(),
					})
					.nullish(),
				signOff: z
					.looseObject({
						statusId: text.nullish(),
						returnStatusId: text.nullish(),
					})
					.nullish(),
				cleared: z
					.looseObject({ at: text.nullish(), reason: text.nullish() })
					.nullish(),
				onApproveStatusId: text.nullish(),
				dueAt: text.nullish(),
				revision: count.nullish(),
				round: count.nullish(),
				requesterMemberId: text.nullish(),
				createdChannel: text.nullish(),
				recipients: z
					.array(
						z.looseObject({
							id: text.nullish(),
							memberId: text.nullish(),
							contactId: text.nullish(),
							email: text.nullish(),
							name: text.nullish(),
							state: text.nullish(),
							sentAt: text.nullish(),
							deliveredAt: text.nullish(),
							firstSeenAt: text.nullish(),
							lastSeenAt: text.nullish(),
							seenCount: count.nullish(),
							answeredAt: text.nullish(),
						}),
					)
					.nullish(),
				currentRound: z
					.looseObject({
						round: count.nullish(),
						name: text.nullish(),
						response: map.nullish(),
						respondedByMemberId: text.nullish(),
						respondedByContactId: text.nullish(),
						respondedAt: text.nullish(),
						respondedChannel: text.nullish(),
						approvedSubjectVersion: text.nullish(),
						sideEffectStatus: text.nullish(),
						sideEffectError: text.nullish(),
					})
					.nullish(),
				createdByActorId: text.nullish(),
				url: text.nullish(),
				requesterName: text.nullish(),
				parentTaskName: text.nullish(),
			}),
		),
		openCount: count.nullish(),
		nextCursor: text.nullish(),
	}),
	'taskRequests.listSent': z.looseObject({
		items: z.array(
			z.looseObject({
				id: text.nullish(),
				createdAt: text.nullish(),
				updatedAt: text.nullish(),
				taskId: text.nullish(),
				parentTaskId: text.nullish(),
				kind: text.nullish(),
				status: text.nullish(),
				effectiveStatus: text.nullish(),
				detail: text.nullish(),
				requestedSchema: z
					.looseObject({
						fields: z
							.array(
								z.union([
									z.looseObject({
										key: open.nullish(),
										label: open.nullish(),
										description: open.nullish(),
										required: open.nullish(),
										type: open.nullish(),
									}),
									z.looseObject({
										key: open.nullish(),
										label: open.nullish(),
										description: open.nullish(),
										required: open.nullish(),
										type: open.nullish(),
										slots: open.nullish(),
									}),
								]),
							)
							.nullish(),
						amount: z
							.looseObject({ value: count.nullish(), currency: text.nullish() })
							.nullish(),
						card: z
							.looseObject({
								category: text.nullish(),
								facts: z.array(text).nullish(),
								whatWillHappen: z.array(text).nullish(),
								whyNow: text.nullish(),
								preview: z
									.looseObject({
										label: text.nullish(),
										text: text.nullish(),
										byline: text.nullish(),
									})
									.nullish(),
								resource: z
									.looseObject({
										path: text.nullish(),
										items: z.array(open).nullish(),
									})
									.nullish(),
								diff: z
									.looseObject({
										label: text.nullish(),
										lines: z.array(open).nullish(),
										limit: count.nullish(),
									})
									.nullish(),
								changes: z
									.array(
										z.looseObject({
											title: open.nullish(),
											reason: open.nullish(),
											source: open.nullish(),
										}),
									)
									.nullish(),
							})
							.nullish(),
					})
					.nullish(),
				risk: text.nullish(),
				subject: z
					.looseObject({
						type: text.nullish(),
						id: text.nullish(),
						version: text.nullish(),
					})
					.nullish(),
				signOff: z
					.looseObject({
						statusId: text.nullish(),
						returnStatusId: text.nullish(),
					})
					.nullish(),
				cleared: z
					.looseObject({ at: text.nullish(), reason: text.nullish() })
					.nullish(),
				onApproveStatusId: text.nullish(),
				dueAt: text.nullish(),
				revision: count.nullish(),
				round: count.nullish(),
				requesterMemberId: text.nullish(),
				createdChannel: text.nullish(),
				recipients: z
					.array(
						z.looseObject({
							id: text.nullish(),
							memberId: text.nullish(),
							contactId: text.nullish(),
							email: text.nullish(),
							name: text.nullish(),
							state: text.nullish(),
							sentAt: text.nullish(),
							deliveredAt: text.nullish(),
							firstSeenAt: text.nullish(),
							lastSeenAt: text.nullish(),
							seenCount: count.nullish(),
							answeredAt: text.nullish(),
						}),
					)
					.nullish(),
				currentRound: z
					.looseObject({
						round: count.nullish(),
						name: text.nullish(),
						response: map.nullish(),
						respondedByMemberId: text.nullish(),
						respondedByContactId: text.nullish(),
						respondedAt: text.nullish(),
						respondedChannel: text.nullish(),
						approvedSubjectVersion: text.nullish(),
						sideEffectStatus: text.nullish(),
						sideEffectError: text.nullish(),
					})
					.nullish(),
				createdByActorId: text.nullish(),
				askeeLostAccess: flag.nullish(),
			}),
		),
		openCount: count.nullish(),
		nextCursor: text.nullish(),
	}),
	'timeEntries.list': z.looseObject({
		data: z.array(timeEntryExpandedReply),
		total: count.nullish(),
		limit: count.nullish(),
		hasMore: flag.nullish(),
		nextCursor: text.nullish(),
	}),
	'timeEntries.create': z.looseObject({
		id: text,
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		description: text.nullish(),
		start: text.nullish(),
		end: text.nullish(),
		manual: flag.nullish(),
		projectId: text.nullish(),
		memberId: text.nullish(),
		taskId: text.nullish(),
		taskNiceId: text.nullish(),
		taskName: text.nullish(),
		member: relatedReply.nullish(),
	}),
	'timeEntries.get': z.looseObject({
		id: text,
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		description: text.nullish(),
		start: text.nullish(),
		end: text.nullish(),
		manual: flag.nullish(),
		projectId: text.nullish(),
		memberId: text.nullish(),
		taskId: text.nullish(),
		taskNiceId: text.nullish(),
		taskName: text.nullish(),
		member: relatedReply.nullish(),
	}),
	'timeEntries.update': z.looseObject({
		id: text,
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		description: text.nullish(),
		start: text.nullish(),
		end: text.nullish(),
		manual: flag.nullish(),
		projectId: text.nullish(),
		memberId: text.nullish(),
		taskId: text.nullish(),
		taskNiceId: text.nullish(),
		taskName: text.nullish(),
		member: relatedReply.nullish(),
	}),
	'timeEntries.delete': z.null(),
	'timeEntries.search': z.looseObject({
		data: z.array(timeEntryExpandedReply),
		total: count.nullish(),
		limit: count.nullish(),
		hasMore: flag.nullish(),
		nextCursor: text.nullish(),
	}),
	'timeEntries.start': z.looseObject({
		id: text,
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		description: text.nullish(),
		start: text.nullish(),
		end: text.nullish(),
		manual: flag.nullish(),
		projectId: text.nullish(),
		memberId: text.nullish(),
		taskId: text.nullish(),
		taskNiceId: text.nullish(),
		taskName: text.nullish(),
	}),
	'timeEntries.stop': z.looseObject({
		id: text,
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		description: text.nullish(),
		start: text.nullish(),
		end: text.nullish(),
		manual: flag.nullish(),
		projectId: text.nullish(),
		memberId: text.nullish(),
		taskId: text.nullish(),
		taskNiceId: text.nullish(),
		taskName: text.nullish(),
	}),
	'webhooks.list': z.looseObject({
		data: z.array(webhookExpandedReply),
		total: count.nullish(),
		limit: count.nullish(),
		hasMore: flag.nullish(),
		nextCursor: text.nullish(),
	}),
	'webhooks.create': z.looseObject({
		id: text,
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		createdByActorId: text.nullish(),
		updatedByActorId: text.nullish(),
		createdByActorType: text.nullish(),
		updatedByActorType: text.nullish(),
		purgeAt: text.nullish(),
		deletedById: text.nullish(),
		name: text.nullish(),
		url: text.nullish(),
		events: z.array(text).nullish(),
		apiVersion: text.nullish(),
		active: flag.nullish(),
		createdById: text.nullish(),
		lastDeliveredAt: text.nullish(),
		failCount: count.nullish(),
		secret: text.nullish(),
	}),
	'webhooks.get': z.looseObject({
		id: text,
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		createdByActorId: text.nullish(),
		updatedByActorId: text.nullish(),
		createdByActorType: text.nullish(),
		updatedByActorType: text.nullish(),
		purgeAt: text.nullish(),
		deletedById: text.nullish(),
		name: text.nullish(),
		url: text.nullish(),
		events: z.array(text).nullish(),
		apiVersion: text.nullish(),
		active: flag.nullish(),
		createdById: text.nullish(),
		lastDeliveredAt: text.nullish(),
		failCount: count.nullish(),
		createdByActor: relatedReply.nullish(),
		updatedByActor: relatedReply.nullish(),
	}),
	'webhooks.update': z.looseObject({
		id: text,
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		createdByActorId: text.nullish(),
		updatedByActorId: text.nullish(),
		createdByActorType: text.nullish(),
		updatedByActorType: text.nullish(),
		purgeAt: text.nullish(),
		deletedById: text.nullish(),
		name: text.nullish(),
		url: text.nullish(),
		events: z.array(text).nullish(),
		apiVersion: text.nullish(),
		active: flag.nullish(),
		createdById: text.nullish(),
		lastDeliveredAt: text.nullish(),
		failCount: count.nullish(),
		createdByActor: relatedReply.nullish(),
		updatedByActor: relatedReply.nullish(),
	}),
	'webhooks.delete': z.null(),
	'webhooks.test': z.looseObject({
		idempotentReplay: flag.nullish(),
		delivered: flag.nullish(),
		statusCode: count.nullish(),
		error: text.nullish(),
	}),
	'webhooks.rotateSecret': z.looseObject({
		id: text,
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		createdByActorId: text.nullish(),
		updatedByActorId: text.nullish(),
		createdByActorType: text.nullish(),
		updatedByActorType: text.nullish(),
		purgeAt: text.nullish(),
		deletedById: text.nullish(),
		name: text.nullish(),
		url: text.nullish(),
		events: z.array(text).nullish(),
		apiVersion: text.nullish(),
		active: flag.nullish(),
		createdById: text.nullish(),
		lastDeliveredAt: text.nullish(),
		failCount: count.nullish(),
		secret: text.nullish(),
	}),
	'webhooks.listDeliveries': z.looseObject({
		data: z.array(
			z.looseObject({
				id: text.nullish(),
				webhookId: text.nullish(),
				eventType: text.nullish(),
				status: text.nullish(),
				responseStatus: count.nullish(),
				durationMs: count.nullish(),
				error: text.nullish(),
				createdAt: text.nullish(),
			}),
		),
		limit: count.nullish(),
		hasMore: flag.nullish(),
	}),
	'webhooks.restore': z.looseObject({
		id: text,
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		createdByActorId: text.nullish(),
		updatedByActorId: text.nullish(),
		createdByActorType: text.nullish(),
		updatedByActorType: text.nullish(),
		purgeAt: text.nullish(),
		deletedById: text.nullish(),
		name: text.nullish(),
		url: text.nullish(),
		events: z.array(text).nullish(),
		apiVersion: text.nullish(),
		active: flag.nullish(),
		createdById: text.nullish(),
		lastDeliveredAt: text.nullish(),
		failCount: count.nullish(),
	}),
};
