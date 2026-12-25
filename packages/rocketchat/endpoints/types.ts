import { FileInputSchema } from 'corsair/http';
import { z } from 'zod';

const day = z.iso.date();
// A day with a time and its zone.
const time = z.iso.datetime({ offset: true });
// A day, or a day with a time.
const moment = z.union([
	z.iso.date(),
	z.iso.datetime({ offset: true, local: true }),
]);
// The vendor leaves the shape of these objects open: customers and integrations name the keys.
const map = z.record(z.string(), z.json());

const phoneInput = z.strictObject({
	number: z.string().describe('The phone number. Spaces are removed.'),
	label: z
		.string()
		.max(50)
		.optional()
		.describe('A label for the number, for example Work.'),
});
const attachmentInput = z.strictObject({
	audio_url: z.string().optional().describe('URL of an audio file'),
	author_icon: z
		.string()
		.optional()
		.describe("Displays a tiny icon to the left of the author's name."),
	author_link: z
		.string()
		.optional()
		.describe(
			"Providing this makes the author's name clickable and points to the provided link.",
		),
	author_name: z.string().optional().describe('Name of the author.'),
	collapsed: z
		.boolean()
		.optional()
		.describe(
			'Causes the image, audio, and video sections to be displayed as collapsed when set to true.',
		),
	color: z
		.string()
		.optional()
		.describe('Color of the line beside the attachment, such as #ff0000'),
	fields: z
		.array(
			z.strictObject({
				short: z
					.boolean()
					.optional()
					.describe('Whether this field should be a short field.'),
				title: z.string().describe('The title of this field.'),
				value: z
					.string()
					.describe(
						'The value of this field, displayed underneath the title value.',
					),
			}),
		)
		.optional(),
	image_url: z
		.string()
		.optional()
		.describe('The URL of the image to display in the attachment.'),
	message_link: z
		.string()
		.optional()
		.describe('Link behind the time. It needs ts.'),
	text: z
		.string()
		.optional()
		.describe('The text to display in the attachment.'),
	thumb_url: z
		.string()
		.optional()
		.describe(
			'The URL of a thumbnail image to display to the left of the attachment text.',
		),
	title: z
		.string()
		.optional()
		.describe(
			'Title to display for this attachment, displays under the author.',
		),
	title_link: z
		.string()
		.optional()
		.describe(
			'Providing this makes the title clickable, pointing to this link.',
		),
	title_link_download: z
		.boolean()
		.optional()
		.describe(
			'When this is true, a download icon appears and clicking this saves the link to file.',
		),
	ts: z
		.string()
		.optional()
		.describe('Displays the time next to the text portion.'),
	video_url: z.string().optional().describe('URL of a video file'),
});
const textInput = z.looseObject({
	type: z.enum(['plain_text', 'mrkdwn']).describe('plain_text or mrkdwn'),
	text: z.string().describe('The text'),
	emoji: z.boolean().optional().describe('Show emoji codes as emoji'),
});
const accessoryInput = z.looseObject({
	type: z
		.string()
		.describe(
			'Kind of element, such as button, static_select, overflow, datepicker or image. In a context block also plain_text or mrkdwn.',
		),
	actionId: z.string().min(1).optional().describe('Your own ID for the action'),
	blockId: z.string().min(1).optional().describe('Your own ID for the block'),
	appId: z
		.string()
		.min(1)
		.optional()
		.describe('ID of the installed app that gets the clicks'),
	text: z
		.union([z.string(), textInput])
		.optional()
		.describe('Text of a button as an object, or the words of a text element'),
	value: z.string().optional().describe('Value the app gets'),
	url: z.string().optional().describe('Page a button opens'),
	style: z
		.enum(['primary', 'secondary', 'danger', 'success', 'warning'])
		.optional()
		.describe('Look of a button'),
	placeholder: textInput.optional().describe('Shown while nothing is chosen'),
	options: z
		.array(
			z.strictObject({
				text: textInput.describe('Text of the choice'),
				value: z.string().describe('Value the app gets'),
			}),
		)
		.optional()
		.describe('The choices'),
	imageUrl: z.string().optional().describe('Address of the picture'),
	altText: z.string().optional().describe('What the picture shows'),
});
const messageRecord = z.looseObject({
	rid: z.string().nullish(),
	msg: z.string().nullish(),
	ts: z.string().nullish(),
	u: z
		.looseObject({
			_id: z.string().nullish(),
			username: z.string().nullish(),
			name: z.string().nullish(),
		})
		.nullish(),
	md: z.json().nullish(),
	mentions: z.json().nullish(),
	channels: z.array(map).nullish(),
	urls: z.json().nullish(),
	_updatedAt: z.string().nullish(),
	_id: z.string().nullish(),
});
const messageRecord2 = z.looseObject({
	_id: z.string().nullish(),
	rid: z.string().nullish(),
	msg: z.string().nullish(),
	ts: z.string().nullish(),
	u: z
		.looseObject({
			_id: z.string().nullish(),
			username: z.string().nullish(),
			name: z.string().nullish(),
		})
		.nullish(),
	_updatedAt: z.string().nullish(),
	mentions: z.json().nullish(),
	channels: z.array(map).nullish(),
});
const messageRecord3 = z.looseObject({
	_id: z.string().nullish(),
	rid: z.string().nullish(),
	msg: z.string().nullish(),
	ts: z.string().nullish(),
	u: z
		.looseObject({
			_id: z.string().nullish(),
			username: z.string().nullish(),
			name: z.string().nullish(),
		})
		.nullish(),
	_updatedAt: z.string().nullish(),
	urls: z.json().nullish(),
	mentions: z.json().nullish(),
	channels: z.array(map).nullish(),
	md: z.json().nullish(),
	pinned: z.boolean().nullish(),
	pinnedAt: z.string().nullish(),
	pinnedBy: z
		.looseObject({ _id: z.string().nullish(), username: z.string().nullish() })
		.nullish(),
	reactions: z.json().nullish(),
	starred: z.array(map).nullish(),
	replies: z.array(z.string()).nullish(),
	tcount: z.number().nullish(),
	tlm: z.string().nullish(),
});
const identifyRecord = z.looseObject({
	format: z.string().nullish(),
	size: z
		.looseObject({ width: z.number().nullish(), height: z.number().nullish() })
		.nullish(),
});
const integrationRecord = z.looseObject({
	_id: z.string().nullish(),
	enabled: z.boolean().nullish(),
	username: z.string().nullish(),
	alias: z.string().nullish(),
	avatar: z.string().nullish(),
	name: z.string().nullish(),
	triggerWords: z.array(z.string()).nullish(),
	urls: z.json().nullish(),
	script: z.string().nullish(),
	scriptEnabled: z.boolean().nullish(),
	impersonateUser: z.boolean().nullish(),
	scriptCompiled: z.string().nullish(),
	scriptError: z.json().nullish(),
	type: z.string().nullish(),
	userId: z.string().nullish(),
	channel: z.array(z.string()).nullish(),
	_createdAt: z.string().nullish(),
	_createdBy: z
		.looseObject({ username: z.string().nullish(), _id: z.string().nullish() })
		.nullish(),
	_updatedAt: z.string().nullish(),
});
const channelRecord = z.looseObject({
	_id: z.string().nullish(),
	name: z.string().nullish(),
	t: z.string().nullish(),
	usernames: z.array(z.string()).nullish(),
	msgs: z.number().nullish(),
	u: z
		.looseObject({ _id: z.string().nullish(), username: z.string().nullish() })
		.nullish(),
	ts: z.string().nullish(),
	ro: z.boolean().nullish(),
	sysMes: z.boolean().nullish(),
	_updatedAt: z.string().nullish(),
});
const channelRecord2 = z.looseObject({
	_id: z.string().nullish(),
	name: z.string().nullish(),
	t: z.string().nullish(),
	msgs: z.number().nullish(),
	u: z
		.looseObject({ _id: z.string().nullish(), username: z.string().nullish() })
		.nullish(),
	ts: z.string().nullish(),
	ro: z.boolean().nullish(),
	sysMes: z.boolean().nullish(),
	_updatedAt: z.string().nullish(),
	usernames: z.array(z.string()).nullish(),
	joinCodeRequired: z.boolean().nullish(),
	muted: z.array(z.string()).nullish(),
});
const lastMessageRecord = z.looseObject({
	_id: z.string().nullish(),
	t: z.string().nullish(),
	msg: z.string().nullish(),
	groupable: z.boolean().nullish(),
	blocks: z
		.array(
			z.looseObject({
				type: z.string().nullish(),
				blockId: z.string().nullish(),
				callId: z.string().nullish(),
				appId: z.string().nullish(),
			}),
		)
		.nullish(),
	ts: z.string().nullish(),
	u: z
		.looseObject({
			_id: z.string().nullish(),
			username: z.string().nullish(),
			name: z.string().nullish(),
		})
		.nullish(),
	rid: z.string().nullish(),
	_updatedAt: z.string().nullish(),
	urls: z.json().nullish(),
	mentions: z.json().nullish(),
	channels: z.array(map).nullish(),
});
const channelRecord3 = z.looseObject({
	_id: z.string().nullish(),
	fname: z.string().nullish(),
	customFields: z.json().nullish(),
	description: z.string().nullish(),
	broadcast: z.boolean().nullish(),
	encrypted: z.boolean().nullish(),
	federated: z.boolean().nullish(),
	name: z.string().nullish(),
	t: z.string().nullish(),
	msgs: z.number().nullish(),
	usersCount: z.number().nullish(),
	u: z
		.looseObject({ _id: z.string().nullish(), username: z.string().nullish() })
		.nullish(),
	ts: z.string().nullish(),
	ro: z.boolean().nullish(),
	default: z.boolean().nullish(),
	sysMes: z.boolean().nullish(),
	_updatedAt: z.string().nullish(),
	lm: z.string().nullish(),
	lastMessage: lastMessageRecord.nullish(),
});
const teamRecord = z.looseObject({
	_id: z.string().nullish(),
	name: z.string().nullish(),
	type: z.number().nullish(),
	createdAt: z.string().nullish(),
	createdBy: z
		.looseObject({ _id: z.string().nullish(), username: z.string().nullish() })
		.nullish(),
	_updatedAt: z.string().nullish(),
	roomId: z.string().nullish(),
});
const lastMessageRecord2 = z.looseObject({
	_id: z.string().nullish(),
	rid: z.string().nullish(),
	msg: z.string().nullish(),
	ts: z.string().nullish(),
	u: z
		.looseObject({
			_id: z.string().nullish(),
			username: z.string().nullish(),
			name: z.string().nullish(),
		})
		.nullish(),
	_updatedAt: z.string().nullish(),
	urls: z.json().nullish(),
	mentions: z.json().nullish(),
	channels: z.array(map).nullish(),
	md: z.json().nullish(),
});
const cursorRecord = z.looseObject({
	next: z.string().nullish(),
	previous: z.string().nullish(),
});
const fileRecord = z.looseObject({
	_id: z.string().nullish(),
	name: z.string().nullish(),
	type: z.string().nullish(),
	size: z.number().nullish(),
	format: z.string().nullish(),
});
const subscriptionRecord = z.looseObject({
	_id: z.string().nullish(),
	open: z.boolean().nullish(),
	alert: z.boolean().nullish(),
	unread: z.number().nullish(),
	userMentions: z.number().nullish(),
	groupMentions: z.number().nullish(),
	ts: z.string().nullish(),
	rid: z.string().nullish(),
	name: z.string().nullish(),
	fname: z.string().nullish(),
	t: z.string().nullish(),
	u: z
		.looseObject({
			_id: z.string().nullish(),
			username: z.string().nullish(),
			name: z.string().nullish(),
		})
		.nullish(),
	_updatedAt: z.string().nullish(),
	ls: z.string().nullish(),
	draft: z.string().nullish(),
	threadDrafts: z.record(z.string(), z.string().nullable()).nullish(),
});
const roomRecord = z.looseObject({
	_id: z.string().nullish(),
	fname: z.string().nullish(),
	customFields: z.json().nullish(),
	description: z.string().nullish(),
	broadcast: z.boolean().nullish(),
	encrypted: z.boolean().nullish(),
	federated: z.boolean().nullish(),
	name: z.string().nullish(),
	t: z.string().nullish(),
	msgs: z.number().nullish(),
	usersCount: z.number().nullish(),
	u: z
		.looseObject({ _id: z.string().nullish(), username: z.string().nullish() })
		.nullish(),
	ts: z.string().nullish(),
	ro: z.boolean().nullish(),
	default: z.boolean().nullish(),
	sysMes: z.boolean().nullish(),
	_updatedAt: z.string().nullish(),
	lm: z.string().nullish(),
	lastMessage: lastMessageRecord.nullish(),
	teamId: z.string().nullish(),
	teamDefault: z.boolean().nullish(),
});
const updateRecord = z.looseObject({
	_id: z.string().nullish(),
	name: z.string().nullish(),
	aliases: z.json().nullish(),
	extension: z.string().nullish(),
	_updatedAt: z.string().nullish(),
});
const statuseRecord = z.looseObject({
	_id: z.string().nullish(),
	name: z.string().nullish(),
	statusType: z.string().nullish(),
	_updatedAt: z.string().nullish(),
});
const contactRecord = z.looseObject({
	_id: z.string().nullish(),
	source: z.string().nullish(),
	displayName: z.string().nullish(),
	givenName: z.string().nullish(),
	surname: z.string().nullish(),
	companyName: z.string().nullish(),
	officeLocation: z.string().nullish(),
	emails: z
		.array(
			z.looseObject({
				address: z.string().nullish(),
				label: z.string().nullish(),
			}),
		)
		.nullish(),
	phones: z
		.array(
			z.looseObject({
				raw: z.string().nullish(),
				e164: z.string().nullish(),
				label: z.string().nullish(),
			}),
		)
		.nullish(),
	categories: z.array(z.string()).nullish(),
	favorite: z.boolean().nullish(),
	syncProvider: z.string().nullish(),
	_updatedAt: z.string().nullish(),
});
const reportedUserRecord = z.looseObject({
	_id: z.string().nullish(),
	createdAt: z.string().nullish(),
	username: z.string().nullish(),
	emails: z
		.array(
			z.looseObject({
				address: z.string().nullish(),
				verified: z.boolean().nullish(),
			}),
		)
		.nullish(),
	name: z.string().nullish(),
});
const wizardRecord = z.looseObject({
	organizationType: z.string().nullish(),
	industry: z.string().nullish(),
	size: z.string().nullish(),
	country: z.string().nullish(),
	language: z.string().nullish(),
	serverType: z.string().nullish(),
	registerServer: z.boolean().nullish(),
});
const uniqueContactsOfLastMonthRecord = z.looseObject({
	contactsCount: z.number().nullish(),
	conversationsCount: z.number().nullish(),
	sources: z.array(map).nullish(),
});
const osRecord = z.looseObject({
	type: z.string().nullish(),
	platform: z.string().nullish(),
	arch: z.string().nullish(),
	release: z.string().nullish(),
	uptime: z.number().nullish(),
	loadavg: z.array(z.number()).nullish(),
	totalmem: z.number().nullish(),
	freemem: z.number().nullish(),
	cpus: z
		.array(
			z.looseObject({
				model: z.string().nullish(),
				speed: z.number().nullish(),
				times: z
					.looseObject({
						user: z.number().nullish(),
						nice: z.number().nullish(),
						sys: z.number().nullish(),
						idle: z.number().nullish(),
						irq: z.number().nullish(),
					})
					.nullish(),
			}),
		)
		.nullish(),
});
const migrationRecord = z.looseObject({
	_id: z.string().nullish(),
	_updatedAt: z.string().nullish(),
	locked: z.boolean().nullish(),
	version: z.number().nullish(),
});
const appsRecord = z.looseObject({
	engineVersion: z.string().nullish(),
	totalInstalled: z.number().nullish(),
	totalActive: z.number().nullish(),
	totalFailed: z.number().nullish(),
	totalPrivateApps: z.number().nullish(),
	totalPrivateAppsEnabled: z.number().nullish(),
});
const servicesRecord = z.looseObject({
	ldap: z.json().nullish(),
	saml: z
		.looseObject({
			enabled: z.json().nullish(),
			users: z.json().nullish(),
			signatureValidationType: z.string().nullish(),
			generateUsername: z.string().nullish(),
			updateSubscriptionsOnLogin: z.string().nullish(),
			syncRoles: z.string().nullish(),
			userDataCustomFieldMap: z.boolean().nullish(),
		})
		.nullish(),
	cas: z
		.looseObject({
			enabled: z.boolean().nullish(),
			users: z.json().nullish(),
			allowUserCreation: z.boolean().nullish(),
			alwaysSyncUserData: z.boolean().nullish(),
		})
		.nullish(),
	oauth: z
		.looseObject({
			apple: z
				.looseObject({
					enabled: z.boolean().nullish(),
					users: z.json().nullish(),
				})
				.nullish(),
			github: z
				.looseObject({
					enabled: z.boolean().nullish(),
					users: z.json().nullish(),
				})
				.nullish(),
			gitlab: z
				.looseObject({
					enabled: z.boolean().nullish(),
					users: z.json().nullish(),
				})
				.nullish(),
			google: z
				.looseObject({
					enabled: z.boolean().nullish(),
					users: z.json().nullish(),
				})
				.nullish(),
			nextcloud: z
				.looseObject({
					enabled: z.boolean().nullish(),
					users: z.json().nullish(),
				})
				.nullish(),
			custom: map.nullish(),
		})
		.nullish(),
});
const importerRecord = z.looseObject({
	totalCSVImportedUsers: z.number().nullish(),
	totalHipchatEnterpriseImportedUsers: z.number().nullish(),
	totalSlackImportedUsers: z.number().nullish(),
	totalSlackUsersImportedUsers: z.number().nullish(),
});
const videoConfRecord = z.looseObject({
	videoConference: z
		.looseObject({ started: z.number().nullish(), ended: z.number().nullish() })
		.nullish(),
	direct: z
		.looseObject({
			calling: z.number().nullish(),
			started: z.number().nullish(),
			ended: z.number().nullish(),
		})
		.nullish(),
	livechat: z
		.looseObject({ started: z.number().nullish(), ended: z.number().nullish() })
		.nullish(),
	settings: z.json().nullish(),
});
const contactVerificationRecord = z.looseObject({
	totalContacts: z.number().nullish(),
	totalUnknownContacts: z.number().nullish(),
	totalMergedContacts: z.json().nullish(),
	totalConflicts: z.number().nullish(),
	totalResolvedConflicts: z.json().nullish(),
	totalBlockedContacts: z.number().nullish(),
	totalPartiallyBlockedContacts: z.number().nullish(),
	totalFullyBlockedContacts: z.number().nullish(),
	totalVerifiedContacts: z.number().nullish(),
	avgChannelsPerContact: z.number().nullish(),
	totalContactsWithoutChannels: z.number().nullish(),
	totalImportedContacts: z.json().nullish(),
	totalUpsellViews: z.json().nullish(),
	totalUpsellClicks: z.json().nullish(),
});
const integrationsRecord = z.looseObject({
	totalIntegrations: z.number().nullish(),
	totalIncoming: z.number().nullish(),
	totalIncomingActive: z.number().nullish(),
	totalOutgoing: z.number().nullish(),
	totalOutgoingActive: z.number().nullish(),
	totalWithScriptEnabled: z.number().nullish(),
});
const enterpriseRecord = z.looseObject({
	modules: z.array(z.string()).nullish(),
	tags: z.array(z.string()).nullish(),
	seatRequests: z.number().nullish(),
	livechatTags: z.number().nullish(),
	cannedResponses: z.number().nullish(),
	slas: z.number().nullish(),
	omnichannelRoomsWithPriorities: z.number().nullish(),
	omnichannelRoomsWithSlas: z.number().nullish(),
	businessUnits: z.number().nullish(),
	omnichannelPdfTranscriptSucceeded: z.number().nullish(),
	livechatMonitors: z.number().nullish(),
});
const teamsRecord = z.looseObject({
	totalTeams: z.number().nullish(),
	totalRoomsInsideTeams: z.number().nullish(),
	totalDefaultRoomsInsideTeams: z.number().nullish(),
});
const matrixFederationRecord = z.looseObject({
	enabled: z.boolean().nullish(),
	maximumSizeOfPublicRoomsUsers: z.boolean().nullish(),
	biggestRoom: z.string().nullish(),
	smallestRoom: z.string().nullish(),
	amountOfExternalUsers: z.number().nullish(),
	amountOfFederatedRooms: z.number().nullish(),
	externalConnectedServers: z
		.looseObject({
			quantity: z.number().nullish(),
			servers: z.array(map).nullish(),
		})
		.nullish(),
});
const createdAtInput = z.strictObject({
	start: moment.optional().describe('From this time on, in ISO 8601'),
	end: moment.optional().describe('Up to this time, in ISO 8601'),
});
const vRecord = z.looseObject({
	_id: z.string().nullish(),
	username: z.string().nullish(),
	status: z.string().nullish(),
	lastMessageTs: z.string().nullish(),
});
const channelRecord4 = z.looseObject({
	name: z.string().nullish(),
	visitor: z
		.looseObject({
			visitorId: z.string().nullish(),
			source: z.looseObject({ type: z.string().nullish() }).nullish(),
		})
		.nullish(),
	blocked: z.boolean().nullish(),
	verified: z.boolean().nullish(),
	details: z
		.looseObject({
			type: z.string().nullish(),
			destination: z.string().nullish(),
		})
		.nullish(),
	lastChat: z
		.looseObject({ _id: z.string().nullish(), ts: z.string().nullish() })
		.nullish(),
});
const channelRecord5 = z.looseObject({
	name: z.string().nullish(),
	visitor: z
		.looseObject({
			visitorId: z.string().nullish(),
			source: z.looseObject({ type: z.string().nullish() }).nullish(),
		})
		.nullish(),
	blocked: z.boolean().nullish(),
	verified: z.boolean().nullish(),
	details: z
		.looseObject({
			type: z.string().nullish(),
			destination: z.string().nullish(),
		})
		.nullish(),
	lastChat: z
		.looseObject({ _id: z.string().nullish(), ts: z.string().nullish() })
		.nullish(),
	field: z.string().nullish(),
	value: z.json().nullish(),
	verifiedAt: z.string().nullish(),
});
const visitorInput = z.strictObject({
	visitorId: z
		.string()
		.min(1)
		.describe(
			'The visitor ID of the contact that you want to block. To get the visitor ID, use the matching list or search operation.',
		),
	source: z
		.strictObject({
			type: z
				.string()
				.describe(
					'The type of channel from which you want to block the contact.',
				),
		})
		.describe(
			'The source object contains the channels from which you want to block the contact. To get the room types, use the matching list or search operation.',
		),
});
const departmentRecord = z.looseObject({
	_id: z.string().nullish(),
	agentId: z.string().nullish(),
	departmentId: z.string().nullish(),
	_updatedAt: z.string().nullish(),
	count: z.number().nullish(),
	departmentEnabled: z.boolean().nullish(),
	order: z.number().nullish(),
	username: z.string().nullish(),
});
const departmentInput = z.strictObject({
	enabled: z.boolean().describe('Whether you want to enable the department.'),
	showOnRegistration: z
		.boolean()
		.describe(
			'You can let visitors choose the department they want to talk to. The option will appear to your customer in the Livechat widget.',
		),
	name: z.string().describe('The name of the department you are creating.'),
	email: z.string().describe('The email ID associated with the department.'),
	showOnOfflineForm: z
		.boolean()
		.describe(
			'If you want your department to be displayed during off-business hours.',
		),
	description: z
		.string()
		.optional()
		.describe('A description of your department.'),
	requestTagBeforeClosingChat: z
		.boolean()
		.optional()
		.describe(
			'Agents must add a tag before they end a conversation. It needs chatClosingTags.',
		),
	chatClosingTags: z
		.array(z.string())
		.optional()
		.describe('The tags agents can choose then'),
	fallbackForwardDepartment: z
		.string()
		.optional()
		.describe(
			'Department that gets the conversations when nobody is online here',
		),
	departmentsAllowedToForward: z
		.array(z.string())
		.optional()
		.describe('Departments that conversations can be moved to'),
	allowReceiveForwardOffline: z
		.boolean()
		.optional()
		.describe('Take moved conversations while nobody is online'),
});
const unitDataInput = z.strictObject({
	name: z.string().describe('The name of the unit that you are creating.'),
	visibility: z
		.string()
		.describe('The visibility of the unit. For example, public or private.'),
});
const unitMonitorInput = z.strictObject({
	monitorId: z
		.string()
		.min(1)
		.describe('The monitor ID that you want to add to the unit.'),
	username: z.string().describe('The user name of the monitor.'),
});
const unitDepartmentInput = z.strictObject({
	departmentId: z
		.string()
		.min(1)
		.describe('The department ID that you want to add to the unit.'),
});
const slaRecord = z.looseObject({
	_id: z.string().nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	dueTimeInMinutes: z.number().nullish(),
	_updatedAt: z.string().nullish(),
});
const startRecord = z.looseObject({
	time: z.string().nullish(),
	utc: z
		.looseObject({
			dayOfWeek: z.string().nullish(),
			time: z.string().nullish(),
		})
		.nullish(),
	cron: z
		.looseObject({
			dayOfWeek: z.string().nullish(),
			time: z.string().nullish(),
		})
		.nullish(),
});
const triggerRecord = z.looseObject({
	_id: z.string().nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	enabled: z.boolean().nullish(),
	runOnce: z.boolean().nullish(),
	conditions: z
		.array(
			z.looseObject({ name: z.string().nullish(), value: z.json().nullish() }),
		)
		.nullish(),
	actions: z
		.array(
			z.looseObject({
				name: z.string().nullish(),
				params: z
					.looseObject({
						sender: z.string().nullish(),
						msg: z.string().nullish(),
					})
					.nullish(),
			}),
		)
		.nullish(),
	_updatedAt: z.string().nullish(),
});

export const rocketchatEndpointInputSchemas = {
	'me.get': z.strictObject({}),
	'me.update': z.strictObject({
		data: z
			.strictObject({
				nickname: z.string().optional().describe('The nickname of the user.'),
				bio: z.string().optional().describe('The bio of the user.'),
				username: z.string().optional().describe('The username of the user.'),
				name: z.string().optional().describe('Name of the user.'),
				statusType: z
					.enum(['online', 'away', 'busy', 'offline'])
					.optional()
					.describe(
						'The status type of the user. It can be online, busy, away, or offline.',
					),
				statusText: z
					.string()
					.optional()
					.describe('The status text of the user.'),
			})
			.describe('The fields to change'),
		customFields: map
			.optional()
			.describe('Custom fields by name, as defined in the workspace settings'),
	}),
	'me.getPreferences': z.strictObject({}),
	'me.setPreferences': z.strictObject({
		data: z
			.strictObject({
				language: z
					.string()
					.optional()
					.describe('The preferred language for the user.'),
				newRoomNotification: z
					.string()
					.optional()
					.describe(
						'The sound for new room notifications. The notification sounds are customizable, you can check the preferences in your workspace account for the list of options available.',
					),
				newMessageNotification: z
					.string()
					.optional()
					.describe(
						'New message notification sound. The notification sounds are customizable, you can check the preferences in your workspace account for the list of options available.',
					),
				muteFocusedConversations: z
					.boolean()
					.optional()
					.describe(
						'When set to true, open and active rooms will not create notification sounds.',
					),
				clockMode: z
					.number()
					.int()
					.optional()
					.describe(
						'The valid display formats for the clock. You can enter the values 0, 1, or 2. 0: System default 1: 12-hour clock 2: 24-hour clock',
					),
				useEmojis: z.boolean().optional().describe('Use emojis.'),
				convertAsciiEmoji: z
					.boolean()
					.optional()
					.describe('Convert ASCII emojis.'),
				saveMobileBandwidth: z
					.boolean()
					.optional()
					.describe('Save mobile bandwidth.'),
				collapseMediaByDefault: z
					.boolean()
					.optional()
					.describe('Collapse media by default.'),
				autoImageLoad: z
					.boolean()
					.optional()
					.describe('Load images automatically.'),
				emailNotificationMode: z
					.string()
					.optional()
					.describe(
						'The preferred mode for email notifications. The options are: all: Get desktop notifications for all messages. mentions: Get the notifications only for mentions. nothing: Get no desktop notifications.',
					),
				unreadAlert: z
					.boolean()
					.optional()
					.describe(
						'A boolean value indicates whether the user has enabled the option.',
					),
				notificationsSoundVolume: z
					.number()
					.int()
					.optional()
					.describe('The sound volume for notifications.'),
				desktopNotifications: z
					.string()
					.optional()
					.describe(
						'The type of desktop notifications. all: Get desktop notifications for all messages. mentions: Get the notifications only for mentions. nothing: Get no desktop notifications.',
					),
				pushNotifications: z
					.string()
					.optional()
					.describe(
						'The type of push notifications. all: Get push notifications for all messages. mentions: Get the notifications only for mentions. nothing: Get no push notifications.',
					),
				enableAutoAway: z
					.boolean()
					.optional()
					.describe(
						'Update the status as away after a certain amount of idle time.',
					),
				hideUsernames: z.boolean().optional().describe('Hide usernames.'),
				hideRoles: z.boolean().optional().describe('Hide roles.'),
				displayAvatars: z
					.boolean()
					.optional()
					.describe('Display user avatars.'),
				hideFlexTab: z
					.boolean()
					.optional()
					.describe(
						'Automatically close the right sidebar in rooms when you click outside them.',
					),
				sendOnEnter: z
					.string()
					.optional()
					.describe(
						'Set how you want the Enter key to behave when sending messages. Normal - Send messages with the Enter key. Alternative - Send messages with Enter + Ctrl/Alt/Shift/Cmd. Desktop - Send messages with Enter only on the desktop.',
					),
				idleTimeLimit: z
					.number()
					.int()
					.optional()
					.describe(
						'The time limit that is to be considered as idle time. After this time, the user status changes to away.',
					),
				sidebarShowFavorites: z
					.boolean()
					.optional()
					.describe('Show favorites on the sidebar.'),
				sidebarShowUnread: z
					.boolean()
					.optional()
					.describe('Show unread messages in the sidebar.'),
				sidebarSortby: z
					.string()
					.optional()
					.describe(
						'To sort the messages in the sidebar alphabetically or by activity. The values can be: activity alphabetical',
					),
				sidebarViewMode: z
					.string()
					.optional()
					.describe(
						'The view mode of the sidebar. The values can be: extended medium condensed',
					),
				sidebarDisplayAvatar: z
					.boolean()
					.optional()
					.describe('Display avatars in the sidebar.'),
				sidebarGroupByType: z
					.boolean()
					.optional()
					.describe('Show the grouped values in the sidebar.'),
				notifyCalendarEvents: z
					.boolean()
					.optional()
					.describe(
						'If you are using Outlook Calendar in your workspace, you can enable or disable calendar event notifications using this field.',
					),
				themeAppearence: z
					.string()
					.optional()
					.describe(
						'Your preferrred workspace theme. The options are: light dark auto high-contrast',
					),
				masterVolume: z
					.number()
					.optional()
					.describe(
						'Control the volume for all sounds coming from your workspace.',
					),
				alsoSendThreadToChannel: z
					.enum(['default', 'always', 'never'])
					.optional()
					.describe(
						'When replying to a thread, select how your replies should be sent to the room: never: Thread replies are not sent to the channel. always: Thread replies are sent to the channel. default: Defaults to the workspace settings set by the admin.',
					),
				desktopNotificationRequireInteraction: z
					.boolean()
					.optional()
					.describe(
						'When set to true, notifications will remain in the notification panel until they are visited or closed.',
					),
				showThreadsInMainChannel: z
					.boolean()
					.optional()
					.describe(
						"When set to true, all replies under a thread will also be displayed directly in the main room. When disabled, they're displayed based on the sender's choice.",
					),
				fontSize: z
					.string()
					.optional()
					.describe('The font size. The options are: small medium large'),
				receiveLoginDetectionEmail: z
					.boolean()
					.optional()
					.describe(
						'Set this option to true to get an email notification whenever a login is made to your account.',
					),
				omnichannelTranscriptPDF: z
					.boolean()
					.optional()
					.describe(
						'Set to true to always export the transcript as PDF at the end of Omnichannel conversations.',
					),
				omnichannelHideConversationAfterClosing: z
					.boolean()
					.optional()
					.describe(
						'Set to true to redirect agents to the home page after closing a conversation.',
					),
				enableMobileRinging: z
					.boolean()
					.optional()
					.describe(
						'If you are using the Rocket.Chat Voice feature, you can set this field to true for mobile call notifications.',
					),
				utcOffset: z
					.number()
					.optional()
					.describe(
						"The user's UTC offset in hours. Used to localize times such as notification schedules.",
					),
			})
			.describe('The fields to change'),
	}),
	'me.setPhones': z.strictObject({
		data: z
			.strictObject({
				phones: z
					.array(phoneInput)
					.describe(
						'All phone numbers the profile should have, up to 10. An empty list removes them.',
					),
			})
			.describe('The fields to change'),
	}),
	'me.setPreferenceLists': z.strictObject({
		data: z
			.strictObject({
				highlights: z
					.array(z.string())
					.optional()
					.describe('All words that notify you'),
				statusVisibilityDenied: z
					.array(z.string())
					.optional()
					.describe(
						"Usernames of everyone who can't see your status. An empty list lets everyone see it.",
					),
				sidebarCategories: z
					.array(
						z.strictObject({
							_id: z
								.string()
								.min(1)
								.describe(
									'The category ID. For system groups, this is the group key, for example Favorites, Channels, Direct_Messages, Discussions, or Teams.',
								),
							name: z.string().min(1).max(30).describe('The category name.'),
							default: z
								.boolean()
								.optional()
								.describe(
									'Whether the entry is a system group rather than a custom category.',
								),
							showUnreads: z
								.boolean()
								.optional()
								.describe('Whether to show unread rooms in the category.'),
							keepUnreadsOnTop: z
								.boolean()
								.optional()
								.describe(
									'Whether to keep unread rooms at the top of the category.',
								),
						}),
					)
					.optional()
					.describe('All categories of the sidebar, in order'),
				dontAskAgainList: z
					.array(
						z.strictObject({
							action: z.string().optional(),
							label: z.string().optional(),
						}),
					)
					.optional()
					.describe('All warnings that stay hidden'),
			})
			.describe('The lists to replace. Lists you leave out stay.'),
	}),
	'me.setStatus': z.strictObject({
		message: z
			.string()
			.optional()
			.describe(
				'Your status text. Leaving this out keeps the text, except with online.',
			),
		status: z
			.enum(['online', 'away', 'busy', 'offline'])
			.optional()
			.describe(
				'Your status. Setting online without a message clears the text and any status you set by hand.',
			),
		expiresAt: moment
			.optional()
			.describe(
				'When the status ends, in ISO 8601. It must be in the future. Your earlier status then comes back.',
			),
	}),
	'me.setAvatar': z.strictObject({
		avatarUrl: z
			.string()
			.describe('URL of the picture. Rocket.Chat downloads it.'),
	}),
	'me.resetAvatar': z.strictObject({}),
	'messages.post': z.strictObject({
		alias: z
			.string()
			.optional()
			.describe(
				'The name to display on the message instead of your name. Your username is still displayed.',
			),
		avatar: z
			.string()
			.optional()
			.describe('The URL of an image to display as the message avatar.'),
		emoji: z
			.string()
			.optional()
			.describe('An emoji to display as the message avatar.'),
		roomId: z
			.union([z.string().min(1), z.array(z.string().min(1))])
			.describe(
				'#channel, @username, room name or room ID. A list posts the message to each.',
			),
		text: z.string().optional().describe('The message text to send.'),
		parseUrls: z
			.boolean()
			.optional()
			.describe(
				'Set to false to stop the server from extracting URLs from text. The message is saved with no urls and no link preview. When the message has attachments, the default is false, and no link preview is generated even with true.',
			),
		attachments: z
			.array(attachmentInput)
			.optional()
			.describe('Attachments, such as pictures and links with a title'),
		tmid: z
			.string()
			.optional()
			.describe(
				'The message ID of the original message to reply to or to create a thread on. Only available with roomId.',
			),
		customFields: map
			.optional()
			.describe('Custom fields by name, as defined in the workspace settings'),
	}),
	'messages.send': z.strictObject({
		message: z
			.strictObject({
				rid: z
					.string()
					.describe('The room ID where the message is to be sent.'),
				msg: z.string().optional().describe('The message text to send.'),
				alias: z
					.string()
					.optional()
					.describe(
						'The name to display on the message instead of your name. Your username is still displayed. Requires the message-impersonate permission.',
					),
				emoji: z
					.string()
					.optional()
					.describe('An emoji to display as the message avatar.'),
				avatar: z
					.string()
					.optional()
					.describe(
						'The URL of an image to display as the message avatar. Requires the message-impersonate permission.',
					),
				attachments: z
					.array(attachmentInput)
					.optional()
					.describe('Attachments, such as pictures and links with a title'),
				tmid: z
					.string()
					.optional()
					.describe('The ID of the message to reply to in a thread.'),
				tshow: z
					.boolean()
					.optional()
					.describe(
						'Set to true to also show the thread reply in the room. Requires tmid.',
					),
				blocks: z
					.array(
						z.looseObject({
							type: z
								.enum([
									'section',
									'divider',
									'image',
									'actions',
									'context',
									'input',
									'preview',
								])
								.describe('Kind of block'),
							blockId: z
								.string()
								.min(1)
								.optional()
								.describe('Your own ID for the block'),
							appId: z
								.string()
								.min(1)
								.optional()
								.describe('ID of the installed app that gets the clicks'),
							text: textInput.optional().describe('Text of a section'),
							fields: z
								.array(textInput)
								.optional()
								.describe('Short texts of a section, side by side'),
							accessory: accessoryInput
								.optional()
								.describe(
									'Button or other element beside the text of a section',
								),
							elements: z
								.array(accessoryInput)
								.optional()
								.describe(
									'Buttons and other elements of an actions or context block',
								),
							label: textInput.optional().describe('Label of an input'),
							element: accessoryInput
								.optional()
								.describe('The element of an input'),
							title: textInput.optional().describe('Title of a picture'),
							imageUrl: z
								.string()
								.optional()
								.describe('Address of the picture'),
							altText: z.string().optional().describe('What the picture shows'),
						}),
					)
					.optional()
					.describe('Buttons and other blocks, as UI Kit JSON'),
				customFields: map
					.optional()
					.describe(
						'Custom fields by name, as defined in the workspace settings',
					),
				_id: z
					.string()
					.min(1)
					.optional()
					.describe(
						"The ID to give the new message. It must not match the ID of an existing message. If you don't send it, the server generates one.",
					),
				location: map
					.optional()
					.describe(
						'A GeoJSON geometry to attach to the message, such as a Point with coordinates as [longitude, latitude]. Invalid GeoJSON, or a longitude or latitude out of range, fails.',
					),
				groupable: z
					.boolean()
					.optional()
					.describe(
						"Set to false to show the message with its own header instead of grouping it with the sender's previous message.",
					),
				parseUrls: z
					.boolean()
					.optional()
					.describe(
						'Set to false to stop the server from extracting URLs from the message text. The message is saved with no urls entries and no link preview. Links in the message markdown (md) are still parsed.',
					),
			})
			.describe('The message'),
		previewUrls: z
			.array(z.string())
			.optional()
			.describe(
				'Links in the text to show a preview for. An empty list shows none.',
			),
	}),
	'messages.update': z.strictObject({
		roomId: z.string().min(1).describe('Room ID'),
		msgId: z.string().min(1).describe('The message ID to update.'),
		text: z.string().describe('Updated text for the message.'),
		previewUrls: z
			.array(z.string())
			.optional()
			.describe(
				'Links in the text to show a preview for. An empty list shows none.',
			),
		customFields: map
			.optional()
			.describe('Custom fields by name, as defined in the workspace settings'),
	}),
	'messages.remove': z.strictObject({
		roomId: z.string().min(1).optional().describe('Room ID'),
		msgId: z
			.string()
			.min(1)
			.optional()
			.describe('The ID of the message to delete.'),
		fileId: z.string().min(1).optional().describe('File ID'),
		asUser: z
			.boolean()
			.optional()
			.describe(
				'Should the message be deleted as the user who sent it? It is false by default.',
			),
	}),
	'messages.get': z.strictObject({
		msgId: z.string().min(1).describe('The message ID.'),
	}),
	'messages.getMany': z.strictObject({
		messageIds: z
			.array(z.string().min(1))
			.describe('The IDs of the messages to fetch.'),
	}),
	'messages.search': z.strictObject({
		count: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to return. The workspace can set a limit.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, from the start'),
		roomId: z.string().min(1).describe('Room ID'),
		searchText: z
			.string()
			.describe('Text to search for. /text/i is a regular expression.'),
	}),
	'messages.getUrlPreview': z.strictObject({
		roomId: z.string().min(1).describe('Room ID'),
		url: z.string().describe('The URL that you want to preview.'),
	}),
	'messages.listMentions': z.strictObject({
		roomId: z.string().min(1).describe('Room ID'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, from the start'),
		count: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to return. The workspace can set a limit.'),
		sort: z
			.record(z.string(), z.union([z.literal(1), z.literal(-1)]))
			.optional()
			.describe('Fields to sort by. 1 is ascending, -1 is descending.'),
	}),
	'messages.listPinned': z.strictObject({
		roomId: z.string().min(1).describe('Room ID'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, from the start'),
		count: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to return. The workspace can set a limit.'),
		sort: z
			.record(z.string(), z.union([z.literal(1), z.literal(-1)]))
			.optional()
			.describe('Fields to sort by. 1 is ascending, -1 is descending.'),
	}),
	'messages.listStarred': z.strictObject({
		roomId: z.string().min(1).describe('Room ID'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, from the start'),
		count: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to return. The workspace can set a limit.'),
		sort: z
			.record(z.string(), z.union([z.literal(1), z.literal(-1)]))
			.optional()
			.describe('Fields to sort by. 1 is ascending, -1 is descending.'),
	}),
	'messages.listDeleted': z.strictObject({
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, from the start'),
		count: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to return. The workspace can set a limit.'),
		sort: z
			.record(z.string(), z.union([z.literal(1), z.literal(-1)]))
			.optional()
			.describe('Fields to sort by. 1 is ascending, -1 is descending.'),
		since: moment.describe(
			'A valid ISO date format from which you want to search the deleted messages.',
		),
		roomId: z.string().min(1).describe('Room ID'),
	}),
	'messages.listReadReceipts': z.strictObject({
		messageId: z.string().min(1).describe('The message id'),
	}),
	'messages.sync': z.strictObject({
		roomId: z.string().min(1).describe('Room ID'),
		count: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to return. The workspace can set a limit.'),
		lastUpdate: time
			.optional()
			.describe(
				'The date and time after which message updates and deletions should be returned.',
			),
		fromTs: time
			.optional()
			.describe(
				'The inclusive date and time boundary for the original message timestamp. Only messages originally sent at or after this date are considered. You must use this field together with lastUpdate.',
			),
		next: z
			.string()
			.optional()
			.describe(
				'The cursor returned in result.cursor.next to retrieve the next page. Use either next or previous.',
			),
		previous: z
			.string()
			.optional()
			.describe(
				'The cursor returned in result.cursor.previous to retrieve the previous page. Use either next or previous.',
			),
		type: z
			.enum(['UPDATED', 'DELETED'])
			.optional()
			.describe(
				'The message change type to retrieve when using cursor pagination. This field is required with next or previous.',
			),
	}),
	'messages.react': z.strictObject({
		messageId: z.string().min(1).describe('The message ID to react to.'),
		emoji: z
			.string()
			.optional()
			.describe('The emoji to react with. Give this or reaction.'),
		reaction: z
			.string()
			.optional()
			.describe('The reaction to use. Give this or emoji.'),
		shouldReact: z
			.boolean()
			.optional()
			.describe('Whether the reaction should be added or removed.'),
	}),
	'messages.pin': z.strictObject({
		messageId: z
			.string()
			.min(1)
			.describe('The message ID that you want to pin.'),
	}),
	'messages.unpin': z.strictObject({
		messageId: z
			.string()
			.min(1)
			.describe('The message ID you want to to unpin.'),
	}),
	'messages.star': z.strictObject({
		messageId: z.string().min(1).describe('The message ID to star.'),
	}),
	'messages.unstar': z.strictObject({
		messageId: z.string().min(1).describe('The message ID to unstar.'),
	}),
	'messages.follow': z.strictObject({
		mid: z.string().describe('The id of the message to follow.'),
	}),
	'messages.unfollow': z.strictObject({
		mid: z.string().describe('The message ID to unfollow.'),
	}),
	'messages.report': z.strictObject({
		messageId: z.string().min(1).describe('The message ID to report.'),
		description: z.string().describe('The description of report.'),
	}),
	'messages.ignoreUser': z.strictObject({
		rid: z.string().describe('Room ID'),
		userId: z.string().min(1).describe('The user ID.'),
		ignore: z
			.boolean()
			.describe('If the user is to be ignored or not, default is true.'),
	}),
	'threads.list': z.strictObject({
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, from the start'),
		count: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to return. The workspace can set a limit.'),
		sort: z
			.record(z.string(), z.union([z.literal(1), z.literal(-1)]))
			.optional()
			.describe('Fields to sort by. 1 is ascending, -1 is descending.'),
		rid: z.string().describe('Room ID'),
		type: z
			.enum(['following', 'unread'])
			.optional()
			.describe('Only threads you follow, or only those with unread replies'),
		text: z
			.string()
			.optional()
			.describe('Filter the thread list by search term.'),
	}),
	'threads.listMessages': z.strictObject({
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, from the start'),
		count: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to return. The workspace can set a limit.'),
		sort: z
			.record(z.string(), z.union([z.literal(1), z.literal(-1)]))
			.optional()
			.describe('Fields to sort by. 1 is ascending, -1 is descending.'),
		tmid: z.string().describe('The thread message ID.'),
		aroundId: z
			.string()
			.min(1)
			.optional()
			.describe(
				"The ID of the thread's main message or one of its replies. The operation returns a page of replies surrounding this message. When you provide this field, the server calculates the page offset and ignores the requested offset value.",
			),
	}),
	'threads.syncList': z.strictObject({
		rid: z.string().describe('Room ID'),
		updatedSince: moment.describe(
			'Only what changed since this time, in ISO 8601',
		),
	}),
	'threads.syncMessages': z.strictObject({
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, from the start'),
		count: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to return. The workspace can set a limit.'),
		sort: z
			.record(z.string(), z.union([z.literal(1), z.literal(-1)]))
			.optional()
			.describe('Fields to sort by. 1 is ascending, -1 is descending.'),
		updatedSince: moment.describe(
			'Only what changed since this time, in ISO 8601',
		),
		tmid: z.string().describe("Thread's message ID."),
	}),
	'threads.markRead': z.strictObject({
		tmid: z.string().min(1).describe("The ID of the thread's main message."),
	}),
	'directMessages.list': z.strictObject({
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, from the start'),
		count: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to return. The workspace can set a limit.'),
		sort: z
			.record(z.string(), z.union([z.literal(1), z.literal(-1)]))
			.optional()
			.describe('Fields to sort by. 1 is ascending, -1 is descending.'),
	}),
	'directMessages.listEveryone': z.strictObject({
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, from the start'),
		count: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to return. The workspace can set a limit.'),
		sort: z
			.record(z.string(), z.union([z.literal(1), z.literal(-1)]))
			.optional()
			.describe('Fields to sort by. 1 is ascending, -1 is descending.'),
	}),
	'directMessages.listMessages': z.strictObject({
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, from the start'),
		count: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to return. The workspace can set a limit.'),
		roomId: z.string().min(1).optional().describe('Room ID'),
		username: z
			.string()
			.optional()
			.describe('The username of the user in the DM. Give this or roomId.'),
		mentionIds: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Only messages that mention these user IDs, separated by commas',
			),
		starredIds: z
			.string()
			.min(1)
			.optional()
			.describe('Only messages starred by these user IDs, separated by commas'),
		pinned: z.string().optional().describe('Only pinned messages'),
		sort: z
			.record(z.string(), z.union([z.literal(1), z.literal(-1)]))
			.optional()
			.describe('Fields to sort by. 1 is ascending, -1 is descending.'),
	}),
	'directMessages.listOthersMessages': z.strictObject({
		roomId: z.string().min(1).describe('Room ID'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, from the start'),
		count: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to return. The workspace can set a limit.'),
		sort: z
			.record(z.string(), z.union([z.literal(1), z.literal(-1)]))
			.optional()
			.describe('Fields to sort by. 1 is ascending, -1 is descending.'),
	}),
	'directMessages.getHistory': z.strictObject({
		roomId: z.string().min(1).describe('Room ID'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, from the start'),
		count: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to return. The workspace can set a limit.'),
		sort: z
			.record(z.string(), z.union([z.literal(1), z.literal(-1)]))
			.optional()
			.describe('Fields to sort by. 1 is ascending, -1 is descending.'),
		latest: moment.optional().describe('End of the time range, in ISO 8601'),
		oldest: moment.optional().describe('Start of the time range, in ISO 8601'),
		inclusive: z
			.string()
			.optional()
			.describe('Include messages sent exactly at latest and oldest'),
		showThreadMessages: z
			.boolean()
			.optional()
			.describe('Choose to display thread message in the message history.'),
		unreads: z.boolean().optional().describe('Also count unread messages'),
	}),
	'directMessages.listMembers': z.strictObject({
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, from the start'),
		count: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to return. The workspace can set a limit.'),
		sort: z
			.record(z.string(), z.union([z.literal(1), z.literal(-1)]))
			.optional()
			.describe('Fields to sort by. 1 is ascending, -1 is descending.'),
		roomId: z.string().min(1).optional().describe('Room ID'),
		username: z
			.string()
			.optional()
			.describe('The username of the user in the DM. Give this or roomId.'),
	}),
	'directMessages.listFiles': z.strictObject({
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, from the start'),
		count: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to return. The workspace can set a limit.'),
		sort: z
			.record(z.string(), z.union([z.literal(1), z.literal(-1)]))
			.optional()
			.describe('Fields to sort by. 1 is ascending, -1 is descending.'),
		typeGroup: z
			.string()
			.optional()
			.describe('Kind of file: all, image, video, audio, text or application'),
		name: z.string().optional().describe('The name of the file to search for.'),
		roomId: z.string().min(1).optional().describe('Room ID'),
		username: z
			.string()
			.optional()
			.describe('The username of the user in the DM. Give this or roomId.'),
	}),
	'directMessages.getCounters': z.strictObject({
		roomId: z.string().min(1).describe('Room ID'),
		userId: z
			.string()
			.min(1)
			.optional()
			.describe('The user ID to provide counters for.'),
	}),
	'directMessages.create': z.strictObject({
		username: z
			.string()
			.optional()
			.describe('Username of the person. Give this or usernames.'),
		usernames: z
			.string()
			.optional()
			.describe(
				'Two or more usernames, separated by commas, for a group of people',
			),
	}),
	'directMessages.open': z.strictObject({
		roomId: z.string().min(1).describe('Room ID'),
	}),
	'directMessages.close': z.strictObject({
		roomId: z.string().min(1).describe('Room ID'),
	}),
	'directMessages.setTopic': z.strictObject({
		roomId: z.string().min(1).describe('Room ID'),
		topic: z.string().describe('The topic of the DM.'),
	}),
	'directMessages.blockUser': z.strictObject({
		roomId: z.string().min(1).describe('Room ID'),
		block: z
			.boolean()
			.describe(
				'Set to true to block the other user, or false to unblock them.',
			),
	}),
	'directMessages.remove': z.strictObject({
		roomId: z
			.string()
			.min(1)
			.optional()
			.describe('Room ID. Give this or username.'),
		username: z.string().optional().describe('Username of the other person'),
	}),
	'channels.list': z.strictObject({
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, from the start'),
		count: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to return. The workspace can set a limit.'),
		sort: z
			.record(z.string(), z.union([z.literal(1), z.literal(-1)]))
			.optional()
			.describe('Fields to sort by. 1 is ascending, -1 is descending.'),
	}),
	'channels.get': z.strictObject({
		roomId: z
			.string()
			.min(1)
			.optional()
			.describe('Room ID. Give this or roomName.'),
		roomName: z.string().optional().describe('Room name. Give this or roomId.'),
	}),
	'channels.getCounters': z.strictObject({
		roomId: z
			.string()
			.min(1)
			.optional()
			.describe('Room ID. Give this or roomName.'),
		roomName: z.string().optional().describe('Room name. Give this or roomId.'),
		userId: z.string().min(1).optional().describe('The user ID.'),
	}),
	'channels.getHistory': z.strictObject({
		roomId: z
			.string()
			.min(1)
			.optional()
			.describe('Room ID. Give this or roomName.'),
		roomName: z.string().optional().describe('Room name. Give this or roomId.'),
		sort: z
			.record(z.string(), z.union([z.literal(1), z.literal(-1)]))
			.optional()
			.describe('Fields to sort by. 1 is ascending, -1 is descending.'),
		count: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to return. The workspace can set a limit.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, from the start'),
		latest: moment.optional().describe('End of the time range, in ISO 8601'),
		oldest: moment.optional().describe('Start of the time range, in ISO 8601'),
		inclusive: z
			.boolean()
			.optional()
			.describe('Include messages sent exactly at latest and oldest'),
		showThreadMessages: z
			.boolean()
			.optional()
			.describe('Whether thread messages should be included in the response'),
		unreads: z.boolean().optional().describe('Also count unread messages'),
	}),
	'channels.listMessages': z.strictObject({
		roomId: z.string().min(1).describe('Room ID'),
		count: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to return. The workspace can set a limit.'),
		sort: z
			.record(z.string(), z.union([z.literal(1), z.literal(-1)]))
			.optional()
			.describe('Fields to sort by. 1 is ascending, -1 is descending.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, from the start'),
		mentionIds: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Only messages that mention these user IDs, separated by commas',
			),
		starredIds: z
			.string()
			.min(1)
			.optional()
			.describe('Only messages starred by these user IDs, separated by commas'),
		pinned: z.string().optional().describe('Only pinned messages'),
	}),
	'channels.listFiles': z.strictObject({
		roomId: z
			.string()
			.min(1)
			.optional()
			.describe('Room ID. Give this or roomName.'),
		roomName: z.string().optional().describe('Room name. Give this or roomId.'),
		sort: z
			.record(z.string(), z.union([z.literal(1), z.literal(-1)]))
			.optional()
			.describe('Fields to sort by. 1 is ascending, -1 is descending.'),
		count: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to return. The workspace can set a limit.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, from the start'),
		typeGroup: z
			.string()
			.optional()
			.describe('Kind of file: all, image, video, audio, text or application'),
		name: z.string().optional().describe('The name of the file to search for.'),
	}),
	'channels.listMembers': z.strictObject({
		roomId: z
			.string()
			.min(1)
			.optional()
			.describe('Room ID. Give this or roomName.'),
		roomName: z.string().optional().describe('Room name. Give this or roomId.'),
		status: z
			.array(z.string())
			.optional()
			.describe('Only members who are online, away, busy or offline'),
		filter: z.string().optional(),
		sort: z
			.record(z.string(), z.union([z.literal(1), z.literal(-1)]))
			.optional()
			.describe('Fields to sort by. 1 is ascending, -1 is descending.'),
		count: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to return. The workspace can set a limit.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, from the start'),
	}),
	'channels.listIntegrations': z.strictObject({
		roomId: z.string().min(1).describe('Room ID'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, from the start'),
		sort: z
			.record(z.string(), z.union([z.literal(1), z.literal(-1)]))
			.optional()
			.describe('Fields to sort by. 1 is ascending, -1 is descending.'),
		count: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to return. The workspace can set a limit.'),
	}),
	'channels.create': z.strictObject({
		name: z.string().describe('The name of the channel.'),
		readOnly: z
			.boolean()
			.optional()
			.describe('Only owners and moderators can post'),
		customFields: map
			.optional()
			.describe('Custom fields by name, as defined in the workspace settings'),
		extraData: z
			.strictObject({
				broadcast: z
					.boolean()
					.optional()
					.describe('Whether the channel should be a broadcast room.'),
				encrypted: z
					.boolean()
					.optional()
					.describe('Whether the channel should be encrypted.'),
				topic: z.string().optional().describe('The topic of the channel.'),
				federated: z
					.boolean()
					.optional()
					.describe(
						'Whether the channel should be federated (Matrix federation).',
					),
			})
			.optional()
			.describe('More settings, such as the topic'),
	}),
	'channels.rename': z.strictObject({
		roomId: z.string().min(1).describe('Room ID'),
		name: z
			.string()
			.describe(
				'The new name of the channel. It can not be the same as the current name.',
			),
	}),
	'channels.setTopic': z.strictObject({
		roomId: z.string().min(1).describe('Room ID'),
		topic: z.string().describe("The channel's topic"),
	}),
	'channels.setDescription': z.strictObject({
		roomId: z.string().min(1).describe('Room ID'),
		description: z.string().describe('The description to set for the channel.'),
	}),
	'channels.setCustomFields': z.strictObject({
		roomId: z.string().min(1).describe('Room ID'),
		customFields: map.describe(
			'Custom fields by name, as defined in the workspace settings',
		),
	}),
	'channels.setAnnouncement': z.strictObject({
		roomId: z.string().min(1).describe('Room ID'),
		announcement: z
			.string()
			.describe('The announcement to set for the channel.'),
	}),
	'channels.setReadOnly': z.strictObject({
		roomId: z.string().min(1).describe('Room ID'),
		readOnly: z.boolean().describe('Only owners and moderators can post'),
	}),
	'channels.setType': z.strictObject({
		roomId: z.string().min(1).describe('Room ID'),
		type: z
			.string()
			.describe(
				"The channel's type. The type of room this channel should be, either c or p. c is for channel and p is for private.",
			),
	}),
	'channels.invite': z.strictObject({
		roomId: z
			.string()
			.min(1)
			.optional()
			.describe('Room ID. Give this or roomName.'),
		roomName: z.string().optional().describe('Room name. Give this or roomId.'),
		userId: z.string().min(1).optional().describe('User ID'),
		userIds: z
			.array(z.string().min(1))
			.optional()
			.describe('User IDs, to add several people'),
		username: z.string().optional().describe('Username, instead of userId'),
		usernames: z
			.array(z.string())
			.optional()
			.describe('Usernames, to add several people'),
	}),
	'channels.addEveryone': z.strictObject({
		roomId: z.string().min(1).describe('Room ID'),
	}),
	'channels.removeMember': z.strictObject({
		roomId: z.string().min(1).describe('Room ID'),
		userId: z.string().min(1).describe('User ID'),
	}),
	'channels.addOwner': z.strictObject({
		roomId: z.string().min(1).describe('Room ID'),
		userId: z.string().min(1).describe('User ID'),
	}),
	'channels.removeOwner': z.strictObject({
		roomId: z.string().min(1).describe('Room ID'),
		userId: z.string().min(1).describe('User ID'),
	}),
	'channels.addModerator': z.strictObject({
		roomId: z.string().min(1).describe('Room ID'),
		userId: z.string().min(1).describe('User ID'),
	}),
	'channels.removeModerator': z.strictObject({
		roomId: z.string().min(1).describe('Room ID'),
		userId: z.string().min(1).describe('User ID'),
	}),
	'channels.addLeader': z.strictObject({
		roomId: z.string().min(1).describe('Room ID'),
		userId: z.string().min(1).describe('User ID'),
	}),
	'channels.removeLeader': z.strictObject({
		roomId: z.string().min(1).describe('Room ID'),
		userId: z.string().min(1).describe('User ID'),
	}),
	'channels.leave': z.strictObject({
		roomId: z.string().min(1).optional().describe('Room ID'),
	}),
	'channels.archive': z.strictObject({
		roomId: z.string().min(1).describe('Room ID'),
	}),
	'channels.unarchive': z.strictObject({
		roomId: z.string().min(1).optional().describe('Room ID'),
	}),
	'channels.convertToTeam': z.strictObject({
		channelId: z
			.string()
			.min(1)
			.optional()
			.describe(
				"The channel's ID. Provide either channelId or channelName, but not both.",
			),
		channelName: z
			.string()
			.optional()
			.describe(
				"The channel's name. Provide either channelName or channelId, but not both.",
			),
	}),
	'channels.remove': z.strictObject({
		roomId: z
			.string()
			.min(1)
			.optional()
			.describe('Room ID. Give this or roomName.'),
		roomName: z.string().optional().describe('Room name. Give this or roomId.'),
	}),
	'channels.listJoined': z.strictObject({
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, from the start'),
		count: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to return. The workspace can set a limit.'),
		sort: z
			.record(z.string(), z.union([z.literal(1), z.literal(-1)]))
			.optional()
			.describe('Fields to sort by. 1 is ascending, -1 is descending.'),
	}),
	'channels.listMentions': z.strictObject({
		roomId: z.string().min(1).describe('Room ID'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, from the start'),
		count: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to return. The workspace can set a limit.'),
		sort: z
			.record(z.string(), z.union([z.literal(1), z.literal(-1)]))
			.optional()
			.describe('Fields to sort by. 1 is ascending, -1 is descending.'),
	}),
	'channels.join': z.strictObject({
		roomId: z.string().min(1).describe('Room ID'),
	}),
	'channels.setDefault': z.strictObject({
		roomId: z.string().min(1).describe('Room ID'),
		default: z.boolean().describe('New users join it automatically'),
	}),
	'groups.list': z.strictObject({
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, from the start'),
		count: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to return. The workspace can set a limit.'),
		sort: z
			.record(z.string(), z.union([z.literal(1), z.literal(-1)]))
			.optional()
			.describe('Fields to sort by. 1 is ascending, -1 is descending.'),
	}),
	'groups.get': z.strictObject({
		roomId: z
			.string()
			.min(1)
			.optional()
			.describe('Room ID. Give this or roomName.'),
		roomName: z.string().optional().describe('Room name. Give this or roomId.'),
	}),
	'groups.getCounters': z.strictObject({
		roomId: z
			.string()
			.min(1)
			.optional()
			.describe('Room ID. Give this or roomName.'),
		roomName: z.string().optional().describe('Room name. Give this or roomId.'),
		userId: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Counters for provided user ID (you need to have the view-room-administration permission for calling user).',
			),
	}),
	'groups.getHistory': z.strictObject({
		roomId: z.string().min(1).describe('Room ID'),
		latest: moment.optional().describe('End of the time range, in ISO 8601'),
		oldest: moment.optional().describe('Start of the time range, in ISO 8601'),
		inclusive: z
			.boolean()
			.optional()
			.describe('Include messages sent exactly at latest and oldest'),
		unreads: z.boolean().optional().describe('Also count unread messages'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, from the start'),
		count: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to return. The workspace can set a limit.'),
	}),
	'groups.listMessages': z.strictObject({
		roomId: z
			.string()
			.min(1)
			.optional()
			.describe('Room ID. Give this or roomName.'),
		roomName: z.string().optional().describe('Room name. Give this or roomId.'),
		sort: z
			.record(z.string(), z.union([z.literal(1), z.literal(-1)]))
			.optional()
			.describe('Fields to sort by. 1 is ascending, -1 is descending.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, from the start'),
		count: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to return. The workspace can set a limit.'),
		mentionIds: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Only messages that mention these user IDs, separated by commas',
			),
		starredIds: z
			.string()
			.min(1)
			.optional()
			.describe('Only messages starred by these user IDs, separated by commas'),
		pinned: z.boolean().optional().describe('Only pinned messages'),
	}),
	'groups.listFiles': z.strictObject({
		roomName: z.string().optional().describe('Room name. Give this or roomId.'),
		roomId: z
			.string()
			.min(1)
			.optional()
			.describe('Room ID. Give this or roomName.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, from the start'),
		count: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to return. The workspace can set a limit.'),
		sort: z
			.record(z.string(), z.union([z.literal(1), z.literal(-1)]))
			.optional()
			.describe('Fields to sort by. 1 is ascending, -1 is descending.'),
		typeGroup: z
			.string()
			.optional()
			.describe('Kind of file: all, image, video, audio, text or application'),
		name: z.string().optional().describe('The name of the file to search for.'),
	}),
	'groups.listMembers': z.strictObject({
		roomId: z
			.string()
			.min(1)
			.optional()
			.describe('Room ID. Give this or roomName.'),
		roomName: z.string().optional().describe('Room name. Give this or roomId.'),
		sort: z
			.record(z.string(), z.union([z.literal(1), z.literal(-1)]))
			.optional()
			.describe('Fields to sort by. 1 is ascending, -1 is descending.'),
		count: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to return. The workspace can set a limit.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, from the start'),
		status: z
			.array(z.string())
			.optional()
			.describe('Only members who are online, away, busy or offline'),
		filter: z.string().optional(),
	}),
	'groups.listIntegrations': z.strictObject({
		roomId: z.string().min(1).describe('Room ID'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, from the start'),
		count: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to return. The workspace can set a limit.'),
		sort: z
			.record(z.string(), z.union([z.literal(1), z.literal(-1)]))
			.optional()
			.describe('Fields to sort by. 1 is ascending, -1 is descending.'),
	}),
	'groups.create': z.strictObject({
		name: z.string().describe('The name of the new private group.'),
		readOnly: z
			.boolean()
			.optional()
			.describe('Only owners and moderators can post'),
		customFields: map
			.optional()
			.describe('Custom fields by name, as defined in the workspace settings'),
		extraData: z
			.strictObject({
				broadcast: z
					.boolean()
					.optional()
					.describe(
						'Whether the group should be a broadcast group. False by default.',
					),
				encrypted: z
					.boolean()
					.optional()
					.describe(
						'Whether the private room should use end-to-end encryption. When Force end-to-end encryption on private rooms is enabled, omit this field or set it to true. Federated private rooms are exempt from this policy.',
					),
				xmppFederated: z
					.boolean()
					.optional()
					.describe(
						'Set to true to create the private channel as an XMPP federated room that users on remote XMPP servers can join. Its XMPP address is built from the private channel name, the MUC subdomain, and the domain set for the native XMPP server.',
					),
				topic: z.string().optional(),
			})
			.optional()
			.describe('More settings, such as the topic'),
	}),
	'groups.rename': z.strictObject({
		roomId: z.string().min(1).describe('Room ID'),
		name: z
			.string()
			.describe(
				'The new name of the private group. It can not be the same as another or the existing name.',
			),
	}),
	'groups.setTopic': z.strictObject({
		roomId: z.string().min(1).describe('Room ID'),
		topic: z.string().describe("The group's topic."),
	}),
	'groups.setDescription': z.strictObject({
		roomId: z.string().min(1).describe('Room ID'),
		description: z.string().describe('A description for the private channel.'),
	}),
	'groups.setCustomFields': z.strictObject({
		roomId: z.string().min(1).describe('Room ID'),
		customFields: map.describe(
			'Custom fields by name, as defined in the workspace settings',
		),
	}),
	'groups.setAnnouncement': z.strictObject({
		roomId: z.string().min(1).describe('Room ID'),
		announcement: z
			.string()
			.describe('The announcement to set for the private group.'),
	}),
	'groups.setReadOnly': z.strictObject({
		roomId: z.string().min(1).describe('Room ID'),
		readOnly: z.boolean().describe('Only owners and moderators can post'),
	}),
	'groups.setType': z.strictObject({
		roomId: z.string().min(1).describe('Room ID'),
		type: z.string().describe('The group type.'),
	}),
	'groups.invite': z.strictObject({
		roomId: z
			.string()
			.min(1)
			.optional()
			.describe('Room ID. Give this or roomName.'),
		roomName: z.string().optional().describe('Room name. Give this or roomId.'),
		userId: z.string().min(1).optional().describe('User ID'),
		username: z.string().optional().describe('Username, instead of userId'),
		userIds: z
			.array(z.string().min(1))
			.optional()
			.describe('User IDs, to add several people'),
		usernames: z
			.array(z.string())
			.optional()
			.describe('Usernames, to add several people'),
	}),
	'groups.addEveryone': z.strictObject({
		roomId: z.string().min(1).describe('Room ID'),
		activeUsersOnly: z
			.boolean()
			.optional()
			.describe('Add only active users to the room.'),
	}),
	'groups.removeMember': z.strictObject({
		roomId: z.string().min(1).describe('Room ID'),
		userId: z.string().min(1).describe('User ID'),
	}),
	'groups.addOwner': z.strictObject({
		roomId: z.string().min(1).describe('Room ID'),
		userId: z.string().min(1).describe('User ID'),
	}),
	'groups.removeOwner': z.strictObject({
		roomId: z.string().min(1).describe('Room ID'),
		userId: z.string().min(1).describe('User ID'),
	}),
	'groups.addModerator': z.strictObject({
		roomId: z.string().min(1).describe('Room ID'),
		userId: z.string().min(1).describe('User ID'),
	}),
	'groups.removeModerator': z.strictObject({
		roomId: z.string().min(1).describe('Room ID'),
		userId: z.string().min(1).describe('User ID'),
	}),
	'groups.addLeader': z.strictObject({
		roomId: z.string().min(1).describe('Room ID'),
		userId: z.string().min(1).describe('User ID'),
	}),
	'groups.removeLeader': z.strictObject({
		roomId: z.string().min(1).describe('Room ID'),
		userId: z.string().min(1).describe('User ID'),
	}),
	'groups.leave': z.strictObject({
		roomId: z.string().min(1).optional().describe('Room ID'),
	}),
	'groups.archive': z.strictObject({
		roomId: z.string().min(1).describe('Room ID'),
	}),
	'groups.unarchive': z.strictObject({
		roomId: z.string().min(1).describe('Room ID'),
	}),
	'groups.convertToTeam': z.strictObject({
		roomId: z.string().min(1).describe('Room ID'),
	}),
	'groups.remove': z.strictObject({
		roomId: z
			.string()
			.min(1)
			.optional()
			.describe('Room ID. Give this or roomName.'),
		roomName: z.string().optional().describe('Room name. Give this or roomId.'),
	}),
	'groups.listAll': z.strictObject({
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, from the start'),
		count: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to return. The workspace can set a limit.'),
		sort: z
			.record(z.string(), z.union([z.literal(1), z.literal(-1)]))
			.optional()
			.describe('Fields to sort by. 1 is ascending, -1 is descending.'),
	}),
	'rooms.list': z.strictObject({
		updatedSince: moment
			.optional()
			.describe('Only what changed since this time, in ISO 8601'),
	}),
	'rooms.get': z.strictObject({
		roomId: z
			.string()
			.min(1)
			.optional()
			.describe('Room ID. Give this or roomName.'),
		roomName: z.string().optional().describe('Room name. Give this or roomId.'),
	}),
	'rooms.getHistory': z.strictObject({
		roomId: z.string().min(1).describe('Room ID'),
		count: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to return. The workspace can set a limit.'),
		previous: z
			.string()
			.optional()
			.describe(
				'The cursor.previous value from a previous response. Returns the messages older than that position. If cursor.previous is null, there are no older messages. Cannot be combined with next or aroundId.',
			),
		next: z
			.string()
			.optional()
			.describe(
				'The cursor.next value from a previous response. Returns the messages newer than that position. If cursor.next is null, there are no newer messages. Cannot be combined with previous or aroundId.',
			),
		aroundId: z
			.string()
			.min(1)
			.optional()
			.describe(
				'The ID of a message in the room. It loads messages centered around that message, including the message itself. Use it to jump to a specific message, such as a quoted message or a search result. Cannot be combined with next or previous.',
			),
		lastSeen: time
			.optional()
			.describe(
				"An ISO 8601 date-time for the user's last-read position. It does not limit the returned messages. When the oldest returned message is newer than this value, the response includes firstUnread and unreadNotLoaded.",
			),
		showThreadMessages: z
			.boolean()
			.optional()
			.describe(
				'Whether to include thread replies that were not also sent to the room. The default is true.',
			),
	}),
	'rooms.listImages': z.strictObject({
		roomId: z.string().min(1).describe('Room ID'),
		startingFromId: z
			.string()
			.min(1)
			.optional()
			.describe('Filter images using the file ID.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, from the start'),
		count: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to return. The workspace can set a limit.'),
	}),
	'rooms.listDiscussions': z.strictObject({
		roomName: z.string().optional().describe('Room name. Give this or roomId.'),
		roomId: z
			.string()
			.min(1)
			.optional()
			.describe('Room ID. Give this or roomName.'),
		count: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to return. The workspace can set a limit.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, from the start'),
		sort: z
			.record(z.string(), z.union([z.literal(1), z.literal(-1)]))
			.optional()
			.describe('Fields to sort by. 1 is ascending, -1 is descending.'),
	}),
	'rooms.listMembers': z.strictObject({
		roomId: z.string().min(1).describe('Room ID'),
		roomName: z.string().optional().describe('Room name. Give this or roomId.'),
		filter: z
			.string()
			.optional()
			.describe('Filter the results by using the text that you want to view.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, from the start'),
		count: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to return. The workspace can set a limit.'),
		sort: z
			.record(z.string(), z.union([z.literal(1), z.literal(-1)]))
			.optional()
			.describe('Fields to sort by. 1 is ascending, -1 is descending.'),
		status: z
			.array(z.string())
			.optional()
			.describe('Only members who are online, away, busy or offline'),
	}),
	'rooms.listRoles': z.strictObject({ rid: z.string().describe('Room ID') }),
	'rooms.isMember': z.strictObject({
		roomId: z.string().min(1).describe('Room ID'),
		userId: z.string().min(1).describe('The user ID that you want to check.'),
	}),
	'rooms.nameExists': z.strictObject({
		roomName: z.string().describe('Only rooms with this name'),
	}),
	'rooms.listAll': z.strictObject({
		types: z
			.array(z.enum(['c', 'd', 'p', 'l', 'discussions', 'teams']))
			.optional()
			.describe(
				'Kinds of rooms: d direct messages, c channels, p private groups, l livechat, discussions, teams',
			),
		filter: z.string().optional().describe('The rooms name'),
		count: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to return. The workspace can set a limit.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, from the start'),
		sort: z
			.record(z.string(), z.union([z.literal(1), z.literal(-1)]))
			.optional()
			.describe('Fields to sort by. 1 is ascending, -1 is descending.'),
	}),
	'rooms.getAsAdmin': z.strictObject({ rid: z.string().describe('Room ID') }),
	'rooms.createDiscussion': z.strictObject({
		prid: z.string().describe('Parent room ID of the discussion.'),
		t_name: z.string().describe('Discussion name.'),
		pmid: z
			.string()
			.optional()
			.describe('Parent message ID (if the discussion comes from a message).'),
	}),
	'rooms.join': z.strictObject({
		roomId: z
			.string()
			.min(1)
			.optional()
			.describe('Room ID. Give this or roomName.'),
		roomName: z.string().optional().describe('Room name'),
	}),
	'rooms.open': z.strictObject({
		roomId: z.string().min(1).describe('Room ID'),
	}),
	'rooms.hide': z.strictObject({
		roomId: z.string().min(1).describe('Room ID'),
	}),
	'rooms.setFavorite': z.strictObject({
		roomId: z.string().min(1).describe('Room ID'),
		favorite: z
			.boolean()
			.describe('Whether mark the room as favourite or not.'),
	}),
	'rooms.setNotifications': z.strictObject({
		roomId: z.string().min(1).describe('Room ID'),
		notifications: z
			.strictObject({
				desktopNotifications: z
					.enum(['all', 'mentions', 'nothing', 'default'])
					.optional()
					.describe('Desktop notifications'),
				mobilePushNotifications: z
					.enum(['all', 'mentions', 'nothing', 'default'])
					.optional()
					.describe('Push notifications on phones'),
				emailNotifications: z
					.enum(['all', 'mentions', 'nothing', 'default'])
					.optional()
					.describe('Email notifications'),
				unreadAlert: z
					.enum(['all', 'mentions', 'nothing', 'default'])
					.optional()
					.describe('Highlight the room when something is unread'),
				disableNotifications: z
					.enum(['1', '0'])
					.optional()
					.describe(
						'Turn all notifications of the room off. 1 is on, 0 is off.',
					),
				hideUnreadStatus: z
					.enum(['1', '0'])
					.optional()
					.describe(
						'Hide that the room has unread messages. 1 is on, 0 is off.',
					),
				hideMentionStatus: z
					.enum(['1', '0'])
					.optional()
					.describe('Hide that the room has mentions. 1 is on, 0 is off.'),
				muteGroupMentions: z
					.enum(['1', '0'])
					.optional()
					.describe('Ignore @all and @here. 1 is on, 0 is off.'),
				audioNotificationValue: z
					.string()
					.optional()
					.describe('Name of the sound'),
			})
			.describe('The settings to change'),
	}),
	'rooms.saveDraft': z.strictObject({
		rid: z.string().min(1).describe('Room ID'),
		draft: z
			.string()
			.describe('The draft text. Send an empty string to clear the draft.'),
		tmid: z
			.string()
			.min(1)
			.optional()
			.describe(
				"The ID of the thread's main message. Omit this field to save or clear the main room draft.",
			),
	}),
	'rooms.updateSettings': z.strictObject({
		rid: z.string().describe('Room ID'),
		roomName: z.string().optional().describe('The name of the room.'),
		roomDescription: z
			.string()
			.optional()
			.describe('The description of the room.'),
		roomAvatar: z.string().optional().describe('The base64 image.'),
		featured: z
			.boolean()
			.optional()
			.describe('Whether the room is featured or not.'),
		roomTopic: z.string().optional().describe('The topic of the room.'),
		roomAnnouncement: z
			.string()
			.optional()
			.describe('The announcement of the room.'),
		roomCustomFields: map
			.optional()
			.describe(
				'All custom fields of the room. The ones you leave out are removed.',
			),
		roomType: z
			.enum(['c', 'p'])
			.optional()
			.describe(
				'The type of the room. It could be c for public rooms or p for private rooms.',
			),
		readOnly: z
			.boolean()
			.optional()
			.describe('Only owners and moderators can post'),
		reactWhenReadOnly: z
			.boolean()
			.optional()
			.describe('Whether users can react when the room is read-only.'),
		systemMessages: z
			.array(z.string())
			.optional()
			.describe('All kinds of notices to hide in the room'),
		default: z.boolean().optional().describe('New users join it automatically'),
		retentionEnabled: z
			.boolean()
			.optional()
			.describe('Delete old messages automatically'),
		retentionMaxAge: z
			.number()
			.optional()
			.describe(
				'After how many days messages are deleted. Older messages go for everyone.',
			),
		retentionExcludePinned: z
			.boolean()
			.optional()
			.describe('Keep pinned messages'),
		retentionFilesOnly: z
			.boolean()
			.optional()
			.describe('Delete only the files'),
		retentionIgnoreThreads: z.boolean().optional().describe('Keep threads'),
		retentionOverrideGlobal: z
			.boolean()
			.optional()
			.describe('Use these settings instead of the ones of the workspace'),
		favorite: map
			.optional()
			.describe(
				'The favorite settings of the room. Whether the room is marked as favorite and whether it is set as the default room.',
			),
	}),
	'rooms.muteUser': z.strictObject({
		userId: z.string().min(1).describe('User ID'),
		roomId: z.string().min(1).describe('Room ID'),
	}),
	'rooms.unmuteUser': z.strictObject({
		userId: z.string().min(1).describe('User ID'),
		roomId: z.string().min(1).describe('Room ID'),
	}),
	'rooms.exportToEmail': z.strictObject({
		rid: z.string().describe('Room ID'),
		toUsers: z.array(z.string()).optional().describe('Usernames to send it to'),
		toEmails: z
			.array(z.string())
			.optional()
			.describe('Email addresses to send it to'),
		messages: z.array(z.string()).describe('IDs of the messages'),
		subject: z.string().optional().describe('Subject of the email'),
	}),
	'rooms.exportToFile': z.strictObject({
		rid: z.string().describe('Room ID'),
		dateFrom: day.optional().describe('First day, as YYYY-MM-DD'),
		dateTo: day.optional().describe('Last day, as YYYY-MM-DD'),
		format: z.enum(['html', 'json']).describe('Format of the file'),
	}),
	'rooms.clearHistory': z.strictObject({
		roomId: z.string().min(1).describe('Room ID'),
		latest: moment.describe('End of the time range, in ISO 8601'),
		oldest: moment.describe('Start of the time range, in ISO 8601'),
		inclusive: z
			.boolean()
			.optional()
			.describe('Also delete messages sent exactly at latest and oldest'),
		excludePinned: z
			.boolean()
			.optional()
			.describe('Keep pinned messages. Leaving this out deletes them too.'),
		filesOnly: z
			.boolean()
			.optional()
			.describe(
				'Delete only the files and keep the messages. Leaving this out deletes both.',
			),
		users: z
			.array(z.string())
			.optional()
			.describe(
				'Only messages of these usernames. Leaving this out deletes the messages of everyone.',
			),
		limit: z
			.number()
			.int()
			.optional()
			.describe(
				'How many messages to delete at most. 0 or leaving this out deletes all.',
			),
		ignoreDiscussion: z
			.boolean()
			.optional()
			.describe(
				'Keep discussions. Leaving this out deletes the discussions started in that time, with all their messages.',
			),
		ignoreDiscussionOrigin: z
			.boolean()
			.optional()
			.describe(
				'If true, keeps the message each discussion started from, and its file. Takes effect only when ignoreDiscussion is true. Applies to discussions started after the workspace was updated; older discussions are pruned as before.',
			),
		ignoreThreads: z
			.boolean()
			.optional()
			.describe('Keep threads. Leaving this out deletes them too.'),
	}),
	'rooms.remove': z.strictObject({
		roomId: z.string().min(1).describe('Room ID'),
	}),
	'files.upload': z.strictObject({
		rid: z.string().min(1).describe('Room ID'),
		file: FileInputSchema,
	}),
	'files.send': z.strictObject({
		rid: z.string().describe('Room ID'),
		fileId: z.string().min(1).describe('The file ID from files.upload.'),
		description: z.string().optional().describe('A file description.'),
		fileName: z
			.string()
			.optional()
			.describe('Overrides the file name stored during upload.'),
		emoji: z
			.string()
			.optional()
			.describe(
				'The emoji you enter will be displayed as the avatar when the message is sent.',
			),
		groupable: z
			.boolean()
			.optional()
			.describe('Whether or not multiple messages can be grouped.'),
		msg: z.string().optional().describe('A message to be sent with the file.'),
		tmid: z
			.string()
			.optional()
			.describe(
				'If you want to send the file to a thread, enter the thread ID here.',
			),
		avatar: z
			.string()
			.optional()
			.describe(
				'The avatar that will be displayed when the message is sent. You need the message-impersonate permission.',
			),
		alias: z
			.string()
			.optional()
			.describe(
				'The alias that will be used instead of your username when sending the message. You need the message-impersonate permission.',
			),
		customFields: z
			.string()
			.optional()
			.describe('Custom fields by name, as defined in the workspace settings'),
	}),
	'files.remove': z.strictObject({
		fileId: z.string().min(1).describe('File ID'),
	}),
	'subscriptions.list': z.strictObject({
		updatedSince: moment
			.optional()
			.describe('Only what changed since this time, in ISO 8601'),
	}),
	'subscriptions.get': z.strictObject({
		roomId: z.string().min(1).describe('Room ID'),
	}),
	'subscriptions.markRead': z.strictObject({
		roomId: z.string().min(1).describe('Room ID'),
		readThreads: z
			.boolean()
			.optional()
			.describe('Also mark its threads as read'),
	}),
	'subscriptions.markUnread': z.strictObject({
		roomId: z
			.string()
			.min(1)
			.optional()
			.describe('Room ID. Give this or firstUnreadMessage.'),
		firstUnreadMessage: z
			.strictObject({ _id: z.string().min(1).describe('Message ID') })
			.optional()
			.describe('The first message to mark as unread'),
	}),
	'teams.list': z.strictObject({
		sort: z
			.record(z.string(), z.union([z.literal(1), z.literal(-1)]))
			.optional()
			.describe('Fields to sort by. 1 is ascending, -1 is descending.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, from the start'),
		count: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to return. The workspace can set a limit.'),
	}),
	'teams.listAll': z.strictObject({
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, from the start'),
		count: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to return. The workspace can set a limit.'),
	}),
	'teams.get': z.strictObject({
		teamId: z
			.string()
			.min(1)
			.optional()
			.describe('Team ID. Give this or teamName.'),
		teamName: z.string().optional().describe('Team name. Give this or teamId.'),
	}),
	'teams.listMembers': z.strictObject({
		teamName: z.string().optional().describe('Team name. Give this or teamId.'),
		teamId: z
			.string()
			.min(1)
			.optional()
			.describe('Team ID. Give this or teamName.'),
		name: z.string().optional().describe("Search filter for the user's name"),
		username: z
			.string()
			.optional()
			.describe("Search filter for the user's username"),
		status: z
			.array(z.string())
			.optional()
			.describe('Only members who are online, away, busy or offline'),
		count: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to return. The workspace can set a limit.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, from the start'),
	}),
	'teams.listRooms': z.strictObject({
		teamId: z
			.string()
			.min(1)
			.optional()
			.describe('Team ID. Give this or teamName.'),
		teamName: z.string().optional().describe('Team name. Give this or teamId.'),
		type: z.string().optional().describe("The room's type (search filter)."),
		count: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to return. The workspace can set a limit.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, from the start'),
	}),
	'teams.listRoomsOfUser': z.strictObject({
		teamName: z.string().optional().describe('Team name. Give this or teamId.'),
		teamId: z
			.string()
			.min(1)
			.optional()
			.describe('Team ID. Give this or teamName.'),
		userId: z.string().min(1).describe('The user ID.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, from the start'),
		count: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to return. The workspace can set a limit.'),
	}),
	'teams.listChildren': z.strictObject({
		teamName: z.string().optional().describe('Team name. Give this or teamId.'),
		teamId: z
			.string()
			.min(1)
			.optional()
			.describe('Team ID. Give this or teamName.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, from the start'),
		count: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to return. The workspace can set a limit.'),
		sort: z
			.record(z.string(), z.union([z.literal(1), z.literal(-1)]))
			.optional()
			.describe('Fields to sort by. 1 is ascending, -1 is descending.'),
		filter: z
			.string()
			.optional()
			.describe('Filter the results using the text you want to find.'),
		type: z
			.enum(['channels', 'discussions'])
			.optional()
			.describe('Only channels or only discussions'),
		roomId: z.string().min(1).optional().describe('Room ID'),
	}),
	'teams.create': z.strictObject({
		name: z.string().describe('The team name.'),
		type: z
			.union([z.literal(0), z.literal(1)])
			.describe(
				'Privacy of the team (0 - Public, 1 - Private). Any other value is rejected with a 400 error.',
			),
		room: z
			.strictObject({
				readOnly: z
					.boolean()
					.optional()
					.describe('Only owners and moderators can post'),
			})
			.optional(),
	}),
	'teams.update': z.strictObject({
		teamId: z.string().min(1).describe('Team ID'),
		data: z
			.strictObject({
				name: z.string().optional(),
				type: z.union([z.literal(0), z.literal(1)]).optional(),
			})
			.describe('The fields to change'),
	}),
	'teams.addMembers': z.strictObject({
		teamId: z.string().min(1).describe('Team ID'),
		members: z
			.array(
				z.strictObject({
					userId: z.string().min(1),
					roles: z
						.array(z.string())
						.optional()
						.describe(
							"To assign roles, you also need the permission for each role in the team's main room: set-owner for owner, set-moderator for moderator, and set-leader for leader.",
						),
				}),
			)
			.describe('The users (IDs and roles) to add to the team.'),
	}),
	'teams.updateMember': z.strictObject({
		teamId: z.string().min(1).describe('Team ID'),
		member: z
			.strictObject({
				userId: z.string().min(1).describe('The user ID.'),
				roles: z
					.array(z.json())
					.optional()
					.describe(
						'You also need the permission for each role you add or remove: set-owner for owner, set-moderator for moderator, and set-leader for leader.',
					),
			})
			.describe('The users (IDs and roles) to add or update in the team.'),
	}),
	'teams.removeMember': z.strictObject({
		teamId: z.string().min(1).describe('Team ID'),
		userId: z.string().min(1).describe('User ID'),
		rooms: z
			.array(z.string())
			.optional()
			.describe('The rooms (IDs) from which the user should be removed.'),
	}),
	'teams.addRooms': z.strictObject({
		teamId: z.string().min(1).describe('Team ID'),
		rooms: z
			.array(z.string())
			.describe('The IDs of the rooms to be added to the team.'),
	}),
	'teams.updateRoom': z.strictObject({
		roomId: z.string().min(1).describe('Room ID'),
		isDefault: z
			.boolean()
			.describe('Sets the room as auto-join (true) or not (false).'),
	}),
	'teams.removeRoom': z.strictObject({
		teamName: z.string().optional().describe('Team name. Give this or teamId.'),
		teamId: z
			.string()
			.min(1)
			.optional()
			.describe('Team ID. Give this or teamName.'),
		roomId: z.string().min(1).describe('Room ID'),
	}),
	'teams.leave': z.strictObject({
		teamId: z.string().min(1).describe('Team ID'),
		rooms: z
			.array(z.string())
			.describe('The team room IDs to remove the user from.'),
	}),
	'teams.convertToChannel': z.strictObject({
		teamId: z.string().min(1).describe('Team ID'),
	}),
	'teams.remove': z.strictObject({
		teamName: z.string().optional().describe('Team name. Give this or teamId.'),
		teamId: z
			.string()
			.min(1)
			.optional()
			.describe('Team ID. Give this or teamName.'),
		roomsToRemove: z
			.array(z.string())
			.optional()
			.describe('The room IDs to delete along with the team.'),
	}),
	'invites.list': z.strictObject({}),
	'invites.create': z.strictObject({
		rid: z.string().describe('Room ID'),
		days: z
			.union([
				z.literal(0),
				z.literal(1),
				z.literal(7),
				z.literal(15),
				z.literal(30),
			])
			.describe('For how many days the link works. 0 is without an end.'),
		maxUses: z
			.union([
				z.literal(0),
				z.literal(1),
				z.literal(5),
				z.literal(10),
				z.literal(25),
				z.literal(50),
				z.literal(100),
			])
			.describe('How many people can join with it. 0 is without a limit.'),
	}),
	'invites.remove': z.strictObject({
		_id: z.string().min(1).describe('The invite ID to be deleted.'),
	}),
	'directory.search': z.strictObject({
		text: z.string().optional().describe('The search term to be filtered'),
		type: z
			.string()
			.optional()
			.describe(
				'It can be channels or users. When type is users you can send an additional workspace field, that can be local (default) or all. Workspace=all will work only if federation is enabled.',
			),
		workspace: z
			.string()
			.optional()
			.describe(
				'It can be local or all( if federation is enabled). It is local by default.',
			),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, from the start'),
		count: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to return. The workspace can set a limit.'),
		sort: z
			.record(z.string(), z.union([z.literal(1), z.literal(-1)]))
			.optional()
			.describe('Fields to sort by. 1 is ascending, -1 is descending.'),
	}),
	'directory.lookup': z.strictObject({
		query: z
			.string()
			.describe(
				"The term to be searched. Supports '#' for channels and '@' for users",
			),
		usernames: z
			.string()
			.optional()
			.describe(
				'Comma-separated list of usernames to exclude from the user results.',
			),
		type: z
			.string()
			.optional()
			.describe(
				'Restricts the search to a single result type. Accepts users or rooms.',
			),
		rid: z.string().optional().describe('Room ID'),
	}),
	'users.list': z.strictObject({
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, from the start'),
		count: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to return. The workspace can set a limit.'),
		sort: z
			.record(z.string(), z.union([z.literal(1), z.literal(-1)]))
			.optional()
			.describe('Fields to sort by. 1 is ascending, -1 is descending.'),
		email: z
			.string()
			.min(1)
			.nullable()
			.optional()
			.describe('Filter users by email address. Minimum length: 1 character.'),
		username: z
			.string()
			.min(1)
			.nullable()
			.optional()
			.describe(
				'Filter users whose username contains this value. The match is not case-sensitive and checks the username only, not the display name. Regular expression characters are matched literally. Minimum length: 1 character.',
			),
		customFields: z
			.record(z.string(), z.string())
			.optional()
			.describe('Custom field values to match exactly, by name'),
		includeCustomFields: z
			.boolean()
			.optional()
			.describe('Also return the custom fields'),
	}),
	'users.listByStatus': z.strictObject({
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, from the start'),
		sort: z
			.record(z.string(), z.union([z.literal(1), z.literal(-1)]))
			.optional()
			.describe('Fields to sort by. 1 is ascending, -1 is descending.'),
		count: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to return. The workspace can set a limit.'),
		status: z
			.enum(['active', 'deactivated'])
			.optional()
			.describe('Whether the account is turned on'),
		hasLoggedIn: z
			.boolean()
			.optional()
			.describe(
				'Filter the users who have logged into their accounts for the first time.',
			),
		type: z
			.string()
			.optional()
			.describe(
				"Filter the type of users to be returned. For example, 'bot', 'user', 'app', etc.",
			),
		roles: z
			.array(z.string())
			.optional()
			.describe('Only users with these roles'),
		searchTerm: z
			.string()
			.optional()
			.describe('Filter the list of users returned based on a search term'),
		inactiveReason: z
			.array(z.enum(['deactivated', 'pending_approval', 'idle_too_long']))
			.optional()
			.describe('Why the account is off'),
	}),
	'users.get': z.strictObject({
		userId: z.string().min(1).optional().describe('The userId of the user.'),
		username: z.string().optional().describe('The username of the user.'),
		importId: z
			.string()
			.min(1)
			.optional()
			.describe('The import ID of the user.'),
		includeUserRooms: z
			.string()
			.optional()
			.describe(
				'Whether to include the list of rooms the user is a member of.',
			),
		email: z
			.string()
			.optional()
			.describe("Filter the results by entering the user's email."),
		sipExtension: z
			.string()
			.optional()
			.describe(
				'The SIP extension assigned to the user (formerly freeSwitchExtension).',
			),
	}),
	'users.getStatus': z.strictObject({
		userId: z
			.string()
			.min(1)
			.optional()
			.describe(
				'The userId of the user. If the value is not provided, the authenticated user is used.',
			),
	}),
	'users.getPresence': z.strictObject({
		userId: z
			.string()
			.min(1)
			.optional()
			.describe(
				'The user ID. If not provided, the user who sending the request is retrieved.',
			),
	}),
	'users.listPresence': z.strictObject({
		from: moment
			.optional()
			.describe(
				'The last date when the status was changed. Format: ISO 8601 datetime. Timezone, milliseconds and seconds are optional.',
			),
		ids: z.string().min(1).optional().describe('IDs, separated by commas'),
	}),
	'users.listTeams': z.strictObject({
		userId: z.string().min(1).describe('The userId of the user.'),
	}),
	'users.checkUsername': z.strictObject({
		username: z.string().describe('The username to check for availability'),
	}),
	'users.setStatus': z.strictObject({
		message: z
			.string()
			.optional()
			.describe(
				'Their status text. Leaving this out keeps the text, except with online.',
			),
		status: z
			.enum(['online', 'away', 'busy', 'offline'])
			.optional()
			.describe(
				'Their status. Setting online without a message clears the text and any status they set by hand.',
			),
		expiresAt: moment
			.optional()
			.describe(
				'When the status ends, in ISO 8601. It must be in the future. The earlier status then comes back.',
			),
		userId: z.string().min(1).describe('User ID'),
	}),
	'users.setAvatar': z.strictObject({
		avatarUrl: z
			.string()
			.describe('URL of the picture. Rocket.Chat downloads it.'),
		userId: z.string().min(1).describe('User ID'),
	}),
	'users.resetAvatar': z.strictObject({
		userId: z.string().min(1).describe('The user ID.'),
	}),
	'users.create': z.strictObject({
		name: z.string().describe('The display name of the user.'),
		email: z.string().describe('The email address for the user.'),
		username: z.string().describe('The username for the user.'),
		active: z
			.boolean()
			.optional()
			.describe(
				"The users' active status. If the user is deactivated, they can not login. By default, the user is active.",
			),
		nickname: z.string().optional().describe('The nickname for the user.'),
		bio: z.string().optional().describe('The bio for the user.'),
		joinDefaultChannels: z
			.boolean()
			.optional()
			.describe(
				'Select whether users should automatically join default channels once they are created. By default, it is set to true.',
			),
		statusText: z.string().optional().describe('The status text of the user.'),
		roles: z
			.array(z.string())
			.optional()
			.describe(
				'The roles to be assigned to this user. If it is not specified, the user role is assigned by default. For custom roles, the name and ID are different.',
			),
		sendWelcomeEmail: z
			.boolean()
			.optional()
			.describe(
				'Should the user get a welcome email? It is set to true by default.',
			),
		sipExtension: z
			.string()
			.optional()
			.describe("The user's SIP extension (formerly freeSwitchExtension)."),
		phones: z
			.array(phoneInput)
			.optional()
			.describe(
				"The user's phone numbers. Up to 10 numbers, each with an optional label.",
			),
		verified: z
			.boolean()
			.optional()
			.describe(
				"Should the user's email address be verified when created? It is set to false by default.",
			),
		customFields: map
			.optional()
			.describe('Custom fields by name, as defined in the workspace settings'),
	}),
	'users.update': z.strictObject({
		userId: z
			.string()
			.min(1)
			.describe('The user ID to update. This value must not be empty.'),
		data: z
			.strictObject({
				name: z.string().optional().describe('The name of the user.'),
				email: z.string().optional().describe('The email ID of the user.'),
				username: z.string().optional().describe('The username for the user.'),
				active: z
					.boolean()
					.optional()
					.describe(
						'Whether the user is active, which determines if they can log in. Setting this to false deactivates the user.',
					),
				roles: z
					.array(z.string())
					.optional()
					.describe('The roles the user has been assigned.'),
				sendWelcomeEmail: z
					.boolean()
					.optional()
					.describe('Whether the user should get a welcome email.'),
				sipExtension: z
					.string()
					.optional()
					.describe("The user's SIP extension (formerly freeSwitchExtension)."),
				phones: z
					.array(phoneInput)
					.optional()
					.describe(
						"The user's phone numbers. Up to 10 numbers, each with an optional label.",
					),
				verified: z
					.boolean()
					.optional()
					.describe("Whether the user's email address should be verified."),
				customFields: map
					.optional()
					.describe(
						'Custom fields by name, as defined in the workspace settings',
					),
			})
			.describe('The fields to change'),
		confirmRelinquish: z
			.boolean()
			.optional()
			.describe('Go on even if the user is the last owner of a room'),
	}),
	'users.setActive': z.strictObject({
		activeStatus: z.boolean().describe('The value of the active status.'),
		userId: z
			.string()
			.min(1)
			.describe('The user ID whose status value is to be changed.'),
		confirmRelinquish: z
			.boolean()
			.optional()
			.describe('Go on even if the user is the last owner of a room'),
	}),
	'users.deactivateIdle': z.strictObject({
		daysIdle: z
			.number()
			.int()
			.describe('The number of days that the user is idle.'),
		role: z.string().optional().describe('The user role.'),
	}),
	'users.logOut': z.strictObject({
		userId: z
			.string()
			.min(1)
			.describe('User ID. With your own ID this connection stops working.'),
	}),
	'users.sendWelcomeEmail': z.strictObject({
		email: z
			.string()
			.describe(
				"The user's email address to which you want to send the welcome email.",
			),
	}),
	'users.inviteByEmail': z.strictObject({
		emails: z
			.array(z.string())
			.describe('The list of emails to which you want to send the invitation.'),
	}),
	'users.remove': z.strictObject({
		userId: z.string().min(1).describe('User ID'),
		confirmRelinquish: z
			.boolean()
			.optional()
			.describe(
				'Go on even if the user is the only owner of a room. Another member becomes the owner. A private room with nobody else active in it is deleted with its messages.',
			),
	}),
	'roles.list': z.strictObject({}),
	'roles.sync': z.strictObject({
		updatedSince: time
			.optional()
			.describe('Only what changed since this time, in ISO 8601'),
	}),
	'roles.listUsers': z.strictObject({
		role: z.string().describe('The ID of the role'),
		roomId: z.string().min(1).optional().describe('Room ID'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, from the start'),
		count: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to return. The workspace can set a limit.'),
	}),
	'roles.listPublic': z.strictObject({}),
	'roles.create': z.strictObject({
		name: z.string().describe("The new role's name."),
		scope: z
			.enum(['Users', 'Subscriptions'])
			.optional()
			.describe(
				'Where the role works: Users in the whole workspace, which is the default, or Subscriptions in single rooms',
			),
		description: z
			.string()
			.optional()
			.describe('A description for the new role.'),
		mandatory2fa: z
			.boolean()
			.optional()
			.describe('Users with this role must sign in with two factors'),
	}),
	'roles.update': z.strictObject({
		roleId: z.string().min(1).describe('The role ID that you want to update.'),
		name: z.string().describe('Name'),
		scope: z
			.enum(['Users', 'Subscriptions'])
			.describe(
				'Where the role works: Users in the whole workspace, Subscriptions in single rooms',
			),
		description: z.string().describe('Description. An empty text clears it.'),
		mandatory2fa: z
			.boolean()
			.describe('Users with this role must sign in with two factors'),
	}),
	'roles.addUser': z.strictObject({
		roleId: z.string().min(1).describe('The ID of an existing role.'),
		username: z.string().describe('The user name.'),
		roomId: z.string().min(1).optional().describe('Room ID'),
	}),
	'roles.removeUser': z.strictObject({
		roleId: z.string().min(1).describe('The ID of an existing role.'),
		username: z
			.string()
			.describe('The username for which you want to remove the role.'),
		scope: z
			.string()
			.optional()
			.describe(
				'Optionally, you can also provide the role scope. The options are Users and Subscriptions.',
			),
	}),
	'roles.remove': z.strictObject({
		roleId: z.string().min(1).describe('The ID of an existing role.'),
	}),
	'permissions.list': z.strictObject({
		updatedSince: moment
			.optional()
			.describe('Only what changed since this time, in ISO 8601'),
	}),
	'permissions.update': z.strictObject({
		permissions: z
			.array(
				z.strictObject({
					_id: z.string().min(1).describe('The permission ID.'),
					roles: z.array(z.string()),
				}),
			)
			.describe(
				'The permissions to change. The roles you give replace the ones a permission had.',
			),
	}),
	'permissions.addRole': z.strictObject({
		permissionId: z.string().min(1).describe('The permission ID.'),
		role: z
			.string()
			.describe(
				'The role to grant the permission to. For default Rocket.Chat roles, enter the role name, such as admin or user. For custom roles, enter the role ID.',
			),
	}),
	'permissions.removeRole': z.strictObject({
		permissionId: z.string().min(1).describe('The permission ID.'),
		role: z
			.string()
			.describe(
				'The role to revoke the permission from. For default Rocket.Chat roles, enter the role name, such as admin or user. For custom roles, enter the role ID.',
			),
	}),
	'emoji.list': z.strictObject({
		updatedSince: moment
			.optional()
			.describe('Only what changed since this time, in ISO 8601'),
		_updatedAt: z.string().optional(),
		_id: z
			.string()
			.min(1)
			.optional()
			.describe('Filter list by custom emoji id.'),
	}),
	'emoji.create': z.strictObject({
		name: z.string().min(1).describe('Name, without colons'),
		aliases: z.string().optional().describe('Other names, separated by commas'),
		image: FileInputSchema,
	}),
	'emoji.update': z.strictObject({
		_id: z.string().min(1).describe('Emoji ID, from emoji.list'),
		name: z.string().min(1).describe('Name, without colons'),
		aliases: z
			.string()
			.optional()
			.describe(
				'Other names, separated by commas. Leaving this out clears them.',
			),
		image: FileInputSchema.optional(),
	}),
	'emoji.remove': z.strictObject({
		emojiId: z.string().min(1).describe('The emoji ID to delete.'),
	}),
	'userStatuses.list': z.strictObject({
		name: z
			.string()
			.optional()
			.describe('Filter list by the name of the custom status.'),
		_id: z
			.string()
			.min(1)
			.optional()
			.describe('Filter list by the _id of the custom status.'),
		count: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to return. The workspace can set a limit.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, from the start'),
		sort: z
			.record(z.string(), z.union([z.literal(1), z.literal(-1)]))
			.optional()
			.describe('Fields to sort by. 1 is ascending, -1 is descending.'),
	}),
	'userStatuses.create': z.strictObject({
		name: z.string().describe('The name of the custom status.'),
		statusType: z
			.enum(['online', 'away', 'busy', 'offline'])
			.describe(
				'The statusType of the custom status. Valid status type includes: Online, Busy, Away, Offline.',
			),
	}),
	'userStatuses.update': z.strictObject({
		_id: z.string().min(1).describe('The _id of the custom status.'),
		name: z.string().describe('The updated name of the custom status.'),
		statusType: z
			.enum(['online', 'away', 'busy', 'offline'])
			.describe('The updated statusType of the custom status'),
	}),
	'userStatuses.remove': z.strictObject({
		customUserStatusId: z
			.string()
			.min(1)
			.describe('The _id of the custom status'),
	}),
	'integrations.list': z.strictObject({
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, from the start'),
		count: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to return. The workspace can set a limit.'),
		name: z
			.string()
			.optional()
			.describe('Filter list by the name of the integration.'),
		type: z
			.string()
			.optional()
			.describe(
				'Filter list by the type of the integration. It can be webhook-outgoing or webhook-incoming.',
			),
		sort: z
			.record(z.string(), z.union([z.literal(1), z.literal(-1)]))
			.optional()
			.describe('Fields to sort by. 1 is ascending, -1 is descending.'),
	}),
	'integrations.get': z.strictObject({
		integrationId: z.string().min(1).describe('The integration ID.'),
		createdBy: z
			.string()
			.optional()
			.describe('The user ID who created the integration.'),
	}),
	'integrations.listHistory': z.strictObject({
		id: z.string().min(1).describe('The integration ID.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, from the start'),
		count: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to return. The workspace can set a limit.'),
		sort: z
			.record(z.string(), z.union([z.literal(1), z.literal(-1)]))
			.optional()
			.describe('Fields to sort by. 1 is ascending, -1 is descending.'),
	}),
	'integrations.createIncoming': z.strictObject({
		username: z.string().describe('The username to post this the messages as.'),
		channel: z
			.string()
			.describe(
				'Where it works: #channel, @username or a private group. all_public_channels, all_private_groups and all_direct_messages also work. Separate several with commas.',
			),
		scriptEnabled: z.boolean().describe('Run the script'),
		script: z
			.string()
			.optional()
			.describe('JavaScript that runs on the Rocket.Chat server for each call'),
		name: z.string().describe('The name of the integration.'),
		enabled: z
			.boolean()
			.describe('Whether this integration should be enabled or not.'),
		alias: z
			.string()
			.optional()
			.describe(
				'The alias which should be applied to messages when this integration is processed.',
			),
		avatar: z
			.string()
			.optional()
			.describe(
				'The logo to apply to the messages that this integration sends. For example, http://res.guggy.com/logo_128.png',
			),
		emoji: z
			.string()
			.optional()
			.describe('Emoji shown as the picture of its messages, such as :ghost:'),
	}),
	'integrations.createOutgoing': z.strictObject({
		username: z.string().describe('The username to post this the messages as.'),
		channel: z
			.string()
			.describe(
				'Where it works: #channel, @username or a private group. all_public_channels, all_private_groups and all_direct_messages also work. Separate several with commas.',
			),
		scriptEnabled: z.boolean().describe('Run the script'),
		script: z
			.string()
			.optional()
			.describe('JavaScript that runs on the Rocket.Chat server for each call'),
		name: z.string().describe('The name of the integration.'),
		enabled: z
			.boolean()
			.describe('Whether this integration should be enabled or not.'),
		alias: z
			.string()
			.optional()
			.describe(
				'The alias which should be applied to messages when this integration is processed.',
			),
		avatar: z
			.string()
			.optional()
			.describe(
				'The logo to apply to the messages that this integration sends. For example, http://res.guggy.com/logo_128.png',
			),
		emoji: z
			.string()
			.optional()
			.describe('Emoji shown as the picture of its messages, such as :ghost:'),
		event: z
			.string()
			.describe(
				'What starts it: sendMessage, fileUploaded, roomArchived, roomCreated, roomJoined, roomLeft or userCreated',
			),
		urls: z.array(z.string()).describe('The addresses to call'),
		triggerWords: z
			.array(z.string())
			.optional()
			.describe('Words that start the webhook'),
	}),
	'integrations.updateIncoming': z.strictObject({
		name: z.string().describe('The name of the integration.'),
		enabled: z
			.boolean()
			.describe('Whether this integration should be enabled or not.'),
		username: z.string().describe('The username to post this the messages as.'),
		scriptEnabled: z.boolean().describe('Run the script'),
		channel: z
			.string()
			.describe(
				'Where it works: #channel, @username or a private group. all_public_channels, all_private_groups and all_direct_messages also work. Separate several with commas.',
			),
		integrationId: z.string().min(1).describe('The integration ID.'),
		alias: z
			.string()
			.optional()
			.describe(
				'The alias which should be applied to messages when this integration is processed.',
			),
		avatar: z
			.string()
			.optional()
			.describe(
				'The logo to apply to the messages that this integration sends.',
			),
		emoji: z
			.string()
			.optional()
			.describe('Emoji shown as the picture of its messages, such as :ghost:'),
		script: z
			.string()
			.optional()
			.describe('JavaScript that runs on the Rocket.Chat server for each call'),
	}),
	'integrations.replay': z.strictObject({
		integrationId: z
			.string()
			.min(1)
			.describe('The ID of the outgoing integration.'),
		historyId: z
			.string()
			.min(1)
			.describe(
				'The ID of the integration history to replay. integrations.listHistory shows them.',
			),
	}),
	'integrations.clearHistory': z.strictObject({
		integrationId: z
			.string()
			.min(1)
			.describe('The ID of the integration whose history you want to clear.'),
	}),
	'integrations.remove': z.strictObject({
		integrationId: z.string().min(1).describe('The integration ID to remove.'),
		type: z
			.string()
			.describe(
				'The type of integration. The possible values are: webhook-outgoing webhook-incoming',
			),
	}),
	'commands.list': z.strictObject({
		count: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to return. The workspace can set a limit.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, from the start'),
		sort: z
			.record(z.string(), z.union([z.literal(1), z.literal(-1)]))
			.optional()
			.describe('Fields to sort by. 1 is ascending, -1 is descending.'),
	}),
	'commands.get': z.strictObject({
		command: z.string().describe('The name of the command.'),
	}),
	'commands.preview': z.strictObject({
		command: z.string().describe('The name of the command to be executed.'),
		roomId: z.string().min(1).describe('Room ID'),
		params: z.string().optional().describe('What comes after the command'),
	}),
	'commands.run': z.strictObject({
		command: z.string().describe('The name of the command to be executed.'),
		roomId: z.string().min(1).describe('Room ID'),
		params: z.string().optional().describe('What comes after the command'),
		tmid: z
			.string()
			.optional()
			.describe('The ID of the thread to run the command.'),
		triggerId: z
			.string()
			.min(1)
			.optional()
			.describe('ID your client makes up, for commands that open a window'),
	}),
	'commands.sendPreview': z.strictObject({
		command: z.string().describe('The name of the command to be executed.'),
		roomId: z.string().min(1).describe('Room ID'),
		tmid: z.string().describe('The ID of the thread to run the command.'),
		params: z.string().optional().describe('What comes after the command'),
		triggerId: z
			.string()
			.min(1)
			.optional()
			.describe('ID your client makes up, for commands that open a window'),
		previewItem: z
			.strictObject({
				id: z.string().min(1).describe('The ID of the selected preview item'),
				type: z
					.enum(['image', 'video', 'audio', 'text', 'other'])
					.describe('The type of the selected preview item'),
				value: z.string().describe('The value of the selected preview item'),
			})
			.describe('The data of the preview item to be executed by the command'),
	}),
	'translation.listLanguages': z.strictObject({
		targetLanguage: z
			.string()
			.describe('Language in which the language names will be returned.'),
	}),
	'translation.setForRoom': z.strictObject({
		roomId: z.string().min(1).describe('Room ID'),
		field: z
			.enum(['autoTranslate', 'autoTranslateLanguage'])
			.describe(
				'autoTranslate to turn it on or off, autoTranslateLanguage to choose the language',
			),
		value: z
			.union([z.boolean(), z.string()])
			.describe(
				'True or false for autoTranslate, a language such as en for autoTranslateLanguage',
			),
		defaultLanguage: z.string().optional().describe('The default language.'),
	}),
	'translation.translateMessage': z.strictObject({
		messageId: z.string().min(1).describe("The message's id to be translated."),
		targetLanguage: z
			.string()
			.optional()
			.describe('The target language that the message will be translated.'),
	}),
	'calendar.list': z.strictObject({
		date: day.describe(
			'The date for which you want to view the calendar events. Use the format YYYY-MM-DD.',
		),
	}),
	'calendar.get': z.strictObject({
		id: z.string().min(1).describe('The event ID.'),
	}),
	'calendar.create': z.strictObject({
		startTime: moment.describe('The time at which the event starts.'),
		endTime: moment.optional().describe('The time at which the event ends.'),
		subject: z.string().describe('A subject for the event.'),
		description: z.string().describe('A description for the event.'),
		reminderMinutesBeforeStart: z
			.number()
			.int()
			.optional()
			.describe(
				'The number of minutes before the event that the reminder should be sent.',
			),
		busy: z
			.boolean()
			.optional()
			.describe('Whether or not you want to set your status as busy.'),
		externalId: z
			.string()
			.min(1)
			.optional()
			.describe(
				'If you want to use an external event from another calendar, enter the event ID (eid) of the external calendar event.',
			),
	}),
	'calendar.import': z.strictObject({
		externalId: z
			.string()
			.min(1)
			.describe('The event ID (eid) of the external calendar event.'),
		startTime: moment.describe('The time at which the event begins.'),
		endTime: moment.optional().describe('The time at which the event ends.'),
		subject: z.string().describe('The event subject.'),
		description: z.string().describe('The event description.'),
		reminderMinutesBeforeStart: z
			.number()
			.int()
			.optional()
			.describe(
				'The number of minutes before the event that the reminder must be sent.',
			),
		busy: z
			.boolean()
			.optional()
			.describe('Whether or not you want to set your status as busy.'),
	}),
	'calendar.update': z.strictObject({
		eventId: z
			.string()
			.min(1)
			.describe('The event ID that you want to update.'),
		startTime: moment.describe('The time at which the event starts.'),
		endTime: moment.optional().describe('The time at which the event ends.'),
		subject: z.string().describe('A subject for the event.'),
		description: z.string().describe('A description for the event.'),
		reminderMinutesBeforeStart: z
			.number()
			.int()
			.optional()
			.describe(
				'The number of minutes before the event that the reminder should be sent.',
			),
		busy: z
			.boolean()
			.optional()
			.describe('Whether or not you want to set your status as busy.'),
	}),
	'calendar.remove': z.strictObject({
		eventId: z
			.string()
			.min(1)
			.describe('The event ID that you want to delete.'),
	}),
	'contacts.list': z.strictObject({
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, from the start'),
		count: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to return. The workspace can set a limit.'),
		sort: z
			.record(z.string(), z.union([z.literal(1), z.literal(-1)]))
			.optional()
			.describe('Fields to sort by. 1 is ascending, -1 is descending.'),
		text: z
			.string()
			.optional()
			.describe('Filter contacts by free-text search.'),
		favorite: z
			.boolean()
			.optional()
			.describe(
				'When true, return only favorite contacts. When false, return only contacts that are not favorites.',
			),
	}),
	'contacts.get': z.strictObject({
		contactId: z.string().min(1).describe('The contact ID.'),
	}),
	'contacts.create': z.strictObject({
		givenName: z.string().min(1).describe("The contact's given name."),
		surname: z.string().optional().describe("The contact's surname."),
		companyName: z.string().optional().describe("The contact's company name."),
		emails: z
			.array(
				z.strictObject({ address: z.string(), label: z.string().optional() }),
			)
			.optional()
			.describe('Up to 10 email addresses.'),
		phones: z
			.array(z.strictObject({ raw: z.string(), label: z.string().optional() }))
			.optional()
			.describe(
				'Up to 10 phone numbers. When raw includes a resolvable country code, the response also includes e164.',
			),
	}),
	'contacts.update': z.strictObject({
		contactId: z.string().min(1).describe('The contact ID to update.'),
		givenName: z.string().describe("The contact's given name."),
		surname: z
			.string()
			.optional()
			.describe("The contact's surname. Omit the field to clear it."),
		companyName: z.string().optional().describe("The contact's company name."),
		emails: z
			.array(
				z.strictObject({ address: z.string(), label: z.string().optional() }),
			)
			.optional(),
		phones: z
			.array(z.strictObject({ raw: z.string(), label: z.string().optional() }))
			.optional(),
	}),
	'contacts.setFavorite': z.strictObject({
		contactId: z.string().min(1).describe('The contact ID.'),
		favorite: z
			.boolean()
			.describe(
				'True to favorite the contact, or false to remove the favorite.',
			),
	}),
	'contacts.remove': z.strictObject({
		contactId: z.string().min(1).describe('The contact ID to delete.'),
	}),
	'calls.list': z.strictObject({
		roomId: z.string().min(1).describe('Room ID'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, from the start'),
		count: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to return. The workspace can set a limit.'),
	}),
	'calls.get': z.strictObject({
		callId: z.string().min(1).describe('The call ID.'),
	}),
	'calls.listJoinable': z.strictObject({}),
	'calls.start': z.strictObject({
		roomId: z.string().min(1).describe('Room ID'),
		title: z.string().optional().describe('A title for the video call.'),
		allowRinging: z
			.boolean()
			.optional()
			.describe(
				'Whether to enable ringing for direct calls (requires videoconf-ring-users permission; by default admin, users, moderators, and owners have this permission).',
			),
	}),
	'calls.getJoinUrl': z.strictObject({
		callId: z
			.string()
			.min(1)
			.describe('The video conference call ID that you want to join.'),
		state: z
			.strictObject({
				mic: z
					.boolean()
					.optional()
					.describe('Whether the microphone starts muted or unmuted.'),
				cam: z
					.boolean()
					.optional()
					.describe('Whether the camera starts enabled or disabled.'),
			})
			.optional()
			.describe('Whether your microphone and camera start on'),
	}),
	'calls.rename': z.strictObject({
		callId: z.string().min(1).describe('The video conference call ID.'),
		title: z
			.string()
			.min(1)
			.max(200)
			.describe(
				'The new conference title. Leading and trailing spaces are removed.',
			),
	}),
	'calls.leave': z.strictObject({
		callId: z.string().min(1).describe('The video conference call ID.'),
	}),
	'calls.decline': z.strictObject({
		callId: z.string().min(1).describe('The video conference call ID.'),
	}),
	'calls.ring': z.strictObject({
		callId: z.string().min(1).describe('The video conference call ID.'),
		userId: z
			.string()
			.min(1)
			.describe(
				'The user ID (not the username) of the conference member to ring.',
			),
	}),
	'calls.addParticipants': z.strictObject({
		callId: z.string().min(1).describe('The video conference call ID.'),
		users: z
			.array(z.string())
			.describe(
				'The usernames (not user IDs) of the people to add. Enter between 1 and 10 usernames.',
			),
		ring: z
			.boolean()
			.optional()
			.describe(
				'Whether to ring the people being added. Defaults to false. Ringing also requires the videoconf-ring-users permission; without it, the users are added without being rung.',
			),
	}),
	'calls.shareChat': z.strictObject({
		callId: z.string().min(1).describe('The video conference call ID.'),
		mode: z
			.enum(['invite', 'discussion'])
			.describe(
				'How to give members access to the call chat: invite: Add the members without access to the room that holds the chat. Not available for rooms that cannot take new members, such as direct messages.',
			),
	}),
	'calls.cancel': z.strictObject({
		callId: z.string().min(1).describe('The call ID that you want to cancel.'),
	}),
	'moderation.listReportedUsers': z.strictObject({
		oldest: moment.optional().describe('Start of the time range, in ISO 8601'),
		latest: moment.optional().describe('End of the time range, in ISO 8601'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, from the start'),
		count: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to return. The workspace can set a limit.'),
		sort: z
			.record(z.string(), z.union([z.literal(1), z.literal(-1)]))
			.optional()
			.describe('Fields to sort by. 1 is ascending, -1 is descending.'),
	}),
	'moderation.listUserReports': z.strictObject({
		count: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to return. The workspace can set a limit.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, from the start'),
		latest: moment.optional().describe('End of the time range, in ISO 8601'),
		oldest: moment.optional().describe('Start of the time range, in ISO 8601'),
		sort: z
			.record(z.string(), z.union([z.literal(1), z.literal(-1)]))
			.optional()
			.describe('Fields to sort by. 1 is ascending, -1 is descending.'),
	}),
	'moderation.listReportsOfUser': z.strictObject({
		userId: z
			.string()
			.min(1)
			.describe(
				'The user ID for which you want to retrieve the reports. Make sure that the user ID belongs to the user whose reports you want to retrieve.',
			),
		count: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to return. The workspace can set a limit.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, from the start'),
		sort: z
			.record(z.string(), z.union([z.literal(1), z.literal(-1)]))
			.optional()
			.describe('Fields to sort by. 1 is ascending, -1 is descending.'),
	}),
	'moderation.listReportedMessages': z.strictObject({
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, from the start'),
		count: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to return. The workspace can set a limit.'),
		sort: z
			.record(z.string(), z.union([z.literal(1), z.literal(-1)]))
			.optional()
			.describe('Fields to sort by. 1 is ascending, -1 is descending.'),
		userId: z
			.string()
			.min(1)
			.describe(
				'The id of the user whose reported messages should be retrieved.',
			),
	}),
	'moderation.listReportsOfMessage': z.strictObject({
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, from the start'),
		count: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to return. The workspace can set a limit.'),
		sort: z
			.record(z.string(), z.union([z.literal(1), z.literal(-1)]))
			.optional()
			.describe('Fields to sort by. 1 is ascending, -1 is descending.'),
		msgId: z
			.string()
			.min(1)
			.describe('The ID of the message to fetch reports for.'),
	}),
	'moderation.getReport': z.strictObject({
		reportId: z
			.string()
			.min(1)
			.describe('The ID of the report to fetch details for.'),
	}),
	'moderation.reportUser': z.strictObject({
		userId: z.string().min(1).describe('The ID of the user to be reported.'),
		description: z.string().describe('The reason for reporting the user.'),
	}),
	'moderation.dismissMessageReports': z.strictObject({
		userId: z
			.string()
			.min(1)
			.optional()
			.describe(
				'The ID of the user whose reports to dismiss. Give this or msgId.',
			),
		msgId: z
			.string()
			.min(1)
			.optional()
			.describe(
				'The ID of the message which reports to dismiss. Give this or userId.',
			),
	}),
	'moderation.dismissUserReports': z.strictObject({
		userId: z
			.string()
			.min(1)
			.describe(
				'The user ID of the reported user that you want to dismiss. Make sure that the ID belongs to the reported user.',
			),
		reason: z
			.string()
			.optional()
			.describe('A reason for dismissing the reported user.'),
	}),
	'moderation.removeReportedMessages': z.strictObject({
		userId: z.string().min(1).describe('User ID'),
	}),
	'workspace.listPublicSettings': z.strictObject({
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, from the start'),
		count: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to return. The workspace can set a limit.'),
		_id: z
			.string()
			.min(1)
			.optional()
			.describe('Filter by the _id of the settings.'),
		sort: z
			.record(z.string(), z.union([z.literal(1), z.literal(-1)]))
			.optional()
			.describe('Fields to sort by. 1 is ascending, -1 is descending.'),
	}),
	'workspace.getStatistics': z.strictObject({
		refresh: z
			.boolean()
			.optional()
			.describe('Set to true to refresh the statistics.'),
	}),
	'workspace.listStatistics': z.strictObject({
		count: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to return. The workspace can set a limit.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, from the start'),
		sort: z
			.record(z.string(), z.union([z.literal(1), z.literal(-1)]))
			.optional()
			.describe('Fields to sort by. 1 is ascending, -1 is descending.'),
	}),
	'engagement.getNewUsers': z.strictObject({
		start: moment.describe('Start, in ISO 8601'),
		end: moment.describe('End, in ISO 8601'),
	}),
	'engagement.getActiveUsers': z.strictObject({
		start: moment.describe('Start, in ISO 8601'),
		end: moment.describe('End, in ISO 8601'),
	}),
	'engagement.getUsersByHour': z.strictObject({
		start: moment.describe('Start, in ISO 8601'),
		end: moment.describe('End, in ISO 8601'),
	}),
	'engagement.getBusyHours': z.strictObject({
		start: moment.describe('Start, in ISO 8601'),
	}),
	'engagement.getBusyDays': z.strictObject({
		start: moment.describe('Start, in ISO 8601'),
	}),
	'engagement.getMessagesSent': z.strictObject({
		start: moment.describe('Start, in ISO 8601'),
		end: moment.describe('End, in ISO 8601'),
	}),
	'engagement.getMessageOrigin': z.strictObject({
		start: moment.describe('Start, in ISO 8601'),
		end: moment.describe('End, in ISO 8601'),
	}),
	'engagement.getTopChannels': z.strictObject({
		start: moment.describe('Start, in ISO 8601'),
		end: moment.describe('End, in ISO 8601'),
	}),
	'engagement.listChannels': z.strictObject({
		start: moment.describe('Start, in ISO 8601'),
		end: moment.describe('End, in ISO 8601'),
		count: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to return. The workspace can set a limit.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, from the start'),
	}),
	'livechat.listRooms': z.strictObject({
		agents: z.array(z.string()).optional().describe('A list of agent IDs.'),
		departmentId: z
			.string()
			.min(1)
			.optional()
			.describe('Department ID, from livechatDepartments.list'),
		open: z
			.boolean()
			.optional()
			.describe('If it should filter by open/closed rooms.'),
		createdAt: createdAtInput
			.optional()
			.describe('When the conversation started'),
		closedAt: createdAtInput.optional().describe('When the conversation ended'),
		tags: z
			.array(z.string())
			.optional()
			.describe('Only conversations with these tags'),
		customFields: map
			.optional()
			.describe('Custom field values to match, by name'),
		roomName: z.string().optional().describe('Only rooms with this name'),
		onhold: z
			.boolean()
			.optional()
			.describe('Whether you want to include rooms that are on hold or not.'),
		queued: z.boolean().optional().describe('Include waiting conversations'),
		units: z
			.array(z.string())
			.optional()
			.describe(
				'The unit IDs you want to include as an array of string values.',
			),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, from the start'),
		count: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to return. The workspace can set a limit.'),
		sort: z
			.record(z.string(), z.union([z.literal(1), z.literal(-1)]))
			.optional()
			.describe('Fields to sort by. 1 is ascending, -1 is descending.'),
	}),
	'livechat.listMessages': z.strictObject({
		rid: z.string().describe('Room ID'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, from the start'),
		count: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to return. The workspace can set a limit.'),
		sort: z
			.record(z.string(), z.union([z.literal(1), z.literal(-1)]))
			.optional()
			.describe('Fields to sort by. 1 is ascending, -1 is descending.'),
		searchTerm: z
			.string()
			.optional()
			.describe('A term that you want to search in the messages.'),
	}),
	'livechat.listTransfers': z.strictObject({
		rid: z.string().describe('Room ID'),
		count: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to return. The workspace can set a limit.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, from the start'),
		sort: z
			.record(z.string(), z.union([z.literal(1), z.literal(-1)]))
			.optional()
			.describe('Fields to sort by. 1 is ascending, -1 is descending.'),
	}),
	'livechat.join': z.strictObject({
		roomId: z.string().min(1).describe('Room ID'),
	}),
	'livechat.update': z.strictObject({
		guestData: z
			.strictObject({
				_id: z.string().min(1).describe('The guest ID.'),
				name: z.string().optional().describe('The name of the guest.'),
				email: z.string().optional().describe('The email of the guest.'),
				phone: z.string().optional().describe('The contact of the guest.'),
				livechatData: map.optional().describe('Custom fields information.'),
			})
			.describe('The visitor. The ID is always needed.'),
		roomData: z
			.strictObject({
				_id: z.string().min(1).describe('The room ID.'),
				topic: z
					.string()
					.optional()
					.describe('Topic of the conversation. An empty text clears it.'),
				tags: z
					.array(z.string())
					.optional()
					.describe(
						'All tags the conversation should have. Leaving this out removes every tag.',
					),
				priorityId: z
					.string()
					.min(1)
					.optional()
					.describe('The priority ID of the room.'),
				slaId: z
					.string()
					.min(1)
					.optional()
					.describe('The SLA priority ID of the room.'),
				livechatData: map.optional().describe('Custom fields information.'),
			})
			.describe('The conversation. The ID is always needed.'),
	}),
	'livechat.setPriority': z.strictObject({
		rid: z.string().describe('Room ID'),
		priorityId: z.string().min(1).describe('The ID of the priority to set.'),
	}),
	'livechat.clearPriority': z.strictObject({
		rid: z.string().describe('Room ID'),
	}),
	'livechat.hold': z.strictObject({
		roomId: z.string().min(1).describe('Room ID'),
	}),
	'livechat.resume': z.strictObject({
		roomId: z.string().min(1).describe('Room ID'),
	}),
	'livechat.forward': z.strictObject({
		roomId: z.string().min(1).describe('Room ID'),
		userId: z.string().min(1).optional().describe('The new agent ID.'),
		departmentId: z
			.string()
			.min(1)
			.optional()
			.describe('The new department ID.'),
	}),
	'livechat.close': z.strictObject({
		rid: z.string().describe('Room ID'),
		comment: z
			.string()
			.optional()
			.describe(
				'Add a description for closing the room. It is required when the Request comment when closing conversation setting is enabled.',
			),
		forceClose: z
			.boolean()
			.optional()
			.describe(
				'Use this field to forcefully close a room. Before using this field, make sure to enable the Force Close Conversation API setting in Manage > Workspace > Settings > Omnichannel > API.',
			),
		tags: z.array(z.string()).optional().describe('Add tags.'),
		generateTranscriptPdf: z
			.boolean()
			.optional()
			.describe('Whether you want to generate a conversation transcript PDF.'),
		transcriptEmail: z
			.strictObject({
				sendToVisitor: z
					.boolean()
					.describe('Whether you want to send the transcript to the visitor.'),
				requestData: z
					.strictObject({
						email: z
							.string()
							.describe(
								"The visitor's email ID to whom you want to send the transcript.",
							),
						subject: z.string().describe('A subject for the email.'),
					})
					.optional(),
			})
			.optional(),
	}),
	'livechat.requestTranscriptEmail': z.strictObject({
		rid: z.string().describe('Room ID'),
		email: z
			.string()
			.describe('The email address where the transcript should be sent.'),
		subject: z.string().describe('The subject of the email.'),
	}),
	'livechat.cancelTranscriptEmail': z.strictObject({
		rid: z.string().describe('Room ID'),
	}),
	'livechat.requestTranscriptPdf': z.strictObject({
		rid: z.string().describe('Room ID'),
	}),
	'livechat.remove': z.strictObject({
		roomId: z.string().min(1).describe('Room ID'),
	}),
	'livechat.removeAllClosed': z.strictObject({}),
	'livechatVisitors.get': z.strictObject({
		visitorId: z.string().min(1).describe('The visitor ID.'),
	}),
	'livechatVisitors.search': z.strictObject({
		term: z.string().describe("The visitor's name, username, email, or phone."),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, from the start'),
		count: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to return. The workspace can set a limit.'),
		sort: z
			.record(z.string(), z.union([z.literal(1), z.literal(-1)]))
			.optional()
			.describe('Fields to sort by. 1 is ascending, -1 is descending.'),
	}),
	'livechatVisitors.listPages': z.strictObject({
		roomId: z.string().min(1).describe('Room ID'),
		count: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to return. The workspace can set a limit.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, from the start'),
		sort: z
			.record(z.string(), z.union([z.literal(1), z.literal(-1)]))
			.optional()
			.describe('Fields to sort by. 1 is ascending, -1 is descending.'),
	}),
	'livechatVisitors.listChats': z.strictObject({
		roomId: z.string().min(1).describe('Room ID'),
		visitorId: z.string().min(1).describe('The visitor ID.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, from the start'),
		count: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to return. The workspace can set a limit.'),
		sort: z
			.record(z.string(), z.union([z.literal(1), z.literal(-1)]))
			.optional()
			.describe('Fields to sort by. 1 is ascending, -1 is descending.'),
	}),
	'livechatVisitors.searchChats': z.strictObject({
		roomId: z.string().min(1).describe('Room ID'),
		visitorId: z.string().min(1).describe('The visitor ID.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, from the start'),
		count: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to return. The workspace can set a limit.'),
		sort: z
			.record(z.string(), z.union([z.literal(1), z.literal(-1)]))
			.optional()
			.describe('Fields to sort by. 1 is ascending, -1 is descending.'),
		searchText: z
			.string()
			.optional()
			.describe('The text to search for within the chat.'),
		closedChatsOnly: z
			.string()
			.optional()
			.describe('Filter the results to display only closed chats.'),
		servedChatsOnly: z
			.string()
			.optional()
			.describe(
				'Filter the results to display only chats that are joined by agents.',
			),
		source: z
			.string()
			.optional()
			.describe(
				'Filter the results by the source of the chat. The value can be: widget, sms, api, email, app, other.',
			),
	}),
	'livechatInquiries.list': z.strictObject({
		department: z.string().optional().describe('The department ID or name.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, from the start'),
		count: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to return. The workspace can set a limit.'),
		sort: z
			.record(z.string(), z.union([z.literal(1), z.literal(-1)]))
			.optional()
			.describe('Fields to sort by. 1 is ascending, -1 is descending.'),
	}),
	'livechatInquiries.listMine': z.strictObject({
		department: z.string().optional().describe('The department ID or name.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, from the start'),
		count: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to return. The workspace can set a limit.'),
		sort: z
			.record(z.string(), z.union([z.literal(1), z.literal(-1)]))
			.optional()
			.describe('Fields to sort by. 1 is ascending, -1 is descending.'),
	}),
	'livechatInquiries.get': z.strictObject({
		roomId: z.string().min(1).describe('Room ID'),
	}),
	'livechatInquiries.listAgentLoad': z.strictObject({
		departmentId: z
			.string()
			.min(1)
			.optional()
			.describe('Department ID, from livechatDepartments.list'),
		agentId: z.string().min(1).optional().describe('The agent ID.'),
		includeOfflineAgents: z
			.string()
			.optional()
			.describe('Whether you want to include offline agents or not.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, from the start'),
		count: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to return. The workspace can set a limit.'),
		sort: z
			.record(z.string(), z.union([z.literal(1), z.literal(-1)]))
			.optional()
			.describe('Fields to sort by. 1 is ascending, -1 is descending.'),
	}),
	'livechatInquiries.take': z.strictObject({
		inquiryId: z.string().min(1).describe('The inquiry ID.'),
		userId: z
			.string()
			.min(1)
			.optional()
			.describe(
				"The user's (agent) ID who is taking the inquiry. The user must have view-l-room permission.",
			),
	}),
	'livechatInquiries.setSla': z.strictObject({
		roomId: z.string().min(1).describe('Room ID'),
		sla: z.string().describe('Name or ID of the SLA policy.'),
	}),
	'livechatInquiries.putBack': z.strictObject({
		roomId: z.string().min(1).describe('Room ID'),
		departmentId: z
			.string()
			.min(1)
			.optional()
			.describe('The department ID that the chat is part of.'),
	}),
	'livechatContacts.search': z.strictObject({
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, from the start'),
		count: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to return. The workspace can set a limit.'),
		sort: z
			.record(z.string(), z.union([z.literal(1), z.literal(-1)]))
			.optional()
			.describe('Fields to sort by. 1 is ascending, -1 is descending.'),
		searchText: z
			.string()
			.optional()
			.describe('Text to search for in contact details.'),
		unknown: z
			.boolean()
			.optional()
			.describe("Filter by contact's unknown status."),
	}),
	'livechatContacts.get': z.strictObject({
		contactId: z.string().min(1).describe("The contact's unique ID."),
	}),
	'livechatContacts.listChannels': z.strictObject({
		contactId: z.string().min(1).describe("The contact's ID."),
	}),
	'livechatContacts.listHistory': z.strictObject({
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, from the start'),
		count: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to return. The workspace can set a limit.'),
		sort: z
			.record(z.string(), z.union([z.literal(1), z.literal(-1)]))
			.optional()
			.describe('Fields to sort by. 1 is ascending, -1 is descending.'),
		contactId: z.string().min(1).describe("The contact's ID."),
		source: z
			.string()
			.optional()
			.describe(
				"The source of the contact's interaction with your organization.",
			),
	}),
	'livechatContacts.exists': z.strictObject({
		contactId: z
			.string()
			.min(1)
			.optional()
			.describe("The contact's unique ID."),
		email: z
			.string()
			.optional()
			.describe("The omnichannel contact's email address."),
		phone: z
			.string()
			.optional()
			.describe('Phone number of the omnichannel contact.'),
	}),
	'livechatContacts.create': z.strictObject({
		name: z.string().describe("The contact's name."),
		phones: z
			.array(z.string())
			.describe("An array of the contact's phone number(s)."),
		emails: z
			.array(z.string())
			.describe("An array of the contact's email address(es)."),
		customFields: map
			.optional()
			.describe('Custom fields by name, as defined in the workspace settings'),
		contactManager: z.string().optional().describe("The contact manager's ID."),
	}),
	'livechatContacts.update': z.strictObject({
		contactId: z.string().min(1).describe('Contact ID'),
		name: z
			.string()
			.optional()
			.describe('Name. Their conversations get it too.'),
		phones: z.array(z.string()).optional().describe('Phone numbers'),
		emails: z.array(z.string()).optional().describe('Email addresses'),
		customFields: map
			.optional()
			.describe('Custom fields by name, as defined in the workspace settings'),
		contactManager: z
			.string()
			.optional()
			.describe(
				'User ID of the agent who looks after the contact. An empty text removes the agent.',
			),
	}),
	'livechatContacts.resolveConflicts': z.strictObject({
		contactId: z.string().min(1).describe("The contact's ID."),
		name: z.string().optional().describe("The contact's name."),
		customFields: map
			.optional()
			.describe('Custom fields by name, as defined in the workspace settings'),
		contactManager: z
			.string()
			.optional()
			.describe("The contact's assigned agent or manager."),
		wipeConflicts: z
			.boolean()
			.optional()
			.describe('To overwrite the old data with the new details, enter true.'),
	}),
	'livechatContacts.block': z.strictObject({
		visitor: visitorInput.describe(
			'The visitor ID and the channel they wrote from',
		),
	}),
	'livechatContacts.unblock': z.strictObject({
		visitor: visitorInput.describe(
			'The visitor ID and the channel they wrote from',
		),
	}),
	'livechatAgents.list': z.strictObject({
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, from the start'),
		count: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to return. The workspace can set a limit.'),
		sort: z
			.record(z.string(), z.union([z.literal(1), z.literal(-1)]))
			.optional()
			.describe('Fields to sort by. 1 is ascending, -1 is descending.'),
		onlyAvailable: z
			.boolean()
			.optional()
			.describe(
				'When set to true, it only list agents whose livechat status (statusLivechat) is available.',
			),
		showIdleAgents: z
			.boolean()
			.optional()
			.describe(
				'When set to false, offline agents will be excluded from the response. This filter does not apply to bots. All bot agents will be returned in the response.',
			),
		excludeId: z
			.string()
			.min(1)
			.optional()
			.describe('The ID of a specific agent to exclude from the list.'),
		text: z
			.string()
			.optional()
			.describe('The text you want to filter the search result with.'),
	}),
	'livechatAgents.get': z.strictObject({
		_id: z.string().min(1).describe('The user ID.'),
	}),
	'livechatAgents.add': z.strictObject({
		username: z.string().describe('The user name that you want to register.'),
	}),
	'livechatAgents.remove': z.strictObject({
		_id: z.string().min(1).describe('The user ID.'),
	}),
	'livechatAgents.update': z.strictObject({
		agentId: z.string().min(1).describe("The agent's ID."),
		agentData: map.describe('The details to change'),
		agentDepartments: z
			.array(z.string())
			.describe('IDs of all departments of the agent'),
	}),
	'livechatAgents.toggleAvailability': z.strictObject({
		agentId: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Enter this field if you want to update the livechat status of another agent. If this field is not provided, the agent that is calling the operation will be updated.',
			),
	}),
	'livechatAgents.listDepartments': z.strictObject({
		agentId: z.string().min(1).describe('The agent ID.'),
	}),
	'livechatManagers.list': z.strictObject({
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, from the start'),
		count: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to return. The workspace can set a limit.'),
		sort: z
			.record(z.string(), z.union([z.literal(1), z.literal(-1)]))
			.optional()
			.describe('Fields to sort by. 1 is ascending, -1 is descending.'),
		onlyAvailable: z
			.boolean()
			.optional()
			.describe(
				'When set to true, it only list agents whose livechat status (statusLivechat) is available.',
			),
		showIdleAgents: z
			.boolean()
			.optional()
			.describe(
				'When set to false, offline agents will be excluded from the response. This filter does not apply to bots. All bot agents will be returned in the response.',
			),
		excludeId: z
			.string()
			.min(1)
			.optional()
			.describe('The ID of a specific agent to exclude from the list.'),
		text: z
			.string()
			.optional()
			.describe('The text you want to filter the search result with.'),
	}),
	'livechatManagers.get': z.strictObject({
		_id: z.string().min(1).describe('The user ID.'),
	}),
	'livechatManagers.add': z.strictObject({
		username: z.string().describe('The user name that you want to register.'),
	}),
	'livechatManagers.remove': z.strictObject({
		_id: z.string().min(1).describe('The user ID.'),
	}),
	'livechatMonitors.list': z.strictObject({
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, from the start'),
		count: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to return. The workspace can set a limit.'),
		sort: z
			.record(z.string(), z.union([z.literal(1), z.literal(-1)]))
			.optional()
			.describe('Fields to sort by. 1 is ascending, -1 is descending.'),
		text: z.string().optional().describe('Filter the result with the text.'),
	}),
	'livechatMonitors.get': z.strictObject({
		username: z.string().describe('The username of the person monitoring.'),
	}),
	'livechatMonitors.add': z.strictObject({
		username: z
			.string()
			.describe('The username that you want to add as monitor.'),
	}),
	'livechatMonitors.remove': z.strictObject({
		username: z
			.string()
			.describe('The username that you want to remove as the monitor.'),
	}),
	'livechatDepartments.list': z.strictObject({
		text: z.string().optional().describe('Filter the result with any text.'),
		enabled: z
			.boolean()
			.optional()
			.describe('Filter the result to only show enabled departments.'),
		showArchived: z
			.boolean()
			.optional()
			.describe('You can include the archived departments in the result.'),
		onlyMyDepartments: z
			.boolean()
			.optional()
			.describe(
				'This field is for users with managers or admin roles. It only displays the departments that you are an agent of.',
			),
		excludeDepartmentId: z
			.string()
			.min(1)
			.optional()
			.describe('The department ID that you want to exclude from the result.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, from the start'),
		count: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to return. The workspace can set a limit.'),
		sort: z
			.record(z.string(), z.union([z.literal(1), z.literal(-1)]))
			.optional()
			.describe('Fields to sort by. 1 is ascending, -1 is descending.'),
	}),
	'livechatDepartments.get': z.strictObject({
		includeAgents: z
			.boolean()
			.optional()
			.describe(
				'If agents should be included in the result. By default, the value is true and the list of agents is returned. The agents field will only be returned if the user has the view-livechat-departments permission.',
			),
		_id: z.string().min(1).describe('The department ID.'),
	}),
	'livechatDepartments.getMany': z.strictObject({
		ids: z.array(z.string().min(1)).describe('Department IDs'),
	}),
	'livechatDepartments.listArchived': z.strictObject({
		count: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to return. The workspace can set a limit.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, from the start'),
		text: z.string().optional().describe('Text to search for in the name'),
		sort: z
			.record(z.string(), z.union([z.literal(1), z.literal(-1)]))
			.optional()
			.describe('Fields to sort by. 1 is ascending, -1 is descending.'),
	}),
	'livechatDepartments.listAgents': z.strictObject({
		_id: z.string().min(1).describe('The department ID.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, from the start'),
		count: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to return. The workspace can set a limit.'),
		sort: z
			.record(z.string(), z.union([z.literal(1), z.literal(-1)]))
			.optional()
			.describe('Fields to sort by. 1 is ascending, -1 is descending.'),
	}),
	'livechatDepartments.create': z.strictObject({
		department: departmentInput.describe('The settings of the department'),
		agents: z
			.array(
				z.strictObject({
					agentId: z.string().min(1).describe('Agent ID'),
					count: z
						.number()
						.int()
						.optional()
						.describe(
							'How many conversations the agent already got here. New ones go to the lowest number. Leaving this out sets it to 0.',
						),
					order: z
						.number()
						.int()
						.optional()
						.describe(
							'Who comes first when the counts are the same, lowest first. Leaving this out sets it to 0.',
						),
				}),
			)
			.optional()
			.describe('The agents of the department'),
		departmentUnit: z
			.strictObject({
				_id: z
					.string()
					.min(1)
					.optional()
					.describe('The id of the unit to assign the department.'),
			})
			.optional()
			.describe('The business unit it belongs to'),
	}),
	'livechatDepartments.update': z.strictObject({
		_id: z.string().min(1).describe('The department ID.'),
		department: departmentInput.describe('The settings of the department'),
		agents: z
			.array(
				z.strictObject({
					agentId: z.string().min(1).describe('Agent ID'),
					count: z
						.number()
						.int()
						.optional()
						.describe(
							'How many conversations the agent already got here. New ones go to the lowest number. Leaving this out sets it to 0.',
						),
					order: z
						.number()
						.int()
						.optional()
						.describe(
							'Who comes first when the counts are the same, lowest first. Leaving this out sets it to 0.',
						),
					username: z.string().optional().describe('Username of the agent'),
				}),
			)
			.optional()
			.describe('Agents to add. Agents you leave out stay.'),
		departmentUnit: z
			.strictObject({
				_id: z
					.string()
					.min(1)
					.optional()
					.describe('The id of the unit to assign the department.'),
			})
			.optional()
			.describe(
				'The business unit it belongs to. Leaving this out takes the department out of its unit.',
			),
	}),
	'livechatDepartments.updateAgents': z.strictObject({
		_id: z.string().min(1).describe('The department ID.'),
		upsert: z
			.array(
				z.strictObject({
					agentId: z.string().min(1).describe('Agent ID'),
					count: z
						.number()
						.int()
						.optional()
						.describe(
							'How many conversations the agent already got here. New ones go to the lowest number. Leaving this out sets it to 0.',
						),
					order: z
						.number()
						.int()
						.optional()
						.describe(
							'Who comes first when the counts are the same, lowest first. Leaving this out sets it to 0.',
						),
					username: z.string().describe('Username of the agent'),
				}),
			)
			.describe(
				'Agents to add or change. An unknown agent is skipped without an error. Leaving out count or order sets it to 0.',
			),
		remove: z
			.array(
				z.strictObject({
					agentId: z.string().min(1).describe('Agent ID'),
					username: z.string().describe('Username of the agent'),
				}),
			)
			.describe('Agents to take out of the department'),
	}),
	'livechatDepartments.archive': z.strictObject({
		_id: z
			.string()
			.min(1)
			.describe('The department ID that you want to archive.'),
	}),
	'livechatDepartments.unarchive': z.strictObject({
		_id: z
			.string()
			.min(1)
			.describe('The department ID that you want to unarchive.'),
	}),
	'livechatDepartments.remove': z.strictObject({
		_id: z.string().min(1).describe('The department ID.'),
	}),
	'livechatUnits.list': z.strictObject({
		text: z.string().optional().describe('Some text to filter the results.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, from the start'),
		count: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to return. The workspace can set a limit.'),
		sort: z
			.record(z.string(), z.union([z.literal(1), z.literal(-1)]))
			.optional()
			.describe('Fields to sort by. 1 is ascending, -1 is descending.'),
	}),
	'livechatUnits.get': z.strictObject({
		id: z.string().min(1).describe('The unit ID.'),
	}),
	'livechatUnits.listMonitors': z.strictObject({
		unitId: z.string().min(1).describe('The unit ID.'),
	}),
	'livechatUnits.listDepartments': z.strictObject({
		unitId: z.string().min(1).describe('The unit ID.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, from the start'),
		count: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to return. The workspace can set a limit.'),
	}),
	'livechatUnits.create': z.strictObject({
		unitData: unitDataInput.describe('Name and visibility, public or private'),
		unitMonitors: z
			.array(unitMonitorInput)
			.describe(
				'The monitors of the unit. People without the monitor role are skipped without an error.',
			),
		unitDepartments: z
			.array(unitDepartmentInput)
			.describe('The departments of the unit'),
	}),
	'livechatUnits.update': z.strictObject({
		id: z.string().min(1).describe('The unit ID.'),
		unitData: unitDataInput.describe('Name and visibility, public or private'),
		unitMonitors: z
			.array(unitMonitorInput)
			.describe(
				'All monitors of the unit. People without the monitor role are skipped without an error.',
			),
		unitDepartments: z
			.array(
				z.strictObject({
					departmentId: z
						.string()
						.min(1)
						.describe('The department ID that you want to add to the unit.'),
				}),
			)
			.describe('The departments of the unit'),
	}),
	'livechatUnits.remove': z.strictObject({
		id: z.string().min(1).describe('The unit ID.'),
	}),
	'livechatTags.list': z.strictObject({
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, from the start'),
		count: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to return. The workspace can set a limit.'),
		text: z
			.string()
			.optional()
			.describe('Filter the search result with the text.'),
		department: z.string().optional().describe('The department ID.'),
		viewAll: z
			.boolean()
			.optional()
			.describe('Select whether you want to view all tags.'),
		sort: z
			.record(z.string(), z.union([z.literal(1), z.literal(-1)]))
			.optional()
			.describe('Fields to sort by. 1 is ascending, -1 is descending.'),
	}),
	'livechatTags.get': z.strictObject({
		tagId: z.string().min(1).describe('The tag ID.'),
	}),
	'livechatTags.save': z.strictObject({
		tagData: z.strictObject({
			name: z.string().optional().describe('A name for the tag.'),
			description: z.string().optional().describe("The tag's description."),
		}),
		tagDepartments: z
			.array(z.string())
			.describe(
				'IDs of all departments that can use the tag. Leaving one out takes the tag away from it. An empty list means every department.',
			),
		_id: z.string().min(1).optional().describe('ID of the tag to change'),
	}),
	'livechatTags.remove': z.strictObject({
		id: z.string().min(1).describe('The tag ID that you want to delete.'),
	}),
	'livechatPriorities.list': z.strictObject({
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, from the start'),
		count: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to return. The workspace can set a limit.'),
		sort: z
			.record(z.string(), z.union([z.literal(1), z.literal(-1)]))
			.optional()
			.describe('Fields to sort by. 1 is ascending, -1 is descending.'),
		text: z
			.string()
			.optional()
			.describe('Filter the search result with the text.'),
	}),
	'livechatPriorities.get': z.strictObject({
		priorityId: z.string().min(1).describe('The priority ID.'),
	}),
	'livechatPriorities.rename': z.strictObject({
		priorityId: z.string().min(1).describe('The priority ID.'),
		name: z.string().describe('The name of the priority.'),
	}),
	'livechatPriorities.reset': z.strictObject({}),
	'livechatSlas.list': z.strictObject({
		text: z
			.string()
			.optional()
			.describe('The text with which you want to filter the result.'),
		count: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to return. The workspace can set a limit.'),
		sort: z
			.record(z.string(), z.union([z.literal(1), z.literal(-1)]))
			.optional()
			.describe('Fields to sort by. 1 is ascending, -1 is descending.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, from the start'),
	}),
	'livechatSlas.get': z.strictObject({
		slaId: z.string().min(1).describe('The ID of the SLA.'),
	}),
	'livechatSlas.create': z.strictObject({
		name: z.string().describe('The name of the SLA policy.'),
		description: z.string().describe('The SLA description.'),
		dueTimeInMinutes: z.number().int().describe('The SLA due time.'),
	}),
	'livechatSlas.update': z.strictObject({
		slaId: z.string().min(1).describe('The ID of the SLA.'),
		name: z.string().describe('The name of the SLA policy.'),
		description: z.string().describe('The SLA description.'),
		dueTimeInMinutes: z.number().int().describe('The SLA due time.'),
	}),
	'livechatSlas.remove': z.strictObject({
		slaId: z.string().min(1).describe('The ID of the SLA.'),
	}),
	'livechatCustomFields.list': z.strictObject({
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, from the start'),
		count: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to return. The workspace can set a limit.'),
		sort: z
			.record(z.string(), z.union([z.literal(1), z.literal(-1)]))
			.optional()
			.describe('Fields to sort by. 1 is ascending, -1 is descending.'),
		text: z
			.string()
			.optional()
			.describe('The text to filter the search result.'),
	}),
	'livechatCustomFields.get': z.strictObject({
		_id: z.string().min(1).describe('The custom field ID.'),
	}),
	'livechatCustomFields.save': z.strictObject({
		customFieldId: z
			.string()
			.min(1)
			.optional()
			.describe('ID of the custom field to change'),
		customFieldData: z
			.strictObject({
				field: z.string().describe('A value for the field.'),
				label: z.string().describe('A label for the field.'),
				visibility: z
					.union([z.string(), z.boolean()])
					.describe(
						'The only options are hidden or visible. When visible, the custom field is displayed in the contact or room info for agents.',
					),
				scope: z
					.enum(['visitor', 'room'])
					.describe(
						'The scope of the custom field. The options are: visitor and room.',
					),
				type: z
					.string()
					.optional()
					.describe(
						'The input type of this field. The options are: input and select.',
					),
				searchable: z
					.boolean()
					.optional()
					.describe(
						'Set whether or not searching in the Omnichannel Contact Center can be done with the custom field.',
					),
				regexp: z
					.string()
					.optional()
					.describe(
						'Validate the values entered for the custom field using regular expressions. For example, [a-z]. This means that the custom field only accepts lowercase letters. Any other characters will display an error message.',
					),
				required: z
					.boolean()
					.optional()
					.describe('Set whether or not this field should be mandatory.'),
				defaultValue: z
					.string()
					.optional()
					.describe('A default value for the field.'),
				options: z
					.string()
					.optional()
					.describe(
						'If the field type is select, enter the options that users can select. The values must be comma-separated.',
					),
				public: z
					.boolean()
					.optional()
					.describe(
						'If enabled, the custom field will be displayed in external applications, such as Livechat.',
					),
			})
			.describe('The settings of the field'),
	}),
	'livechatCustomFields.remove': z.strictObject({
		customFieldId: z
			.string()
			.min(1)
			.describe('The custom field name that you want to delete.'),
	}),
	'cannedResponses.list': z.strictObject({
		shortcut: z
			.string()
			.optional()
			.describe('The shortcut to trigger the message snippet.'),
		text: z.string().optional().describe('The message snippet.'),
		scope: z
			.string()
			.optional()
			.describe(
				'The scope of the canned response. It can either be global, user, or department.',
			),
		tags: z
			.array(z.string())
			.optional()
			.describe('Only responses with these tags'),
		departmentId: z
			.string()
			.min(1)
			.optional()
			.describe('Department ID, from livechatDepartments.list'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, from the start'),
		count: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to return. The workspace can set a limit.'),
		sort: z
			.record(z.string(), z.union([z.literal(1), z.literal(-1)]))
			.optional()
			.describe('Fields to sort by. 1 is ascending, -1 is descending.'),
		createdBy: z
			.string()
			.optional()
			.describe('The user ID who created the canned response.'),
	}),
	'cannedResponses.get': z.strictObject({
		_id: z.string().min(1).describe("The canned response's ID."),
	}),
	'cannedResponses.save': z.strictObject({
		shortcut: z
			.string()
			.describe('The shortcut to trigger the message snippet.'),
		text: z.string().describe('The message snippet.'),
		scope: z
			.string()
			.describe(
				'The scope of the canned response. It can either be global, user or department.',
			),
		tags: z
			.array(z.string())
			.optional()
			.describe('All tags of the response. Leaving this out clears them.'),
		departmentId: z
			.string()
			.min(1)
			.optional()
			.describe('The departmentId where the canned response belongs to.'),
		_id: z.string().min(1).optional().describe("The canned response's ID."),
	}),
	'cannedResponses.remove': z.strictObject({
		_id: z.string().min(1).describe("The canned response's ID."),
	}),
	'livechatBusinessHours.list': z.strictObject({
		name: z.string().optional().describe('Name of the business hour.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, from the start'),
		count: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to return. The workspace can set a limit.'),
		sort: z
			.record(z.string(), z.union([z.literal(1), z.literal(-1)]))
			.optional()
			.describe('Fields to sort by. 1 is ascending, -1 is descending.'),
	}),
	'livechatBusinessHours.getDefault': z.strictObject({}),
	'livechatBusinessHours.save': z.strictObject({
		name: z.string().describe('A name for the business hour.'),
		timezoneName: z
			.string()
			.describe(
				'The timezone for the business hour. You can view the list of time zones from the Business Hours settings in the workspace.',
			),
		daysOpen: z
			.array(z.string())
			.describe('The days of the week that the business hour will apply to.'),
		departmentsToApplyBusinessHour: z
			.string()
			.describe(
				'The department ID to which the business hour must be applied.',
			),
		active: z
			.boolean()
			.describe(
				'Whether or not the business hour must be active as soon as it is created.',
			),
		type: z
			.string()
			.describe('The type of the business hour. It can be default or custom.'),
		workHours: z
			.array(
				z.strictObject({
					day: z.string().describe('The day of the week.'),
					start: z.string().describe('The start time of the business hour.'),
					finish: z.string().describe('The end time of the business hour.'),
					open: z
						.boolean()
						.describe(
							'Whether or not this work hour is active. If you set this as false, the work hour will not be included in the business hour.',
						),
				}),
			)
			.describe(
				'The work hours for each open day. Make sure to include the day you have added to the daysOpen field. Otherwise, it will not be included in the business hour.',
			),
		_id: z
			.string()
			.min(1)
			.optional()
			.describe('ID of the business hour to change'),
	}),
	'livechatBusinessHours.remove': z.strictObject({
		_id: z
			.string()
			.min(1)
			.describe('The business hour ID that you want to delete.'),
	}),
	'livechatTriggers.list': z.strictObject({
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, from the start'),
		count: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to return. The workspace can set a limit.'),
		sort: z
			.record(z.string(), z.union([z.literal(1), z.literal(-1)]))
			.optional()
			.describe('Fields to sort by. 1 is ascending, -1 is descending.'),
	}),
	'livechatTriggers.get': z.strictObject({
		_id: z.string().min(1).describe('The trigger ID.'),
	}),
	'livechatTriggers.save': z.strictObject({
		_id: z
			.string()
			.min(1)
			.optional()
			.describe('If you want to update a trigger, enter the trigger ID.'),
		name: z.string().describe('A name for the trigger.'),
		description: z.string().describe('A description for the trigger.'),
		enabled: z
			.boolean()
			.describe('Whether the trigger is enabled for use or not.'),
		runOnce: z
			.boolean()
			.describe('Whether the trigger will be run only once for each visitor.'),
		conditions: z
			.array(
				z.strictObject({
					name: z
						.enum([
							'time-on-site',
							'page-url',
							'chat-opened-by-visitor',
							'after-guest-registration',
						])
						.describe('When the message is sent'),
					value: z
						.union([z.string(), z.number()])
						.nullable()
						.describe(
							'The address for page-url, the seconds for time-on-site, null for the others',
						),
				}),
			)
			.describe('The conditions for the trigger to execute.'),
		actions: z
			.array(
				z.strictObject({
					name: z
						.enum(['send-message', 'use-external-service'])
						.describe(
							'send-message sends msg. use-external-service asks a server for the text and needs serviceUrl, serviceTimeout and serviceFallbackMessage.',
						),
					params: z
						.strictObject({
							sender: z
								.enum(['queue', 'custom'])
								.optional()
								.describe(
									'Queue is the next free agent, custom is the one in name',
								),
							name: z
								.string()
								.optional()
								.describe(
									'The name of the agent or bot that you want to use, if the sender is custom.',
								),
							msg: z
								.string()
								.optional()
								.describe(
									'A message for the visitor, if the action name is send-message.',
								),
							serviceUrl: z
								.string()
								.optional()
								.describe(
									'The external service URL you want to use, if the action name is use-external-service.',
								),
							serviceTimeout: z
								.number()
								.optional()
								.describe(
									'The service timeout value, in seconds, if the action name is use-external-service.',
								),
							serviceFallbackMessage: z
								.string()
								.optional()
								.describe(
									'A message when the service is not accessible, if the action name is use-external-service.',
								),
						})
						.describe('What to send. send-message needs sender and msg.'),
				}),
			)
			.describe('The actions that take place once the trigger is executed.'),
	}),
	'livechatTriggers.remove': z.strictObject({
		_id: z.string().min(1).describe('The trigger ID.'),
	}),
	'livechatSetup.getAppearance': z.strictObject({}),
	'livechatSetup.setAppearance': z.strictObject({
		body: z
			.array(
				z.strictObject({
					_id: z
						.string()
						.min(1)
						.describe('Name of the setting, such as Livechat_title'),
					value: z.union([z.string(), z.boolean(), z.number()]),
				}),
			)
			.describe(
				'The settings to change, with the _id from livechatSetup.getAppearance',
			),
	}),
	'livechatSetup.sendWhatsappTemplate': z.strictObject({
		appId: z.string().min(1).describe('ID of the installed WhatsApp app'),
		phoneNumbers: z
			.array(z.string())
			.describe(
				'Recipient WhatsApp IDs where you want to send the template message. You can validate a WhatsApp id from here.',
			),
		connectedWhatsAppNo: z
			.string()
			.optional()
			.describe(
				'The WhatsApp Number from which you want to send this template message. The WhatsApp number connected to your workspace via the app.',
			),
		targetAgent: z
			.string()
			.optional()
			.describe(
				'Username of the agent you want to transfer the chat to when the WhatsApp user replies.',
			),
		targetDepartment: z
			.string()
			.optional()
			.describe(
				'Department name or ID where you want to transfer the chat to when the WhatsApp user replies.',
			),
		template: z
			.strictObject({
				namespace: z.string().optional(),
				name: z.string().optional(),
				language: z
					.strictObject({
						code: z.string().optional(),
						policy: z.string().optional(),
					})
					.optional(),
				components: z
					.array(
						z.strictObject({
							type: z.string().optional(),
							parameters: z
								.array(
									z.strictObject({
										type: z.string().optional(),
										text: z.string().optional(),
									}),
								)
								.optional(),
						}),
					)
					.optional(),
			})
			.describe('The approved template with its values'),
	}),
	'livechatAnalytics.getOverview': z.strictObject({
		name: z
			.string()
			.describe(
				'The data that you want to get. The available options are: Productivity, Conversations',
			),
		from: z.string().describe('The start date'),
		to: z.string().describe('The end date'),
		departmentId: z
			.string()
			.min(1)
			.optional()
			.describe('Department ID, from livechatDepartments.list'),
	}),
	'livechatAnalytics.getAgentOverview': z.strictObject({
		name: z
			.string()
			.describe(
				'The data that you want to get. The available options are: Total_conversations Avg_chat_duration Total_messages Avg_first_response_time Best_first_response_time Avg_response_time Avg_reaction_time',
			),
		from: z.string().describe('The start date'),
		to: z.string().describe('The end date'),
		departmentId: z
			.string()
			.min(1)
			.optional()
			.describe('Department ID, from livechatDepartments.list'),
	}),
	'livechatAnalytics.getChart': z.strictObject({
		start: moment.describe('Start, in ISO 8601'),
		end: moment.describe('End, in ISO 8601'),
		chartName: z
			.string()
			.describe(
				'The chart name for which you want to view the analytics. The options are: Total_conversations Avg_chat_duration Total_messages Avg_first_response_time Avg_reaction_time Best_first_response_time Avg_response_time',
			),
		departmentId: z
			.string()
			.min(1)
			.optional()
			.describe('Department ID, from livechatDepartments.list'),
	}),
	'livechatAnalytics.listAgentAverageServiceTime': z.strictObject({
		start: moment.describe('Start, in ISO 8601'),
		end: moment.describe('End, in ISO 8601'),
		count: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to return. The workspace can set a limit.'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, from the start'),
	}),
	'livechatAnalytics.listAgentTotalServiceTime': z.strictObject({
		start: moment.describe('Start, in ISO 8601'),
		end: moment.describe('End, in ISO 8601'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, from the start'),
		count: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to return. The workspace can set a limit.'),
	}),
	'livechatAnalytics.listAgentAvailability': z.strictObject({
		start: moment.describe('Start, in ISO 8601'),
		end: moment.describe('End, in ISO 8601'),
		fullReport: z
			.boolean()
			.optional()
			.describe(
				'If set to true, it shares the service history which will contain more granular data such as the time of the day the agent was available.',
			),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, from the start'),
		count: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to return. The workspace can set a limit.'),
	}),
	'livechatAnalytics.listDepartmentChats': z.strictObject({
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, from the start'),
		count: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to return. The workspace can set a limit.'),
		start: moment.describe('Start, in ISO 8601'),
		end: moment.describe('End, in ISO 8601'),
		answered: z
			.boolean()
			.optional()
			.describe('Whether the chats are answered or not.'),
		departmentId: z
			.string()
			.min(1)
			.optional()
			.describe('Department ID, from livechatDepartments.list'),
	}),
	'livechatAnalytics.listDepartmentAverageServiceTime': z.strictObject({
		start: moment.describe('Start, in ISO 8601'),
		end: moment.describe('End, in ISO 8601'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, from the start'),
		count: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to return. The workspace can set a limit.'),
		departmentId: z
			.string()
			.min(1)
			.optional()
			.describe('Department ID, from livechatDepartments.list'),
	}),
	'livechatAnalytics.listDepartmentAverageDuration': z.strictObject({
		start: moment.describe('Start, in ISO 8601'),
		end: moment.describe('End, in ISO 8601'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, from the start'),
		count: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to return. The workspace can set a limit.'),
		departmentId: z
			.string()
			.min(1)
			.optional()
			.describe('Department ID, from livechatDepartments.list'),
	}),
	'livechatAnalytics.listDepartmentTotalServiceTime': z.strictObject({
		start: moment.describe('Start, in ISO 8601'),
		end: moment.describe('End, in ISO 8601'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, from the start'),
		count: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to return. The workspace can set a limit.'),
		departmentId: z
			.string()
			.min(1)
			.optional()
			.describe('Department ID, from livechatDepartments.list'),
	}),
	'livechatAnalytics.listDepartmentAverageWaitingTime': z.strictObject({
		start: moment.describe('Start, in ISO 8601'),
		end: moment.describe('End, in ISO 8601'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, from the start'),
		count: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to return. The workspace can set a limit.'),
		departmentId: z
			.string()
			.min(1)
			.optional()
			.describe('Department ID, from livechatDepartments.list'),
	}),
	'livechatAnalytics.listDepartmentTransferredChats': z.strictObject({
		start: moment.describe('Start, in ISO 8601'),
		end: moment.describe('End, in ISO 8601'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, from the start'),
		count: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to return. The workspace can set a limit.'),
		departmentId: z
			.string()
			.min(1)
			.optional()
			.describe('Department ID, from livechatDepartments.list'),
	}),
	'livechatAnalytics.listDepartmentAbandonedChats': z.strictObject({
		start: moment.describe('Start, in ISO 8601'),
		end: moment.describe('End, in ISO 8601'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to skip, from the start'),
		count: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('How many to return. The workspace can set a limit.'),
		departmentId: z
			.string()
			.min(1)
			.optional()
			.describe('Department ID, from livechatDepartments.list'),
	}),
	'livechatDashboard.getConversationTotals': z.strictObject({
		start: moment.describe('Start, in ISO 8601'),
		end: moment.describe('End, in ISO 8601'),
		departmentId: z
			.string()
			.min(1)
			.optional()
			.describe('Department ID, from livechatDepartments.list'),
	}),
	'livechatDashboard.getAgentTotals': z.strictObject({
		start: moment.describe('Start, in ISO 8601'),
		end: moment.describe('End, in ISO 8601'),
		departmentId: z
			.string()
			.min(1)
			.optional()
			.describe('Department ID, from livechatDepartments.list'),
	}),
	'livechatDashboard.getChatTotals': z.strictObject({
		start: moment.describe('Start, in ISO 8601'),
		end: moment.describe('End, in ISO 8601'),
		departmentId: z
			.string()
			.min(1)
			.optional()
			.describe('Department ID, from livechatDepartments.list'),
	}),
	'livechatDashboard.getResponseTotals': z.strictObject({
		start: moment.describe('Start, in ISO 8601'),
		end: moment.describe('End, in ISO 8601'),
		departmentId: z
			.string()
			.min(1)
			.optional()
			.describe('Department ID, from livechatDepartments.list'),
	}),
	'livechatDashboard.getChatsByState': z.strictObject({
		start: moment.describe('Start, in ISO 8601'),
		end: moment.describe('End, in ISO 8601'),
		departmentId: z
			.string()
			.min(1)
			.optional()
			.describe('Department ID, from livechatDepartments.list'),
	}),
	'livechatDashboard.getChatsPerAgent': z.strictObject({
		start: moment.describe('Start, in ISO 8601'),
		end: moment.describe('End, in ISO 8601'),
		departmentId: z
			.string()
			.min(1)
			.optional()
			.describe('Department ID, from livechatDepartments.list'),
	}),
	'livechatDashboard.getChatsPerDepartment': z.strictObject({
		start: moment.describe('Start, in ISO 8601'),
		end: moment.describe('End, in ISO 8601'),
		departmentId: z
			.string()
			.min(1)
			.optional()
			.describe('Department ID, from livechatDepartments.list'),
	}),
	'livechatDashboard.getAgentStates': z.strictObject({
		departmentId: z
			.string()
			.min(1)
			.optional()
			.describe('Department ID, from livechatDepartments.list'),
	}),
	'livechatDashboard.getTimings': z.strictObject({
		start: moment.describe('Start, in ISO 8601'),
		end: moment.describe('End, in ISO 8601'),
		departmentId: z
			.string()
			.min(1)
			.optional()
			.describe('Department ID, from livechatDepartments.list'),
	}),
	'livechatReports.getByStatus': z.strictObject({
		start: moment.describe('Start, in ISO 8601'),
		end: moment.describe('End, in ISO 8601'),
	}),
	'livechatReports.getByDepartment': z.strictObject({
		start: moment.describe('Start, in ISO 8601'),
		end: moment.describe('End, in ISO 8601'),
		sort: z
			.record(z.string(), z.union([z.literal(1), z.literal(-1)]))
			.optional()
			.describe('Fields to sort by. 1 is ascending, -1 is descending.'),
	}),
	'livechatReports.getByTag': z.strictObject({
		start: moment.describe('Start, in ISO 8601'),
		end: moment.describe('End, in ISO 8601'),
	}),
	'livechatReports.getByAgent': z.strictObject({
		start: moment.describe('Start, in ISO 8601'),
		end: moment.describe('End, in ISO 8601'),
	}),
	'livechatReports.getBySource': z.strictObject({
		start: moment.describe('Start, in ISO 8601'),
		end: moment.describe('End, in ISO 8601'),
	}),
};

// Outputs keep fields the vendor adds later. Only what every reply carries is required.
export const rocketchatEndpointOutputSchemas = {
	'me.get': z.looseObject({
		_id: z.string().nullish(),
		name: z.string().nullish(),
		emails: z
			.array(
				z.looseObject({
					address: z.string().nullish(),
					verified: z.boolean().nullish(),
				}),
			)
			.nullish(),
		status: z.string().nullish(),
		statusConnection: z.string().nullish(),
		username: z.string().nullish(),
		utcOffset: z.number().nullish(),
		active: z.boolean().nullish(),
		roles: z.array(z.string()).nullish(),
		settings: z.json().nullish(),
		customFields: z.json().nullish(),
		avatarUrl: z.string().nullish(),
		success: z.boolean(),
	}),
	'me.update': z.looseObject({
		user: z
			.looseObject({
				_id: z.string().nullish(),
				createdAt: z.string().nullish(),
				username: z.string().nullish(),
				emails: z
					.array(
						z.looseObject({
							address: z.string().nullish(),
							verified: z.boolean().nullish(),
						}),
					)
					.nullish(),
				type: z.string().nullish(),
				status: z.string().nullish(),
				active: z.boolean().nullish(),
				_updatedAt: z.string().nullish(),
				__rooms: z.array(z.string()).nullish(),
				roles: z.array(z.string()).nullish(),
				name: z.string().nullish(),
				settings: z.json().nullish(),
				lastLogin: z.string().nullish(),
				statusConnection: z.string().nullish(),
				utcOffset: z.number().nullish(),
				banners: z
					.looseObject({
						'versionUpdate-6_0_0': z
							.looseObject({
								id: z.string().nullish(),
								priority: z.json().nullish(),
								title: z.string().nullish(),
								text: z.string().nullish(),
								textArguments: z.array(z.string()).nullish(),
								link: z.string().nullish(),
								modifiers: z.array(map).nullish(),
								read: z.boolean().nullish(),
							})
							.nullish(),
						'versionUpdate-6_2_8': z
							.looseObject({
								id: z.string().nullish(),
								priority: z.json().nullish(),
								title: z.string().nullish(),
								text: z.string().nullish(),
								textArguments: z.array(z.string()).nullish(),
								link: z.string().nullish(),
								modifiers: z.array(map).nullish(),
							})
							.nullish(),
					})
					.nullish(),
				statusDefault: z.string().nullish(),
				statusText: z.string().nullish(),
				operator: z.boolean().nullish(),
				livechatStatusSystemModified: z.boolean().nullish(),
				statusLivechat: z.string().nullish(),
				livechatCount: z.number().nullish(),
				livechat: z
					.looseObject({ maxNumberSimultaneousChat: z.json().nullish() })
					.nullish(),
				bio: z.string().nullish(),
				nickname: z.string().nullish(),
			})
			.nullish(),
		success: z.boolean(),
	}),
	'me.getPreferences': z.looseObject({
		preferences: z
			.looseObject({
				newRoomNotification: z.string().nullish(),
				newMessageNotification: z.string().nullish(),
				muteFocusedConversations: z.boolean().nullish(),
				useEmojis: z.boolean().nullish(),
				convertAsciiEmoji: z.boolean().nullish(),
				saveMobileBandwidth: z.boolean().nullish(),
				collapseMediaByDefault: z.boolean().nullish(),
				autoImageLoad: z.boolean().nullish(),
				emailNotificationMode: z.string().nullish(),
				roomsListExhibitionMode: z.string().nullish(),
				unreadAlert: z.json().nullish(),
				notificationsSoundVolume: z.number().nullish(),
				desktopNotifications: z.string().nullish(),
				mobileNotifications: z.string().nullish(),
				enableAutoAway: z.boolean().nullish(),
				highlights: z.array(z.string()).nullish(),
				desktopNotificationDuration: z.number().nullish(),
				viewMode: z.number().nullish(),
				hideUsernames: z.boolean().nullish(),
				hideRoles: z.boolean().nullish(),
				hideAvatars: z.boolean().nullish(),
				hideFlexTab: z.boolean().nullish(),
				sendOnEnter: z.string().nullish(),
				roomCounterSidebar: z.boolean().nullish(),
			})
			.nullish(),
		success: z.boolean(),
	}),
	'me.setPreferences': z.looseObject({
		user: z
			.looseObject({ _id: z.string().nullish(), settings: z.json().nullish() })
			.nullish(),
		success: z.boolean(),
	}),
	'me.setPhones': z.looseObject({
		user: z
			.looseObject({
				_id: z.string().nullish(),
				createdAt: z.string().nullish(),
				username: z.string().nullish(),
				emails: z
					.array(
						z.looseObject({
							address: z.string().nullish(),
							verified: z.boolean().nullish(),
						}),
					)
					.nullish(),
				type: z.string().nullish(),
				status: z.string().nullish(),
				active: z.boolean().nullish(),
				_updatedAt: z.string().nullish(),
				__rooms: z.array(z.string()).nullish(),
				roles: z.array(z.string()).nullish(),
				name: z.string().nullish(),
				settings: z.json().nullish(),
				lastLogin: z.string().nullish(),
				statusConnection: z.string().nullish(),
				utcOffset: z.number().nullish(),
				banners: z
					.looseObject({
						'versionUpdate-6_0_0': z
							.looseObject({
								id: z.string().nullish(),
								priority: z.json().nullish(),
								title: z.string().nullish(),
								text: z.string().nullish(),
								textArguments: z.array(z.string()).nullish(),
								link: z.string().nullish(),
								modifiers: z.array(map).nullish(),
								read: z.boolean().nullish(),
							})
							.nullish(),
						'versionUpdate-6_2_8': z
							.looseObject({
								id: z.string().nullish(),
								priority: z.json().nullish(),
								title: z.string().nullish(),
								text: z.string().nullish(),
								textArguments: z.array(z.string()).nullish(),
								link: z.string().nullish(),
								modifiers: z.array(map).nullish(),
							})
							.nullish(),
					})
					.nullish(),
				statusDefault: z.string().nullish(),
				statusText: z.string().nullish(),
				operator: z.boolean().nullish(),
				livechatStatusSystemModified: z.boolean().nullish(),
				statusLivechat: z.string().nullish(),
				livechatCount: z.number().nullish(),
				livechat: z
					.looseObject({ maxNumberSimultaneousChat: z.json().nullish() })
					.nullish(),
				bio: z.string().nullish(),
				nickname: z.string().nullish(),
			})
			.nullish(),
		success: z.boolean(),
	}),
	'me.setPreferenceLists': z.looseObject({
		user: z
			.looseObject({ _id: z.string().nullish(), settings: z.json().nullish() })
			.nullish(),
		success: z.boolean(),
	}),
	'me.setStatus': z.looseObject({ success: z.boolean() }),
	'me.setAvatar': z.looseObject({ success: z.boolean() }),
	'me.resetAvatar': z.looseObject({ success: z.boolean() }),
	'messages.post': z.looseObject({
		ts: z.number().nullish(),
		channel: z.string().nullish(),
		message: z
			.looseObject({
				alias: z.string().nullish(),
				msg: z.string().nullish(),
				attachments: z.json().nullish(),
				parseUrls: z.boolean().nullish(),
				groupable: z.boolean().nullish(),
				emoji: z.string().nullish(),
				ts: z.string().nullish(),
				u: z
					.looseObject({
						_id: z.string().nullish(),
						username: z.string().nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
				rid: z.string().nullish(),
				_id: z.string().nullish(),
				_updatedAt: z.string().nullish(),
				md: z.json().nullish(),
				mentions: z.json().nullish(),
				channels: z.array(map).nullish(),
				urls: z.json().nullish(),
			})
			.nullish(),
		success: z.boolean(),
	}),
	'messages.send': z.looseObject({
		message: messageRecord.nullish(),
		success: z.boolean(),
	}),
	'messages.update': z.looseObject({
		message: z
			.looseObject({
				_id: z.string().nullish(),
				rid: z.string().nullish(),
				msg: z.string().nullish(),
				ts: z.string().nullish(),
				u: z
					.looseObject({
						_id: z.string().nullish(),
						username: z.string().nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
				_updatedAt: z.string().nullish(),
				urls: z.json().nullish(),
				mentions: z.json().nullish(),
				channels: z.array(map).nullish(),
				md: z.json().nullish(),
				editedAt: z.string().nullish(),
				editedBy: z
					.looseObject({
						_id: z.string().nullish(),
						username: z.string().nullish(),
					})
					.nullish(),
			})
			.nullish(),
		success: z.boolean(),
	}),
	'messages.remove': z.looseObject({
		_id: z.string().nullish(),
		ts: z.string().nullish(),
		message: z
			.looseObject({
				_id: z.string().nullish(),
				rid: z.string().nullish(),
				u: z
					.looseObject({
						_id: z.string().nullish(),
						username: z.string().nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
			})
			.nullish(),
		success: z.boolean(),
	}),
	'messages.get': z.looseObject({
		message: z
			.looseObject({
				_id: z.string().nullish(),
				rid: z.string().nullish(),
				msg: z.string().nullish(),
				alias: z.string().nullish(),
				ts: z.string().nullish(),
				u: z
					.looseObject({
						_id: z.string().nullish(),
						username: z.string().nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
				_updatedAt: z.string().nullish(),
				reactions: z.json().nullish(),
				mentions: z.json().nullish(),
				channels: z.array(map).nullish(),
				starred: z
					.union([z.array(map), z.looseObject({ _id: z.string().nullish() })])
					.nullish(),
				t: z.string().nullish(),
				groupable: z.boolean().nullish(),
			})
			.nullish(),
		success: z.boolean(),
	}),
	'messages.getMany': z.looseObject({
		messages: z.array(messageRecord2).nullish(),
		success: z.boolean(),
	}),
	'messages.search': z.looseObject({
		messages: z
			.array(
				z.looseObject({
					_id: z.string().nullish(),
					rid: z.string().nullish(),
					msg: z.string().nullish(),
					ts: z.string().nullish(),
					u: z
						.looseObject({
							_id: z.string().nullish(),
							username: z.string().nullish(),
							name: z.string().nullish(),
						})
						.nullish(),
					mentions: z.json().nullish(),
					channels: z.array(map).nullish(),
					_updatedAt: z.string().nullish(),
					score: z.number().nullish(),
				}),
			)
			.nullish(),
		success: z.boolean(),
	}),
	'messages.getUrlPreview': z.looseObject({
		urlPreview: z
			.looseObject({
				url: z.string().nullish(),
				meta: map.nullish(),
				headers: z
					.looseObject({
						contentLength: z.string().nullish(),
						contentType: z.string().nullish(),
					})
					.nullish(),
				ignoreParse: z.boolean().nullish(),
			})
			.nullish(),
		success: z.boolean(),
	}),
	'messages.listMentions': z.looseObject({
		messages: z.array(messageRecord).nullish(),
		count: z.number().nullish(),
		offset: z.number().nullish(),
		total: z.number().nullish(),
		success: z.boolean(),
	}),
	'messages.listPinned': z.looseObject({
		messages: z.array(messageRecord3).nullish(),
		count: z.number().nullish(),
		offset: z.number().nullish(),
		total: z.number().nullish(),
		success: z.boolean(),
	}),
	'messages.listStarred': z.looseObject({
		messages: z
			.array(
				z.looseObject({
					_id: z.string().nullish(),
					t: z.string().nullish(),
					rid: z.string().nullish(),
					ts: z.string().nullish(),
					msg: z.string().nullish(),
					u: z
						.looseObject({
							_id: z.string().nullish(),
							username: z.string().nullish(),
							name: z.string().nullish(),
						})
						.nullish(),
					groupable: z.boolean().nullish(),
					drid: z.string().nullish(),
					_updatedAt: z.string().nullish(),
					dcount: z.number().nullish(),
					dlm: z.string().nullish(),
					starred: z.array(map).nullish(),
				}),
			)
			.nullish(),
		count: z.number().nullish(),
		offset: z.number().nullish(),
		total: z.number().nullish(),
		success: z.boolean(),
	}),
	'messages.listDeleted': z.looseObject({
		messages: z.array(z.looseObject({ _id: z.string().nullish() })).nullish(),
		count: z.number().nullish(),
		offset: z.number().nullish(),
		total: z.number().nullish(),
		success: z.boolean(),
	}),
	'messages.listReadReceipts': z.looseObject({
		receipts: z
			.array(
				z.looseObject({
					_id: z.string().nullish(),
					roomId: z.string().nullish(),
					userId: z.string().nullish(),
					messageId: z.string().nullish(),
					ts: z.string().nullish(),
					user: z
						.looseObject({
							username: z.string().nullish(),
							name: z.string().nullish(),
							_id: z.string().nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
		success: z.boolean(),
	}),
	'messages.sync': z.looseObject({
		result: z
			.looseObject({
				updated: z
					.array(
						z.looseObject({
							_id: z.string().nullish(),
							rid: z.string().nullish(),
							u: z
								.looseObject({
									_id: z.string().nullish(),
									username: z.string().nullish(),
									name: z.string().nullish(),
								})
								.nullish(),
							msg: z.string().nullish(),
							ts: z.string().nullish(),
							_updatedAt: z.string().nullish(),
							alias: z.string().nullish(),
							unread: z.boolean().nullish(),
							urls: z.json().nullish(),
							mentions: z.json().nullish(),
							channels: z.array(map).nullish(),
							md: z.json().nullish(),
							t: z.string().nullish(),
							groupable: z.boolean().nullish(),
						}),
					)
					.nullish(),
				deleted: z
					.array(
						z.looseObject({
							_id: z.string().nullish(),
							_deletedAt: z.string().nullish(),
						}),
					)
					.nullish(),
				cursor: z
					.looseObject({
						next: z.string().nullish(),
						previous: z.string().nullish(),
					})
					.nullish(),
			})
			.nullish(),
		success: z.boolean(),
	}),
	'messages.react': z.looseObject({ success: z.boolean() }),
	'messages.pin': z.looseObject({
		message: z
			.looseObject({
				_id: z.string().nullish(),
				t: z.string().nullish(),
				rid: z.string().nullish(),
				ts: z.string().nullish(),
				msg: z.string().nullish(),
				u: z
					.looseObject({
						_id: z.string().nullish(),
						username: z.string().nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
				groupable: z.boolean().nullish(),
				attachments: z.json().nullish(),
				_updatedAt: z.string().nullish(),
			})
			.nullish(),
		success: z.boolean(),
	}),
	'messages.unpin': z.looseObject({ success: z.boolean() }),
	'messages.star': z.looseObject({ success: z.boolean() }),
	'messages.unstar': z.looseObject({ success: z.boolean() }),
	'messages.follow': z.looseObject({ success: z.boolean() }),
	'messages.unfollow': z.looseObject({ success: z.boolean() }),
	'messages.report': z.looseObject({ success: z.boolean() }),
	'messages.ignoreUser': z.looseObject({ success: z.boolean() }),
	'threads.list': z.looseObject({
		threads: z.array(messageRecord3).nullish(),
		count: z.number().nullish(),
		offset: z.number().nullish(),
		total: z.number().nullish(),
		success: z.boolean(),
	}),
	'threads.listMessages': z.looseObject({
		messages: z
			.array(
				z.looseObject({
					_id: z.string().nullish(),
					rid: z.string().nullish(),
					msg: z.string().nullish(),
					ts: z.string().nullish(),
					u: z
						.looseObject({
							_id: z.string().nullish(),
							username: z.string().nullish(),
							name: z.string().nullish(),
						})
						.nullish(),
					_updatedAt: z.string().nullish(),
					mentions: z.json().nullish(),
					channels: z.array(map).nullish(),
					replies: z.array(z.string()).nullish(),
					tcount: z.number().nullish(),
					tlm: z.string().nullish(),
					tmid: z.string().nullish(),
				}),
			)
			.nullish(),
		count: z.number().nullish(),
		offset: z.number().nullish(),
		total: z.number().nullish(),
		success: z.boolean(),
	}),
	'threads.syncList': z.looseObject({
		threads: z
			.looseObject({
				update: z
					.array(
						z.looseObject({
							_id: z.string().nullish(),
							rid: z.string().nullish(),
							msg: z.string().nullish(),
							ts: z.string().nullish(),
							u: z
								.looseObject({
									_id: z.string().nullish(),
									username: z.string().nullish(),
									name: z.string().nullish(),
								})
								.nullish(),
							_updatedAt: z.string().nullish(),
							mentions: z.json().nullish(),
							channels: z.array(map).nullish(),
							replies: z.array(z.string()).nullish(),
							tcount: z.number().nullish(),
							tlm: z.string().nullish(),
						}),
					)
					.nullish(),
				remove: z
					.array(
						z.looseObject({
							_id: z.string().nullish(),
							rid: z.string().nullish(),
							msg: z.string().nullish(),
							ts: z.string().nullish(),
							u: z
								.looseObject({
									_id: z.string().nullish(),
									username: z.string().nullish(),
									name: z.string().nullish(),
								})
								.nullish(),
							_updatedAt: z.string().nullish(),
							mentions: z.json().nullish(),
							channels: z.array(map).nullish(),
							replies: z.array(z.string()).nullish(),
							tcount: z.number().nullish(),
							tlm: z.string().nullish(),
							_deletedAt: z.string().nullish(),
							__collection__: z.string().nullish(),
						}),
					)
					.nullish(),
			})
			.nullish(),
		success: z.boolean(),
	}),
	'threads.syncMessages': z.looseObject({
		messages: z
			.looseObject({
				update: z
					.array(
						z.looseObject({
							_id: z.string().nullish(),
							rid: z.string().nullish(),
							tmid: z.string().nullish(),
							msg: z.string().nullish(),
							ts: z.string().nullish(),
							u: z
								.looseObject({
									_id: z.string().nullish(),
									username: z.string().nullish(),
									name: z.string().nullish(),
								})
								.nullish(),
							_updatedAt: z.string().nullish(),
							mentions: z.json().nullish(),
							channels: z.array(map).nullish(),
						}),
					)
					.nullish(),
				remove: z.array(map).nullish(),
			})
			.nullish(),
		success: z.boolean(),
	}),
	'threads.markRead': z.looseObject({ success: z.boolean() }),
	'directMessages.list': z.looseObject({
		ims: z
			.array(
				z.looseObject({
					_id: z.string().nullish(),
					t: z.string().nullish(),
					usernames: z.array(z.string()).nullish(),
					usersCount: z.number().nullish(),
					msgs: z.number().nullish(),
					ts: z.string().nullish(),
					uids: z.array(z.string()).nullish(),
					encrypted: z.boolean().nullish(),
					default: z.boolean().nullish(),
					ro: z.boolean().nullish(),
					sysMes: z.boolean().nullish(),
					_updatedAt: z.string().nullish(),
					_USERNAMES: z.array(z.string()).nullish(),
					e2eKeyId: z.string().nullish(),
					lastMessage: messageRecord.nullish(),
					lm: z.string().nullish(),
					topic: z.string().nullish(),
				}),
			)
			.nullish(),
		offset: z.number().nullish(),
		count: z.number().nullish(),
		total: z.number().nullish(),
		success: z.boolean(),
	}),
	'directMessages.listEveryone': z.looseObject({
		ims: z
			.array(
				z.looseObject({
					_id: z.string().nullish(),
					t: z.string().nullish(),
					usernames: z.array(z.string()).nullish(),
					usersCount: z.number().nullish(),
					msgs: z.number().nullish(),
					ts: z.string().nullish(),
					uids: z.array(z.string()).nullish(),
					default: z.boolean().nullish(),
					ro: z.boolean().nullish(),
					sysMes: z.boolean().nullish(),
					_updatedAt: z.string().nullish(),
					_USERNAMES: z.array(z.string()).nullish(),
					lastMessage: messageRecord.nullish(),
					lm: z.string().nullish(),
				}),
			)
			.nullish(),
		offset: z.number().nullish(),
		count: z.number().nullish(),
		total: z.number().nullish(),
		success: z.boolean(),
	}),
	'directMessages.listMessages': z.looseObject({
		messages: z.array(messageRecord).nullish(),
		count: z.number().nullish(),
		offset: z.number().nullish(),
		total: z.number().nullish(),
		success: z.boolean(),
	}),
	'directMessages.listOthersMessages': z.looseObject({
		messages: z
			.array(
				z.looseObject({
					_id: z.string().nullish(),
					rid: z.string().nullish(),
					msg: z.string().nullish(),
					ts: z.string().nullish(),
					u: z
						.looseObject({
							_id: z.string().nullish(),
							username: z.string().nullish(),
						})
						.nullish(),
					_updatedAt: z.string().nullish(),
					t: z.string().nullish(),
					groupable: z.boolean().nullish(),
				}),
			)
			.nullish(),
		success: z.boolean(),
	}),
	'directMessages.getHistory': z.looseObject({
		messages: z
			.array(
				z.looseObject({
					_id: z.string().nullish(),
					rid: z.string().nullish(),
					msg: z.string().nullish(),
					ts: z.string().nullish(),
					u: z
						.looseObject({
							_id: z.string().nullish(),
							username: z.string().nullish(),
						})
						.nullish(),
					_updatedAt: z.string().nullish(),
					t: z.string().nullish(),
					groupable: z.boolean().nullish(),
				}),
			)
			.nullish(),
		success: z.boolean(),
	}),
	'directMessages.listMembers': z.looseObject({
		members: z
			.array(
				z.looseObject({
					_id: z.string().nullish(),
					username: z.string().nullish(),
					status: z.string().nullish(),
					name: z.string().nullish(),
					utcOffset: z.number().nullish(),
					statusText: z.string().nullish(),
				}),
			)
			.nullish(),
		count: z.number().nullish(),
		offset: z.number().nullish(),
		total: z.number().nullish(),
		success: z.boolean(),
	}),
	'directMessages.listFiles': z.looseObject({
		files: z
			.array(
				z.looseObject({
					_id: z.string().nullish(),
					name: z.string().nullish(),
					size: z.number().nullish(),
					type: z.string().nullish(),
					rid: z.string().nullish(),
					userId: z.string().nullish(),
					store: z.string().nullish(),
					_updatedAt: z.string().nullish(),
					complete: z.boolean().nullish(),
					etag: z.string().nullish(),
					path: z.string().nullish(),
					progress: z.number().nullish(),
					uploadedAt: z.string().nullish(),
					uploading: z.boolean().nullish(),
					url: z.string().nullish(),
					typeGroup: z.string().nullish(),
					user: z
						.looseObject({
							_id: z.string().nullish(),
							username: z.string().nullish(),
							name: z.string().nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
		count: z.number().nullish(),
		offset: z.number().nullish(),
		total: z.number().nullish(),
		success: z.boolean(),
	}),
	'directMessages.getCounters': z.looseObject({
		joined: z.boolean().nullish(),
		members: z.number().nullish(),
		unreads: z.number().nullish(),
		unreadsFrom: z.string().nullish(),
		msgs: z.number().nullish(),
		latest: z.string().nullish(),
		userMentions: z.number().nullish(),
		success: z.boolean(),
	}),
	'directMessages.create': z.looseObject({
		room: z
			.looseObject({
				_id: z.string().nullish(),
				t: z.string().nullish(),
				rid: z.string().nullish(),
				usernames: z.array(z.string()).nullish(),
			})
			.nullish(),
		success: z.boolean(),
	}),
	'directMessages.open': z.looseObject({ success: z.boolean() }),
	'directMessages.close': z.looseObject({ success: z.boolean() }),
	'directMessages.setTopic': z.looseObject({
		topic: z.string().nullish(),
		success: z.boolean(),
	}),
	'directMessages.blockUser': z.looseObject({ success: z.boolean() }),
	'directMessages.remove': z.looseObject({ success: z.boolean() }),
	'channels.list': z.looseObject({
		channels: z
			.array(
				z.looseObject({
					_id: z.string().nullish(),
					fname: z.string().nullish(),
					customFields: z.json().nullish(),
					topic: z.string().nullish(),
					broadcast: z.boolean().nullish(),
					encrypted: z.boolean().nullish(),
					name: z.string().nullish(),
					t: z.string().nullish(),
					msgs: z.number().nullish(),
					usersCount: z.number().nullish(),
					u: z
						.looseObject({
							_id: z.string().nullish(),
							username: z.string().nullish(),
						})
						.nullish(),
					ts: z.string().nullish(),
					ro: z.boolean().nullish(),
					default: z.boolean().nullish(),
					sysMes: z.boolean().nullish(),
					_updatedAt: z.string().nullish(),
					lastMessage: z
						.looseObject({
							_id: z.string().nullish(),
							rid: z.string().nullish(),
							msg: z.string().nullish(),
							ts: z.string().nullish(),
							u: z
								.looseObject({
									_id: z.string().nullish(),
									username: z.string().nullish(),
									name: z.string().nullish(),
								})
								.nullish(),
							_updatedAt: z.string().nullish(),
							urls: z.json().nullish(),
							mentions: z.json().nullish(),
							channels: z.array(map).nullish(),
							md: z.json().nullish(),
							groupable: z.boolean().nullish(),
							blocks: z
								.array(
									z.looseObject({
										type: z.string().nullish(),
										text: z.json().nullish(),
										blockId: z.string().nullish(),
										appId: z.string().nullish(),
										elements: z
											.array(
												z.looseObject({
													type: z.string().nullish(),
													text: z.string().nullish(),
													emoji: z.json().nullish(),
												}),
											)
											.nullish(),
									}),
								)
								.nullish(),
							editedAt: z.string().nullish(),
							editedBy: z
								.looseObject({
									_id: z.string().nullish(),
									username: z.string().nullish(),
								})
								.nullish(),
						})
						.nullish(),
					lm: z.string().nullish(),
					description: z.string().nullish(),
					federated: z.boolean().nullish(),
				}),
			)
			.nullish(),
		count: z.number().nullish(),
		offset: z.number().nullish(),
		total: z.number().nullish(),
		success: z.boolean(),
	}),
	'channels.get': z.looseObject({
		channel: z
			.looseObject({
				_id: z.string().nullish(),
				fname: z.string().nullish(),
				customFields: z.json().nullish(),
				topic: z.string().nullish(),
				broadcast: z.boolean().nullish(),
				encrypted: z.boolean().nullish(),
				name: z.string().nullish(),
				t: z.string().nullish(),
				msgs: z.number().nullish(),
				usersCount: z.number().nullish(),
				u: z
					.looseObject({
						_id: z.string().nullish(),
						username: z.string().nullish(),
					})
					.nullish(),
				ts: z.string().nullish(),
				ro: z.boolean().nullish(),
				default: z.boolean().nullish(),
				sysMes: z.boolean().nullish(),
				_updatedAt: z.string().nullish(),
				lastMessage: messageRecord.nullish(),
				lm: z.string().nullish(),
			})
			.nullish(),
		success: z.boolean(),
	}),
	'channels.getCounters': z.looseObject({
		joined: z.boolean().nullish(),
		members: z.number().nullish(),
		unreads: z.number().nullish(),
		unreadsFrom: z.string().nullish(),
		msgs: z.number().nullish(),
		latest: z.string().nullish(),
		userMentions: z.number().nullish(),
		success: z.boolean(),
	}),
	'channels.getHistory': z.looseObject({
		count: z.number().nullish(),
		offset: z.number().nullish(),
		total: z.number().nullish(),
		success: z.boolean(),
		messages: z
			.array(
				z.looseObject({
					_id: z.string().nullish(),
					rid: z.string().nullish(),
					msg: z.string().nullish(),
					ts: z.string().nullish(),
					u: z
						.looseObject({
							_id: z.string().nullish(),
							username: z.string().nullish(),
							name: z.string().nullish(),
						})
						.nullish(),
					_updatedAt: z.string().nullish(),
					urls: z.json().nullish(),
					mentions: z.json().nullish(),
					channels: z.array(map).nullish(),
					md: z.json().nullish(),
					replies: z.array(z.string()).nullish(),
					tcount: z.number().nullish(),
					tlm: z.string().nullish(),
					attachments: z.json().nullish(),
					editedAt: z.string().nullish(),
					editedBy: z
						.looseObject({
							_id: z.string().nullish(),
							username: z.string().nullish(),
						})
						.nullish(),
					reactions: z.json().nullish(),
					t: z.string().nullish(),
					_hidden: z.boolean().nullish(),
					parent: z.string().nullish(),
				}),
			)
			.nullish(),
	}),
	'channels.listMessages': z.looseObject({
		messages: z
			.array(
				z.looseObject({
					_id: z.string().nullish(),
					rid: z.string().nullish(),
					msg: z.string().nullish(),
					ts: z.string().nullish(),
					u: z
						.looseObject({
							_id: z.string().nullish(),
							username: z.string().nullish(),
							name: z.string().nullish(),
						})
						.nullish(),
					_updatedAt: z.string().nullish(),
					urls: z.json().nullish(),
					mentions: z.json().nullish(),
					channels: z.array(map).nullish(),
					md: z.json().nullish(),
					replies: z.array(z.string()).nullish(),
					tcount: z.number().nullish(),
					tlm: z.string().nullish(),
					attachments: z.json().nullish(),
					editedAt: z.string().nullish(),
					editedBy: z
						.looseObject({
							_id: z.string().nullish(),
							username: z.string().nullish(),
						})
						.nullish(),
					reactions: z.json().nullish(),
					t: z.string().nullish(),
					_hidden: z.boolean().nullish(),
					parent: z.string().nullish(),
				}),
			)
			.nullish(),
		count: z.number().nullish(),
		offset: z.number().nullish(),
		total: z.number().nullish(),
		success: z.boolean(),
	}),
	'channels.listFiles': z.looseObject({
		files: z
			.array(
				z.looseObject({
					_id: z.string().nullish(),
					name: z.string().nullish(),
					size: z.number().nullish(),
					type: z.string().nullish(),
					rid: z.string().nullish(),
					userId: z.string().nullish(),
					store: z.string().nullish(),
					_updatedAt: z.string().nullish(),
					identify: identifyRecord.nullish(),
					complete: z.boolean().nullish(),
					etag: z.string().nullish(),
					path: z.string().nullish(),
					progress: z.number().nullish(),
					uploadedAt: z.string().nullish(),
					uploading: z.boolean().nullish(),
					url: z.string().nullish(),
					typeGroup: z.string().nullish(),
					user: z
						.looseObject({
							_id: z.string().nullish(),
							username: z.string().nullish(),
							name: z.string().nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
		count: z.number().nullish(),
		offset: z.number().nullish(),
		total: z.number().nullish(),
		success: z.boolean(),
	}),
	'channels.listMembers': z.looseObject({
		members: z
			.array(
				z.looseObject({
					_id: z.string().nullish(),
					username: z.string().nullish(),
					status: z.string().nullish(),
					_updatedAt: z.string().nullish(),
					name: z.string().nullish(),
					nickname: z.string().nullish(),
					avatarETag: z.string().nullish(),
				}),
			)
			.nullish(),
		count: z.number().nullish(),
		offset: z.number().nullish(),
		total: z.number().nullish(),
		success: z.boolean(),
	}),
	'channels.listIntegrations': z.looseObject({
		integrations: z.array(integrationRecord).nullish(),
		success: z.boolean(),
	}),
	'channels.create': z.looseObject({
		channel: z
			.looseObject({
				_id: z.string().nullish(),
				fname: z.string().nullish(),
				_updatedAt: z.string().nullish(),
				customFields: z.json().nullish(),
				name: z.string().nullish(),
				t: z.string().nullish(),
				msgs: z.number().nullish(),
				usersCount: z.number().nullish(),
				u: z
					.looseObject({
						_id: z.string().nullish(),
						username: z.string().nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
				ts: z.string().nullish(),
				ro: z.boolean().nullish(),
				default: z.boolean().nullish(),
				sysMes: z.boolean().nullish(),
			})
			.nullish(),
		success: z.boolean(),
	}),
	'channels.rename': z.looseObject({
		channel: channelRecord.nullish(),
		success: z.boolean(),
	}),
	'channels.setTopic': z.looseObject({
		topic: z.string().nullish(),
		success: z.boolean(),
	}),
	'channels.setDescription': z.looseObject({
		description: z.string().nullish(),
		success: z.boolean(),
	}),
	'channels.setCustomFields': z.looseObject({
		channel: z
			.looseObject({
				_id: z.string().nullish(),
				fname: z.string().nullish(),
				customFields: z.json().nullish(),
				topic: z.string().nullish(),
				broadcast: z.boolean().nullish(),
				encrypted: z.boolean().nullish(),
				name: z.string().nullish(),
				t: z.string().nullish(),
				msgs: z.number().nullish(),
				usersCount: z.number().nullish(),
				u: z
					.looseObject({
						_id: z.string().nullish(),
						username: z.string().nullish(),
					})
					.nullish(),
				ts: z.string().nullish(),
				ro: z.boolean().nullish(),
				default: z.boolean().nullish(),
				sysMes: z.boolean().nullish(),
				_updatedAt: z.string().nullish(),
				lastMessage: messageRecord.nullish(),
				lm: z.string().nullish(),
				announcement: z.string().nullish(),
			})
			.nullish(),
		success: z.boolean(),
	}),
	'channels.setAnnouncement': z.looseObject({
		announcement: z.string().nullish(),
		success: z.boolean(),
	}),
	'channels.setReadOnly': z.looseObject({
		channel: channelRecord2.nullish(),
		success: z.boolean(),
	}),
	'channels.setType': z.looseObject({
		channel: channelRecord2.nullish(),
		success: z.boolean(),
	}),
	'channels.invite': z.looseObject({
		channel: channelRecord3.nullish(),
		success: z.boolean(),
	}),
	'channels.addEveryone': z.looseObject({
		channel: z
			.looseObject({
				_id: z.string().nullish(),
				fname: z.string().nullish(),
				customFields: z.json().nullish(),
				topic: z.string().nullish(),
				broadcast: z.boolean().nullish(),
				encrypted: z.boolean().nullish(),
				name: z.string().nullish(),
				t: z.string().nullish(),
				msgs: z.number().nullish(),
				usersCount: z.number().nullish(),
				u: z
					.looseObject({
						_id: z.string().nullish(),
						username: z.string().nullish(),
					})
					.nullish(),
				ts: z.string().nullish(),
				ro: z.boolean().nullish(),
				default: z.boolean().nullish(),
				sysMes: z.boolean().nullish(),
				_updatedAt: z.string().nullish(),
				lastMessage: messageRecord.nullish(),
				lm: z.string().nullish(),
			})
			.nullish(),
		success: z.boolean(),
	}),
	'channels.removeMember': z.looseObject({
		channel: z
			.looseObject({
				_id: z.string().nullish(),
				fname: z.string().nullish(),
				customFields: z.json().nullish(),
				topic: z.string().nullish(),
				broadcast: z.boolean().nullish(),
				encrypted: z.boolean().nullish(),
				name: z.string().nullish(),
				t: z.string().nullish(),
				msgs: z.number().nullish(),
				usersCount: z.number().nullish(),
				u: z
					.looseObject({
						_id: z.string().nullish(),
						username: z.string().nullish(),
					})
					.nullish(),
				ts: z.string().nullish(),
				ro: z.boolean().nullish(),
				default: z.boolean().nullish(),
				sysMes: z.boolean().nullish(),
				_updatedAt: z.string().nullish(),
				lastMessage: messageRecord.nullish(),
				lm: z.string().nullish(),
			})
			.nullish(),
		success: z.boolean(),
	}),
	'channels.addOwner': z.looseObject({ success: z.boolean() }),
	'channels.removeOwner': z.looseObject({ success: z.boolean() }),
	'channels.addModerator': z.looseObject({ success: z.boolean() }),
	'channels.removeModerator': z.looseObject({ success: z.boolean() }),
	'channels.addLeader': z.looseObject({ success: z.boolean() }),
	'channels.removeLeader': z.looseObject({ success: z.boolean() }),
	'channels.leave': z.looseObject({
		channel: channelRecord.nullish(),
		success: z.boolean(),
	}),
	'channels.archive': z.looseObject({ success: z.boolean() }),
	'channels.unarchive': z.looseObject({ success: z.boolean() }),
	'channels.convertToTeam': z.looseObject({
		team: teamRecord.nullish(),
		success: z.boolean(),
	}),
	'channels.remove': z.looseObject({ success: z.boolean() }),
	'channels.listJoined': z.looseObject({
		channels: z
			.array(
				z.looseObject({
					_id: z.string().nullish(),
					fname: z.string().nullish(),
					customFields: z.json().nullish(),
					description: z.string().nullish(),
					broadcast: z.boolean().nullish(),
					encrypted: z.boolean().nullish(),
					federated: z.boolean().nullish(),
					name: z.string().nullish(),
					t: z.string().nullish(),
					msgs: z.number().nullish(),
					usersCount: z.number().nullish(),
					u: z
						.looseObject({
							_id: z.string().nullish(),
							username: z.string().nullish(),
						})
						.nullish(),
					ts: z.string().nullish(),
					ro: z.boolean().nullish(),
					default: z.boolean().nullish(),
					sysMes: z.boolean().nullish(),
					_updatedAt: z.string().nullish(),
					lm: z.string().nullish(),
					lastMessage: z
						.looseObject({
							_id: z.string().nullish(),
							t: z.string().nullish(),
							msg: z.string().nullish(),
							groupable: z.boolean().nullish(),
							blocks: z
								.array(
									z.looseObject({
										type: z.string().nullish(),
										blockId: z.string().nullish(),
										callId: z.string().nullish(),
										appId: z.string().nullish(),
									}),
								)
								.nullish(),
							ts: z.string().nullish(),
							u: z
								.looseObject({
									_id: z.string().nullish(),
									username: z.string().nullish(),
									name: z.string().nullish(),
								})
								.nullish(),
							rid: z.string().nullish(),
							_updatedAt: z.string().nullish(),
							urls: z.json().nullish(),
							mentions: z.json().nullish(),
							channels: z.array(map).nullish(),
							md: z.json().nullish(),
						})
						.nullish(),
					topic: z.string().nullish(),
					muted: z.array(z.string()).nullish(),
					unmuted: z.array(z.string()).nullish(),
				}),
			)
			.nullish(),
		offset: z.number().nullish(),
		count: z.number().nullish(),
		total: z.number().nullish(),
		success: z.boolean(),
	}),
	'channels.listMentions': z.looseObject({
		mentions: z.json().nullish(),
		count: z.number().nullish(),
		offset: z.number().nullish(),
		total: z.number().nullish(),
		success: z.boolean(),
	}),
	'channels.join': z.looseObject({
		channel: z
			.looseObject({
				_id: z.string().nullish(),
				fname: z.string().nullish(),
				customFields: z.json().nullish(),
				topic: z.string().nullish(),
				broadcast: z.boolean().nullish(),
				encrypted: z.boolean().nullish(),
				name: z.string().nullish(),
				t: z.string().nullish(),
				msgs: z.number().nullish(),
				usersCount: z.number().nullish(),
				u: z
					.looseObject({
						_id: z.string().nullish(),
						username: z.string().nullish(),
					})
					.nullish(),
				ts: z.string().nullish(),
				ro: z.boolean().nullish(),
				default: z.boolean().nullish(),
				sysMes: z.boolean().nullish(),
				_updatedAt: z.string().nullish(),
				lastMessage: messageRecord.nullish(),
				lm: z.string().nullish(),
			})
			.nullish(),
		success: z.boolean(),
	}),
	'channels.setDefault': z.looseObject({
		channel: z
			.looseObject({
				_id: z.string().nullish(),
				name: z.string().nullish(),
				t: z.string().nullish(),
				msgs: z.number().nullish(),
				u: z
					.looseObject({
						_id: z.string().nullish(),
						username: z.string().nullish(),
					})
					.nullish(),
				ts: z.string().nullish(),
				ro: z.boolean().nullish(),
				sysMes: z.boolean().nullish(),
				_updatedAt: z.string().nullish(),
				usernames: z.array(z.string()).nullish(),
				joinCodeRequired: z.boolean().nullish(),
				muted: z.array(z.string()).nullish(),
				default: z.boolean().nullish(),
			})
			.nullish(),
		success: z.boolean(),
	}),
	'groups.list': z.looseObject({
		groups: z
			.array(
				z.looseObject({
					_id: z.string().nullish(),
					name: z.string().nullish(),
					t: z.string().nullish(),
					msgs: z.number().nullish(),
					u: z
						.looseObject({
							_id: z.string().nullish(),
							username: z.string().nullish(),
						})
						.nullish(),
					ts: z.string().nullish(),
					ro: z.boolean().nullish(),
					sysMes: z.boolean().nullish(),
					_updatedAt: z.string().nullish(),
				}),
			)
			.nullish(),
		offset: z.number().nullish(),
		count: z.number().nullish(),
		total: z.number().nullish(),
		success: z.boolean(),
	}),
	'groups.get': z.looseObject({
		group: z
			.looseObject({
				_id: z.string().nullish(),
				name: z.string().nullish(),
				fname: z.string().nullish(),
				t: z.string().nullish(),
				msgs: z.number().nullish(),
				usersCount: z.number().nullish(),
				u: z
					.looseObject({
						_id: z.string().nullish(),
						username: z.string().nullish(),
					})
					.nullish(),
				customFields: z.json().nullish(),
				broadcast: z.boolean().nullish(),
				encrypted: z.boolean().nullish(),
				ts: z.string().nullish(),
				ro: z.boolean().nullish(),
				default: z.boolean().nullish(),
				sysMes: z.boolean().nullish(),
				_updatedAt: z.string().nullish(),
			})
			.nullish(),
		success: z.boolean(),
	}),
	'groups.getCounters': z.looseObject({
		joined: z.boolean().nullish(),
		members: z.number().nullish(),
		unreads: z.number().nullish(),
		unreadsFrom: z.string().nullish(),
		msgs: z.number().nullish(),
		latest: z.string().nullish(),
		userMentions: z.number().nullish(),
		success: z.boolean(),
	}),
	'groups.getHistory': z.looseObject({
		messages: z
			.array(
				z.looseObject({
					_id: z.string().nullish(),
					rid: z.string().nullish(),
					msg: z.string().nullish(),
					ts: z.string().nullish(),
					u: z
						.looseObject({
							_id: z.string().nullish(),
							username: z.string().nullish(),
						})
						.nullish(),
					_updatedAt: z.string().nullish(),
					t: z.string().nullish(),
					groupable: z.boolean().nullish(),
				}),
			)
			.nullish(),
		success: z.boolean(),
	}),
	'groups.listMessages': z.looseObject({
		messages: z
			.array(
				z.looseObject({
					_id: z.string().nullish(),
					rid: z.string().nullish(),
					msg: z.string().nullish(),
					ts: z.string().nullish(),
					u: z
						.looseObject({
							_id: z.string().nullish(),
							username: z.string().nullish(),
							name: z.string().nullish(),
						})
						.nullish(),
					_updatedAt: z.string().nullish(),
					reactions: z.json().nullish(),
					mentions: z.json().nullish(),
					channels: z.array(map).nullish(),
					starred: z
						.union([z.array(map), z.looseObject({ _id: z.string().nullish() })])
						.nullish(),
					t: z.string().nullish(),
					groupable: z.boolean().nullish(),
					attachments: z.json().nullish(),
				}),
			)
			.nullish(),
		count: z.number().nullish(),
		offset: z.number().nullish(),
		total: z.number().nullish(),
		success: z.boolean(),
	}),
	'groups.listFiles': z.looseObject({
		files: z
			.array(
				z.looseObject({
					_id: z.string().nullish(),
					name: z.string().nullish(),
					size: z.number().nullish(),
					type: z.string().nullish(),
					rid: z.string().nullish(),
					description: z.string().nullish(),
					store: z.string().nullish(),
					complete: z.boolean().nullish(),
					uploading: z.boolean().nullish(),
					extension: z.string().nullish(),
					progress: z.number().nullish(),
					user: z
						.looseObject({
							_id: z.string().nullish(),
							username: z.string().nullish(),
							name: z.string().nullish(),
						})
						.nullish(),
					_updatedAt: z.string().nullish(),
					instanceId: z.string().nullish(),
					etag: z.string().nullish(),
					path: z.string().nullish(),
					uploadedAt: z.string().nullish(),
					url: z.string().nullish(),
				}),
			)
			.nullish(),
		count: z.number().nullish(),
		offset: z.number().nullish(),
		total: z.number().nullish(),
		success: z.boolean(),
	}),
	'groups.listMembers': z.looseObject({
		members: z
			.array(
				z.looseObject({
					_id: z.string().nullish(),
					status: z.string().nullish(),
					name: z.string().nullish(),
					utcOffset: z.number().nullish(),
					username: z.string().nullish(),
				}),
			)
			.nullish(),
		count: z.number().nullish(),
		offset: z.number().nullish(),
		total: z.number().nullish(),
		success: z.boolean(),
	}),
	'groups.listIntegrations': z.looseObject({
		integrations: z.array(integrationRecord).nullish(),
		success: z.boolean(),
	}),
	'groups.create': z.looseObject({
		group: z
			.looseObject({
				_id: z.string().nullish(),
				name: z.string().nullish(),
				t: z.string().nullish(),
				msgs: z.number().nullish(),
				u: z
					.looseObject({
						_id: z.string().nullish(),
						username: z.string().nullish(),
					})
					.nullish(),
				ts: z.string().nullish(),
				ro: z.boolean().nullish(),
				sysMes: z.boolean().nullish(),
				_updatedAt: z.string().nullish(),
				usersCount: z.number().nullish(),
				abacAttributes: z
					.array(
						z.looseObject({
							key: z.string().nullish(),
							values: z.json().nullish(),
						}),
					)
					.nullish(),
				xmppFederation: z
					.looseObject({
						version: z.number().nullish(),
						role: z.string().nullish(),
						muc: z.string().nullish(),
						origin: z.string().nullish(),
					})
					.nullish(),
			})
			.nullish(),
		skippedMembers: z.array(z.string()).nullish(),
		success: z.boolean(),
	}),
	'groups.rename': z.looseObject({
		group: channelRecord.nullish(),
		success: z.boolean(),
	}),
	'groups.setTopic': z.looseObject({
		topic: z.string().nullish(),
		success: z.boolean(),
	}),
	'groups.setDescription': z.looseObject({
		description: z.string().nullish(),
		success: z.boolean(),
	}),
	'groups.setCustomFields': z.looseObject({
		group: z
			.looseObject({
				_id: z.string().nullish(),
				fname: z.string().nullish(),
				_updatedAt: z.string().nullish(),
				name: z.string().nullish(),
				t: z.string().nullish(),
				msgs: z.number().nullish(),
				usersCount: z.number().nullish(),
				u: z
					.looseObject({
						_id: z.string().nullish(),
						username: z.string().nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
				ts: z.string().nullish(),
				ro: z.boolean().nullish(),
				sidepanel: z
					.looseObject({ items: z.array(z.string()).nullish() })
					.nullish(),
				teamId: z.string().nullish(),
				teamMain: z.boolean().nullish(),
				rolePrioritiesCreated: z.number().nullish(),
				lastMessage: lastMessageRecord2.nullish(),
				lm: z.string().nullish(),
				encrypted: z.boolean().nullish(),
				e2eKeyId: z.string().nullish(),
				retention: z
					.looseObject({
						enabled: z.boolean().nullish(),
						overrideGlobal: z.boolean().nullish(),
					})
					.nullish(),
				announcement: z.string().nullish(),
				announcementDetails: z.json().nullish(),
				customFields: z.json().nullish(),
			})
			.nullish(),
		success: z.boolean(),
	}),
	'groups.setAnnouncement': z.looseObject({
		announcement: z.string().nullish(),
		success: z.boolean(),
	}),
	'groups.setReadOnly': z.looseObject({
		group: channelRecord2.nullish(),
		success: z.boolean(),
	}),
	'groups.setType': z.looseObject({
		group: channelRecord2.nullish(),
		success: z.boolean(),
	}),
	'groups.invite': z.looseObject({
		group: z
			.looseObject({
				_id: z.string().nullish(),
				ts: z.string().nullish(),
				t: z.string().nullish(),
				name: z.string().nullish(),
				usernames: z.array(z.string()).nullish(),
				u: z
					.looseObject({
						_id: z.string().nullish(),
						username: z.string().nullish(),
					})
					.nullish(),
				msgs: z.number().nullish(),
				_updatedAt: z.string().nullish(),
				lm: z.string().nullish(),
			})
			.nullish(),
		success: z.boolean(),
	}),
	'groups.addEveryone': z.looseObject({
		success: z.boolean(),
		group: z
			.looseObject({
				_id: z.string().nullish(),
				name: z.string().nullish(),
				t: z.string().nullish(),
				usernames: z.array(z.string()).nullish(),
				msgs: z.number().nullish(),
				u: z
					.looseObject({
						_id: z.string().nullish(),
						username: z.string().nullish(),
					})
					.nullish(),
				ts: z.string().nullish(),
			})
			.nullish(),
	}),
	'groups.removeMember': z.looseObject({
		group: channelRecord.nullish(),
		success: z.boolean(),
	}),
	'groups.addOwner': z.looseObject({ success: z.boolean() }),
	'groups.removeOwner': z.looseObject({ success: z.boolean() }),
	'groups.addModerator': z.looseObject({ success: z.boolean() }),
	'groups.removeModerator': z.looseObject({ success: z.boolean() }),
	'groups.addLeader': z.looseObject({ success: z.boolean() }),
	'groups.removeLeader': z.looseObject({ success: z.boolean() }),
	'groups.leave': z.looseObject({
		group: channelRecord.nullish(),
		success: z.boolean(),
	}),
	'groups.archive': z.looseObject({ success: z.boolean() }),
	'groups.unarchive': z.looseObject({ success: z.boolean() }),
	'groups.convertToTeam': z.looseObject({
		team: teamRecord.nullish(),
		success: z.boolean(),
	}),
	'groups.remove': z.looseObject({ success: z.boolean() }),
	'groups.listAll': z.looseObject({
		groups: z
			.array(
				z.looseObject({
					_id: z.string().nullish(),
					name: z.string().nullish(),
					fname: z.string().nullish(),
					t: z.string().nullish(),
					msgs: z.number().nullish(),
					u: z
						.looseObject({
							_id: z.string().nullish(),
							username: z.string().nullish(),
						})
						.nullish(),
					customFields: z.json().nullish(),
					ts: z.string().nullish(),
					ro: z.boolean().nullish(),
					sysMes: z.boolean().nullish(),
					_updatedAt: z.string().nullish(),
				}),
			)
			.nullish(),
		offset: z.number().nullish(),
		count: z.number().nullish(),
		total: z.number().nullish(),
		success: z.boolean(),
	}),
	'rooms.list': z.looseObject({
		update: z
			.array(
				z.looseObject({
					_id: z.string().nullish(),
					ts: z.string().nullish(),
					t: z.string().nullish(),
					name: z.string().nullish(),
					usernames: z.array(z.string()).nullish(),
					msgs: z.number().nullish(),
					usersCount: z.number().nullish(),
					_updatedAt: z.string().nullish(),
					u: z
						.looseObject({
							_id: z.string().nullish(),
							username: z.string().nullish(),
							name: z.string().nullish(),
						})
						.nullish(),
					default: z.boolean().nullish(),
					lastMessage: z
						.looseObject({
							_id: z.string().nullish(),
							t: z.string().nullish(),
							rid: z.string().nullish(),
							ts: z.string().nullish(),
							msg: z.string().nullish(),
							alias: z.string().nullish(),
							attachments: z.json().nullish(),
							file: z
								.looseObject({
									_id: z.string().nullish(),
									name: z.string().nullish(),
									type: z.string().nullish(),
								})
								.nullish(),
							u: z
								.looseObject({
									_id: z.string().nullish(),
									username: z.string().nullish(),
									name: z.string().nullish(),
								})
								.nullish(),
							groupable: z.boolean().nullish(),
							drid: z.string().nullish(),
							_updatedAt: z.string().nullish(),
							urls: z.json().nullish(),
							mentions: z.json().nullish(),
							channels: z.array(map).nullish(),
							md: z.json().nullish(),
						})
						.nullish(),
					lm: z.string().nullish(),
					uids: z.array(z.string()).nullish(),
					ro: z.boolean().nullish(),
					sysMes: z.boolean().nullish(),
				}),
			)
			.nullish(),
		remove: z.array(map).nullish(),
		success: z.boolean(),
	}),
	'rooms.get': z.looseObject({
		room: z
			.looseObject({
				_id: z.string().nullish(),
				ts: z.string().nullish(),
				t: z.string().nullish(),
				name: z.string().nullish(),
				usernames: z.array(z.string()).nullish(),
				msgs: z.number().nullish(),
				usersCount: z.number().nullish(),
				_updatedAt: z.string().nullish(),
				u: z
					.looseObject({
						_id: z.string().nullish(),
						username: z.string().nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
				default: z.boolean().nullish(),
				lastMessage: z
					.looseObject({
						_id: z.string().nullish(),
						t: z.string().nullish(),
						rid: z.string().nullish(),
						ts: z.string().nullish(),
						msg: z.string().nullish(),
						alias: z.string().nullish(),
						attachments: z.json().nullish(),
						file: z
							.looseObject({
								_id: z.string().nullish(),
								name: z.string().nullish(),
								type: z.string().nullish(),
							})
							.nullish(),
						u: z
							.looseObject({
								_id: z.string().nullish(),
								username: z.string().nullish(),
								name: z.string().nullish(),
							})
							.nullish(),
						groupable: z.boolean().nullish(),
						drid: z.string().nullish(),
						_updatedAt: z.string().nullish(),
					})
					.nullish(),
				lm: z.string().nullish(),
			})
			.nullish(),
		classificationBanner: z
			.looseObject({
				style: z.string().nullish(),
				uppercase: z.boolean().nullish(),
				monospace: z.boolean().nullish(),
				text: z.string().nullish(),
				segments: z
					.array(
						z.looseObject({
							attrId: z.string().nullish(),
							text: z.string().nullish(),
						}),
					)
					.nullish(),
				backgroundColor: z.string().nullish(),
				color: z.string().nullish(),
			})
			.nullish(),
		abacRequiredAttributes: z.array(z.string()).nullish(),
		success: z.boolean(),
	}),
	'rooms.getHistory': z.looseObject({
		messages: z.array(messageRecord2).nullish(),
		cursor: cursorRecord.nullish(),
		firstUnread: map.nullish(),
		unreadNotLoaded: z.number().nullish(),
		success: z.boolean(),
	}),
	'rooms.listImages': z.looseObject({
		files: z
			.array(
				z.looseObject({
					_id: z.string().nullish(),
					name: z.string().nullish(),
					size: z.number().nullish(),
					type: z.string().nullish(),
					rid: z.string().nullish(),
					userId: z.string().nullish(),
					store: z.string().nullish(),
					_updatedAt: z.string().nullish(),
					identify: identifyRecord.nullish(),
					complete: z.boolean().nullish(),
					etag: z.string().nullish(),
					path: z.string().nullish(),
					progress: z.number().nullish(),
					uploadedAt: z.string().nullish(),
					uploading: z.boolean().nullish(),
					url: z.string().nullish(),
					typeGroup: z.string().nullish(),
				}),
			)
			.nullish(),
		count: z.number().nullish(),
		offset: z.number().nullish(),
		total: z.number().nullish(),
		success: z.boolean(),
	}),
	'rooms.listDiscussions': z.looseObject({
		discussions: z
			.array(
				z.looseObject({
					_id: z.string().nullish(),
					fname: z.string().nullish(),
					_updatedAt: z.string().nullish(),
					topic: z.string().nullish(),
					prid: z.string().nullish(),
					encrypted: z.boolean().nullish(),
					name: z.string().nullish(),
					t: z.string().nullish(),
					msgs: z.number().nullish(),
					usersCount: z.number().nullish(),
					u: z
						.looseObject({
							_id: z.string().nullish(),
							username: z.string().nullish(),
							name: z.string().nullish(),
						})
						.nullish(),
					ts: z.string().nullish(),
					ro: z.boolean().nullish(),
					default: z.boolean().nullish(),
					sysMes: z.boolean().nullish(),
					lastMessage: messageRecord.nullish(),
					lm: z.string().nullish(),
				}),
			)
			.nullish(),
		count: z.number().nullish(),
		offset: z.number().nullish(),
		total: z.number().nullish(),
		success: z.boolean(),
	}),
	'rooms.listMembers': z.looseObject({
		members: z
			.array(
				z.looseObject({
					_id: z.string().nullish(),
					username: z.string().nullish(),
					status: z.string().nullish(),
					_updatedAt: z.string().nullish(),
					name: z.string().nullish(),
					roles: z.array(z.string()).nullish(),
				}),
			)
			.nullish(),
		count: z.number().nullish(),
		offset: z.number().nullish(),
		total: z.number().nullish(),
		success: z.boolean(),
	}),
	'rooms.listRoles': z.looseObject({
		roles: z
			.array(
				z.looseObject({
					_id: z.string().nullish(),
					rid: z.string().nullish(),
					u: z
						.looseObject({
							_id: z.string().nullish(),
							username: z.string().nullish(),
							name: z.string().nullish(),
						})
						.nullish(),
					roles: z.array(z.string()).nullish(),
				}),
			)
			.nullish(),
		success: z.boolean(),
	}),
	'rooms.isMember': z.looseObject({
		isMember: z.boolean().nullish(),
		success: z.boolean(),
	}),
	'rooms.nameExists': z.looseObject({
		exists: z.boolean().nullish(),
		success: z.boolean(),
	}),
	'rooms.listAll': z.looseObject({
		rooms: z
			.array(
				z.looseObject({
					_id: z.string().nullish(),
					fname: z.string().nullish(),
					description: z.string().nullish(),
					broadcast: z.boolean().nullish(),
					federated: z.boolean().nullish(),
					name: z.string().nullish(),
					t: z.string().nullish(),
					msgs: z.number().nullish(),
					usersCount: z.number().nullish(),
					u: z
						.looseObject({
							_id: z.string().nullish(),
							username: z.string().nullish(),
						})
						.nullish(),
					ro: z.boolean().nullish(),
					default: z.boolean().nullish(),
					topic: z.string().nullish(),
					announcement: z.string().nullish(),
					customFields: z.json().nullish(),
				}),
			)
			.nullish(),
		count: z.number().nullish(),
		offset: z.number().nullish(),
		total: z.number().nullish(),
		success: z.boolean(),
	}),
	'rooms.getAsAdmin': z.looseObject({
		_id: z.string().nullish(),
		name: z.string().nullish(),
		fname: z.string().nullish(),
		t: z.string().nullish(),
		msgs: z.number().nullish(),
		usersCount: z.number().nullish(),
		u: z
			.looseObject({
				_id: z.string().nullish(),
				username: z.string().nullish(),
			})
			.nullish(),
		ro: z.boolean().nullish(),
		default: z.boolean().nullish(),
		customFields: z.json().nullish(),
		success: z.boolean(),
	}),
	'rooms.createDiscussion': z.looseObject({
		discussion: z
			.looseObject({
				rid: z.string().nullish(),
				name: z.string().nullish(),
				fname: z.string().nullish(),
				t: z.string().nullish(),
				msgs: z.number().nullish(),
				usersCount: z.number().nullish(),
				u: z
					.looseObject({
						_id: z.string().nullish(),
						username: z.string().nullish(),
					})
					.nullish(),
				topic: z.string().nullish(),
				prid: z.string().nullish(),
				ts: z.string().nullish(),
				ro: z.boolean().nullish(),
				sysMes: z.boolean().nullish(),
				default: z.boolean().nullish(),
				_updatedAt: z.string().nullish(),
				_id: z.string().nullish(),
			})
			.nullish(),
		success: z.boolean(),
	}),
	'rooms.join': z.looseObject({
		room: z
			.looseObject({
				_id: z.string().nullish(),
				name: z.string().nullish(),
				fname: z.string().nullish(),
				t: z.string().nullish(),
				msgs: z.number().nullish(),
				usersCount: z.number().nullish(),
				u: z
					.looseObject({
						_id: z.string().nullish(),
						username: z.string().nullish(),
					})
					.nullish(),
				ts: z.string().nullish(),
				ro: z.boolean().nullish(),
				default: z.boolean().nullish(),
				sysMes: z.boolean().nullish(),
				_updatedAt: z.string().nullish(),
			})
			.nullish(),
		success: z.boolean(),
	}),
	'rooms.open': z.looseObject({ success: z.boolean() }),
	'rooms.hide': z.looseObject({ success: z.boolean() }),
	'rooms.setFavorite': z.looseObject({ success: z.boolean() }),
	'rooms.setNotifications': z.looseObject({ success: z.boolean() }),
	'rooms.saveDraft': z.looseObject({ success: z.boolean() }),
	'rooms.updateSettings': z.looseObject({
		rid: z.string().nullish(),
		success: z.boolean(),
	}),
	'rooms.muteUser': z.looseObject({ success: z.boolean() }),
	'rooms.unmuteUser': z.looseObject({ success: z.boolean() }),
	'rooms.exportToEmail': z.looseObject({ success: z.boolean() }),
	'rooms.exportToFile': z.looseObject({ success: z.boolean() }),
	'rooms.clearHistory': z.looseObject({
		success: z.boolean(),
		_id: z.json().nullish(),
		count: z.json().nullish(),
	}),
	'rooms.remove': z.looseObject({ success: z.boolean() }),
	'files.upload': z.looseObject({
		file: z
			.looseObject({ _id: z.string().nullish(), url: z.string().nullish() })
			.nullish(),
		success: z.boolean(),
	}),
	'files.send': z.looseObject({
		message: z
			.looseObject({
				_id: z.string().nullish(),
				rid: z.string().nullish(),
				ts: z.string().nullish(),
				msg: z.string().nullish(),
				file: fileRecord.nullish(),
				files: z.array(fileRecord).nullish(),
				attachments: z.json().nullish(),
				u: z
					.looseObject({
						_id: z.string().nullish(),
						username: z.string().nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
				_updatedAt: z.string().nullish(),
				urls: z.json().nullish(),
			})
			.nullish(),
		success: z.boolean(),
	}),
	'files.remove': z.looseObject({
		deletedFiles: z.array(z.string()).nullish(),
		success: z.boolean(),
	}),
	'subscriptions.list': z.looseObject({
		update: z.array(subscriptionRecord).nullish(),
		remove: z.array(map).nullish(),
		success: z.boolean(),
	}),
	'subscriptions.get': z.looseObject({
		subscription: subscriptionRecord.nullish(),
		success: z.boolean(),
	}),
	'subscriptions.markRead': z.looseObject({ success: z.boolean() }),
	'subscriptions.markUnread': z.looseObject({ success: z.boolean() }),
	'teams.list': z.looseObject({
		teams: z
			.array(
				z.looseObject({
					_id: z.string().nullish(),
					name: z.string().nullish(),
					type: z.number().nullish(),
					createdAt: z.string().nullish(),
					createdBy: z
						.looseObject({
							_id: z.string().nullish(),
							username: z.string().nullish(),
						})
						.nullish(),
					_updatedAt: z.string().nullish(),
					roomId: z.string().nullish(),
					rooms: z.json().nullish(),
					numberOfUsers: z.number().nullish(),
				}),
			)
			.nullish(),
		total: z.number().nullish(),
		count: z.number().nullish(),
		offset: z.number().nullish(),
		success: z.boolean(),
	}),
	'teams.listAll': z.looseObject({
		teams: z
			.array(
				z.looseObject({
					_id: z.string().nullish(),
					name: z.string().nullish(),
					type: z.number().nullish(),
					createdAt: z.string().nullish(),
					createdBy: z
						.looseObject({
							_id: z.string().nullish(),
							username: z.string().nullish(),
						})
						.nullish(),
					_updatedAt: z.string().nullish(),
					roomId: z.string().nullish(),
					rooms: z.json().nullish(),
					numberOfUsers: z.number().nullish(),
				}),
			)
			.nullish(),
		total: z.number().nullish(),
		count: z.number().nullish(),
		offset: z.number().nullish(),
		success: z.boolean(),
	}),
	'teams.get': z.looseObject({
		teamInfo: teamRecord.nullish(),
		success: z.boolean(),
	}),
	'teams.listMembers': z.looseObject({
		members: z
			.array(
				z.looseObject({
					user: z
						.looseObject({
							_id: z.string().nullish(),
							username: z.string().nullish(),
							name: z.string().nullish(),
							status: z.string().nullish(),
							settings: z.json().nullish(),
						})
						.nullish(),
					roles: z.array(z.string()).nullish(),
					createdBy: z
						.looseObject({
							_id: z.string().nullish(),
							username: z.string().nullish(),
						})
						.nullish(),
					createdAt: z.string().nullish(),
				}),
			)
			.nullish(),
		total: z.number().nullish(),
		count: z.number().nullish(),
		offset: z.number().nullish(),
		success: z.boolean(),
	}),
	'teams.listRooms': z.looseObject({
		rooms: z.array(roomRecord).nullish(),
		total: z.number().nullish(),
		count: z.number().nullish(),
		offset: z.number().nullish(),
		success: z.boolean(),
	}),
	'teams.listRoomsOfUser': z.looseObject({
		rooms: z
			.array(
				z.looseObject({
					_id: z.string().nullish(),
					fname: z.string().nullish(),
					customFields: z.json().nullish(),
					description: z.string().nullish(),
					broadcast: z.boolean().nullish(),
					encrypted: z.boolean().nullish(),
					federated: z.boolean().nullish(),
					name: z.string().nullish(),
					t: z.string().nullish(),
					msgs: z.number().nullish(),
					usersCount: z.number().nullish(),
					u: z
						.looseObject({
							_id: z.string().nullish(),
							username: z.string().nullish(),
						})
						.nullish(),
					ts: z.string().nullish(),
					ro: z.boolean().nullish(),
					default: z.boolean().nullish(),
					sysMes: z.boolean().nullish(),
					_updatedAt: z.string().nullish(),
					lm: z.string().nullish(),
					lastMessage: lastMessageRecord.nullish(),
					teamId: z.string().nullish(),
					teamDefault: z.boolean().nullish(),
					isLastOwner: z.boolean().nullish(),
				}),
			)
			.nullish(),
		total: z.number().nullish(),
		count: z.number().nullish(),
		offset: z.number().nullish(),
		success: z.boolean(),
	}),
	'teams.listChildren': z.looseObject({
		total: z.number().nullish(),
		data: z
			.array(
				z.looseObject({
					_id: z.string().nullish(),
					fname: z.string().nullish(),
					_updatedAt: z.string().nullish(),
					topic: z.string().nullish(),
					broadcast: z.boolean().nullish(),
					encrypted: z.boolean().nullish(),
					name: z.string().nullish(),
					t: z.string().nullish(),
					msgs: z.number().nullish(),
					usersCount: z.number().nullish(),
					u: z
						.looseObject({
							_id: z.string().nullish(),
							username: z.string().nullish(),
							name: z.string().nullish(),
						})
						.nullish(),
					ts: z.string().nullish(),
					ro: z.boolean().nullish(),
					default: z.boolean().nullish(),
					sysMes: z.boolean().nullish(),
					teamId: z.string().nullish(),
					teamMain: z.boolean().nullish(),
					lastMessage: lastMessageRecord2.nullish(),
					lm: z.string().nullish(),
					customFields: z.json().nullish(),
				}),
			)
			.nullish(),
		offset: z.number().nullish(),
		count: z.number().nullish(),
		success: z.boolean(),
	}),
	'teams.create': z.looseObject({
		team: teamRecord.nullish(),
		skippedMembers: z.array(z.string()).nullish(),
		success: z.boolean(),
	}),
	'teams.update': z.looseObject({ success: z.boolean() }),
	'teams.addMembers': z.looseObject({ success: z.boolean() }),
	'teams.updateMember': z.looseObject({ success: z.boolean() }),
	'teams.removeMember': z.looseObject({ success: z.boolean() }),
	'teams.addRooms': z.looseObject({
		rooms: z
			.array(
				z.looseObject({
					_id: z.string().nullish(),
					fname: z.string().nullish(),
					customFields: z.json().nullish(),
					description: z.string().nullish(),
					broadcast: z.boolean().nullish(),
					encrypted: z.boolean().nullish(),
					federated: z.boolean().nullish(),
					name: z.string().nullish(),
					t: z.string().nullish(),
					msgs: z.number().nullish(),
					usersCount: z.number().nullish(),
					u: z
						.looseObject({
							_id: z.string().nullish(),
							username: z.string().nullish(),
						})
						.nullish(),
					ts: z.string().nullish(),
					ro: z.boolean().nullish(),
					default: z.boolean().nullish(),
					sysMes: z.boolean().nullish(),
					_updatedAt: z.string().nullish(),
					lm: z.string().nullish(),
					lastMessage: lastMessageRecord.nullish(),
					teamId: z.string().nullish(),
				}),
			)
			.nullish(),
		success: z.boolean(),
	}),
	'teams.updateRoom': z.looseObject({
		room: roomRecord.nullish(),
		success: z.boolean(),
	}),
	'teams.removeRoom': z.looseObject({
		room: channelRecord3.nullish(),
		success: z.boolean(),
	}),
	'teams.leave': z.looseObject({ success: z.boolean() }),
	'teams.convertToChannel': z.looseObject({ success: z.boolean() }),
	'teams.remove': z.looseObject({ success: z.boolean() }),
	'invites.list': z.array(
		z.looseObject({
			days: z.number().nullish(),
			maxUses: z.number().nullish(),
			rid: z.string().nullish(),
			userId: z.string().nullish(),
			createdAt: z.string().nullish(),
			expires: z.string().nullish(),
			uses: z.number().nullish(),
			_updatedAt: z.string().nullish(),
		}),
	),
	'invites.create': z.looseObject({
		_id: z.string().nullish(),
		days: z.number().nullish(),
		maxUses: z.number().nullish(),
		rid: z.string().nullish(),
		userId: z.string().nullish(),
		createdAt: z.string().nullish(),
		expires: z.string().nullish(),
		uses: z.number().nullish(),
		_updatedAt: z.string().nullish(),
	}),
	'invites.remove': z.json(),
	'directory.search': z.looseObject({
		result: z
			.array(
				z.looseObject({
					_id: z.string().nullish(),
					createdAt: z.string().nullish(),
					emails: z
						.array(
							z.looseObject({
								address: z.string().nullish(),
								verified: z.boolean().nullish(),
							}),
						)
						.nullish(),
					name: z.string().nullish(),
					username: z.string().nullish(),
					avatarETag: z.string().nullish(),
				}),
			)
			.nullish(),
		count: z.number().nullish(),
		offset: z.number().nullish(),
		total: z.number().nullish(),
		success: z.boolean(),
	}),
	'directory.lookup': z.looseObject({
		users: z
			.array(
				z.looseObject({
					_id: z.string().nullish(),
					name: z.string().nullish(),
					username: z.string().nullish(),
					status: z.string().nullish(),
					avatarETag: z.string().nullish(),
				}),
			)
			.nullish(),
		rooms: z.array(map).nullish(),
		success: z.boolean(),
	}),
	'users.list': z.looseObject({
		users: z
			.array(
				z.looseObject({
					_id: z.string().nullish(),
					username: z.string().nullish(),
					emails: z
						.array(
							z.looseObject({
								address: z.string().nullish(),
								verified: z.boolean().nullish(),
							}),
						)
						.nullish(),
					type: z.string().nullish(),
					status: z.string().nullish(),
					active: z.boolean().nullish(),
					roles: z.array(z.string()).nullish(),
					name: z.string().nullish(),
					lastLogin: z.string().nullish(),
					nameInsensitive: z.string().nullish(),
					avatarETag: z.string().nullish(),
					customFields: z.json().nullish(),
				}),
			)
			.nullish(),
		count: z.number().nullish(),
		offset: z.number().nullish(),
		total: z.number().nullish(),
		success: z.boolean(),
	}),
	'users.listByStatus': z.looseObject({
		users: z
			.array(
				z.looseObject({
					_id: z.string().nullish(),
					username: z.string().nullish(),
					emails: z
						.array(
							z.looseObject({
								address: z.string().nullish(),
								verified: z.boolean().nullish(),
							}),
						)
						.nullish(),
					type: z.string().nullish(),
					roles: z.array(z.string()).nullish(),
					status: z.string().nullish(),
					active: z.boolean().nullish(),
					name: z.string().nullish(),
					lastLogin: z.string().nullish(),
					avatarETag: z.string().nullish(),
				}),
			)
			.nullish(),
		count: z.number().nullish(),
		offset: z.number().nullish(),
		total: z.number().nullish(),
		success: z.boolean(),
	}),
	'users.get': z.looseObject({
		user: z
			.looseObject({
				_id: z.string().nullish(),
				createdAt: z.string().nullish(),
				username: z.string().nullish(),
				emails: z
					.array(
						z.looseObject({
							address: z.string().nullish(),
							verified: z.boolean().nullish(),
						}),
					)
					.nullish(),
				type: z.string().nullish(),
				status: z.string().nullish(),
				active: z.boolean().nullish(),
				roles: z.array(z.string()).nullish(),
				name: z.string().nullish(),
				requirePasswordChange: z.boolean().nullish(),
				lastLogin: z.string().nullish(),
				statusConnection: z.string().nullish(),
				utcOffset: z.number().nullish(),
				sipExtension: z.string().nullish(),
				phones: z
					.array(
						z.looseObject({
							number: z.string().nullish(),
							label: z.string().nullish(),
						}),
					)
					.nullish(),
				canViewAllInfo: z.boolean().nullish(),
			})
			.nullish(),
		success: z.boolean(),
	}),
	'users.getStatus': z.looseObject({
		_id: z.string().nullish(),
		connectionStatus: z.string().nullish(),
		status: z.string().nullish(),
		statusSource: z.string().nullish(),
		statusExpiresAt: z.string().nullish(),
		success: z.boolean(),
	}),
	'users.getPresence': z.looseObject({
		presence: z.string().nullish(),
		success: z.boolean(),
	}),
	'users.listPresence': z.looseObject({
		users: z
			.array(
				z.looseObject({
					_id: z.string().nullish(),
					name: z.string().nullish(),
					username: z.string().nullish(),
					status: z.string().nullish(),
					utcOffset: z.number().nullish(),
					statusText: z.string().nullish(),
					statusSource: z.string().nullish(),
					statusExpiresAt: z.string().nullish(),
					avatarETag: z.string().nullish(),
				}),
			)
			.nullish(),
		full: z.boolean().nullish(),
		success: z.boolean(),
	}),
	'users.listTeams': z.looseObject({
		teams: z
			.array(
				z.looseObject({
					_id: z.string().nullish(),
					name: z.string().nullish(),
					type: z.number().nullish(),
					createdAt: z.string().nullish(),
					createdBy: z
						.looseObject({
							_id: z.string().nullish(),
							username: z.string().nullish(),
						})
						.nullish(),
					_updatedAt: z.string().nullish(),
					roomId: z.string().nullish(),
					isOwner: z.boolean().nullish(),
				}),
			)
			.nullish(),
		success: z.boolean(),
	}),
	'users.checkUsername': z.looseObject({
		result: z.boolean().nullish(),
		success: z.boolean(),
	}),
	'users.setStatus': z.looseObject({ success: z.boolean() }),
	'users.setAvatar': z.looseObject({ success: z.boolean() }),
	'users.resetAvatar': z.looseObject({ success: z.boolean() }),
	'users.create': z.looseObject({
		user: z
			.looseObject({
				_id: z.string().nullish(),
				createdAt: z.string().nullish(),
				username: z.string().nullish(),
				emails: z
					.array(
						z.looseObject({
							address: z.string().nullish(),
							verified: z.boolean().nullish(),
						}),
					)
					.nullish(),
				type: z.string().nullish(),
				roles: z.array(z.string()).nullish(),
				status: z.string().nullish(),
				active: z.boolean().nullish(),
				_updatedAt: z.string().nullish(),
				bio: z.string().nullish(),
				name: z.string().nullish(),
				nickname: z.string().nullish(),
				requirePasswordChange: z.boolean().nullish(),
				settings: z.json().nullish(),
			})
			.nullish(),
		success: z.boolean(),
	}),
	'users.update': z.looseObject({
		user: z
			.looseObject({
				_id: z.string().nullish(),
				createdAt: z.string().nullish(),
				username: z.string().nullish(),
				emails: z
					.array(
						z.looseObject({
							address: z.string().nullish(),
							verified: z.boolean().nullish(),
						}),
					)
					.nullish(),
				type: z.string().nullish(),
				roles: z.array(z.string()).nullish(),
				status: z.string().nullish(),
				active: z.boolean().nullish(),
				inactiveReason: z.string().nullish(),
				name: z.string().nullish(),
				_updatedAt: z.string().nullish(),
				__rooms: z.array(z.string()).nullish(),
				requirePasswordChange: z.boolean().nullish(),
				settings: z.json().nullish(),
				statusText: z.string().nullish(),
				livechatStatusSystemModified: z.boolean().nullish(),
				statusLivechat: z.string().nullish(),
			})
			.nullish(),
		success: z.boolean(),
	}),
	'users.setActive': z.looseObject({
		user: z
			.looseObject({ _id: z.string().nullish(), active: z.boolean().nullish() })
			.nullish(),
		success: z.boolean(),
	}),
	'users.deactivateIdle': z.looseObject({
		count: z.number().nullish(),
		success: z.boolean(),
	}),
	'users.logOut': z.looseObject({
		message: z.string().nullish(),
		success: z.boolean(),
	}),
	'users.sendWelcomeEmail': z.looseObject({ success: z.boolean() }),
	'users.inviteByEmail': z.looseObject({ success: z.boolean() }),
	'users.remove': z.looseObject({
		success: z.boolean(),
		deletedRooms: z.array(map).nullish(),
	}),
	'roles.list': z.looseObject({
		roles: z
			.array(
				z.looseObject({
					_id: z.string().nullish(),
					description: z.string().nullish(),
					mandatory2fa: z.boolean().nullish(),
					protected: z.boolean().nullish(),
					scope: z.string().nullish(),
					name: z.string().nullish(),
				}),
			)
			.nullish(),
		success: z.boolean(),
	}),
	'roles.sync': z.looseObject({
		roles: z
			.looseObject({
				update: z
					.array(
						z.looseObject({
							_id: z.string().nullish(),
							name: z.string().nullish(),
							scope: z.string().nullish(),
							description: z.string().nullish(),
							mandatory2fa: z.boolean().nullish(),
							protected: z.boolean().nullish(),
							_updatedAt: z.string().nullish(),
						}),
					)
					.nullish(),
				remove: z
					.array(
						z.looseObject({
							_id: z.string().nullish(),
							name: z.string().nullish(),
							scope: z.string().nullish(),
							description: z.string().nullish(),
							mandatory2fa: z.boolean().nullish(),
							protected: z.boolean().nullish(),
							__collection__: z.string().nullish(),
							_deletedAt: z.string().nullish(),
							_updatedAt: z.string().nullish(),
						}),
					)
					.nullish(),
			})
			.nullish(),
		success: z.boolean(),
	}),
	'roles.listUsers': z.looseObject({
		users: z
			.array(
				z.looseObject({
					_id: z.string().nullish(),
					username: z.string().nullish(),
					type: z.string().nullish(),
					status: z.string().nullish(),
					active: z.boolean().nullish(),
					name: z.string().nullish(),
				}),
			)
			.nullish(),
		success: z.boolean(),
	}),
	'roles.listPublic': z.looseObject({
		users: z
			.array(
				z.looseObject({
					_id: z.string().nullish(),
					username: z.string().nullish(),
					roles: z.array(z.string()).nullish(),
				}),
			)
			.nullish(),
		success: z.boolean(),
	}),
	'roles.create': z.looseObject({
		role: z
			.looseObject({
				_id: z.string().nullish(),
				name: z.string().nullish(),
				scope: z.string().nullish(),
				description: z.string().nullish(),
				protected: z.boolean().nullish(),
				mandatory2fa: z.boolean().nullish(),
				_updatedAt: z.string().nullish(),
			})
			.nullish(),
		success: z.boolean(),
	}),
	'roles.update': z.looseObject({
		role: z
			.looseObject({
				_id: z.string().nullish(),
				name: z.string().nullish(),
				scope: z.string().nullish(),
				description: z.string().nullish(),
				protected: z.boolean().nullish(),
				mandatory2fa: z.boolean().nullish(),
				_updatedAt: z.string().nullish(),
			})
			.nullish(),
		success: z.boolean(),
	}),
	'roles.addUser': z.looseObject({
		role: z
			.looseObject({
				_id: z.string().nullish(),
				scope: z.string().nullish(),
				description: z.string().nullish(),
				mandatory2fa: z.boolean().nullish(),
				name: z.string().nullish(),
				protected: z.boolean().nullish(),
				_updatedAt: z.string().nullish(),
			})
			.nullish(),
		success: z.boolean(),
	}),
	'roles.removeUser': z.looseObject({ success: z.boolean() }),
	'roles.remove': z.looseObject({ success: z.boolean() }),
	'permissions.list': z.looseObject({
		update: z
			.array(
				z.looseObject({
					_id: z.string().nullish(),
					_updatedAt: z.string().nullish(),
					roles: z.array(z.string()).nullish(),
				}),
			)
			.nullish(),
		remove: z.array(map).nullish(),
		success: z.boolean(),
	}),
	'permissions.update': z.looseObject({
		permissions: z
			.array(
				z.looseObject({
					_id: z.string().nullish(),
					roles: z.array(z.string()).nullish(),
				}),
			)
			.nullish(),
		success: z.boolean(),
	}),
	'permissions.addRole': z.looseObject({ success: z.boolean() }),
	'permissions.removeRole': z.looseObject({ success: z.boolean() }),
	'emoji.list': z.looseObject({
		emojis: z
			.looseObject({
				update: z.array(updateRecord).nullish(),
				remove: z.array(updateRecord).nullish(),
			})
			.nullish(),
		success: z.boolean(),
	}),
	'emoji.create': z.looseObject({ success: z.boolean() }),
	'emoji.update': z.looseObject({ success: z.boolean() }),
	'emoji.remove': z.looseObject({ success: z.boolean() }),
	'userStatuses.list': z.looseObject({
		statuses: z.array(statuseRecord).nullish(),
		count: z.number().nullish(),
		offset: z.number().nullish(),
		total: z.number().nullish(),
		success: z.boolean(),
	}),
	'userStatuses.create': z.looseObject({
		customUserStatus: statuseRecord.nullish(),
		success: z.boolean(),
	}),
	'userStatuses.update': z.looseObject({
		customUserStatus: statuseRecord.nullish(),
		success: z.boolean(),
	}),
	'userStatuses.remove': z.looseObject({ success: z.boolean() }),
	'integrations.list': z.looseObject({
		integrations: z.array(integrationRecord).nullish(),
		offset: z.number().nullish(),
		items: z.number().nullish(),
		total: z.number().nullish(),
		success: z.boolean(),
	}),
	'integrations.get': z.looseObject({
		integration: z
			.looseObject({
				_id: z.string().nullish(),
				type: z.string().nullish(),
				username: z.string().nullish(),
				channel: z.array(z.string()).nullish(),
				scriptEnabled: z.boolean().nullish(),
				name: z.string().nullish(),
				enabled: z.boolean().nullish(),
				event: z.string().nullish(),
				urls: z.json().nullish(),
				scriptEngine: z.string().nullish(),
				userId: z.string().nullish(),
				_createdAt: z.string().nullish(),
				_createdBy: z
					.looseObject({
						_id: z.string().nullish(),
						username: z.string().nullish(),
					})
					.nullish(),
				_updatedAt: z.string().nullish(),
			})
			.nullish(),
		success: z.boolean(),
	}),
	'integrations.listHistory': z.looseObject({
		history: z.array(map).nullish(),
		offset: z.number().nullish(),
		items: z.number().nullish(),
		total: z.number().nullish(),
		success: z.boolean(),
	}),
	'integrations.createIncoming': z.looseObject({
		integration: z
			.looseObject({
				type: z.string().nullish(),
				username: z.string().nullish(),
				channel: z.array(z.string()).nullish(),
				scriptEnabled: z.boolean().nullish(),
				name: z.string().nullish(),
				enabled: z.boolean().nullish(),
				scriptEngine: z.string().nullish(),
				overrideDestinationChannelEnabled: z.boolean().nullish(),
				userId: z.string().nullish(),
				_createdAt: z.string().nullish(),
				_createdBy: z
					.looseObject({
						_id: z.string().nullish(),
						username: z.string().nullish(),
					})
					.nullish(),
				_id: z.string().nullish(),
			})
			.nullish(),
		success: z.boolean(),
	}),
	'integrations.createOutgoing': z.looseObject({
		integration: z
			.looseObject({
				type: z.string().nullish(),
				username: z.string().nullish(),
				channel: z.array(z.string()).nullish(),
				scriptEnabled: z.boolean().nullish(),
				name: z.string().nullish(),
				enabled: z.boolean().nullish(),
				scriptEngine: z.string().nullish(),
				overrideDestinationChannelEnabled: z.boolean().nullish(),
				userId: z.string().nullish(),
				_createdAt: z.string().nullish(),
				_createdBy: z
					.looseObject({
						_id: z.string().nullish(),
						username: z.string().nullish(),
					})
					.nullish(),
				_id: z.string().nullish(),
			})
			.nullish(),
		success: z.boolean(),
	}),
	'integrations.updateIncoming': z.looseObject({
		integration: z
			.looseObject({
				_id: z.string().nullish(),
				enabled: z.boolean().nullish(),
				channel: z.array(z.string()).nullish(),
				username: z.string().nullish(),
				name: z.string().nullish(),
				alias: z.string().nullish(),
				avatarUrl: z.string().nullish(),
				emoji: z.string().nullish(),
				scriptEnabled: z.boolean().nullish(),
				script: z.string().nullish(),
				type: z.string().nullish(),
				userId: z.string().nullish(),
				_createdAt: z.string().nullish(),
				_createdBy: z
					.looseObject({
						_id: z.string().nullish(),
						username: z.string().nullish(),
					})
					.nullish(),
				_updatedAt: z.string().nullish(),
				_updatedBy: z
					.looseObject({
						_id: z.string().nullish(),
						username: z.string().nullish(),
					})
					.nullish(),
			})
			.nullish(),
		success: z.boolean(),
	}),
	'integrations.replay': z.looseObject({ success: z.boolean() }),
	'integrations.clearHistory': z.looseObject({ success: z.boolean() }),
	'integrations.remove': z.looseObject({
		integration: z
			.looseObject({
				type: z.string().nullish(),
				username: z.string().nullish(),
				channel: z.json().nullish(),
				scriptEnabled: z.json().nullish(),
				name: z.string().nullish(),
				enabled: z.json().nullish(),
			})
			.nullish(),
	}),
	'commands.list': z.looseObject({
		commands: z
			.array(
				z.looseObject({
					command: z.string().nullish(),
					clientOnly: z.boolean().nullish(),
				}),
			)
			.nullish(),
		offset: z.number().nullish(),
		count: z.number().nullish(),
		total: z.number().nullish(),
		success: z.boolean(),
	}),
	'commands.get': z.looseObject({
		command: z
			.looseObject({
				command: z.string().nullish(),
				params: z.string().nullish(),
				description: z.string().nullish(),
				clientOnly: z.boolean().nullish(),
			})
			.nullish(),
		success: z.boolean(),
	}),
	'commands.preview': z.looseObject({
		success: z.boolean(),
		preview: z.json().nullish(),
	}),
	'commands.run': z.looseObject({
		success: z.boolean(),
		result: z.json().nullish(),
	}),
	'commands.sendPreview': z.looseObject({ success: z.boolean() }),
	'translation.listLanguages': z.looseObject({
		languages: z
			.array(
				z.looseObject({
					name: z.string().nullish(),
					supports_formality: z.boolean().nullish(),
					language: z.string().nullish(),
				}),
			)
			.nullish(),
		success: z.boolean(),
	}),
	'translation.setForRoom': z.looseObject({ success: z.boolean() }),
	'translation.translateMessage': z.looseObject({
		message: z
			.looseObject({
				_id: z.string().nullish(),
				rid: z.string().nullish(),
				msg: z.string().nullish(),
				ts: z.string().nullish(),
				u: z
					.looseObject({
						_id: z.string().nullish(),
						username: z.string().nullish(),
						name: z.string().nullish(),
					})
					.nullish(),
				_updatedAt: z.string().nullish(),
				mentions: z.json().nullish(),
				channels: z.array(map).nullish(),
				translations: z.json().nullish(),
			})
			.nullish(),
		success: z.boolean(),
	}),
	'calendar.list': z.looseObject({
		data: z.array(map).nullish(),
		success: z.boolean(),
	}),
	'calendar.get': z.looseObject({
		event: z
			.looseObject({
				_id: z.string().nullish(),
				uid: z.string().nullish(),
				startTime: z.string().nullish(),
				endTime: z.string().nullish(),
				subject: z.string().nullish(),
				description: z.string().nullish(),
				meetingUrl: z.string().nullish(),
				reminderMinutesBeforeStart: z.number().nullish(),
				reminderTime: z.string().nullish(),
				notificationSent: z.boolean().nullish(),
				_updatedAt: z.string().nullish(),
				source: z.string().nullish(),
				seriesMasterId: z.string().nullish(),
			})
			.nullish(),
		success: z.boolean(),
	}),
	'calendar.create': z.looseObject({
		id: z.string().nullish(),
		success: z.boolean(),
	}),
	'calendar.import': z.looseObject({
		id: z.string().nullish(),
		success: z.boolean(),
	}),
	'calendar.update': z.looseObject({ success: z.boolean() }),
	'calendar.remove': z.looseObject({ success: z.boolean() }),
	'contacts.list': z.looseObject({
		items: z.array(contactRecord).nullish(),
		count: z.number().nullish(),
		offset: z.number().nullish(),
		total: z.number().nullish(),
		syncedTotal: z.number().nullish(),
		success: z.boolean(),
	}),
	'contacts.get': z.looseObject({
		contact: contactRecord.nullish(),
		success: z.boolean(),
	}),
	'contacts.create': z.looseObject({
		contact: contactRecord.nullish(),
		success: z.boolean(),
	}),
	'contacts.update': z.looseObject({
		contact: contactRecord.nullish(),
		success: z.boolean(),
	}),
	'contacts.setFavorite': z.looseObject({ success: z.boolean() }),
	'contacts.remove': z.looseObject({ success: z.boolean() }),
	'calls.list': z.looseObject({
		data: z
			.array(
				z.looseObject({
					_id: z.string().nullish(),
					type: z.string().nullish(),
					users: z
						.array(
							z.looseObject({
								_id: z.string().nullish(),
								username: z.string().nullish(),
								name: z.string().nullish(),
								avatarETag: z.string().nullish(),
								ts: z.string().nullish(),
							}),
						)
						.nullish(),
					messages: z.looseObject({ started: z.string().nullish() }).nullish(),
					status: z.number().nullish(),
					anonymousUsers: z.number().nullish(),
					createdAt: z.string().nullish(),
					providerName: z.string().nullish(),
					ringing: z.boolean().nullish(),
					title: z.string().nullish(),
					rid: z.string().nullish(),
					createdBy: z
						.looseObject({
							_id: z.string().nullish(),
							name: z.string().nullish(),
							username: z.string().nullish(),
						})
						.nullish(),
					_updatedAt: z.string().nullish(),
					url: z.string().nullish(),
					endedAt: z.string().nullish(),
				}),
			)
			.nullish(),
		offset: z.number().nullish(),
		count: z.number().nullish(),
		total: z.number().nullish(),
		success: z.boolean(),
	}),
	'calls.get': z.looseObject({
		_id: z.string().nullish(),
		type: z.string().nullish(),
		users: z
			.array(
				z.looseObject({
					_id: z.string().nullish(),
					username: z.string().nullish(),
					name: z.string().nullish(),
					avatarETag: z.string().nullish(),
					ts: z.string().nullish(),
					joined: z.boolean().nullish(),
					joinedAt: z.string().nullish(),
					declined: z.boolean().nullish(),
					declinedAt: z.string().nullish(),
					leftAt: z.string().nullish(),
					leftReason: z.string().nullish(),
					lastSeenAt: z.string().nullish(),
					ringingAt: z.string().nullish(),
				}),
			)
			.nullish(),
		messages: z.looseObject({ started: z.string().nullish() }).nullish(),
		status: z.number().nullish(),
		anonymousUsers: z.number().nullish(),
		createdAt: z.string().nullish(),
		providerName: z.string().nullish(),
		ringing: z.boolean().nullish(),
		title: z.string().nullish(),
		rid: z.string().nullish(),
		createdBy: z
			.looseObject({
				_id: z.string().nullish(),
				name: z.string().nullish(),
				username: z.string().nullish(),
			})
			.nullish(),
		_updatedAt: z.string().nullish(),
		url: z.string().nullish(),
		capabilities: z
			.looseObject({
				mic: z.boolean().nullish(),
				cam: z.boolean().nullish(),
				title: z.json().nullish(),
				persistentChat: z.boolean().nullish(),
				embedded: z.boolean().nullish(),
			})
			.nullish(),
		chatAccess: z
			.looseObject({
				rid: z.string().nullish(),
				name: z.string().nullish(),
				type: z.string().nullish(),
				membersWithoutAccess: z.array(z.string()).nullish(),
				canInvite: z.boolean().nullish(),
			})
			.nullish(),
		success: z.boolean(),
	}),
	'calls.listJoinable': z.looseObject({
		calls: z
			.array(
				z.looseObject({
					callId: z.string().nullish(),
					name: z.string().nullish(),
					createdAt: z.string().nullish(),
					usersCount: z.number().nullish(),
					participants: z
						.array(
							z.looseObject({
								_id: z.string().nullish(),
								username: z.string().nullish(),
								name: z.string().nullish(),
							}),
						)
						.nullish(),
					joined: z.boolean().nullish(),
					declined: z.boolean().nullish(),
					ringingAt: z.string().nullish(),
				}),
			)
			.nullish(),
		success: z.boolean(),
	}),
	'calls.start': z.looseObject({
		data: z
			.looseObject({
				type: z.string().nullish(),
				callId: z.string().nullish(),
				rid: z.string().nullish(),
				providerName: z.string().nullish(),
			})
			.nullish(),
		success: z.boolean(),
	}),
	'calls.getJoinUrl': z.looseObject({
		url: z.string().nullish(),
		providerName: z.string().nullish(),
		callId: z.string().nullish(),
		rid: z.string().nullish(),
		success: z.boolean(),
	}),
	'calls.rename': z.looseObject({ success: z.boolean() }),
	'calls.leave': z.looseObject({ success: z.boolean() }),
	'calls.decline': z.looseObject({ success: z.boolean() }),
	'calls.ring': z.looseObject({
		rang: z.boolean().nullish(),
		success: z.boolean(),
	}),
	'calls.addParticipants': z.looseObject({
		added: z.array(z.string()).nullish(),
		success: z.boolean(),
	}),
	'calls.shareChat': z.looseObject({
		rid: z.string().nullish(),
		success: z.boolean(),
	}),
	'calls.cancel': z.looseObject({ success: z.boolean() }),
	'moderation.listReportedUsers': z.looseObject({
		reports: z
			.array(
				z.looseObject({
					rooms: z
						.array(
							z.looseObject({
								_id: z.string().nullish(),
								t: z.string().nullish(),
								federated: z.boolean().nullish(),
							}),
						)
						.nullish(),
					count: z.number().nullish(),
					message: z.string().nullish(),
					msgId: z.string().nullish(),
					ts: z.string().nullish(),
					username: z.string().nullish(),
					name: z.string().nullish(),
					userId: z.string().nullish(),
					isUserDeleted: z.boolean().nullish(),
				}),
			)
			.nullish(),
		count: z.number().nullish(),
		offset: z.number().nullish(),
		total: z.number().nullish(),
		success: z.boolean(),
	}),
	'moderation.listUserReports': z.looseObject({
		reports: z
			.array(
				z.looseObject({
					count: z.number().nullish(),
					reportedUser: reportedUserRecord.nullish(),
					ts: z.string().nullish(),
				}),
			)
			.nullish(),
		count: z.number().nullish(),
		offset: z.number().nullish(),
		total: z.number().nullish(),
		success: z.boolean(),
	}),
	'moderation.listReportsOfUser': z.looseObject({
		user: z
			.looseObject({
				_id: z.string().nullish(),
				createdAt: z.string().nullish(),
				username: z.string().nullish(),
				emails: z
					.array(
						z.looseObject({
							address: z.string().nullish(),
							verified: z.boolean().nullish(),
						}),
					)
					.nullish(),
				roles: z.array(z.string()).nullish(),
				active: z.boolean().nullish(),
				name: z.string().nullish(),
				avatarETag: z.string().nullish(),
			})
			.nullish(),
		reports: z
			.array(
				z.looseObject({
					_id: z.string().nullish(),
					description: z.string().nullish(),
					reportedBy: z
						.looseObject({
							_id: z.string().nullish(),
							name: z.string().nullish(),
							username: z.string().nullish(),
							createdAt: z.string().nullish(),
						})
						.nullish(),
					reportedUser: reportedUserRecord.nullish(),
					ts: z.string().nullish(),
				}),
			)
			.nullish(),
		count: z.number().nullish(),
		total: z.number().nullish(),
		offset: z.number().nullish(),
		success: z.boolean(),
	}),
	'moderation.listReportedMessages': z.looseObject({
		user: z
			.looseObject({
				_id: z.string().nullish(),
				username: z.string().nullish(),
				name: z.string().nullish(),
			})
			.nullish(),
		messages: z
			.array(
				z.looseObject({
					_id: z.string().nullish(),
					message: lastMessageRecord2.nullish(),
					room: z
						.looseObject({ _id: z.string().nullish(), t: z.string().nullish() })
						.nullish(),
					ts: z.string().nullish(),
				}),
			)
			.nullish(),
		count: z.number().nullish(),
		total: z.number().nullish(),
		offset: z.number().nullish(),
		success: z.boolean(),
	}),
	'moderation.listReportsOfMessage': z.looseObject({
		reports: z
			.array(
				z.looseObject({
					_id: z.string().nullish(),
					description: z.string().nullish(),
					reportedBy: z
						.looseObject({
							_id: z.string().nullish(),
							username: z.string().nullish(),
							name: z.string().nullish(),
							createdAt: z.string().nullish(),
						})
						.nullish(),
					room: z
						.looseObject({ _id: z.string().nullish(), t: z.string().nullish() })
						.nullish(),
					ts: z.string().nullish(),
				}),
			)
			.nullish(),
		count: z.number().nullish(),
		offset: z.number().nullish(),
		total: z.number().nullish(),
		success: z.boolean(),
	}),
	'moderation.getReport': z.looseObject({
		success: z.boolean(),
		report: z.json().nullish(),
	}),
	'moderation.reportUser': z.looseObject({ success: z.boolean() }),
	'moderation.dismissMessageReports': z.looseObject({ success: z.boolean() }),
	'moderation.dismissUserReports': z.looseObject({ success: z.boolean() }),
	'moderation.removeReportedMessages': z.looseObject({ success: z.boolean() }),
	'workspace.listPublicSettings': z.looseObject({
		settings: z.json().nullish(),
		count: z.number().nullish(),
		offset: z.number().nullish(),
		total: z.number().nullish(),
		success: z.boolean(),
	}),
	'workspace.getStatistics': z.looseObject({
		_id: z.string().nullish(),
		wizard: wizardRecord.nullish(),
		uniqueId: z.string().nullish(),
		installedAt: z.string().nullish(),
		deploymentFingerprintHash: z.string().nullish(),
		deploymentFingerprintVerified: z.boolean().nullish(),
		version: z.string().nullish(),
		tag: z.string().nullish(),
		branch: z.string().nullish(),
		totalUsers: z.number().nullish(),
		activeUsers: z.number().nullish(),
		activeGuests: z.number().nullish(),
		nonActiveUsers: z.number().nullish(),
		appUsers: z.number().nullish(),
		onlineUsers: z.number().nullish(),
		awayUsers: z.number().nullish(),
		busyUsers: z.number().nullish(),
		totalConnectedUsers: z.number().nullish(),
		offlineUsers: z.number().nullish(),
		userLanguages: z.looseObject({ none: z.number().nullish() }).nullish(),
		totalRooms: z.number().nullish(),
		totalChannels: z.number().nullish(),
		totalPrivateGroups: z.number().nullish(),
		totalDirect: z.number().nullish(),
		totalLivechat: z.number().nullish(),
		totalDiscussions: z.number().nullish(),
		totalThreads: z.number().nullish(),
		totalLivechatVisitors: z.number().nullish(),
		totalLivechatAgents: z.number().nullish(),
		totalLivechatManagers: z.number().nullish(),
		livechatEnabled: z.boolean().nullish(),
		isDepartmentRemovalEnabled: z.boolean().nullish(),
		omnichannelSources: z.array(map).nullish(),
		totalLivechatRoomsWithDepartment: z.number().nullish(),
		departments: z.number().nullish(),
		totalTriggers: z.number().nullish(),
		archivedDepartments: z.number().nullish(),
		totalCustomFields: z.number().nullish(),
		totalLivechatPublicCustomFields: z.number().nullish(),
		livechatAutomaticForwardingUnansweredChats: z.boolean().nullish(),
		routingAlgorithm: z.string().nullish(),
		onHoldEnabled: z.string().nullish(),
		lastChattedAgentPreferred: z.string().nullish(),
		assignNewConversationsToContactManager: z.string().nullish(),
		visitorAbandonment: z.string().nullish(),
		emailInboxes: z.number().nullish(),
		BusinessHours: z
			.looseObject({
				total: z.number().nullish(),
				strategy: z.string().nullish(),
			})
			.nullish(),
		chatsOnHold: z.number().nullish(),
		uniqueContactsOfLastMonth: uniqueContactsOfLastMonthRecord.nullish(),
		omnichannelContactsBySource: uniqueContactsOfLastMonthRecord.nullish(),
		totalChannelMessages: z.number().nullish(),
		uniqueContactsOfYesterday: uniqueContactsOfLastMonthRecord.nullish(),
		uniqueContactsOfLastWeek: uniqueContactsOfLastMonthRecord.nullish(),
		totalPrivateGroupMessages: z.number().nullish(),
		totalDiscussionsMessages: z.number().nullish(),
		totalDirectMessages: z.number().nullish(),
		totalLivechatMessages: z.number().nullish(),
		totalMessages: z.number().nullish(),
		lastLogin: z.string().nullish(),
		lastMessageSentAt: z.string().nullish(),
		lastSeenSubscription: z.string().nullish(),
		os: osRecord.nullish(),
		process: z
			.looseObject({
				nodeVersion: z.string().nullish(),
				pid: z.number().nullish(),
				uptime: z.number().nullish(),
			})
			.nullish(),
		deploy: z
			.looseObject({
				method: z.string().nullish(),
				platform: z.string().nullish(),
			})
			.nullish(),
		fips: z.boolean().nullish(),
		readReceiptsEnabled: z.boolean().nullish(),
		readReceiptsDetailed: z.boolean().nullish(),
		enterpriseReady: z.boolean().nullish(),
		fileStoreType: z.string().nullish(),
		uploadsTotal: z.number().nullish(),
		uploadsTotalSize: z.number().nullish(),
		migration: migrationRecord.nullish(),
		instanceCount: z.number().nullish(),
		msEnabled: z.boolean().nullish(),
		oplogEnabled: z.boolean().nullish(),
		mongoVersion: z.string().nullish(),
		mongoStorageEngine: z.string().nullish(),
		apps: appsRecord.nullish(),
		uniqueUsersOfYesterday: z
			.looseObject({
				year: z.number().nullish(),
				month: z.number().nullish(),
				day: z.number().nullish(),
				data: z.json().nullish(),
			})
			.nullish(),
		uniqueDevicesOfYesterday: z
			.looseObject({
				year: z.number().nullish(),
				month: z.number().nullish(),
				day: z.number().nullish(),
				data: z.json().nullish(),
			})
			.nullish(),
		uniqueUsersOfLastMonth: z
			.looseObject({
				year: z.number().nullish(),
				month: z.number().nullish(),
				day: z.number().nullish(),
				data: z.json().nullish(),
			})
			.nullish(),
		uniqueUsersOfLastWeek: z
			.looseObject({
				year: z.number().nullish(),
				month: z.number().nullish(),
				day: z.number().nullish(),
				data: z.json().nullish(),
			})
			.nullish(),
		uniqueOSOfYesterday: z
			.looseObject({
				year: z.number().nullish(),
				month: z.number().nullish(),
				day: z.number().nullish(),
				data: z.json().nullish(),
			})
			.nullish(),
		uniqueDevicesOfLastMonth: z
			.looseObject({
				year: z.number().nullish(),
				month: z.number().nullish(),
				day: z.number().nullish(),
				data: z.json().nullish(),
			})
			.nullish(),
		uniqueOSOfLastMonth: z
			.looseObject({
				year: z.number().nullish(),
				month: z.number().nullish(),
				day: z.number().nullish(),
				data: z.json().nullish(),
			})
			.nullish(),
		uniqueDevicesOfLastWeek: z
			.looseObject({
				year: z.number().nullish(),
				month: z.number().nullish(),
				day: z.number().nullish(),
				data: z.json().nullish(),
			})
			.nullish(),
		uniqueOSOfLastWeek: z
			.looseObject({
				year: z.number().nullish(),
				month: z.number().nullish(),
				day: z.number().nullish(),
				data: z.json().nullish(),
			})
			.nullish(),
		services: servicesRecord.nullish(),
		importer: importerRecord.nullish(),
		videoConf: videoConfRecord.nullish(),
		contactVerification: contactVerificationRecord.nullish(),
		dashboardCount: z.number().nullish(),
		messageAuditApply: z.number().nullish(),
		messageAuditLoad: z.number().nullish(),
		joinJitsiButton: z.number().nullish(),
		slashCommandsJitsi: z.number().nullish(),
		settings: z.json().nullish(),
		totalBroadcastRooms: z.number().nullish(),
		totalTriggeredEmails: z.number().nullish(),
		pushQueue: z.number().nullish(),
		integrations: integrationsRecord.nullish(),
		enterprise: enterpriseRecord.nullish(),
		teams: teamsRecord.nullish(),
		totalRoomsWithStarred: z.number().nullish(),
		totalRoomsWithPinned: z.number().nullish(),
		totalUserTOTP: z.number().nullish(),
		totalUserEmail2fa: z.number().nullish(),
		totalPinned: z.number().nullish(),
		totalStarred: z.number().nullish(),
		totalLinkInvitation: z.number().nullish(),
		totalLinkInvitationUses: z.number().nullish(),
		totalEmailInvitation: z.number().nullish(),
		totalE2ERooms: z.number().nullish(),
		logoChange: z.boolean().nullish(),
		showHomeButton: z.boolean().nullish(),
		totalEncryptedMessages: z.number().nullish(),
		totalManuallyAddedUsers: z.number().nullish(),
		totalSubscriptionRoles: z.number().nullish(),
		totalUserRoles: z.number().nullish(),
		totalCustomRoles: z.number().nullish(),
		totalWebRTCCalls: z.string().nullish(),
		uncaughtExceptionsCount: z.number().nullish(),
		push: z.number().nullish(),
		pushSecured: z.boolean().nullish(),
		homeTitleChanged: z.boolean().nullish(),
		homeBodyChanged: z.boolean().nullish(),
		customCSSChanged: z.boolean().nullish(),
		onLogoutCustomScriptChanged: z.boolean().nullish(),
		loggedOutCustomScriptChanged: z.boolean().nullish(),
		loggedInCustomScriptChanged: z.boolean().nullish(),
		dailyPeakConnections: z.number().nullish(),
		maxMonthlyPeakConnections: z.number().nullish(),
		matrixFederation: matrixFederationRecord.nullish(),
		createdAt: z.string().nullish(),
		_updatedAt: z.string().nullish(),
		success: z.boolean(),
	}),
	'workspace.listStatistics': z.looseObject({
		statistics: z
			.array(
				z.looseObject({
					_id: z.string().nullish(),
					wizard: wizardRecord.nullish(),
					uniqueId: z.string().nullish(),
					installedAt: z.string().nullish(),
					deploymentFingerprintHash: z.string().nullish(),
					deploymentFingerprintVerified: z.boolean().nullish(),
					version: z.string().nullish(),
					tag: z.string().nullish(),
					branch: z.string().nullish(),
					totalUsers: z.number().nullish(),
					activeUsers: z.number().nullish(),
					activeGuests: z.number().nullish(),
					nonActiveUsers: z.number().nullish(),
					appUsers: z.number().nullish(),
					onlineUsers: z.number().nullish(),
					awayUsers: z.number().nullish(),
					busyUsers: z.number().nullish(),
					totalConnectedUsers: z.number().nullish(),
					offlineUsers: z.number().nullish(),
					userLanguages: z
						.looseObject({ none: z.number().nullish() })
						.nullish(),
					totalRooms: z.number().nullish(),
					totalChannels: z.number().nullish(),
					totalPrivateGroups: z.number().nullish(),
					totalDirect: z.number().nullish(),
					totalLivechat: z.number().nullish(),
					totalDiscussions: z.number().nullish(),
					totalThreads: z.number().nullish(),
					totalLivechatVisitors: z.number().nullish(),
					totalLivechatAgents: z.number().nullish(),
					totalLivechatManagers: z.number().nullish(),
					livechatEnabled: z.boolean().nullish(),
					isDepartmentRemovalEnabled: z.boolean().nullish(),
					omnichannelSources: z.array(map).nullish(),
					totalLivechatRoomsWithDepartment: z.number().nullish(),
					departments: z.number().nullish(),
					totalTriggers: z.number().nullish(),
					archivedDepartments: z.number().nullish(),
					totalCustomFields: z.number().nullish(),
					totalLivechatPublicCustomFields: z.number().nullish(),
					livechatAutomaticForwardingUnansweredChats: z.boolean().nullish(),
					routingAlgorithm: z.string().nullish(),
					onHoldEnabled: z.json().nullish(),
					lastChattedAgentPreferred: z.json().nullish(),
					assignNewConversationsToContactManager: z.json().nullish(),
					visitorAbandonment: z.string().nullish(),
					emailInboxes: z.number().nullish(),
					BusinessHours: z
						.looseObject({
							total: z.number().nullish(),
							strategy: z.string().nullish(),
						})
						.nullish(),
					chatsOnHold: z.number().nullish(),
					uniqueContactsOfLastMonth: uniqueContactsOfLastMonthRecord.nullish(),
					omnichannelContactsBySource:
						uniqueContactsOfLastMonthRecord.nullish(),
					totalChannelMessages: z.number().nullish(),
					uniqueContactsOfYesterday: uniqueContactsOfLastMonthRecord.nullish(),
					uniqueContactsOfLastWeek: uniqueContactsOfLastMonthRecord.nullish(),
					totalPrivateGroupMessages: z.number().nullish(),
					totalDiscussionsMessages: z.number().nullish(),
					totalDirectMessages: z.number().nullish(),
					totalLivechatMessages: z.number().nullish(),
					totalMessages: z.number().nullish(),
					lastLogin: z.string().nullish(),
					lastMessageSentAt: z.string().nullish(),
					lastSeenSubscription: z.string().nullish(),
					os: osRecord.nullish(),
					process: z
						.looseObject({
							nodeVersion: z.string().nullish(),
							pid: z.number().nullish(),
							uptime: z.number().nullish(),
						})
						.nullish(),
					deploy: z
						.looseObject({
							method: z.string().nullish(),
							platform: z.string().nullish(),
						})
						.nullish(),
					fips: z.boolean().nullish(),
					readReceiptsEnabled: z.boolean().nullish(),
					readReceiptsDetailed: z.boolean().nullish(),
					enterpriseReady: z.boolean().nullish(),
					fileStoreType: z.string().nullish(),
					uploadsTotal: z.number().nullish(),
					uploadsTotalSize: z.number().nullish(),
					migration: migrationRecord.nullish(),
					instanceCount: z.number().nullish(),
					msEnabled: z.boolean().nullish(),
					oplogEnabled: z.boolean().nullish(),
					mongoVersion: z.string().nullish(),
					mongoStorageEngine: z.string().nullish(),
					apps: appsRecord.nullish(),
					uniqueUsersOfYesterday: z
						.looseObject({
							year: z.number().nullish(),
							month: z.number().nullish(),
							day: z.number().nullish(),
							data: z.json().nullish(),
						})
						.nullish(),
					uniqueDevicesOfYesterday: z
						.looseObject({
							year: z.number().nullish(),
							month: z.number().nullish(),
							day: z.number().nullish(),
							data: z.json().nullish(),
						})
						.nullish(),
					uniqueUsersOfLastMonth: z
						.looseObject({
							year: z.number().nullish(),
							month: z.number().nullish(),
							day: z.number().nullish(),
							data: z.json().nullish(),
						})
						.nullish(),
					uniqueUsersOfLastWeek: z
						.looseObject({
							year: z.number().nullish(),
							month: z.number().nullish(),
							day: z.number().nullish(),
							data: z.json().nullish(),
						})
						.nullish(),
					uniqueOSOfYesterday: z
						.looseObject({
							year: z.number().nullish(),
							month: z.number().nullish(),
							day: z.number().nullish(),
							data: z.json().nullish(),
						})
						.nullish(),
					uniqueDevicesOfLastMonth: z
						.looseObject({
							year: z.number().nullish(),
							month: z.number().nullish(),
							day: z.number().nullish(),
							data: z.json().nullish(),
						})
						.nullish(),
					uniqueOSOfLastMonth: z
						.looseObject({
							year: z.number().nullish(),
							month: z.number().nullish(),
							day: z.number().nullish(),
							data: z.json().nullish(),
						})
						.nullish(),
					uniqueDevicesOfLastWeek: z
						.looseObject({
							year: z.number().nullish(),
							month: z.number().nullish(),
							day: z.number().nullish(),
							data: z.json().nullish(),
						})
						.nullish(),
					uniqueOSOfLastWeek: z
						.looseObject({
							year: z.number().nullish(),
							month: z.number().nullish(),
							day: z.number().nullish(),
							data: z.json().nullish(),
						})
						.nullish(),
					services: servicesRecord.nullish(),
					importer: importerRecord.nullish(),
					videoConf: videoConfRecord.nullish(),
					contactVerification: contactVerificationRecord.nullish(),
					dashboardCount: z.number().nullish(),
					messageAuditApply: z.number().nullish(),
					messageAuditLoad: z.number().nullish(),
					joinJitsiButton: z.number().nullish(),
					slashCommandsJitsi: z.number().nullish(),
					settings: z.json().nullish(),
					totalBroadcastRooms: z.number().nullish(),
					totalTriggeredEmails: z.number().nullish(),
					pushQueue: z.number().nullish(),
					integrations: integrationsRecord.nullish(),
					enterprise: enterpriseRecord.nullish(),
					teams: teamsRecord.nullish(),
					totalRoomsWithStarred: z.number().nullish(),
					totalRoomsWithPinned: z.number().nullish(),
					totalUserTOTP: z.number().nullish(),
					totalUserEmail2fa: z.number().nullish(),
					totalPinned: z.number().nullish(),
					totalStarred: z.number().nullish(),
					totalLinkInvitation: z.number().nullish(),
					totalLinkInvitationUses: z.number().nullish(),
					totalEmailInvitation: z.number().nullish(),
					totalE2ERooms: z.number().nullish(),
					logoChange: z.boolean().nullish(),
					showHomeButton: z.boolean().nullish(),
					totalEncryptedMessages: z.number().nullish(),
					totalManuallyAddedUsers: z.number().nullish(),
					totalSubscriptionRoles: z.number().nullish(),
					totalUserRoles: z.number().nullish(),
					totalCustomRoles: z.number().nullish(),
					totalWebRTCCalls: z.json().nullish(),
					uncaughtExceptionsCount: z.number().nullish(),
					push: z.number().nullish(),
					pushSecured: z.boolean().nullish(),
					homeTitleChanged: z.boolean().nullish(),
					homeBodyChanged: z.boolean().nullish(),
					customCSSChanged: z.boolean().nullish(),
					onLogoutCustomScriptChanged: z.boolean().nullish(),
					loggedOutCustomScriptChanged: z.boolean().nullish(),
					loggedInCustomScriptChanged: z.boolean().nullish(),
					dailyPeakConnections: z.number().nullish(),
					maxMonthlyPeakConnections: z.number().nullish(),
					matrixFederation: matrixFederationRecord.nullish(),
					createdAt: z.string().nullish(),
					_updatedAt: z.string().nullish(),
				}),
			)
			.nullish(),
		count: z.number().nullish(),
		offset: z.number().nullish(),
		total: z.number().nullish(),
		success: z.boolean(),
	}),
	'engagement.getNewUsers': z.looseObject({
		days: z
			.array(
				z.looseObject({ day: z.string().nullish(), users: z.json().nullish() }),
			)
			.nullish(),
		period: z
			.looseObject({
				count: z.number().nullish(),
				variation: z.number().nullish(),
			})
			.nullish(),
		yesterday: z
			.looseObject({
				count: z.number().nullish(),
				variation: z.number().nullish(),
			})
			.nullish(),
		success: z.boolean(),
	}),
	'engagement.getActiveUsers': z.looseObject({
		month: z
			.array(
				z.looseObject({
					usersList: z.array(z.string()).nullish(),
					users: z.json().nullish(),
					day: z.number().nullish(),
					month: z.number().nullish(),
					year: z.number().nullish(),
				}),
			)
			.nullish(),
		success: z.boolean(),
	}),
	'engagement.getUsersByHour': z.looseObject({
		week: z
			.array(
				z.looseObject({
					users: z.json().nullish(),
					hour: z.number().nullish(),
					day: z.number().nullish(),
					month: z.number().nullish(),
					year: z.number().nullish(),
				}),
			)
			.nullish(),
		success: z.boolean(),
	}),
	'engagement.getBusyHours': z.looseObject({
		hours: z
			.array(
				z.looseObject({
					users: z.json().nullish(),
					hour: z.number().nullish(),
				}),
			)
			.nullish(),
		success: z.boolean(),
	}),
	'engagement.getBusyDays': z.looseObject({
		month: z
			.array(
				z.looseObject({
					users: z.json().nullish(),
					day: z.number().nullish(),
					month: z.number().nullish(),
					year: z.number().nullish(),
				}),
			)
			.nullish(),
		success: z.boolean(),
	}),
	'engagement.getMessagesSent': z.looseObject({
		days: z
			.array(
				z.looseObject({
					day: z.string().nullish(),
					messages: z.json().nullish(),
				}),
			)
			.nullish(),
		period: z
			.looseObject({
				count: z.number().nullish(),
				variation: z.number().nullish(),
			})
			.nullish(),
		yesterday: z
			.looseObject({
				count: z.number().nullish(),
				variation: z.number().nullish(),
			})
			.nullish(),
		success: z.boolean(),
	}),
	'engagement.getMessageOrigin': z.looseObject({
		origins: z
			.array(
				z.looseObject({
					messages: z.json().nullish(),
					t: z.string().nullish(),
				}),
			)
			.nullish(),
		success: z.boolean(),
	}),
	'engagement.getTopChannels': z.looseObject({
		channels: z
			.array(
				z.looseObject({
					messages: z.json().nullish(),
					t: z.string().nullish(),
					name: z.string().nullish(),
					usernames: z.array(z.string()).nullish(),
				}),
			)
			.nullish(),
		success: z.boolean(),
	}),
	'engagement.listChannels': z.looseObject({
		channels: z
			.array(
				z.looseObject({
					room: z
						.looseObject({
							_id: z.string().nullish(),
							name: z.string().nullish(),
							ts: z.string().nullish(),
							t: z.string().nullish(),
							_updatedAt: z.string().nullish(),
						})
						.nullish(),
					messages: z.json().nullish(),
					lastWeekMessages: z.number().nullish(),
					diffFromLastWeek: z.number().nullish(),
				}),
			)
			.nullish(),
		total: z.number().nullish(),
		offset: z.number().nullish(),
		count: z.number().nullish(),
		success: z.boolean(),
	}),
	'livechat.listRooms': z.looseObject({
		rooms: z
			.array(
				z.looseObject({
					_id: z.string().nullish(),
					msgs: z.number().nullish(),
					usersCount: z.number().nullish(),
					lm: z.string().nullish(),
					fname: z.string().nullish(),
					t: z.string().nullish(),
					ts: z.string().nullish(),
					v: z
						.looseObject({
							_id: z.string().nullish(),
							username: z.string().nullish(),
							status: z.string().nullish(),
						})
						.nullish(),
					servedBy: z
						.looseObject({
							_id: z.string().nullish(),
							username: z.string().nullish(),
							ts: z.string().nullish(),
						})
						.nullish(),
					cl: z.boolean().nullish(),
					open: z.boolean().nullish(),
					waitingResponse: z.boolean().nullish(),
					departmentId: z.string().nullish(),
					_updatedAt: z.string().nullish(),
					lastMessage: z
						.looseObject({
							_id: z.string().nullish(),
							rid: z.string().nullish(),
							msg: z.string().nullish(),
							alias: z.string().nullish(),
							ts: z.string().nullish(),
							u: z
								.looseObject({
									_id: z.string().nullish(),
									username: z.string().nullish(),
									name: z.string().nullish(),
								})
								.nullish(),
							_updatedAt: z.string().nullish(),
							mentions: z.json().nullish(),
							channels: z.array(map).nullish(),
							newRoom: z.boolean().nullish(),
							showConnecting: z.boolean().nullish(),
						})
						.nullish(),
					metrics: z
						.looseObject({
							v: z.looseObject({ lq: z.string().nullish() }).nullish(),
						})
						.nullish(),
					livechatData: z.json().nullish(),
					tags: z.array(z.string()).nullish(),
					name: z.string().nullish(),
				}),
			)
			.nullish(),
		count: z.number().nullish(),
		offset: z.number().nullish(),
		total: z.number().nullish(),
		success: z.boolean(),
	}),
	'livechat.listMessages': z.looseObject({
		messages: z
			.array(
				z.looseObject({
					_id: z.string().nullish(),
					rid: z.string().nullish(),
					ts: z.string().nullish(),
					msg: z.string().nullish(),
					groupable: z.boolean().nullish(),
					file: fileRecord.nullish(),
					files: z.array(fileRecord).nullish(),
					attachments: z.json().nullish(),
					u: z
						.looseObject({
							_id: z.string().nullish(),
							username: z.string().nullish(),
							name: z.string().nullish(),
						})
						.nullish(),
					_updatedAt: z.string().nullish(),
					urls: z.json().nullish(),
					mentions: z.json().nullish(),
					channels: z.array(map).nullish(),
					md: z.json().nullish(),
					alias: z.string().nullish(),
				}),
			)
			.nullish(),
		offset: z.number().nullish(),
		count: z.number().nullish(),
		total: z.number().nullish(),
		success: z.boolean(),
	}),
	'livechat.listTransfers': z.looseObject({
		history: z.array(map).nullish(),
		count: z.number().nullish(),
		offset: z.number().nullish(),
		data: z
			.looseObject({
				history: z
					.array(
						z.looseObject({
							transferredBy: z
								.looseObject({
									_id: z.string().nullish(),
									username: z.string().nullish(),
									name: z.string().nullish(),
									type: z.string().nullish(),
								})
								.nullish(),
							ts: z.string().nullish(),
							scope: z.string().nullish(),
							previousDepartment: z.string().nullish(),
							nextDepartment: z
								.looseObject({
									_id: z.string().nullish(),
									name: z.string().nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
				count: z.number().nullish(),
				offset: z.number().nullish(),
				total: z.number().nullish(),
				success: z.boolean().nullish(),
			})
			.nullish(),
		total: z.number().nullish(),
		success: z.boolean(),
	}),
	'livechat.join': z.looseObject({ success: z.boolean() }),
	'livechat.update': z.looseObject({ success: z.boolean() }),
	'livechat.setPriority': z.looseObject({ success: z.boolean() }),
	'livechat.clearPriority': z.looseObject({ success: z.boolean() }),
	'livechat.hold': z.looseObject({ success: z.boolean() }),
	'livechat.resume': z.looseObject({ success: z.boolean() }),
	'livechat.forward': z.looseObject({ success: z.boolean() }),
	'livechat.close': z.looseObject({ success: z.boolean() }),
	'livechat.requestTranscriptEmail': z.looseObject({ success: z.boolean() }),
	'livechat.cancelTranscriptEmail': z.looseObject({ success: z.boolean() }),
	'livechat.requestTranscriptPdf': z.looseObject({ success: z.boolean() }),
	'livechat.remove': z.looseObject({ success: z.boolean() }),
	'livechat.removeAllClosed': z.looseObject({
		removedRooms: z.number().nullish(),
		success: z.boolean(),
	}),
	'livechatVisitors.get': z.looseObject({
		visitor: z
			.looseObject({
				_id: z.string().nullish(),
				username: z.string().nullish(),
				status: z.string().nullish(),
				ts: z.string().nullish(),
				_updatedAt: z.string().nullish(),
				name: z.string().nullish(),
				phone: z
					.array(z.looseObject({ phoneNumber: z.string().nullish() }))
					.nullish(),
				visitorEmails: z
					.array(z.looseObject({ address: z.string().nullish() }))
					.nullish(),
				department: z.string().nullish(),
				externalIds: z
					.array(
						z.looseObject({
							appId: z.string().nullish(),
							entityId: z.string().nullish(),
							metadata: map.nullish(),
						}),
					)
					.nullish(),
			})
			.nullish(),
		success: z.boolean(),
	}),
	'livechatVisitors.search': z.looseObject({
		visitors: z
			.array(
				z.looseObject({
					_id: z.string().nullish(),
					username: z.string().nullish(),
					name: z.string().nullish(),
					visitorEmails: z
						.array(z.looseObject({ address: z.string().nullish() }))
						.nullish(),
					lastChat: z
						.looseObject({
							_id: z.string().nullish(),
							ts: z.string().nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
		count: z.number().nullish(),
		offset: z.number().nullish(),
		total: z.number().nullish(),
		success: z.boolean(),
	}),
	'livechatVisitors.listPages': z.looseObject({
		pages: z
			.array(
				z.looseObject({
					_id: z.string().nullish(),
					t: z.string().nullish(),
					ts: z.string().nullish(),
					msg: z.string().nullish(),
					u: z
						.looseObject({
							_id: z.string().nullish(),
							username: z.string().nullish(),
							name: z.string().nullish(),
						})
						.nullish(),
					groupable: z.boolean().nullish(),
					navigation: z
						.looseObject({
							page: z
								.looseObject({
									change: z.string().nullish(),
									title: z.string().nullish(),
									location: z
										.looseObject({ href: z.string().nullish() })
										.nullish(),
								})
								.nullish(),
						})
						.nullish(),
					expireAt: z.number().nullish(),
					_updatedAt: z.string().nullish(),
					rid: z.string().nullish(),
				}),
			)
			.nullish(),
		count: z.number().nullish(),
		offset: z.number().nullish(),
		total: z.number().nullish(),
		success: z.boolean(),
	}),
	'livechatVisitors.listChats': z.looseObject({
		history: z
			.array(
				z.looseObject({
					_id: z.string().nullish(),
					msgs: z.number().nullish(),
					usersCount: z.number().nullish(),
					lm: z.string().nullish(),
					fname: z.string().nullish(),
					t: z.string().nullish(),
					ts: z.string().nullish(),
					departmentId: z.string().nullish(),
					v: vRecord.nullish(),
					cl: z.boolean().nullish(),
					open: z.boolean().nullish(),
					_updatedAt: z.string().nullish(),
					departmentAncestors: z.array(z.string()).nullish(),
					lastMessage: z
						.looseObject({
							_id: z.string().nullish(),
							rid: z.string().nullish(),
							msg: z.string().nullish(),
							alias: z.string().nullish(),
							ts: z.string().nullish(),
							u: z
								.looseObject({
									_id: z.string().nullish(),
									username: z.string().nullish(),
									name: z.string().nullish(),
								})
								.nullish(),
							unread: z.boolean().nullish(),
							_updatedAt: z.string().nullish(),
							urls: z.json().nullish(),
							mentions: z.json().nullish(),
							channels: z.array(map).nullish(),
							md: z.json().nullish(),
							newRoom: z.boolean().nullish(),
							showConnecting: z.boolean().nullish(),
						})
						.nullish(),
					metrics: z
						.looseObject({
							reaction: z
								.looseObject({
									fd: z.json().nullish(),
									ft: z.number().nullish(),
									tt: z.number().nullish(),
								})
								.nullish(),
							response: z
								.looseObject({
									avg: z.number().nullish(),
									fd: z.json().nullish(),
									ft: z.number().nullish(),
									total: z.number().nullish(),
									tt: z.number().nullish(),
								})
								.nullish(),
							v: z.looseObject({ lq: z.string().nullish() }).nullish(),
						})
						.nullish(),
					waitingResponse: z.boolean().nullish(),
				}),
			)
			.nullish(),
		count: z.number().nullish(),
		offset: z.number().nullish(),
		total: z.number().nullish(),
		success: z.boolean(),
	}),
	'livechatVisitors.searchChats': z.looseObject({
		history: z
			.array(
				z.looseObject({
					_id: z.string().nullish(),
					msgs: z.number().nullish(),
					fname: z.string().nullish(),
					ts: z.string().nullish(),
					v: vRecord.nullish(),
				}),
			)
			.nullish(),
		count: z.number().nullish(),
		offset: z.number().nullish(),
		total: z.number().nullish(),
		success: z.boolean(),
	}),
	'livechatInquiries.list': z.looseObject({
		inquiries: z
			.array(
				z.looseObject({
					_id: z.string().nullish(),
					rid: z.string().nullish(),
					name: z.string().nullish(),
					ts: z.string().nullish(),
					status: z.string().nullish(),
				}),
			)
			.nullish(),
		offset: z.number().nullish(),
		count: z.number().nullish(),
		total: z.number().nullish(),
		success: z.boolean(),
	}),
	'livechatInquiries.listMine': z.looseObject({
		inquiries: z
			.array(
				z.looseObject({
					_id: z.string().nullish(),
					rid: z.string().nullish(),
					name: z.string().nullish(),
					ts: z.string().nullish(),
					department: z.string().nullish(),
					message: z.string().nullish(),
					status: z.string().nullish(),
					v: z
						.looseObject({
							_id: z.string().nullish(),
							username: z.string().nullish(),
							status: z.string().nullish(),
						})
						.nullish(),
					t: z.string().nullish(),
					queueOrder: z.number().nullish(),
					estimatedWaitingTimeQueue: z.number().nullish(),
					estimatedServiceTimeAt: z.string().nullish(),
					_updatedAt: z.string().nullish(),
				}),
			)
			.nullish(),
		count: z.number().nullish(),
		offset: z.number().nullish(),
		total: z.number().nullish(),
		success: z.boolean(),
	}),
	'livechatInquiries.get': z.looseObject({
		inquiry: z
			.looseObject({
				_id: z.string().nullish(),
				rid: z.string().nullish(),
				name: z.string().nullish(),
				ts: z.string().nullish(),
				message: z.string().nullish(),
				status: z.string().nullish(),
				v: z
					.looseObject({
						_id: z.string().nullish(),
						username: z.string().nullish(),
						status: z.string().nullish(),
						activity: z.array(z.string()).nullish(),
					})
					.nullish(),
				t: z.string().nullish(),
				priorityWeight: z.number().nullish(),
				estimatedWaitingTimeQueue: z.number().nullish(),
				source: z.looseObject({ type: z.string().nullish() }).nullish(),
				_updatedAt: z.string().nullish(),
				lastMessage: messageRecord.nullish(),
				takenAt: z.string().nullish(),
			})
			.nullish(),
		success: z.boolean(),
	}),
	'livechatInquiries.listAgentLoad': z.looseObject({
		queue: z
			.array(
				z.looseObject({
					chats: z.number().nullish(),
					user: z
						.looseObject({
							_id: z.string().nullish(),
							username: z.string().nullish(),
							status: z.string().nullish(),
						})
						.nullish(),
					department: z
						.looseObject({
							_id: z.string().nullish(),
							name: z.string().nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
		count: z.number().nullish(),
		offset: z.number().nullish(),
		total: z.number().nullish(),
		success: z.boolean(),
	}),
	'livechatInquiries.take': z.looseObject({
		success: z.boolean(),
		inquiry: z.json().nullish(),
	}),
	'livechatInquiries.setSla': z.looseObject({ success: z.boolean() }),
	'livechatInquiries.putBack': z.looseObject({
		result: z.boolean().nullish(),
		success: z.boolean(),
	}),
	'livechatContacts.search': z.looseObject({
		contacts: z
			.array(
				z.looseObject({
					_id: z.string().nullish(),
					createdAt: z.string().nullish(),
					name: z.string().nullish(),
					emails: z
						.array(z.looseObject({ address: z.string().nullish() }))
						.nullish(),
					phones: z.array(map).nullish(),
					channels: z.array(channelRecord4).nullish(),
					customFields: z.json().nullish(),
					unknown: z.boolean().nullish(),
					_updatedAt: z.string().nullish(),
					conflictingFields: z.array(map).nullish(),
					lastChat: z
						.looseObject({
							_id: z.string().nullish(),
							ts: z.string().nullish(),
						})
						.nullish(),
					contactManager: z
						.looseObject({
							_id: z.string().nullish(),
							name: z.string().nullish(),
							username: z.string().nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
		count: z.number().nullish(),
		offset: z.number().nullish(),
		total: z.number().nullish(),
		success: z.boolean(),
	}),
	'livechatContacts.get': z.looseObject({
		contact: z
			.looseObject({
				_id: z.string().nullish(),
				createdAt: z.string().nullish(),
				name: z.string().nullish(),
				channels: z.array(channelRecord5).nullish(),
				customFields: z.json().nullish(),
				unknown: z.boolean().nullish(),
				_updatedAt: z.string().nullish(),
				lastChat: z
					.looseObject({ _id: z.string().nullish(), ts: z.string().nullish() })
					.nullish(),
				conflictingFields: z.array(map).nullish(),
				emails: z
					.array(z.looseObject({ address: z.string().nullish() }))
					.nullish(),
				contactManager: z.string().nullish(),
				phones: z.array(map).nullish(),
			})
			.nullish(),
		success: z.boolean(),
	}),
	'livechatContacts.listChannels': z.looseObject({
		channels: z.array(channelRecord5).nullish(),
		success: z.boolean(),
	}),
	'livechatContacts.listHistory': z.looseObject({ success: z.boolean() }),
	'livechatContacts.exists': z.looseObject({
		exists: z.boolean().nullish(),
		success: z.boolean(),
	}),
	'livechatContacts.create': z.looseObject({
		contactId: z.string().nullish(),
		success: z.boolean(),
	}),
	'livechatContacts.update': z.looseObject({
		contact: z
			.looseObject({
				_id: z.string().nullish(),
				createdAt: z.string().nullish(),
				name: z.string().nullish(),
				emails: z
					.array(z.looseObject({ address: z.string().nullish() }))
					.nullish(),
				phones: z
					.array(z.looseObject({ phoneNumber: z.string().nullish() }))
					.nullish(),
				channels: z.array(channelRecord4).nullish(),
				customFields: z.json().nullish(),
				unknown: z.boolean().nullish(),
				preRegistration: z.boolean().nullish(),
				_updatedAt: z.string().nullish(),
				conflictingFields: z.array(map).nullish(),
				lastChat: z
					.looseObject({ _id: z.string().nullish(), ts: z.string().nullish() })
					.nullish(),
				contactManager: z.string().nullish(),
			})
			.nullish(),
		success: z.boolean(),
	}),
	'livechatContacts.resolveConflicts': z.looseObject({
		result: z
			.looseObject({
				_id: z.string().nullish(),
				createdAt: z.string().nullish(),
				name: z.string().nullish(),
				channels: z.array(channelRecord5).nullish(),
				customFields: z.json().nullish(),
				unknown: z.boolean().nullish(),
				preRegistration: z.boolean().nullish(),
				_updatedAt: z.string().nullish(),
				lastChat: z
					.looseObject({ _id: z.string().nullish(), ts: z.string().nullish() })
					.nullish(),
				activity: z.array(z.string()).nullish(),
				emails: z
					.array(z.looseObject({ address: z.string().nullish() }))
					.nullish(),
				phones: z.array(map).nullish(),
				conflictingFields: z.array(map).nullish(),
			})
			.nullish(),
		success: z.boolean(),
	}),
	'livechatContacts.block': z.looseObject({ success: z.boolean() }),
	'livechatContacts.unblock': z.looseObject({ success: z.boolean() }),
	'livechatAgents.list': z.looseObject({
		users: z
			.array(
				z.looseObject({
					_id: z.string().nullish(),
					username: z.string().nullish(),
					status: z.string().nullish(),
					statusLivechat: z.string().nullish(),
					name: z.string().nullish(),
					emails: z
						.array(
							z.looseObject({
								address: z.string().nullish(),
								verified: z.boolean().nullish(),
							}),
						)
						.nullish(),
					livechat: z.json().nullish(),
					departments: z.array(z.string()).nullish(),
				}),
			)
			.nullish(),
	}),
	'livechatAgents.get': z.looseObject({
		user: z
			.looseObject({
				_id: z.string().nullish(),
				username: z.string().nullish(),
				name: z.string().nullish(),
				status: z.string().nullish(),
				statusLivechat: z.string().nullish(),
				emails: z
					.array(
						z.looseObject({
							address: z.string().nullish(),
							verified: z.union([z.boolean(), z.string()]).nullish(),
						}),
					)
					.nullish(),
				livechat: z
					.looseObject({ maxNumberSimultaneousChat: z.json().nullish() })
					.nullish(),
			})
			.nullish(),
		success: z.boolean(),
	}),
	'livechatAgents.add': z.looseObject({
		user: z
			.looseObject({
				_id: z.string().nullish(),
				username: z.string().nullish(),
			})
			.nullish(),
		success: z.boolean(),
	}),
	'livechatAgents.remove': z.looseObject({ success: z.boolean() }),
	'livechatAgents.update': z.looseObject({ success: z.boolean() }),
	'livechatAgents.toggleAvailability': z.looseObject({
		status: z.string().nullish(),
		success: z.boolean(),
	}),
	'livechatAgents.listDepartments': z.looseObject({
		departments: z.array(departmentRecord).nullish(),
		success: z.boolean(),
	}),
	'livechatManagers.list': z.looseObject({
		users: z
			.array(
				z.looseObject({
					_id: z.string().nullish(),
					username: z.string().nullish(),
					status: z.string().nullish(),
					statusLivechat: z.string().nullish(),
					name: z.string().nullish(),
					emails: z
						.array(
							z.looseObject({
								address: z.string().nullish(),
								verified: z.boolean().nullish(),
							}),
						)
						.nullish(),
					livechat: z.json().nullish(),
					departments: z.array(z.string()).nullish(),
				}),
			)
			.nullish(),
	}),
	'livechatManagers.get': z.looseObject({
		user: z
			.looseObject({
				_id: z.string().nullish(),
				username: z.string().nullish(),
				name: z.string().nullish(),
				status: z.string().nullish(),
				statusLivechat: z.string().nullish(),
				emails: z
					.array(
						z.looseObject({
							address: z.string().nullish(),
							verified: z.union([z.boolean(), z.string()]).nullish(),
						}),
					)
					.nullish(),
				livechat: z
					.looseObject({ maxNumberSimultaneousChat: z.json().nullish() })
					.nullish(),
			})
			.nullish(),
		success: z.boolean(),
	}),
	'livechatManagers.add': z.looseObject({
		user: z
			.looseObject({
				_id: z.string().nullish(),
				username: z.string().nullish(),
			})
			.nullish(),
		success: z.boolean(),
	}),
	'livechatManagers.remove': z.looseObject({ success: z.boolean() }),
	'livechatMonitors.list': z.looseObject({
		monitors: z
			.array(
				z.looseObject({
					_id: z.string().nullish(),
					username: z.string().nullish(),
					emails: z
						.array(
							z.looseObject({
								address: z.string().nullish(),
								verified: z.boolean().nullish(),
							}),
						)
						.nullish(),
					status: z.string().nullish(),
					name: z.string().nullish(),
					statusLivechat: z.string().nullish(),
				}),
			)
			.nullish(),
		count: z.number().nullish(),
		offset: z.number().nullish(),
		total: z.number().nullish(),
		success: z.boolean(),
	}),
	'livechatMonitors.get': z.looseObject({
		_id: z.string().nullish(),
		username: z.string().nullish(),
		emails: z
			.array(
				z.looseObject({
					address: z.string().nullish(),
					verified: z.boolean().nullish(),
				}),
			)
			.nullish(),
		status: z.string().nullish(),
		name: z.string().nullish(),
		statusLivechat: z.string().nullish(),
		livechat: z
			.looseObject({ maxNumberSimultaneousChat: z.json().nullish() })
			.nullish(),
		success: z.boolean(),
	}),
	'livechatMonitors.add': z.looseObject({
		_id: z.string().nullish(),
		username: z.string().nullish(),
		roles: z.array(z.string()).nullish(),
		success: z.boolean(),
	}),
	'livechatMonitors.remove': z.looseObject({ success: z.boolean() }),
	'livechatDepartments.list': z.looseObject({
		departments: z
			.array(
				z.looseObject({
					_id: z.string().nullish(),
					enabled: z.boolean().nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					showOnRegistration: z.boolean().nullish(),
					showOnOfflineForm: z.boolean().nullish(),
					requestTagBeforeClosingChat: z.boolean().nullish(),
					email: z.string().nullish(),
					chatClosingTags: z.array(z.string()).nullish(),
					offlineMessageChannelName: z.string().nullish(),
					abandonedRoomsCloseCustomMessage: z.string().nullish(),
					waitingQueueMessage: z.string().nullish(),
					departmentsAllowedToForward: z.array(z.string()).nullish(),
					fallbackForwardDepartment: z.string().nullish(),
					_updatedAt: z.string().nullish(),
					numAgents: z.number().nullish(),
					type: z.string().nullish(),
					businessHourId: z.string().nullish(),
				}),
			)
			.nullish(),
		count: z.number().nullish(),
		offset: z.number().nullish(),
		total: z.number().nullish(),
		success: z.boolean(),
	}),
	'livechatDepartments.get': z.looseObject({
		department: z
			.looseObject({
				_id: z.string().nullish(),
				enabled: z.boolean().nullish(),
				name: z.string().nullish(),
				description: z.string().nullish(),
				numAgents: z.number().nullish(),
				showOnRegistration: z.boolean().nullish(),
				_updatedAt: z.string().nullish(),
			})
			.nullish(),
		agents: z
			.array(
				z.looseObject({
					_id: z.string().nullish(),
					agentId: z.string().nullish(),
					departmentId: z.string().nullish(),
					username: z.string().nullish(),
					count: z.number().nullish(),
					order: z.number().nullish(),
					_updatedAt: z.string().nullish(),
				}),
			)
			.nullish(),
		success: z.boolean(),
	}),
	'livechatDepartments.getMany': z.looseObject({
		departments: z
			.array(
				z.looseObject({
					_id: z.string().nullish(),
					enabled: z.boolean().nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					showOnRegistration: z.boolean().nullish(),
					showOnOfflineForm: z.boolean().nullish(),
					requestTagBeforeClosingChat: z.boolean().nullish(),
					email: z.string().nullish(),
					chatClosingTags: z.array(z.string()).nullish(),
					offlineMessageChannelName: z.string().nullish(),
					abandonedRoomsCloseCustomMessage: z.string().nullish(),
					waitingQueueMessage: z.string().nullish(),
					departmentsAllowedToForward: z
						.union([z.array(z.string()), z.string()])
						.nullish(),
					_updatedAt: z.string().nullish(),
					numAgents: z.number().nullish(),
					ancestors: z.array(z.string()).nullish(),
					maxNumberSimultaneousChat: z.json().nullish(),
					type: z.string().nullish(),
					visitorInactivityTimeoutInSeconds: z.string().nullish(),
					parentId: z.string().nullish(),
				}),
			)
			.nullish(),
		success: z.boolean(),
	}),
	'livechatDepartments.listArchived': z.looseObject({
		departments: z
			.array(
				z.looseObject({
					_id: z.string().nullish(),
					enabled: z.boolean().nullish(),
					showOnRegistration: z.boolean().nullish(),
					name: z.string().nullish(),
					email: z.string().nullish(),
					showOnOfflineForm: z.boolean().nullish(),
					type: z.string().nullish(),
					_updatedAt: z.string().nullish(),
					abandonedRoomsCloseCustomMessage: z.string().nullish(),
					allowReceiveForwardOffline: z.boolean().nullish(),
					chatClosingTags: z.array(z.string()).nullish(),
					departmentsAllowedToForward: z.array(z.string()).nullish(),
					description: z.string().nullish(),
					fallbackForwardDepartment: z.string().nullish(),
					offlineMessageChannelName: z.string().nullish(),
					requestTagBeforeClosingChat: z.boolean().nullish(),
					waitingQueueMessage: z.string().nullish(),
					numAgents: z.number().nullish(),
					ancestors: z.array(z.string()).nullish(),
					parentId: z.string().nullish(),
					archived: z.boolean().nullish(),
				}),
			)
			.nullish(),
		count: z.number().nullish(),
		offset: z.number().nullish(),
		total: z.number().nullish(),
		success: z.boolean(),
	}),
	'livechatDepartments.listAgents': z.looseObject({
		agents: z.array(departmentRecord).nullish(),
		count: z.number().nullish(),
		offset: z.number().nullish(),
		total: z.number().nullish(),
		success: z.boolean(),
	}),
	'livechatDepartments.create': z.looseObject({
		department: z
			.looseObject({
				enabled: z.boolean().nullish(),
				name: z.string().nullish(),
				numAgents: z.number().nullish(),
				showOnRegistration: z.boolean().nullish(),
				_updatedAt: z.string().nullish(),
				_id: z.string().nullish(),
			})
			.nullish(),
		agents: z
			.array(
				z.looseObject({
					agentId: z.string().nullish(),
					count: z.number().nullish(),
					order: z.number().nullish(),
				}),
			)
			.nullish(),
		success: z.boolean(),
	}),
	'livechatDepartments.update': z.looseObject({
		department: z
			.looseObject({
				_id: z.string().nullish(),
				enabled: z.boolean().nullish(),
				name: z.string().nullish(),
				description: z.string().nullish(),
				numAgents: z.number().nullish(),
				showOnRegistration: z.boolean().nullish(),
				_updatedAt: z.string().nullish(),
			})
			.nullish(),
		agents: z
			.array(
				z.looseObject({
					_id: z.string().nullish(),
					agentId: z.string().nullish(),
					departmentId: z.string().nullish(),
					username: z.string().nullish(),
					count: z.number().nullish(),
					order: z.number().nullish(),
					_updatedAt: z.string().nullish(),
				}),
			)
			.nullish(),
		success: z.boolean(),
	}),
	'livechatDepartments.updateAgents': z.looseObject({ success: z.boolean() }),
	'livechatDepartments.archive': z.looseObject({ success: z.boolean() }),
	'livechatDepartments.unarchive': z.looseObject({ success: z.boolean() }),
	'livechatDepartments.remove': z.looseObject({ success: z.boolean() }),
	'livechatUnits.list': z.looseObject({
		units: z
			.array(
				z.looseObject({
					_id: z.string().nullish(),
					name: z.string().nullish(),
					visibility: z.string().nullish(),
					type: z.string().nullish(),
					numMonitors: z.number().nullish(),
					numDepartments: z.number().nullish(),
					_updatedAt: z.string().nullish(),
				}),
			)
			.nullish(),
		count: z.number().nullish(),
		offset: z.number().nullish(),
		total: z.number().nullish(),
		success: z.boolean(),
	}),
	'livechatUnits.get': z.looseObject({
		_id: z.string().nullish(),
		name: z.string().nullish(),
		visibility: z.string().nullish(),
		type: z.string().nullish(),
		numMonitors: z.number().nullish(),
		numDepartments: z.number().nullish(),
		_updatedAt: z.string().nullish(),
		success: z.boolean(),
	}),
	'livechatUnits.listMonitors': z.looseObject({
		monitors: z
			.array(
				z.looseObject({
					_id: z.string().nullish(),
					monitorId: z.string().nullish(),
					unitId: z.string().nullish(),
					_updatedAt: z.string().nullish(),
					username: z.string().nullish(),
				}),
			)
			.nullish(),
		success: z.boolean(),
	}),
	'livechatUnits.listDepartments': z.looseObject({
		departments: z
			.array(
				z.looseObject({
					_id: z.string().nullish(),
					enabled: z.boolean().nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					showOnRegistration: z.boolean().nullish(),
					showOnOfflineForm: z.boolean().nullish(),
					requestTagBeforeClosingChat: z.boolean().nullish(),
					email: z.string().nullish(),
					chatClosingTags: z.array(z.string()).nullish(),
					offlineMessageChannelName: z.string().nullish(),
					maxNumberSimultaneousChat: z.json().nullish(),
					visitorInactivityTimeoutInSeconds: z.string().nullish(),
					abandonedRoomsCloseCustomMessage: z.string().nullish(),
					waitingQueueMessage: z.string().nullish(),
					departmentsAllowedToForward: z
						.union([z.array(z.string()), z.string()])
						.nullish(),
					_updatedAt: z.string().nullish(),
					numAgents: z.number().nullish(),
					ancestors: z.array(z.string()).nullish(),
					parentId: z.string().nullish(),
					fallbackForwardDepartment: z.string().nullish(),
				}),
			)
			.nullish(),
		count: z.number().nullish(),
		offset: z.number().nullish(),
		total: z.number().nullish(),
		success: z.boolean(),
	}),
	'livechatUnits.create': z.looseObject({
		name: z.string().nullish(),
		visibility: z.string().nullish(),
		type: z.string().nullish(),
		numMonitors: z.number().nullish(),
		numDepartments: z.number().nullish(),
		_updatedAt: z.string().nullish(),
		_id: z.string().nullish(),
		success: z.boolean(),
	}),
	'livechatUnits.update': z.looseObject({
		name: z.string().nullish(),
		visibility: z.string().nullish(),
		type: z.string().nullish(),
		numMonitors: z.number().nullish(),
		numDepartments: z.number().nullish(),
		_updatedAt: z.string().nullish(),
		_id: z.string().nullish(),
		success: z.boolean(),
	}),
	'livechatUnits.remove': z.json(),
	'livechatTags.list': z.looseObject({
		tags: z
			.array(
				z.looseObject({
					_id: z.string().nullish(),
					name: z.string().nullish(),
					numDepartments: z.number().nullish(),
					departments: z.array(z.string()).nullish(),
					_updatedAt: z.string().nullish(),
					description: z.string().nullish(),
				}),
			)
			.nullish(),
		count: z.number().nullish(),
		offset: z.number().nullish(),
		total: z.number().nullish(),
		success: z.boolean(),
	}),
	'livechatTags.get': z.looseObject({
		_id: z.string().nullish(),
		name: z.string().nullish(),
		numDepartments: z.number().nullish(),
		departments: z.array(z.string()).nullish(),
		_updatedAt: z.string().nullish(),
		description: z.string().nullish(),
		success: z.boolean(),
	}),
	'livechatTags.save': z.looseObject({
		name: z.string().nullish(),
		description: z.string().nullish(),
		numDepartments: z.number().nullish(),
		departments: z.array(z.string()).nullish(),
		_id: z.string().nullish(),
		success: z.boolean(),
	}),
	'livechatTags.remove': z.looseObject({ success: z.boolean() }),
	'livechatPriorities.list': z.looseObject({
		priorities: z
			.array(
				z.looseObject({
					_id: z.string().nullish(),
					i18n: z.string().nullish(),
					sortItem: z.number().nullish(),
					dirty: z.boolean().nullish(),
				}),
			)
			.nullish(),
		count: z.number().nullish(),
		offset: z.number().nullish(),
		total: z.number().nullish(),
		success: z.boolean(),
	}),
	'livechatPriorities.get': z.looseObject({
		_id: z.string().nullish(),
		i18n: z.string().nullish(),
		sortItem: z.number().nullish(),
		dirty: z.boolean().nullish(),
		success: z.boolean(),
	}),
	'livechatPriorities.rename': z.looseObject({ success: z.boolean() }),
	'livechatPriorities.reset': z.looseObject({ success: z.boolean() }),
	'livechatSlas.list': z.looseObject({
		sla: z.array(slaRecord).nullish(),
		count: z.number().nullish(),
		offset: z.number().nullish(),
		total: z.number().nullish(),
		success: z.boolean(),
	}),
	'livechatSlas.get': z.looseObject({
		_id: z.string().nullish(),
		name: z.string().nullish(),
		description: z.string().nullish(),
		dueTimeInMinutes: z.number().nullish(),
		_updatedAt: z.string().nullish(),
		success: z.boolean(),
	}),
	'livechatSlas.create': z.looseObject({
		sla: z
			.looseObject({
				name: z.string().nullish(),
				description: z.string().nullish(),
				dueTimeInMinutes: z.number().nullish(),
				_id: z.string().nullish(),
			})
			.nullish(),
		success: z.boolean(),
	}),
	'livechatSlas.update': z.looseObject({
		sla: slaRecord.nullish(),
		success: z.boolean(),
	}),
	'livechatSlas.remove': z.looseObject({ success: z.boolean() }),
	'livechatCustomFields.list': z.looseObject({
		customFields: z.json().nullish(),
		count: z.number().nullish(),
		offset: z.number().nullish(),
		total: z.number().nullish(),
		success: z.boolean(),
	}),
	'livechatCustomFields.get': z.looseObject({
		customField: z
			.looseObject({
				_id: z.string().nullish(),
				label: z.string().nullish(),
				scope: z.string().nullish(),
				visibility: z.string().nullish(),
				regexp: z.string().nullish(),
				searchable: z.boolean().nullish(),
				type: z.string().nullish(),
				required: z.boolean().nullish(),
				defaultValue: z.string().nullish(),
				options: z.json().nullish(),
				public: z.boolean().nullish(),
				_updatedAt: z.string().nullish(),
				id: z.string().nullish(),
			})
			.nullish(),
		success: z.boolean(),
	}),
	'livechatCustomFields.save': z.looseObject({
		customField: z
			.looseObject({
				label: z.string().nullish(),
				scope: z.string().nullish(),
				visibility: z.string().nullish(),
				type: z.string().nullish(),
				searchable: z.boolean().nullish(),
				regexp: z.string().nullish(),
				required: z.boolean().nullish(),
				defaultValue: z.string().nullish(),
				options: z.json().nullish(),
				public: z.boolean().nullish(),
				_updatedAt: z.string().nullish(),
			})
			.nullish(),
		success: z.boolean(),
	}),
	'livechatCustomFields.remove': z.looseObject({ success: z.boolean() }),
	'cannedResponses.list': z.looseObject({
		cannedResponses: z
			.array(
				z.looseObject({
					_id: z.string().nullish(),
					shortcut: z.string().nullish(),
					text: z.string().nullish(),
					scope: z.string().nullish(),
					createdBy: z
						.looseObject({
							_id: z.string().nullish(),
							username: z.string().nullish(),
						})
						.nullish(),
					_createdAt: z.string().nullish(),
					_updatedAt: z.string().nullish(),
					tags: z.array(z.string()).nullish(),
				}),
			)
			.nullish(),
		count: z.number().nullish(),
		offset: z.number().nullish(),
		total: z.number().nullish(),
		success: z.boolean(),
	}),
	'cannedResponses.get': z.looseObject({
		cannedResponse: z
			.looseObject({
				_id: z.string().nullish(),
				shortcut: z.string().nullish(),
				text: z.string().nullish(),
				scope: z.string().nullish(),
				userId: z.string().nullish(),
				createdBy: z
					.looseObject({
						_id: z.string().nullish(),
						username: z.string().nullish(),
					})
					.nullish(),
				_createdAt: z.string().nullish(),
				_updatedAt: z.string().nullish(),
			})
			.nullish(),
		success: z.boolean(),
	}),
	'cannedResponses.save': z.looseObject({ success: z.boolean() }),
	'cannedResponses.remove': z.looseObject({ success: z.boolean() }),
	'livechatBusinessHours.list': z.looseObject({
		businessHours: z
			.array(
				z.looseObject({
					_id: z.string().nullish(),
					name: z.string().nullish(),
					active: z.boolean().nullish(),
					type: z.string().nullish(),
					ts: z.string().nullish(),
					workHours: z
						.array(
							z.looseObject({
								day: z.string().nullish(),
								start: startRecord.nullish(),
								finish: startRecord.nullish(),
								open: z.boolean().nullish(),
							}),
						)
						.nullish(),
					timezone: z
						.looseObject({
							name: z.string().nullish(),
							utc: z.string().nullish(),
						})
						.nullish(),
					_updatedAt: z.string().nullish(),
					departmentsToApplyBusinessHour: z.string().nullish(),
				}),
			)
			.nullish(),
		count: z.number().nullish(),
		offset: z.number().nullish(),
		total: z.number().nullish(),
		success: z.boolean(),
	}),
	'livechatBusinessHours.getDefault': z.looseObject({
		businessHour: z
			.looseObject({
				_id: z.string().nullish(),
				name: z.string().nullish(),
				active: z.boolean().nullish(),
				type: z.string().nullish(),
				ts: z.string().nullish(),
				workHours: z
					.array(
						z.looseObject({
							day: z.string().nullish(),
							start: startRecord.nullish(),
							finish: startRecord.nullish(),
							code: z.number().nullish(),
							open: z.boolean().nullish(),
						}),
					)
					.nullish(),
				timezone: z
					.looseObject({
						name: z.string().nullish(),
						utc: z.string().nullish(),
					})
					.nullish(),
				_updatedAt: z.string().nullish(),
			})
			.nullish(),
		success: z.boolean(),
	}),
	'livechatBusinessHours.save': z.json(),
	'livechatBusinessHours.remove': z.looseObject({ success: z.boolean() }),
	'livechatTriggers.list': z.looseObject({
		triggers: z.array(triggerRecord).nullish(),
		count: z.number().nullish(),
		offset: z.number().nullish(),
		total: z.number().nullish(),
		success: z.boolean(),
	}),
	'livechatTriggers.get': z.looseObject({
		trigger: triggerRecord.nullish(),
		success: z.boolean(),
	}),
	'livechatTriggers.save': z.looseObject({ success: z.boolean() }),
	'livechatTriggers.remove': z.looseObject({ success: z.boolean() }),
	'livechatSetup.getAppearance': z.looseObject({
		appearance: z
			.array(
				z.looseObject({
					_id: z.string().nullish(),
					type: z.string().nullish(),
					group: z.string().nullish(),
					public: z.boolean().nullish(),
					i18nLabel: z.json().nullish(),
					packageValue: z.json().nullish(),
					valueSource: z.string().nullish(),
					hidden: z.boolean().nullish(),
					blocked: z.boolean().nullish(),
					sorter: z.number().nullish(),
					i18nDescription: z.string().nullish(),
					autocomplete: z.boolean().nullish(),
					ts: z.string().nullish(),
					_updatedAt: z.string().nullish(),
					createdAt: z.string().nullish(),
					value: z.json().nullish(),
					secret: z.boolean().nullish(),
					section: z.string().nullish(),
					enterprise: z.boolean().nullish(),
					requiredOnWizard: z.boolean().nullish(),
					env: z.boolean().nullish(),
					enableQuery: z.string().nullish(),
					editor: z.string().nullish(),
					packageEditor: z.string().nullish(),
				}),
			)
			.nullish(),
		success: z.boolean(),
	}),
	'livechatSetup.setAppearance': z.looseObject({ success: z.boolean() }),
	'livechatSetup.sendWhatsappTemplate': z.looseObject({ success: z.boolean() }),
	'livechatAnalytics.getOverview': z.array(
		z.looseObject({ title: z.string().nullish(), value: z.json().nullish() }),
	),
	'livechatAnalytics.getAgentOverview': z.looseObject({
		head: z.array(z.looseObject({ name: z.string().nullish() })).nullish(),
		data: z
			.array(
				z.looseObject({
					name: z.string().nullish(),
					value: z.json().nullish(),
				}),
			)
			.nullish(),
		success: z.boolean(),
	}),
	'livechatAnalytics.getChart': z.looseObject({
		chartLabel: z.string().nullish(),
		dataLabels: z.array(z.string()).nullish(),
		dataPoints: z.array(z.number()).nullish(),
		success: z.boolean(),
	}),
	'livechatAnalytics.listAgentAverageServiceTime': z.looseObject({
		agents: z
			.array(
				z.looseObject({
					_id: z.string().nullish(),
					username: z.string().nullish(),
					averageServiceTimeInSeconds: z.number().nullish(),
				}),
			)
			.nullish(),
		count: z.number().nullish(),
		offset: z.number().nullish(),
		total: z.number().nullish(),
		success: z.boolean(),
	}),
	'livechatAnalytics.listAgentTotalServiceTime': z.looseObject({
		agents: z
			.array(
				z.looseObject({
					chats: z.number().nullish(),
					_id: z.string().nullish(),
					username: z.string().nullish(),
					serviceTimeDuration: z.number().nullish(),
				}),
			)
			.nullish(),
		count: z.number().nullish(),
		offset: z.number().nullish(),
		total: z.number().nullish(),
		success: z.boolean(),
	}),
	'livechatAnalytics.listAgentAvailability': z.looseObject({
		agents: z
			.array(
				z.looseObject({
					serviceHistory: z
						.array(
							z.looseObject({
								startedAt: z.string().nullish(),
								stoppedAt: z.string().nullish(),
							}),
						)
						.nullish(),
					availableTimeInSeconds: z.number().nullish(),
					username: z.string().nullish(),
				}),
			)
			.nullish(),
		count: z.number().nullish(),
		offset: z.number().nullish(),
		total: z.number().nullish(),
		success: z.boolean(),
	}),
	'livechatAnalytics.listDepartmentChats': z.looseObject({
		departments: z
			.array(
				z.looseObject({ rooms: z.json().nullish(), _id: z.string().nullish() }),
			)
			.nullish(),
		count: z.number().nullish(),
		offset: z.number().nullish(),
		total: z.number().nullish(),
		success: z.boolean(),
	}),
	'livechatAnalytics.listDepartmentAverageServiceTime': z.looseObject({
		departments: z
			.array(
				z.looseObject({
					_id: z.string().nullish(),
					averageServiceTimeInSeconds: z.number().nullish(),
				}),
			)
			.nullish(),
		count: z.number().nullish(),
		offset: z.number().nullish(),
		total: z.number().nullish(),
		success: z.boolean(),
	}),
	'livechatAnalytics.listDepartmentAverageDuration': z.looseObject({
		departments: z
			.array(
				z.looseObject({
					_id: z.string().nullish(),
					averageChatDurationTimeInSeconds: z.number().nullish(),
				}),
			)
			.nullish(),
		count: z.number().nullish(),
		offset: z.number().nullish(),
		total: z.number().nullish(),
		success: z.boolean(),
	}),
	'livechatAnalytics.listDepartmentTotalServiceTime': z.looseObject({
		departments: z
			.array(
				z.looseObject({
					_id: z.string().nullish(),
					chats: z.number().nullish(),
					serviceTimeDuration: z.number().nullish(),
				}),
			)
			.nullish(),
		count: z.number().nullish(),
		offset: z.number().nullish(),
		total: z.number().nullish(),
		success: z.boolean(),
	}),
	'livechatAnalytics.listDepartmentAverageWaitingTime': z.looseObject({
		departments: z
			.array(
				z.looseObject({
					_id: z.string().nullish(),
					averageWaitingTimeInSeconds: z.number().nullish(),
				}),
			)
			.nullish(),
		count: z.number().nullish(),
		offset: z.number().nullish(),
		total: z.number().nullish(),
		success: z.boolean(),
	}),
	'livechatAnalytics.listDepartmentTransferredChats': z.looseObject({
		departments: z
			.array(
				z.looseObject({
					numberOfTransferredRooms: z.number().nullish(),
					_id: z.string().nullish(),
				}),
			)
			.nullish(),
		count: z.number().nullish(),
		offset: z.number().nullish(),
		total: z.number().nullish(),
		success: z.boolean(),
	}),
	'livechatAnalytics.listDepartmentAbandonedChats': z.looseObject({
		departments: z
			.array(
				z.looseObject({
					abandonedRooms: z.number().nullish(),
					_id: z.string().nullish(),
				}),
			)
			.nullish(),
		count: z.number().nullish(),
		offset: z.number().nullish(),
		total: z.number().nullish(),
		success: z.boolean(),
	}),
	'livechatDashboard.getConversationTotals': z.looseObject({
		totalizers: z
			.array(
				z.looseObject({
					title: z.string().nullish(),
					value: z.json().nullish(),
				}),
			)
			.nullish(),
		success: z.boolean(),
	}),
	'livechatDashboard.getAgentTotals': z.looseObject({
		totalizers: z
			.array(
				z.looseObject({
					title: z.string().nullish(),
					value: z.json().nullish(),
				}),
			)
			.nullish(),
		success: z.boolean(),
	}),
	'livechatDashboard.getChatTotals': map,
	'livechatDashboard.getResponseTotals': z.looseObject({
		totalizers: z
			.array(
				z.looseObject({
					title: z.string().nullish(),
					value: z.json().nullish(),
				}),
			)
			.nullish(),
		success: z.boolean(),
	}),
	'livechatDashboard.getChatsByState': z.looseObject({
		open: z.number().nullish(),
		closed: z.number().nullish(),
		queued: z.number().nullish(),
		onhold: z.number().nullish(),
		success: z.boolean(),
	}),
	'livechatDashboard.getChatsPerAgent': z.looseObject({ success: z.boolean() }),
	'livechatDashboard.getChatsPerDepartment': z.looseObject({
		Test: z
			.looseObject({ open: z.json().nullish(), closed: z.number().nullish() })
			.nullish(),
		Sales: z
			.looseObject({ open: z.json().nullish(), closed: z.number().nullish() })
			.nullish(),
		Finance: z
			.looseObject({ open: z.json().nullish(), closed: z.number().nullish() })
			.nullish(),
		success: z.boolean(),
	}),
	'livechatDashboard.getAgentStates': z.looseObject({
		_id: z.string().nullish(),
		offline: z.number().nullish(),
		away: z.number().nullish(),
		busy: z.number().nullish(),
		available: z.number().nullish(),
		success: z.boolean(),
	}),
	'livechatDashboard.getTimings': z.looseObject({
		response: z
			.looseObject({ avg: z.number().nullish(), longest: z.number().nullish() })
			.nullish(),
		reaction: z
			.looseObject({ avg: z.number().nullish(), longest: z.number().nullish() })
			.nullish(),
		chatDuration: z
			.looseObject({ avg: z.number().nullish(), longest: z.number().nullish() })
			.nullish(),
		success: z.boolean(),
	}),
	'livechatReports.getByStatus': z.looseObject({
		total: z.number().nullish(),
		data: z
			.array(
				z.looseObject({
					label: z.string().nullish(),
					value: z.json().nullish(),
				}),
			)
			.nullish(),
		success: z.boolean(),
	}),
	'livechatReports.getByDepartment': z.looseObject({
		total: z.number().nullish(),
		data: z
			.array(
				z.looseObject({
					label: z.string().nullish(),
					value: z.json().nullish(),
				}),
			)
			.nullish(),
		unspecified: z.number().nullish(),
		success: z.boolean(),
	}),
	'livechatReports.getByTag': z.looseObject({
		total: z.number().nullish(),
		data: z
			.array(
				z.looseObject({
					label: z.string().nullish(),
					value: z.json().nullish(),
				}),
			)
			.nullish(),
		unspecified: z.number().nullish(),
		success: z.boolean(),
	}),
	'livechatReports.getByAgent': z.looseObject({
		total: z.number().nullish(),
		data: z
			.array(
				z.looseObject({
					label: z.string().nullish(),
					value: z.json().nullish(),
				}),
			)
			.nullish(),
		unspecified: z.number().nullish(),
		success: z.boolean(),
	}),
	'livechatReports.getBySource': z.looseObject({
		total: z.number().nullish(),
		data: z
			.array(
				z.looseObject({
					label: z.string().nullish(),
					value: z.json().nullish(),
				}),
			)
			.nullish(),
		success: z.boolean(),
	}),
};
