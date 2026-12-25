import { FileInputSchema } from 'corsair/http';
import { z } from 'zod';

// A day that the calendar does not have, such as 2027-02-30, is refused.
const when = z.string().refine((text) => {
	const day =
		/^(?<year>\d{4})-(?<month>\d\d)-(?<date>\d\d)/.exec(text)?.groups ??
		/^(?<month>\d\d)-(?<date>\d\d)-(?<year>\d{4})/.exec(text)?.groups;
	if (!day) return true;
	const { year, month, date } = day;
	const real = new Date(
		Date.UTC(Number(year), Number(month) - 1, Number(date)),
	);
	return (
		real.getUTCMonth() + 1 === Number(month) &&
		real.getUTCDate() === Number(date)
	);
}, 'This day does not exist');
// The vendor leaves the shape of these objects open: customers and integrations name the keys.
const map = z.record(z.string(), z.json());

const channelInstructionsRecord = z.looseObject({
	chat_widget: z
		.union([
			z.string(),
			z.looseObject({
				chat: z.string().nullish(),
				voice: z.string().nullish(),
			}),
		])
		.nullish(),
	help_page: z
		.union([
			z.string(),
			z.looseObject({
				chat: z.string().nullish(),
				voice: z.string().nullish(),
			}),
		])
		.nullish(),
	center_stage: z
		.union([
			z.string(),
			z.looseObject({
				chat: z.string().nullish(),
				voice: z.string().nullish(),
			}),
		])
		.nullish(),
	side_panel: z
		.union([
			z.string(),
			z.looseObject({
				chat: z.string().nullish(),
				voice: z.string().nullish(),
			}),
		])
		.nullish(),
	slack: z
		.union([
			z.string(),
			z.looseObject({
				chat: z.string().nullish(),
				voice: z.string().nullish(),
			}),
		])
		.nullish(),
	msteams: z
		.union([
			z.string(),
			z.looseObject({
				chat: z.string().nullish(),
				voice: z.string().nullish(),
			}),
		])
		.nullish(),
	whatsapp: z
		.union([
			z.string(),
			z.looseObject({
				chat: z.string().nullish(),
				voice: z.string().nullish(),
			}),
		])
		.nullish(),
	messenger: z
		.union([
			z.string(),
			z.looseObject({
				chat: z.string().nullish(),
				voice: z.string().nullish(),
			}),
		])
		.nullish(),
	instagram: z
		.union([
			z.string(),
			z.looseObject({
				chat: z.string().nullish(),
				voice: z.string().nullish(),
			}),
		])
		.nullish(),
	salesforce: z
		.union([
			z.string(),
			z.looseObject({
				chat: z.string().nullish(),
				voice: z.string().nullish(),
			}),
		])
		.nullish(),
	zendesk: z
		.union([
			z.string(),
			z.looseObject({
				chat: z.string().nullish(),
				voice: z.string().nullish(),
			}),
		])
		.nullish(),
	zendesk_messaging: z
		.union([
			z.string(),
			z.looseObject({
				chat: z.string().nullish(),
				voice: z.string().nullish(),
			}),
		])
		.nullish(),
	api: z
		.union([
			z.string(),
			z.looseObject({
				chat: z.string().nullish(),
				voice: z.string().nullish(),
			}),
		])
		.nullish(),
	email: z
		.union([
			z.string(),
			z.looseObject({
				chat: z.string().nullish(),
				voice: z.string().nullish(),
			}),
		])
		.nullish(),
	android_sdk: z
		.union([
			z.string(),
			z.looseObject({
				chat: z.string().nullish(),
				voice: z.string().nullish(),
			}),
		])
		.nullish(),
	ios_sdk: z
		.union([
			z.string(),
			z.looseObject({
				chat: z.string().nullish(),
				voice: z.string().nullish(),
			}),
		])
		.nullish(),
	phone: z
		.union([
			z.string(),
			z.looseObject({
				chat: z.string().nullish(),
				voice: z.string().nullish(),
			}),
		])
		.nullish(),
	sms: z
		.union([
			z.string(),
			z.looseObject({
				chat: z.string().nullish(),
				voice: z.string().nullish(),
			}),
		])
		.nullish(),
	search: z
		.union([
			z.string(),
			z.looseObject({
				chat: z.string().nullish(),
				voice: z.string().nullish(),
			}),
		])
		.nullish(),
});
const suggestedMessageRecord = z.looseObject({
	text: z.string().nullish(),
	type: z.string().nullish(),
	order: z.number().nullish(),
	icon: z.string().nullish(),
});
const suggestedMessageRecord2 = z.looseObject({
	name: z.string().nullish(),
	type: z.string().nullish(),
	order: z.number().nullish(),
	icon: z.string().nullish(),
	items: z
		.array(
			z.looseObject({
				text: z.string().nullish(),
				order: z.number().nullish(),
				icon: z.string().nullish(),
			}),
		)
		.nullish(),
});
const dailyLeadsCollectedRecord = z.looseObject({
	active: z.boolean().nullish(),
	emails: z.array(z.string()).nullish(),
});
const notificationsSettingsRecord = z.looseObject({
	dailyLeadsCollected: dailyLeadsCollectedRecord.nullish(),
	dailyConversations: dailyLeadsCollectedRecord.nullish(),
});
const agentIpRateLimitsRecord = z.looseObject({
	limit: z.number().nullish(),
	timeframe: z.number().nullish(),
	message: z.string().nullish(),
});
const agentSpamSettingsRecord = z.looseObject({
	enabled: z.boolean().nullish(),
	prompt: z.string().nullish(),
});
const voiceSettingsRecord = z.looseObject({
	voice: z
		.looseObject({
			voiceName: z.string().nullish(),
			speed: z.number().nullish(),
			stability: z.number().nullish(),
			similarity: z.number().nullish(),
			instructions: z.string().nullish(),
		})
		.nullish(),
	transcriber: z
		.looseObject({
			model: z.string().nullish(),
			language: z.string().nullish(),
			minSilenceDuration: z.number().nullish(),
			activationThreshold: z.number().nullish(),
		})
		.nullish(),
	recordings: z
		.looseObject({
			enabled: z.boolean().nullish(),
			retentionDays: z.number().nullish(),
		})
		.nullish(),
	maxConcurrentSessions: z.number().nullish(),
	maxCallDurationSeconds: z.number().nullish(),
	maxDailyCallsPerUser: z.number().nullish(),
	model: z.string().nullish(),
	temperature: z.number().nullish(),
	allowInterruptions: z.boolean().nullish(),
	allowTextInput: z.boolean().nullish(),
	endConversationAfterSilenceSeconds: z.number().nullish(),
	initialMessage: z.string().nullish(),
	errorMessage: z.string().nullish(),
	visualization: z
		.looseObject({
			style: z.string().nullish(),
			color: z.string().nullish(),
			contrast: z.number().nullish(),
			flow: z.number().nullish(),
			swirl: z.number().nullish(),
		})
		.nullish(),
	mode: z.string().nullish(),
	liveVoice: z.string().nullish(),
	liveInstructions: z.string().nullish(),
	liveSpeechEagerness: z.string().nullish(),
});
const tintedGrayscaleRecord = z.looseObject({
	enabled: z.boolean().nullish(),
	hue: z.number().nullish(),
	tint: z.number().nullish(),
	shade: z.number().nullish(),
});
const agentStylesRecord = z.looseObject({
	chat: z
		.looseObject({
			theme: z.string().nullish(),
			buttonColor: z.string().nullish(),
			headerColor: z.string().nullish(),
			userMessageColor: z.string().nullish(),
			tintedGrayscale: tintedGrayscaleRecord.nullish(),
			accentColorEnabled: z.boolean().nullish(),
			displayName: z.string().nullish(),
			autoOpenChatWindowAfter: z.number().nullish(),
			mobile: z
				.looseObject({
					initialMessages: z
						.looseObject({
							enabled: z.boolean().nullish(),
							value: z.array(z.string()).nullish(),
						})
						.nullish(),
					autoOpenChatWindowAfter: z
						.looseObject({
							enabled: z.boolean().nullish(),
							value: z.number().nullish(),
						})
						.nullish(),
					showAutoOpen: z.boolean().nullish(),
				})
				.nullish(),
			alignChatButton: z.string().nullish(),
			messagePlaceholder: z.string().nullish(),
			footer: z.string().nullish(),
			showFeedback: z.boolean().nullish(),
			showCopyButton: z.boolean().nullish(),
			dismissableNotice: z.string().nullish(),
			showDictation: z.boolean().nullish(),
			showAttachments: z.boolean().nullish(),
			showVoiceMode: z.boolean().nullish(),
		})
		.nullish(),
	centerStage: z
		.looseObject({
			enabled: z.boolean().nullish(),
			theme: z.string().nullish(),
			displayName: z.string().nullish(),
			welcomeMessage: z.string().nullish(),
			messagePlaceholder: z.string().nullish(),
			footer: z.string().nullish(),
			dismissableNotice: z.string().nullish(),
			suggestedMessages: z
				.array(z.union([suggestedMessageRecord, suggestedMessageRecord2]))
				.nullish(),
			showChatBubble: z.boolean().nullish(),
			showAttachments: z.boolean().nullish(),
			showDictation: z.boolean().nullish(),
			showVoiceMode: z.boolean().nullish(),
			showCopyButton: z.boolean().nullish(),
			showFeedback: z.boolean().nullish(),
			showDataSource: z.boolean().nullish(),
			headerColor: z.string().nullish(),
			userMessageColor: z.string().nullish(),
			tintedGrayscale: tintedGrayscaleRecord.nullish(),
			accentColorEnabled: z.boolean().nullish(),
			accentSyncWithIcon: z.boolean().nullish(),
			typography: z
				.looseObject({
					fontFamily: z.string().nullish(),
					fontSize: z.string().nullish(),
				})
				.nullish(),
			closeOnOutsideClick: z.boolean().nullish(),
		})
		.nullish(),
});
const paginationRecord = z.looseObject({
	cursor: z.string().nullish(),
	hasMore: z.boolean(),
	total: z.number().nullish(),
});
const suggestedMessageInput = z.strictObject({
	text: z.string().min(1),
	type: z.literal('single'),
	order: z.number(),
	icon: z.string().nullable().optional(),
});
const suggestedMessageInput2 = z.strictObject({
	name: z.string().min(1),
	type: z.literal('nested'),
	order: z.number(),
	icon: z.string().nullable().optional(),
	items: z.array(
		z.strictObject({
			text: z.string().min(1),
			order: z.number(),
			icon: z.string().nullable().optional(),
		}),
	),
});
const dailyLeadsCollectedInput = z.strictObject({
	active: z.boolean().describe('Whether this notification type is enabled'),
	emails: z.array(z.string()).describe('Recipient email addresses (max 10)'),
});
const partRecord = z.looseObject({
	type: z.string().nullish(),
	toolCallId: z.string().nullish(),
	toolName: z.string().nullish(),
	input: z.json().nullish(),
});
const partRecord2 = z.looseObject({
	type: z.string().nullish(),
	toolCallId: z.string().nullish(),
	toolName: z.string().nullish(),
	output: z.json().nullish(),
});
const metadataRecord = z.looseObject({
	userMessageId: z.string().nullish(),
	conversationId: z.string().nullish(),
	userId: z.string().nullish(),
	finishReason: z.string().nullish(),
	usage: z.looseObject({ credits: z.number().nullish() }).nullish(),
});
const conversationMessageRecord = z.looseObject({
	id: z.string().nullish(),
	role: z.string().nullish(),
	parts: z
		.array(
			z.union([
				z.looseObject({
					type: z.string().nullish(),
					text: z.string().nullish(),
				}),
				partRecord,
				partRecord2,
			]),
		)
		.nullish(),
	createdAt: z.number().nullish(),
	feedback: z.string().nullish(),
	metadata: z.looseObject({ score: z.number().nullish() }).nullish(),
});
const leadsPaginationMetaRecord = z.looseObject({
	cursor: z.string().nullish(),
	hasMore: z.boolean(),
});
const contactRecord = z.looseObject({
	id: z.string().nullish(),
	external_id: z.string().nullish(),
	name: z.string().nullish(),
	email: z.string().nullish(),
	phonenumber: z.string().nullish(),
	stripe_accounts: z
		.array(
			z.looseObject({
				label: z.string().nullish(),
				stripe_id: z.string().nullish(),
				stripe_email: z.string().nullish(),
			}),
		)
		.nullish(),
	custom_attributes: map.nullish(),
	created_at: z.number().nullish(),
	updated_at: z.number().nullish(),
});
const dataRecord = z.looseObject({
	name: z.string().nullish(),
	label: z.string().nullish(),
	type: z.string().nullish(),
	description: z.string().nullish(),
	archived: z.boolean().nullish(),
});
const metadataRecord2 = z.looseObject({
	type: z.string().nullish(),
	excludePaths: z.array(z.string()).nullish(),
	includeOnlyPaths: z.array(z.string()).nullish(),
	slowScraping: z.boolean().nullish(),
	crawlStatus: z.string().nullish(),
	children: z
		.looseObject({
			included: z.number().nullish(),
			excluded: z.number().nullish(),
			failed: z.number().nullish(),
		})
		.nullish(),
});
const sourceTypeCountRecord = z.looseObject({
	count: z.number().nullish(),
	size: z.number().nullish(),
});
const actionInputFieldRecord = z.looseObject({
	source: z.string().nullish(),
	name: z.string().nullish(),
	type: z.string().nullish(),
	description: z.string().nullish(),
	required: z.boolean().nullish(),
	array: z.boolean().nullish(),
	default: z.string().nullish(),
});
const actionFormFieldRecord = z.looseObject({
	source: z.string().nullish(),
	name: z.string().nullish(),
	type: z.string().nullish(),
	description: z.string().nullish(),
	required: z.boolean().nullish(),
});
const actionWidgetFieldRecord = z.looseObject({
	source: z.string().nullish(),
	name: z.string().nullish(),
	type: z.string().nullish(),
	description: z.string().nullish(),
	required: z.boolean().nullish(),
});
const channelRecord = z.looseObject({
	channel: z.string().nullish(),
	connected: z.boolean().nullish(),
	setup: z.boolean().nullish(),
	enabled: z.boolean().nullish(),
});
const stepInput = z.strictObject({
	kind: z.literal('instruction'),
	text: z
		.string()
		.min(1)
		.max(1000)
		.describe(
			'What the agent does, on one line. @ plus an action name in lowercase, with - written as _, mentions that action; {{variable}} inserts a variable.',
		),
});
const stepInput2 = z.strictObject({
	kind: z.literal('branch'),
	branches: z.array(
		z.strictObject({
			condition: z.string().min(1).max(500).describe('When this branch runs'),
			steps: z.array(stepInput),
		}),
	),
	otherwise: z
		.strictObject({ steps: z.array(stepInput) })
		.optional()
		.describe('Runs when no condition matches'),
});
const ticketCustomerRecord = z.looseObject({
	id: z.string().nullish(),
	name: z.string().nullish(),
	email: z.string().nullish(),
	phoneNumber: z.string().nullish(),
});
const doneByRecord = z.looseObject({
	id: z.string().nullish(),
	name: z.string().nullish(),
	email: z.string().nullish(),
	type: z.string().nullish(),
});
const messageRecord = z.looseObject({
	id: z.string().nullish(),
	type: z.string().nullish(),
	sender: z
		.looseObject({
			type: z.string().nullish(),
			id: z.string().nullish(),
			name: z.string().nullish(),
			email: z.string().nullish(),
		})
		.nullish(),
	content: z.string().nullish(),
	contentText: z.string().nullish(),
	attachments: z
		.array(
			z.looseObject({
				name: z.string().nullish(),
				url: z.string().nullish(),
				type: z.string().nullish(),
				size: z.number().nullish(),
			}),
		)
		.nullish(),
	createdAt: z.string().nullish(),
	sendError: z.string().nullish(),
	metadata: z
		.looseObject({
			eventType: z.string().nullish(),
			doneBy: doneByRecord.nullish(),
			triggerId: z.string().nullish(),
			triggerName: z.string().nullish(),
			runId: z.string().nullish(),
			statusFrom: z.string().nullish(),
			statusTo: z.string().nullish(),
			assignedTo: doneByRecord.nullish(),
			assignedFrom: doneByRecord.nullish(),
			fieldId: z.string().nullish(),
			fieldLabel: z.string().nullish(),
			valueFrom: z.string().nullish(),
			valueTo: z.string().nullish(),
			priorityFrom: z.string().nullish(),
			priorityTo: z.string().nullish(),
			teamFrom: z.string().nullish(),
			teamTo: z.string().nullish(),
			teamFromName: z.string().nullish(),
			teamToName: z.string().nullish(),
			tagId: z.string().nullish(),
			tagName: z.string().nullish(),
			emailTo: z.string().nullish(),
			emailSubject: z.string().nullish(),
			webhookId: z.string().nullish(),
			deliveryStatus: z.string().nullish(),
			statusCode: z.number().nullish(),
			slackChannels: z.array(z.string()).nullish(),
		})
		.nullish(),
});
const attendanceOperatorRecord = z.looseObject({
	id: z.string().nullish(),
	name: z.string().nullish(),
	email: z.string().nullish(),
});
const helpdeskRatingCountsRecord = z.looseObject({
	binary: z.record(z.string(), z.number().nullable()).nullish(),
	stars: z.record(z.string(), z.number().nullable()).nullish(),
	smileys: z.record(z.string(), z.number().nullable()).nullish(),
});

export const chatbaseEndpointInputSchemas = {
	'agents.list': z.strictObject({
		cursor: z
			.string()
			.optional()
			.describe(
				'pagination.cursor from the reply before. Keep the other fields the same.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Number of items per page (1 to 100, default 20)'),
	}),
	'agents.get': z.strictObject({
		agentId: z.string().min(1).describe('Agent ID, from agents.list'),
	}),
	'agents.create': z.strictObject({
		name: z.string().min(1).max(100).describe('Agent name'),
		url: z
			.string()
			.optional()
			.describe(
				'Homepage URL of the product. The agent is pre-configured to answer questions about this website.',
			),
		instructions: z
			.string()
			.max(30000)
			.optional()
			.describe(
				'System prompt / instructions for the agent (max 30,000 characters)',
			),
		model: z
			.string()
			.optional()
			.describe('AI model, such as claude-sonnet-5-6 or gpt-6.1-terra'),
		temp: z
			.number()
			.min(0)
			.max(1)
			.optional()
			.describe('Model temperature (0–1)'),
		brandFromUrl: z
			.boolean()
			.optional()
			.describe(
				"Brands the agent from url: the site's favicon becomes the avatar and its brand color colors user messages, the launcher and the neutral surfaces. Needs url.",
			),
	}),
	'agents.clone': z.strictObject({
		agentId: z.string().min(1).describe('Agent ID, from agents.list'),
	}),
	'agents.update': z.strictObject({
		agentId: z.string().min(1).describe('Agent ID, from agents.list'),
		name: z.string().min(1).max(100).optional().describe('Agent name'),
		instructions: z
			.string()
			.max(30000)
			.optional()
			.describe('System prompt (max 30,000 characters)'),
		channelInstructions: z
			.strictObject({
				chat_widget: z
					.union([
						z.string().max(30000),
						z.strictObject({
							chat: z.string().max(30000).optional(),
							voice: z.string().max(30000).optional(),
						}),
					])
					.optional(),
				help_page: z
					.union([
						z.string().max(30000),
						z.strictObject({
							chat: z.string().max(30000).optional(),
							voice: z.string().max(30000).optional(),
						}),
					])
					.optional(),
				center_stage: z
					.union([
						z.string().max(30000),
						z.strictObject({
							chat: z.string().max(30000).optional(),
							voice: z.string().max(30000).optional(),
						}),
					])
					.optional(),
				side_panel: z
					.union([
						z.string().max(30000),
						z.strictObject({
							chat: z.string().max(30000).optional(),
							voice: z.string().max(30000).optional(),
						}),
					])
					.optional(),
				slack: z
					.union([
						z.string().max(30000),
						z.strictObject({
							chat: z.string().max(30000).optional(),
							voice: z.string().max(30000).optional(),
						}),
					])
					.optional(),
				msteams: z
					.union([
						z.string().max(30000),
						z.strictObject({
							chat: z.string().max(30000).optional(),
							voice: z.string().max(30000).optional(),
						}),
					])
					.optional(),
				whatsapp: z
					.union([
						z.string().max(30000),
						z.strictObject({
							chat: z.string().max(30000).optional(),
							voice: z.string().max(30000).optional(),
						}),
					])
					.optional(),
				messenger: z
					.union([
						z.string().max(30000),
						z.strictObject({
							chat: z.string().max(30000).optional(),
							voice: z.string().max(30000).optional(),
						}),
					])
					.optional(),
				instagram: z
					.union([
						z.string().max(30000),
						z.strictObject({
							chat: z.string().max(30000).optional(),
							voice: z.string().max(30000).optional(),
						}),
					])
					.optional(),
				salesforce: z
					.union([
						z.string().max(30000),
						z.strictObject({
							chat: z.string().max(30000).optional(),
							voice: z.string().max(30000).optional(),
						}),
					])
					.optional(),
				zendesk: z
					.union([
						z.string().max(30000),
						z.strictObject({
							chat: z.string().max(30000).optional(),
							voice: z.string().max(30000).optional(),
						}),
					])
					.optional(),
				zendesk_messaging: z
					.union([
						z.string().max(30000),
						z.strictObject({
							chat: z.string().max(30000).optional(),
							voice: z.string().max(30000).optional(),
						}),
					])
					.optional(),
				api: z
					.union([
						z.string().max(30000),
						z.strictObject({
							chat: z.string().max(30000).optional(),
							voice: z.string().max(30000).optional(),
						}),
					])
					.optional(),
				email: z
					.union([
						z.string().max(30000),
						z.strictObject({
							chat: z.string().max(30000).optional(),
							voice: z.string().max(30000).optional(),
						}),
					])
					.optional(),
				android_sdk: z
					.union([
						z.string().max(30000),
						z.strictObject({
							chat: z.string().max(30000).optional(),
							voice: z.string().max(30000).optional(),
						}),
					])
					.optional(),
				ios_sdk: z
					.union([
						z.string().max(30000),
						z.strictObject({
							chat: z.string().max(30000).optional(),
							voice: z.string().max(30000).optional(),
						}),
					])
					.optional(),
				phone: z
					.union([
						z.string().max(30000),
						z.strictObject({
							chat: z.string().max(30000).optional(),
							voice: z.string().max(30000).optional(),
						}),
					])
					.optional(),
				sms: z
					.union([
						z.string().max(30000),
						z.strictObject({
							chat: z.string().max(30000).optional(),
							voice: z.string().max(30000).optional(),
						}),
					])
					.optional(),
				search: z
					.union([
						z.string().max(30000),
						z.strictObject({
							chat: z.string().max(30000).optional(),
							voice: z.string().max(30000).optional(),
						}),
					])
					.optional(),
			})
			.nullable()
			.optional()
			.describe(
				'Per-channel instruction overrides (max 30,000 characters each)',
			),
		model: z
			.string()
			.optional()
			.describe('AI model, such as claude-sonnet-5-6 or gpt-6.1-terra'),
		temp: z.number().min(0).max(1).optional().describe('Temperature (0–1)'),
		modelFallbackEnabled: z
			.boolean()
			.optional()
			.describe(
				"Whether a backup model replies when the agent's model provider is down",
			),
		visibility: z.enum(['public', 'private']).optional().describe('Visibility'),
		allowedDomains: z
			.array(z.string())
			.nullable()
			.optional()
			.describe('Allowed embed domains'),
		isDirectIframeAccessBlocked: z
			.boolean()
			.optional()
			.describe(
				"Block opening the agent's iframe link directly in a browser, so the agent only loads on the websites it's embedded on",
			),
		suggestedMessages: z
			.array(z.union([suggestedMessageInput, suggestedMessageInput2]))
			.nullable()
			.optional()
			.describe('Suggested messages'),
		initialMessages: z
			.array(z.string())
			.optional()
			.describe('Initial messages'),
		creditLimit: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe('Per-agent credit limit (null = no limit)'),
		conversationRetentionDays: z
			.number()
			.int()
			.min(30)
			.max(1095)
			.nullable()
			.optional()
			.describe(
				'Delete conversations this many days after their last message (null = keep them). Needs chatlogs:delete. Free plans and conversation-billed accounts can only send null.',
			),
		notificationsSettings: z
			.strictObject({
				dailyLeadsCollected: dailyLeadsCollectedInput
					.optional()
					.describe('Daily summary of new leads collected by this agent'),
				dailyConversations: dailyLeadsCollectedInput
					.optional()
					.describe('Daily summary of conversation volume for this agent'),
			})
			.nullable()
			.optional()
			.describe(
				'Email notification settings (null = disable all notifications)',
			),
		ipRateLimits: z
			.strictObject({
				limit: z
					.number()
					.int()
					.min(1)
					.max(200)
					.optional()
					.describe('Maximum messages per timeframe (1–200)'),
				timeframe: z
					.number()
					.int()
					.min(1)
					.max(86400)
					.optional()
					.describe('Timeframe in seconds for the rate limit (1–86400)'),
				message: z
					.string()
					.optional()
					.describe('Message shown when rate limit is exceeded'),
			})
			.nullable()
			.optional()
			.describe(
				'IP-based rate limit settings (partial update; null = reset to defaults)',
			),
		spamSettings: z
			.strictObject({
				enabled: z.boolean().describe('Whether spam detection is enabled'),
				prompt: z
					.string()
					.max(2000)
					.describe(
						'Custom prompt describing what counts as spam for this agent (max 2000 chars)',
					),
			})
			.nullable()
			.optional()
			.describe('Spam detection settings (null = disable spam detection)'),
		voiceSettings: z
			.strictObject({
				mode: z
					.enum(['live', 'classic'])
					.optional()
					.describe(
						'live: the agent listens and speaks with one realtime model, replying almost instantly. classic: a separate transcriber and voice, with more languages and custom voices. voice and transcriber apply to classic only.',
					),
				liveVoice: z
					.enum([
						'marin',
						'aabha',
						'bailin',
						'beacon',
						'bossa',
						'brise',
						'calandria',
						'cinder',
						'compas',
						'delta',
						'destello',
						'flitz',
						'gleam',
						'halo',
						'harema',
						'hornero',
						'juni',
						'lino',
						'luciernaga',
						'meridian',
						'nader',
						'nira',
						'noeul',
						'nuri',
						'orkun',
						'pearl',
						'quartz',
						'ripple',
						'sandeul',
						'senda',
						'shida',
						'sillage',
						'stone',
						'tanyang',
						'tempo',
						'vesper',
						'willow',
						'yaz',
						'yomna',
					])
					.optional()
					.describe('Voice used when mode is live.'),
				liveInstructions: z
					.string()
					.max(500)
					.optional()
					.describe(
						'How the voice sounds when mode is live: tone, pace, formality and emotion (max 500 chars). Write it in the language the agent speaks. An empty string clears it.',
					),
				liveSpeechEagerness: z
					.enum(['low', 'medium', 'high'])
					.optional()
					.describe(
						'How soon the agent replies after a caller pauses when mode is live. low gives callers time to finish, for example when they read out an order number. high replies sooner, for quick yes/no exchanges. medium is the default.',
					),
				voice: z
					.strictObject({
						voiceName: z.string().describe('Name of the voice for this agent.'),
						speed: z
							.number()
							.min(0.7)
							.max(1.2)
							.optional()
							.describe(
								'Speech rate multiplier (0.7–1.2). Only supported on select voices; ignored for others.',
							),
						stability: z
							.number()
							.min(0)
							.max(1)
							.optional()
							.describe(
								'Voice consistency (0–1). Higher values produce more consistent delivery. Only supported on select voices; ignored for others.',
							),
						similarity: z
							.number()
							.min(0)
							.max(1)
							.optional()
							.describe(
								'How closely the output matches the reference voice sample (0–1). Only supported on select voices; ignored for others.',
							),
						instructions: z
							.string()
							.max(500)
							.optional()
							.describe(
								'Natural-language delivery instructions for the voice (max 500 chars). Only supported on select voices; ignored for others.',
							),
					})
					.optional()
					.describe('Text-to-speech voice configuration'),
				transcriber: z
					.strictObject({
						model: z
							.enum([
								'elevenlabs/scribe_v2_realtime',
								'cartesia/ink-2',
								'cartesia/ink-whisper',
								'deepgram/nova-3',
								'deepgram/nova-2',
								'deepgram/flux-general-multi',
								'soniox/stt-rt-v6',
								'soniox/stt-rt-v5',
								'soniox/stt-rt-v4',
								'google/gemini-3.5-transcribe-live',
								'hamsa/hamsa-ar',
							])
							.describe('Speech-to-text model to use for this agent.'),
						language: z
							.string()
							.describe(
								'BCP-47 language code for speech recognition (e.g. "en", "fr", "ar"). Use "multi" for automatic detection. Valid codes depend on the selected model.',
							),
						minSilenceDuration: z
							.number()
							.min(0.1)
							.max(3)
							.describe(
								'Seconds of continuous silence that signals the user has finished speaking (0.1–3.0). Lower values make the agent respond faster but may cut off slow speakers.',
							),
						activationThreshold: z
							.number()
							.min(0)
							.max(1)
							.describe(
								'Voice activity detection sensitivity (0–1). Lower values detect quieter speech but may pick up background noise. Higher values require clearer speech to activate.',
							),
					})
					.optional()
					.describe('Speech-to-text (voice input) configuration'),
				recordings: z
					.strictObject({
						enabled: z
							.boolean()
							.describe('Whether voice calls are recorded and stored'),
						retentionDays: z
							.number()
							.int()
							.min(0)
							.describe(
								'How many days recordings are kept before automatic deletion. 0 disables storage even when enabled is true.',
							),
					})
					.optional()
					.describe('Call recording and retention settings'),
				maxConcurrentSessions: z
					.number()
					.int()
					.nullable()
					.optional()
					.describe(
						'Maximum simultaneous active voice calls for this agent. null = no limit.',
					),
				maxCallDurationSeconds: z
					.number()
					.int()
					.nullable()
					.optional()
					.describe(
						'Maximum length of a single call in seconds. The call ends automatically when reached. null = no limit.',
					),
				maxDailyCallsPerUser: z
					.number()
					.int()
					.nullable()
					.optional()
					.describe(
						'Maximum voice calls a single user can start per calendar day. null = no limit.',
					),
				model: z
					.string()
					.optional()
					.describe('AI model, such as claude-sonnet-5-6 or gpt-6.1-terra'),
				temperature: z
					.number()
					.min(0)
					.max(1)
					.optional()
					.describe(
						'Randomness of voice responses (0–1). 0 = deterministic and focused, 1 = more varied and creative.',
					),
				allowInterruptions: z
					.boolean()
					.optional()
					.describe(
						'When true the user can speak while the agent is talking and the agent will stop and listen. When false the agent finishes its turn before processing new speech.',
					),
				allowTextInput: z
					.boolean()
					.optional()
					.describe(
						'When true users can also type messages during a voice session instead of only speaking.',
					),
				endConversationAfterSilenceSeconds: z
					.number()
					.int()
					.min(10)
					.nullable()
					.optional()
					.describe(
						'Seconds of inactivity before the session ends automatically. Minimum 10 seconds. null = session never auto-ends.',
					),
				initialMessage: z
					.string()
					.max(500)
					.optional()
					.describe(
						'Message the agent speaks immediately when a voice session starts, before the user says anything. Leave empty to wait for the user to speak first (max 500 chars).',
					),
				errorMessage: z
					.string()
					.max(500)
					.optional()
					.describe(
						'Fallback message spoken to the user when the agent encounters an unrecoverable error during a call (max 500 chars).',
					),
				visualization: z
					.strictObject({
						style: z
							.enum(['basic', 'orb'])
							.optional()
							.describe(
								'basic shows a minimal ring that follows the widget theme. orb shows a fluid sphere tuned by the fields below.',
							),
						color: z
							.string()
							.optional()
							.describe('Orb base color as a 6-digit hex.'),
						contrast: z
							.number()
							.min(0.5)
							.max(3)
							.optional()
							.describe('Orb contrast (0.5–3).'),
						flow: z
							.number()
							.min(0)
							.max(3)
							.optional()
							.describe('Orb animation speed (0–3).'),
						swirl: z
							.number()
							.min(0)
							.max(3)
							.optional()
							.describe('Orb swirl strength (0–3).'),
					})
					.optional()
					.describe(
						'Voice visualization shown during voice conversations. Omitted fields keep their current values.',
					),
			})
			.nullable()
			.optional()
			.describe('Voice mode configuration (null = disable voice mode)'),
		blockedCountries: z
			.array(z.string().min(2).max(2))
			.nullable()
			.optional()
			.describe(
				'ISO 3166-1 alpha-2 country codes to block (null = remove all blocking)',
			),
	}),
	'agents.updateStyles': z.strictObject({
		agentId: z.string().min(1).describe('Agent ID, from agents.list'),
		styles: z
			.strictObject({
				chat: z
					.strictObject({
						theme: z
							.enum(['light', 'dark'])
							.optional()
							.describe('Widget color theme'),
						headerColor: z
							.string()
							.optional()
							.describe('Chat header background color (hex, e.g. #1A2B3C)'),
						userMessageColor: z
							.string()
							.optional()
							.describe('User message bubble background color (hex)'),
						buttonColor: z
							.union([z.string(), z.literal('transparent')])
							.optional()
							.describe(
								'Chat launcher button and primary accent color. Pass a hex code or "transparent"',
							),
						brandColor: z
							.string()
							.optional()
							.describe(
								"The brand's own #rrggbb color, as on its logo or website. Fills what isn't sent: userMessageColor becomes it darkened until white text on it is readable, buttonColor follows that color, and tintedGrayscale takes its hue.",
							),
						tintedGrayscale: z
							.strictObject({
								enabled: z.boolean(),
								hue: z.number().min(0).max(360),
								tint: z.number().min(0).max(9),
								shade: z.number().min(-4).max(4),
							})
							.optional()
							.describe(
								'Tints the neutral surfaces with one hue (0–360°): tint mixes it into lighter tones (0–9), shade into darker ones (-4–4)',
							),
						profilePictureUrl: z
							.string()
							.optional()
							.describe(
								"A PNG, JPEG, GIF or WebP image, such as the website's logo or favicon, to use as the avatar",
							),
						displayName: z
							.string()
							.max(100)
							.nullable()
							.optional()
							.describe(
								'Name displayed in the chat header. Defaults to the agent name (max 100 chars)',
							),
						autoOpenChatWindowAfter: z
							.number()
							.nullable()
							.optional()
							.describe(
								'Seconds after page load before the chat window opens automatically. null = disabled',
							),
						mobile: z
							.strictObject({
								initialMessages: z
									.strictObject({
										enabled: z.boolean(),
										value: z.array(z.string()),
									})
									.nullable()
									.optional(),
								autoOpenChatWindowAfter: z
									.strictObject({ enabled: z.boolean(), value: z.number() })
									.nullable()
									.optional(),
								showAutoOpen: z.boolean().nullable().optional(),
							})
							.optional()
							.describe(
								'Mobile-specific overrides for initial messages and auto-open timing',
							),
						alignChatButton: z
							.enum(['left', 'right'])
							.optional()
							.describe('Corner the launcher button is anchored to'),
						messagePlaceholder: z
							.string()
							.max(200)
							.nullable()
							.optional()
							.describe(
								'Placeholder text shown inside the message input field (max 200 chars)',
							),
						footer: z
							.string()
							.max(500)
							.nullable()
							.optional()
							.describe(
								'Small text shown below the input bar, e.g. branding or legal notice (max 500 chars)',
							),
						showFeedback: z
							.boolean()
							.optional()
							.describe(
								'Show thumbs-up / thumbs-down buttons on agent messages',
							),
						showCopyButton: z
							.boolean()
							.optional()
							.describe('Show a copy-to-clipboard button on agent messages'),
						dismissableNotice: z
							.string()
							.max(500)
							.nullable()
							.optional()
							.describe(
								'Text shown in a dismissable banner above the chat. Empty string = hidden (max 500 chars)',
							),
						showDictation: z
							.boolean()
							.optional()
							.describe('Show a microphone button for speech-to-text input'),
						showAttachments: z
							.boolean()
							.optional()
							.describe('Allow users to attach files to their messages'),
						showVoiceMode: z
							.boolean()
							.optional()
							.describe('Show the voice-conversation mode button in the chat'),
					})
					.optional()
					.describe('Chat widget styles'),
				centerStage: z
					.strictObject({
						enabled: z
							.boolean()
							.optional()
							.describe('Enable or disable the Center Stage widget entirely'),
						displayName: z
							.string()
							.max(100)
							.nullable()
							.optional()
							.describe(
								'Name shown in the widget header. Defaults to the agent name (max 100 chars)',
							),
						welcomeMessage: z
							.string()
							.max(500)
							.nullable()
							.optional()
							.describe(
								'Greeting text shown above the message input when the conversation is empty (max 500 chars)',
							),
						messagePlaceholder: z
							.string()
							.max(200)
							.nullable()
							.optional()
							.describe(
								'Placeholder text inside the message input field (max 200 chars)',
							),
						dismissableNotice: z
							.string()
							.max(500)
							.nullable()
							.optional()
							.describe(
								'Text shown in a dismissable banner inside the widget. Empty string = hidden (max 500 chars)',
							),
						footer: z
							.string()
							.max(500)
							.nullable()
							.optional()
							.describe(
								'Small text below the input bar, e.g. branding or legal notice (max 500 chars)',
							),
						suggestedMessages: z
							.array(z.union([suggestedMessageInput, suggestedMessageInput2]))
							.nullable()
							.optional()
							.describe(
								'Quick-reply buttons shown to the user at the start of the conversation',
							),
						showChatBubble: z
							.boolean()
							.optional()
							.describe('Wrap agent messages in a chat bubble style'),
						showAttachments: z
							.boolean()
							.optional()
							.describe('Allow users to attach files to their messages'),
						showDictation: z
							.boolean()
							.optional()
							.describe('Show a microphone button for speech-to-text input'),
						showVoiceMode: z
							.boolean()
							.optional()
							.describe('Show the voice-conversation mode button'),
						showCopyButton: z
							.boolean()
							.optional()
							.describe('Show a copy-to-clipboard button on agent messages'),
						showFeedback: z
							.boolean()
							.optional()
							.describe(
								'Show thumbs-up / thumbs-down feedback buttons on agent messages',
							),
						showDataSource: z
							.boolean()
							.optional()
							.describe('Show the source citation below agent messages'),
						theme: z
							.enum(['light', 'dark'])
							.optional()
							.describe('Widget color theme'),
						buttonColor: z
							.string()
							.optional()
							.describe('Primary accent / send-button color (hex)'),
						headerColor: z
							.string()
							.optional()
							.describe('Header bar background color (hex)'),
						userMessageColor: z
							.string()
							.optional()
							.describe('User message bubble background color (hex)'),
						tintedGrayscale: z
							.strictObject({
								enabled: z
									.boolean()
									.describe('Whether tinted grayscale is active'),
								hue: z
									.number()
									.min(0)
									.max(360)
									.describe('Base hue for the grayscale tint (0–360°)'),
								tint: z
									.number()
									.min(0)
									.max(10)
									.describe('Amount of hue mixed into lighter tones (0–10)'),
								shade: z
									.number()
									.min(0)
									.max(10)
									.describe('Amount of hue mixed into darker tones (0–10)'),
							})
							.optional()
							.describe(
								'Tinted grayscale palette. When enabled the widget uses shades of a single hue instead of neutral gray',
							),
						accentColor: z
							.strictObject({
								enabled: z
									.boolean()
									.describe('Whether the custom accent color is active'),
								color: z
									.string()
									.describe(
										'Accent color applied to interactive elements (hex)',
									),
							})
							.optional()
							.describe(
								'Custom accent color override for interactive elements',
							),
						customSurfaceColors: z
							.strictObject({
								enabled: z
									.boolean()
									.describe('Whether custom surface colors are active'),
								background: z
									.string()
									.describe('Widget background color (hex)'),
								foreground: z
									.string()
									.describe('Primary text color on the background (hex)'),
							})
							.optional()
							.describe('Override the widget background and foreground colors'),
						typography: z
							.strictObject({
								fontFamily: z
									.enum([
										'Inter',
										'System',
										'Arial',
										'Helvetica',
										'Georgia',
										'Geist',
									])
									.describe('Widget font family'),
								fontSize: z
									.enum(['12px', '14px', '16px', '18px', '20px'])
									.describe('Widget base font size'),
							})
							.optional()
							.describe('Widget font family and size'),
						width: z
							.enum(['small', 'medium', 'large'])
							.optional()
							.describe(
								'Widget width preset (small ≈ 360 px, medium ≈ 420 px, large ≈ 520 px)',
							),
						closeOnOutsideClick: z
							.boolean()
							.optional()
							.describe('Close the widget when the user clicks outside of it'),
						notificationIndicator: z
							.strictObject({
								enabled: z
									.boolean()
									.describe('Whether the notification badge is shown'),
								number: z
									.number()
									.int()
									.min(0)
									.max(99)
									.describe('Number displayed in the badge (0–99)'),
							})
							.optional()
							.describe(
								'Numeric badge on the launcher to draw attention before the user opens the widget',
							),
						notificationMessage: z
							.strictObject({
								enabled: z
									.boolean()
									.describe('Whether the notification message bubble is shown'),
								text: z
									.string()
									.max(200)
									.describe(
										'Message text displayed in the bubble (max 200 chars)',
									),
							})
							.optional()
							.describe(
								'Floating message bubble next to the launcher shown before the user opens the widget',
							),
					})
					.optional()
					.describe('Center stage widget styles'),
			})
			.describe('The styles to change, per surface'),
	}),
	'agents.setAutoRetrain': z.strictObject({
		agentId: z.string().min(1).describe('Agent ID, from agents.list'),
		enabled: z.boolean().describe('true = retrain every 7 days, false = never'),
	}),
	'agents.remove': z.strictObject({
		agentId: z.string().min(1).describe('Agent ID, from agents.list'),
	}),
	'agents.getAnalytics': z.strictObject({
		agentId: z.string().min(1).describe('Agent ID, from agents.list'),
		startDate: when
			.optional()
			.describe(
				'Range start (YYYY-MM-DD or ISO 8601). Defaults to 7 days before endDate.',
			),
		endDate: when
			.optional()
			.describe(
				'Range end (YYYY-MM-DD, inclusive, or ISO 8601). Defaults to now; a later end is capped to now.',
			),
		timeZone: z
			.string()
			.optional()
			.describe(
				'IANA time zone for conversationsByHour, e.g. America/New_York. Defaults to UTC.',
			),
	}),
	'agents.chat': z.strictObject({
		agentId: z.string().min(1).describe('Agent ID, from agents.list'),
		message: z
			.string()
			.min(1)
			.optional()
			.describe(
				'The user message to send to the agent. Omit to continue the conversation after submitting a tool result.',
			),
		conversationId: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Optional conversation ID to continue an existing conversation. If omitted, a new conversation will be started.',
			),
		userId: z
			.string()
			.min(1)
			.max(128)
			.optional()
			.describe(
				"Optional user ID to associate with a new conversation. Only applied when creating a new conversation (no conversationId). Once set, a conversation's userId is immutable — this field is ignored for existing conversations.",
			),
		session_id: z
			.string()
			.min(1)
			.max(128)
			.optional()
			.describe('Optional session ID.'),
		turn_id: z
			.string()
			.min(1)
			.max(128)
			.optional()
			.describe('Optional turn ID. Does not affect the reply.'),
		seller_id: z
			.string()
			.min(1)
			.max(128)
			.optional()
			.describe('Optional seller ID. Does not affect the reply.'),
		buyer_id: z
			.string()
			.min(1)
			.max(128)
			.optional()
			.describe('Optional buyer ID. Does not affect the reply.'),
		source_id: z
			.string()
			.min(1)
			.max(128)
			.optional()
			.describe(
				'Optional ID of where the message came from. Does not affect the reply.',
			),
		page_url: z
			.string()
			.max(2048)
			.optional()
			.describe(
				'Optional URL of the page the user is on. Does not affect the reply.',
			),
	}),
	'conversations.retry': z.strictObject({
		agentId: z.string().min(1).describe('Agent ID, from agents.list'),
		conversationId: z.string().min(1).describe('Conversation ID'),
		messageId: z
			.string()
			.min(1)
			.describe('The ID of the message to retry from'),
	}),
	'conversations.submitToolResult': z.strictObject({
		agentId: z.string().min(1).describe('Agent ID, from agents.list'),
		conversationId: z.string().min(1).describe('Conversation ID'),
		toolCallId: z
			.string()
			.min(1)
			.describe('The toolCallId from the tool-call part in the chat response'),
		output: z
			.json()
			.optional()
			.describe('The result of executing the tool action'),
	}),
	'conversations.list': z.strictObject({
		agentId: z.string().min(1).describe('Agent ID, from agents.list'),
		cursor: z
			.string()
			.optional()
			.describe(
				'pagination.cursor from the reply before. Keep the other fields the same.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Number of items per page (1 to 100, default 20)'),
		startDate: when
			.optional()
			.describe(
				'Only return conversations created at or after this point. Accepts a calendar date (YYYY-MM-DD, interpreted as the start of that day in UTC) or an ISO 8601 date-time.',
			),
		endDate: when
			.optional()
			.describe(
				'Only return conversations created at or before this point. Accepts a calendar date (YYYY-MM-DD, interpreted as the end of that day in UTC, so the day itself is included) or an ISO 8601 date-time.',
			),
	}),
	'conversations.search': z.strictObject({
		agentId: z.string().min(1).describe('Agent ID, from agents.list'),
		startDate: when
			.optional()
			.describe(
				'Created at or after this point (YYYY-MM-DD or ISO 8601). Must be inside the searchable window.',
			),
		endDate: when
			.optional()
			.describe(
				'Created at or before this point (YYYY-MM-DD, inclusive, or ISO 8601).',
			),
		query: z
			.string()
			.max(512)
			.optional()
			.describe('Free-text search over messages and titles.'),
		source: z
			.string()
			.optional()
			.describe('Comma-separated sources, e.g. API,WhatsApp.'),
		sentiment: z
			.string()
			.optional()
			.describe(
				'Comma-separated: positive, neutral, negative, or unspecified for none.',
			),
		topic: z
			.string()
			.optional()
			.describe('Comma-separated topic names, or unspecified for none.'),
		userId: z.string().min(1).optional().describe('Comma-separated user IDs.'),
		activityState: z
			.string()
			.optional()
			.describe('Comma-separated: ongoing, ended, taken_over, paused.'),
		feedback: z
			.string()
			.optional()
			.describe('Comma-separated message ratings: positive, negative.'),
		escalated: z
			.literal('true')
			.optional()
			.describe(
				'true: only conversations escalated to a human (ticket or live-chat handoff).',
			),
		actionType: z
			.string()
			.optional()
			.describe('Comma-separated action types that ran, e.g. collect-leads.'),
		tool: z
			.string()
			.optional()
			.describe('Comma-separated tool names that were called.'),
		toolOutcome: z
			.string()
			.optional()
			.describe(
				'Comma-separated tool result statuses, e.g. error. Scoped to tool when set.',
			),
		procedure: z
			.string()
			.optional()
			.describe('Comma-separated procedure names that ran.'),
		procedureOutcome: z
			.string()
			.optional()
			.describe(
				'Comma-separated procedure run statuses. Scoped to procedure when set.',
			),
		hasVoice: z
			.boolean()
			.optional()
			.describe('Whether a voice session took place.'),
		updatedAfter: when
			.optional()
			.describe('Last active at or after this point (YYYY-MM-DD or ISO 8601).'),
		updatedBefore: when
			.optional()
			.describe(
				'Last active at or before this point (YYYY-MM-DD, inclusive, or ISO 8601).',
			),
		cursor: z
			.string()
			.max(2048)
			.optional()
			.describe(
				'pagination.cursor from the reply before. Keep the other fields the same.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(25)
			.optional()
			.describe('Items per page (1 to 25, default 25)'),
	}),
	'conversations.export': z.strictObject({
		agentId: z.string().min(1).describe('Agent ID, from agents.list'),
		cursor: z
			.string()
			.optional()
			.describe(
				'pagination.cursor from the reply before. Keep the other fields the same.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(20)
			.optional()
			.describe('Number of items per page (1–20, default 20)'),
		startDate: when
			.optional()
			.describe(
				'Only return conversations created at or after this point. Accepts a calendar date (YYYY-MM-DD, interpreted as the start of that day in UTC) or an ISO 8601 date-time.',
			),
		endDate: when
			.optional()
			.describe(
				'Only return conversations created at or before this point. Accepts a calendar date (YYYY-MM-DD, interpreted as the end of that day in UTC, so the day itself is included) or an ISO 8601 date-time.',
			),
		conversationId: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Return only the conversation with this ID. Use this to fetch a single conversation from any source (widget, API, WhatsApp, etc.).',
			),
		include: z
			.enum(['summary', 'messages'])
			.optional()
			.describe(
				'Whether to include message bodies. summary omits them and skips reading them from the database — use it to triage a page cheaply, then re-request a specific conversation with conversationId. Defaults to messages.',
			),
		source: z
			.string()
			.optional()
			.describe(
				'Comma-separated conversation sources to include, e.g. API,WhatsApp. Omit for all sources.',
			),
	}),
	'conversations.get': z.strictObject({
		agentId: z.string().min(1).describe('Agent ID, from agents.list'),
		conversationId: z.string().min(1).describe('Conversation ID'),
	}),
	'conversations.listMessages': z.strictObject({
		agentId: z.string().min(1).describe('Agent ID, from agents.list'),
		conversationId: z.string().min(1).describe('Conversation ID'),
		cursor: z
			.string()
			.optional()
			.describe(
				'pagination.cursor from the reply before. Keep the other fields the same.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Number of items per page (1 to 100, default 20)'),
	}),
	'conversations.listForUser': z.strictObject({
		agentId: z.string().min(1).describe('Agent ID, from agents.list'),
		userId: z.string().min(1).max(128).describe('Your ID for the user'),
		cursor: z
			.string()
			.optional()
			.describe(
				'pagination.cursor from the reply before. Keep the other fields the same.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Number of items per page (1 to 100, default 20)'),
	}),
	'conversations.setStatus': z.strictObject({
		agentId: z.string().min(1).describe('Agent ID, from agents.list'),
		conversationId: z.string().min(1).describe('Conversation ID'),
		status: z
			.enum(['ongoing', 'paused', 'ended'])
			.describe('Target activity state for the conversation'),
	}),
	'conversations.setFeedback': z.strictObject({
		agentId: z.string().min(1).describe('Agent ID, from agents.list'),
		conversationId: z.string().min(1).describe('Conversation ID'),
		messageId: z.string().min(1).describe('Message ID'),
		feedback: z
			.enum(['positive', 'negative'])
			.nullable()
			.describe('Set feedback: "positive", "negative", or null to clear'),
	}),
	'conversations.remove': z.strictObject({
		agentId: z.string().min(1).describe('Agent ID, from agents.list'),
		conversationId: z.string().min(1).describe('Conversation ID'),
	}),
	'conversations.removeForUser': z.strictObject({
		agentId: z.string().min(1).describe('Agent ID, from agents.list'),
		userId: z.string().min(1).max(200).describe('Your ID for the user'),
	}),
	'leads.list': z.strictObject({
		agentId: z.string().min(1).describe('Agent ID, from agents.list'),
		cursor: z
			.string()
			.optional()
			.describe(
				'pagination.cursor from the reply before. Keep the other fields the same.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Number of items per page (1 to 100, default 20)'),
		startDate: when
			.optional()
			.describe('Created after this. YYYY-MM-DD (UTC) or ISO 8601.'),
		endDate: when
			.optional()
			.describe(
				'Created before this. YYYY-MM-DD (UTC, day included) or ISO 8601.',
			),
	}),
	'collectedData.list': z.strictObject({
		agentId: z.string().min(1).describe('Agent ID, from agents.list'),
		cursor: z
			.string()
			.optional()
			.describe(
				'pagination.cursor from the reply before. Keep the other fields the same.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Number of items per page (1 to 100, default 20)'),
		actionId: z
			.string()
			.min(1)
			.optional()
			.describe('Return only submissions collected by the Action with this ID'),
		startDate: when
			.optional()
			.describe('Created after this. YYYY-MM-DD (UTC) or ISO 8601.'),
		endDate: when
			.optional()
			.describe(
				'Created at or before this. YYYY-MM-DD (UTC, day included) or ISO 8601.',
			),
	}),
	'contacts.list': z.strictObject({
		agentId: z.string().min(1).describe('Agent ID, from agents.list'),
		per_page: z
			.number()
			.int()
			.min(10)
			.max(1000)
			.optional()
			.describe('Contacts per page'),
		page: z.number().int().min(1).optional().describe('Page number, from 1'),
	}),
	'contacts.get': z.strictObject({
		agentId: z.string().min(1).describe('Agent ID, from agents.list'),
		contactId: z.string().min(1).describe('Contact ID, from contacts.list'),
	}),
	'contacts.createMany': z.strictObject({
		agentId: z.string().min(1).describe('Agent ID, from agents.list'),
		users: z
			.array(
				z.strictObject({
					external_id: z
						.string()
						.min(1)
						.describe('External contact identifier'),
					name: z.string().optional().describe("Contact's name"),
					email: z.string().optional().describe("Contact's email address"),
					phonenumber: z.string().optional().describe("Contact's phone number"),
					custom_attributes: map
						.optional()
						.describe('Custom attributes for the contact'),
				}),
			)
			.describe('Array of contacts to create (1-1000)'),
	}),
	'contacts.update': z.strictObject({
		agentId: z.string().min(1).describe('Agent ID, from agents.list'),
		contactId: z.string().min(1).describe('Contact ID, from contacts.list'),
		data: z
			.strictObject({
				name: z.string().optional().describe("Contact's name"),
				email: z.string().optional().describe("Contact's email address"),
				phonenumber: z.string().optional().describe("Contact's phone number"),
				custom_attributes: map
					.optional()
					.describe('Custom attributes for the contact'),
			})
			.describe('The fields to change'),
	}),
	'contacts.setIdentity': z.strictObject({
		agentId: z.string().min(1).describe('Agent ID, from agents.list'),
		contactId: z.string().min(1).describe('Contact ID, from contacts.list'),
		data: z
			.strictObject({
				external_id: z
					.string()
					.min(1)
					.optional()
					.describe('External contact identifier'),
				stripe_accounts: z
					.array(
						z.strictObject({
							label: z
								.string()
								.describe('Label identifier for the Stripe account'),
							stripe_id: z.string().min(1).describe('Stripe customer ID'),
							stripe_email: z
								.string()
								.optional()
								.describe('Email address associated with the Stripe account'),
						}),
					)
					.optional()
					.describe('Array of Stripe accounts associated with this contact'),
			})
			.describe('The fields to change'),
	}),
	'contacts.remove': z.strictObject({
		agentId: z.string().min(1).describe('Agent ID, from agents.list'),
		contactId: z.string().min(1).describe('Contact ID, from contacts.list'),
	}),
	'contactAttributes.list': z.strictObject({
		agentId: z.string().min(1).describe('Agent ID, from agents.list'),
	}),
	'contactAttributes.create': z.strictObject({
		agentId: z.string().min(1).describe('Agent ID, from agents.list'),
		name: z
			.string()
			.describe(
				'Attribute name (must start with a letter and can only contain letters, numbers, underscores, and hyphens)',
			),
		label: z.string().optional().describe('Display label for the attribute'),
		type: z
			.enum(['text', 'number', 'boolean', 'date'])
			.describe('Attribute data type'),
		description: z.string().optional().describe('Description of the attribute'),
		archived: z
			.boolean()
			.optional()
			.describe('Whether the attribute is archived'),
	}),
	'contactAttributes.update': z.strictObject({
		agentId: z.string().min(1).describe('Agent ID, from agents.list'),
		name: z.string().describe('Name of the field'),
		label: z.string().optional().describe('Display label for the attribute'),
		description: z.string().optional().describe('Description of the attribute'),
		archived: z
			.boolean()
			.optional()
			.describe('Whether the attribute is archived'),
	}),
	'sources.list': z.strictObject({
		agentId: z.string().min(1).describe('Agent ID, from agents.list'),
		cursor: z
			.string()
			.optional()
			.describe(
				'pagination.cursor from the reply before. Keep the other fields the same.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Number of items per page (1 to 100, default 20)'),
		type: z
			.string()
			.optional()
			.describe(
				'Comma-separated source types to filter by. Allowed values: link, file, qna, notionPage, text',
			),
		name: z
			.string()
			.optional()
			.describe('Partial (case-insensitive) name match'),
		status: z
			.enum(['untrained', 'trained', 'toBeDeleted', 'updated', 'failed'])
			.optional()
			.describe('Only return sources with this training status'),
	}),
	'sources.getSummary': z.strictObject({
		agentId: z.string().min(1).describe('Agent ID, from agents.list'),
	}),
	'sources.get': z.strictObject({
		agentId: z.string().min(1).describe('Agent ID, from agents.list'),
		sourceId: z.string().min(1).describe('Source ID, from sources.list'),
	}),
	'sources.createText': z.strictObject({
		agentId: z.string().min(1).describe('Agent ID, from agents.list'),
		name: z.string().min(1).max(100).describe('Name to show for the source'),
		content: z.string().min(1).max(1048576).describe('The text'),
	}),
	'sources.createQuestions': z.strictObject({
		agentId: z.string().min(1).describe('Agent ID, from agents.list'),
		name: z.string().min(1).describe('Name to show for the source'),
		questions: z.array(z.string().min(1)).describe('Ways people ask it'),
		answer: z.string().min(1).describe('The answer'),
	}),
	'sources.createLink': z.strictObject({
		agentId: z.string().min(1).describe('Agent ID, from agents.list'),
		url: z.string().describe('Address of the page, site or sitemap'),
		linkType: z
			.enum(['individual', 'sitemap', 'crawl'])
			.describe(
				'individual for one page, sitemap for a sitemap file, crawl for a whole site',
			),
		excludePaths: z.array(z.string()).optional().describe('Paths to skip'),
		includeOnlyPaths: z
			.array(z.string())
			.optional()
			.describe('Read only these paths'),
		slowScraping: z
			.boolean()
			.optional()
			.describe('Read slowly, for sites that block fast readers'),
	}),
	'sources.createFile': z.strictObject({
		agentId: z.string().min(1).describe('Agent ID, from agents.list'),
		name: z.string().min(1).describe('Name to show for the source'),
		file: FileInputSchema,
	}),
	'sources.updateText': z.strictObject({
		agentId: z.string().min(1).describe('Agent ID, from agents.list'),
		sourceId: z.string().min(1).describe('Source ID, from sources.list'),
		name: z
			.string()
			.min(1)
			.max(100)
			.optional()
			.describe('Name to show for the source'),
		content: z.string().min(1).max(1048576).optional().describe('The text'),
	}),
	'sources.updateQuestions': z.strictObject({
		agentId: z.string().min(1).describe('Agent ID, from agents.list'),
		sourceId: z.string().min(1).describe('Source ID, from sources.list'),
		name: z.string().min(1).optional().describe('Name to show for the source'),
		questions: z
			.array(z.string().min(1))
			.optional()
			.describe('Ways people ask it'),
		answer: z.string().min(1).optional().describe('The answer'),
	}),
	'sources.updateLink': z.strictObject({
		agentId: z.string().min(1).describe('Agent ID, from agents.list'),
		sourceId: z.string().min(1).describe('Source ID, from sources.list'),
		excludePaths: z.array(z.string()).optional().describe('Paths to skip'),
		includeOnlyPaths: z
			.array(z.string())
			.optional()
			.describe('Read only these paths'),
		slowScraping: z
			.boolean()
			.optional()
			.describe('Read slowly, for sites that block fast readers'),
	}),
	'sources.updateFile': z.strictObject({
		agentId: z.string().min(1).describe('Agent ID, from agents.list'),
		sourceId: z.string().min(1).describe('Source ID, from sources.list'),
		name: z.string().min(1).optional().describe('New name'),
		file: FileInputSchema.optional(),
	}),
	'sources.remove': z.strictObject({
		agentId: z.string().min(1).describe('Agent ID, from agents.list'),
		sourceId: z.string().min(1).describe('Source ID, from sources.list'),
	}),
	'actions.list': z.strictObject({
		agentId: z.string().min(1).describe('Agent ID, from agents.list'),
		cursor: z
			.string()
			.optional()
			.describe(
				'pagination.cursor from the reply before. Keep the other fields the same.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Number of items per page (1 to 100, default 20)'),
	}),
	'actions.get': z.strictObject({
		agentId: z.string().min(1).describe('Agent ID, from agents.list'),
		actionId: z.string().min(1).describe('Action ID, from actions.list'),
	}),
	'actions.update': z.strictObject({
		agentId: z.string().min(1).describe('Agent ID, from agents.list'),
		actionId: z.string().min(1).describe('Action ID, from actions.list'),
		name: z
			.string()
			.optional()
			.describe(
				'New name: 3 to 64 letters, digits, _ or -, unique within the agent. Most types need a leading letter or _. Spaces become _. Sending the current name leaves it unchanged, including names those rules would reject.',
			),
		status: z
			.enum(['enabled', 'disabled'])
			.optional()
			.describe('Turns the action on or off'),
		whenToUse: z
			.string()
			.max(3000)
			.nullable()
			.optional()
			.describe(
				'Tells the agent when to call the action. Send null or "" to clear it. An enabled action that is not procedure-only must keep one.',
			),
		procedureOnly: z
			.boolean()
			.optional()
			.describe('When true, only procedures can call the action'),
		channels: z
			.array(
				z.strictObject({
					channel: z.enum([
						'chat_widget',
						'help_page',
						'center_stage',
						'side_panel',
						'slack',
						'msteams',
						'whatsapp',
						'messenger',
						'instagram',
						'salesforce',
						'zendesk',
						'zendesk_messaging',
						'api',
						'email',
						'android_sdk',
						'ios_sdk',
						'phone',
						'sms',
						'search',
					]),
					enabled: z.boolean(),
				}),
			)
			.optional()
			.describe(
				"Switches the action on or off per channel. Channels you leave out keep their setting. Only channels listed in the action's channels are accepted.",
			),
		fields: z
			.array(
				z.union([
					z.strictObject({
						source: z.literal('input'),
						name: z.string(),
						type: z.string(),
						description: z.string(),
						required: z.boolean(),
						array: z.boolean(),
						default: z.string().nullable().optional(),
					}),
					z.strictObject({
						source: z.literal('form'),
						name: z.string(),
						type: z.string(),
						description: z
							.string()
							.describe('The label shown on the collect-leads form'),
						required: z.boolean(),
					}),
					z.strictObject({
						source: z.literal('widget'),
						name: z.string(),
						type: z.string(),
						description: z.string(),
						required: z.boolean(),
					}),
				]),
			)
			.optional()
			.describe(
				'Replaces the input list, so send every field to keep. The GET list round-trips unchanged.',
			),
	}),
	'actions.remove': z.strictObject({
		agentId: z.string().min(1).describe('Agent ID, from agents.list'),
		actionId: z.string().min(1).describe('Action ID, from actions.list'),
	}),
	'procedures.list': z.strictObject({
		agentId: z.string().min(1).describe('Agent ID, from agents.list'),
		cursor: z
			.string()
			.optional()
			.describe(
				'pagination.cursor from the reply before. Keep the other fields the same.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Number of items per page (1 to 100, default 20)'),
	}),
	'procedures.get': z.strictObject({
		agentId: z.string().min(1).describe('Agent ID, from agents.list'),
		procedureId: z
			.string()
			.min(1)
			.describe('Procedure ID, from procedures.list'),
	}),
	'procedures.create': z.strictObject({
		agentId: z.string().min(1).describe('Agent ID, from agents.list'),
		name: z
			.string()
			.min(1)
			.max(100)
			.describe(
				'Name: 1 to 100 characters, no line breaks, unique within the agent',
			),
		trigger: z
			.string()
			.min(1)
			.max(500)
			.describe(
				'When the agent should start the procedure, up to 500 characters',
			),
		steps: z
			.array(z.union([stepInput, stepInput2]))
			.describe(
				"The steps in order. An instruction step is one line; in it @ plus an action name in lowercase, with - written as _, mentions that action (Order-Issue becomes @order_issue), and {{variable}} inserts one of the agent's variables.",
			),
	}),
	'procedures.update': z.strictObject({
		agentId: z.string().min(1).describe('Agent ID, from agents.list'),
		procedureId: z
			.string()
			.min(1)
			.describe('Procedure ID, from procedures.list'),
		name: z
			.string()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'New name: 1 to 100 characters, no line breaks, unique within the agent',
			),
		trigger: z
			.string()
			.min(1)
			.max(500)
			.optional()
			.describe(
				'When the agent should start the procedure, up to 500 characters',
			),
		steps: z
			.array(z.union([stepInput, stepInput2]))
			.optional()
			.describe(
				'Replaces all steps, so send the full list in order, including unchanged steps. An instruction step is one line;',
			),
		status: z
			.enum(['enabled', 'disabled'])
			.optional()
			.describe('Turns the procedure on or off'),
	}),
	'procedures.remove': z.strictObject({
		agentId: z.string().min(1).describe('Agent ID, from agents.list'),
		procedureId: z
			.string()
			.min(1)
			.describe('Procedure ID, from procedures.list'),
	}),
	'tickets.list': z.strictObject({
		agentId: z.string().min(1).describe('Agent ID, from agents.list'),
		cursor: z
			.string()
			.optional()
			.describe(
				'pagination.cursor from the reply before. Keep the other fields the same.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Number of items per page (1 to 100, default 20)'),
		status: z
			.string()
			.optional()
			.describe(
				'Comma-separated status categories (is-any-of). Categories: new, on_you, on_customer, on_hold, resolved, closed, cancelled.',
			),
		channel: z
			.string()
			.optional()
			.describe('Comma-separated channels (is-any-of).'),
		assigneeId: z
			.union([z.literal('none'), z.string().min(1)])
			.optional()
			.describe(
				'Filter by assigned agent user id. Pass none for unassigned tickets.',
			),
		teamId: z
			.union([z.literal('none'), z.string().min(1)])
			.optional()
			.describe('Filter by team id. Pass none for tickets with no team.'),
		priority: z
			.string()
			.optional()
			.describe(
				'Comma-separated priorities (is-any-of). Priorities: none, low, normal, high, urgent. Pass none for untriaged tickets.',
			),
		customerId: z
			.string()
			.min(1)
			.optional()
			.describe("Only this customer's tickets: customer.id on a ticket."),
		createdAfter: when
			.optional()
			.describe('Only tickets created at or after this ISO 8601 timestamp.'),
		createdBefore: when
			.optional()
			.describe('Only tickets created at or before this ISO 8601 timestamp.'),
		sortBy: z
			.enum(['createdAt', 'updatedAt', 'lastMessageAt'])
			.optional()
			.describe(
				'Sort field. updatedAt and lastMessageAt fall back to createdAt when unset. Sorting by a mutable field means a page window is not a snapshot. Pollers should use sortBy=updatedAt&order=asc with a high-water mark.',
			),
		order: z
			.enum(['asc', 'desc'])
			.optional()
			.describe(
				'Sort direction. Defaults to desc, newest first. A cursor is only valid for the sortBy/order it was issued with; changing either mid-walk is a 400.',
			),
		includeTotal: z
			.boolean()
			.optional()
			.describe(
				'When true, the response includes pagination.total (costs an extra count query).',
			),
		includeMessages: z
			.boolean()
			.optional()
			.describe(
				'When true, each ticket includes messages: its first 25 messages, oldest first, shaped like List ticket messages.',
			),
		messageTypes: z
			.string()
			.optional()
			.describe(
				'Message types for messages, as in List ticket messages. Ignored unless includeMessages=true.',
			),
	}),
	'tickets.search': z.strictObject({
		agentId: z.string().min(1).describe('Agent ID, from agents.list'),
		query: z
			.string()
			.min(1)
			.max(512)
			.describe('Free-text search terms, matched against ticket messages.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(50)
			.optional()
			.describe('Number of results to return (1 to 50, default 20)'),
	}),
	'tickets.get': z.strictObject({
		agentId: z.string().min(1).describe('Agent ID, from agents.list'),
		ticketNumber: z.number().int().describe('Ticket number'),
	}),
	'tickets.listMessages': z.strictObject({
		agentId: z.string().min(1).describe('Agent ID, from agents.list'),
		ticketNumber: z.number().int().describe('Ticket number'),
		cursor: z
			.string()
			.optional()
			.describe(
				'pagination.cursor from the reply before. Keep the other fields the same.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Number of items per page (1 to 100, default 20)'),
		types: z
			.string()
			.optional()
			.describe(
				'Comma-separated message types. Defaults to reply,note; system event messages are opt-in.',
			),
		order: z
			.enum(['asc', 'desc'])
			.optional()
			.describe(
				'Chronological direction. Defaults to asc, so a thread reads oldest-first. A cursor is only valid for the direction it was issued with.',
			),
	}),
	'tickets.create': z.strictObject({
		agentId: z.string().min(1).describe('Agent ID, from agents.list'),
		subject: z
			.string()
			.min(1)
			.max(500)
			.describe('Ticket subject (1-500 characters)'),
		description: z
			.string()
			.min(1)
			.max(10000)
			.describe(
				"The first message body (1-10,000 characters): the customer's reply, or an internal note when descriptionType is note.",
			),
		descriptionType: z
			.enum(['reply', 'note'])
			.optional()
			.describe(
				"reply (default): the description is the customer's first message. note: an internal note by the team member in descriptionAuthorId / descriptionAuthorEmail, never sent to the customer.",
			),
		descriptionAuthorId: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Platform user id of the team member who wrote the note. With descriptionType: note, provide exactly one of descriptionAuthorId / descriptionAuthorEmail.',
			),
		descriptionAuthorEmail: z
			.string()
			.optional()
			.describe(
				'Email of the team member who wrote the note (case-insensitive). With descriptionType: note, provide exactly one of descriptionAuthorId / descriptionAuthorEmail.',
			),
		customer: z.strictObject({
			email: z
				.string()
				.describe(
					'Resolves to an existing chatbot_users row for this agent, or creates one',
				),
			name: z
				.string()
				.max(255)
				.optional()
				.describe(
					'Used only when creating a new customer record; ignored if the email already resolves',
				),
		}),
		statusId: z
			.string()
			.min(1)
			.optional()
			.describe(
				'ID of an existing status for this agent. Provide at most one of statusId / statusCategory.',
			),
		statusCategory: z
			.enum([
				'new',
				'on_you',
				'on_customer',
				'on_hold',
				'closed',
				'cancelled',
				'resolved',
			])
			.optional()
			.describe(
				'Status category; resolves to that category\'s default status. Provide at most one of statusId / statusCategory. Defaults to the "new" category default when neither is provided.',
			),
		assigneeId: z
			.string()
			.min(1)
			.nullable()
			.optional()
			.describe(
				'Platform user id of the agent to assign. Provide at most one of assigneeId / assigneeEmail. null creates the ticket unassigned, with no auto-assignment.',
			),
		assigneeEmail: z
			.string()
			.optional()
			.describe(
				'Email of the agent to assign (case-insensitive). Provide at most one of assigneeId / assigneeEmail.',
			),
		teamId: z
			.string()
			.min(1)
			.optional()
			.describe(
				"ID of a team for this agent. Without an assignee field, an agent in this team is picked by the team's assignment strategy and routing rules are skipped. With assigneeId/assigneeEmail, null included, the team is written as given.",
			),
		priority: z
			.enum(['none', 'low', 'normal', 'high', 'urgent'])
			.optional()
			.describe('Ticket priority. Defaults to none (untriaged) when omitted.'),
		tags: z
			.array(z.string())
			.optional()
			.describe('Names of existing tags to add to the ticket.'),
		customFields: map
			.optional()
			.describe(
				'Values keyed by field id or name. A select takes an option id or name; a list field, an array.',
			),
	}),
	'tickets.reply': z.strictObject({
		agentId: z.string().min(1).describe('Agent ID, from agents.list'),
		ticketNumber: z.number().int().describe('Ticket number'),
		content: z
			.string()
			.max(10000)
			.describe(
				'Text, with Markdown. It may be empty when there are attachments.',
			),
		attachments: z
			.array(FileInputSchema)
			.max(5)
			.optional()
			.describe('Up to 5 files of 3 MB each, about 4 MB together'),
		authorId: z
			.string()
			.optional()
			.describe(
				'ID of the team member it comes from. Give this or authorEmail.',
			),
		authorEmail: z
			.string()
			.optional()
			.describe(
				'Email address of the team member it comes from. Give this or authorId.',
			),
	}),
	'tickets.addNote': z.strictObject({
		agentId: z.string().min(1).describe('Agent ID, from agents.list'),
		ticketNumber: z.number().int().describe('Ticket number'),
		content: z
			.string()
			.max(10000)
			.describe(
				'Text, with Markdown. It may be empty when there are attachments.',
			),
		attachments: z
			.array(FileInputSchema)
			.max(5)
			.optional()
			.describe('Up to 5 files of 3 MB each, about 4 MB together'),
		authorId: z
			.string()
			.optional()
			.describe(
				'ID of the team member it comes from. Give this or authorEmail.',
			),
		authorEmail: z
			.string()
			.optional()
			.describe(
				'Email address of the team member it comes from. Give this or authorId.',
			),
	}),
	'tickets.update': z.strictObject({
		agentId: z.string().min(1).describe('Agent ID, from agents.list'),
		ticketNumber: z.number().int().describe('Ticket number'),
		assigneeId: z
			.string()
			.min(1)
			.nullable()
			.optional()
			.describe(
				'Platform user id of the agent to assign. Provide at most one of assigneeId / assigneeEmail. Pass null to unassign the ticket.',
			),
		assigneeEmail: z
			.string()
			.optional()
			.describe(
				'Email of the agent to assign (case-insensitive). Provide at most one of assigneeId / assigneeEmail. Does not accept null; unassign via assigneeId: null.',
			),
		teamId: z
			.string()
			.min(1)
			.nullable()
			.optional()
			.describe(
				'ID of an existing team for this agent. Pass null to clear the team.',
			),
		priority: z
			.enum(['none', 'low', 'normal', 'high', 'urgent'])
			.optional()
			.describe('New ticket priority. Pass none to clear it.'),
		addTags: z.array(z.string()).optional().describe('Tag names to add.'),
		removeTags: z.array(z.string()).optional().describe('Tag names to remove.'),
		customFields: map
			.optional()
			.describe(
				'Values keyed by field id or name, as on create. null clears a field.',
			),
		agentEmail: z
			.string()
			.optional()
			.describe(
				'Attribute the change to the account member with this email (case-insensitive). If omitted or not a member, it is recorded as a system change. Not a change by itself.',
			),
	}),
	'tickets.setStatus': z.strictObject({
		agentId: z.string().min(1).describe('Agent ID, from agents.list'),
		ticketNumber: z.number().int().describe('Ticket number'),
		statusId: z
			.string()
			.min(1)
			.optional()
			.describe(
				'ID of an existing status for this agent. Provide at most one of statusId / statusCategory.',
			),
		statusCategory: z
			.enum([
				'new',
				'on_you',
				'on_customer',
				'on_hold',
				'closed',
				'cancelled',
				'resolved',
			])
			.optional()
			.describe(
				"Status category; resolves to that category's default status. Provide at most one of statusId / statusCategory.",
			),
		agentEmail: z
			.string()
			.optional()
			.describe(
				'Attribute the change to the account member with this email (case-insensitive). If omitted or not a member, it is recorded as a system change. Not a change by itself.',
			),
	}),
	'tickets.merge': z.strictObject({
		agentId: z.string().min(1).describe('Agent ID, from agents.list'),
		ticketNumber: z.number().int().describe('Ticket number'),
		targetTicketNumber: z
			.number()
			.int()
			.describe(
				'The ticket to merge into. It must be open and belong to the same customer.',
			),
		agentEmail: z
			.string()
			.optional()
			.describe(
				'Attribute the merge to the account member with this email. If omitted or not a member, it is recorded as a system change.',
			),
	}),
	'helpdesk.listStatuses': z.strictObject({
		agentId: z.string().min(1).describe('Agent ID, from agents.list'),
	}),
	'helpdesk.listFields': z.strictObject({
		agentId: z.string().min(1).describe('Agent ID, from agents.list'),
	}),
	'helpdesk.listTeams': z.strictObject({
		agentId: z.string().min(1).describe('Agent ID, from agents.list'),
	}),
	'helpdesk.listAttendance': z.strictObject({
		agentId: z.string().min(1).describe('Agent ID, from agents.list'),
		cursor: z
			.string()
			.optional()
			.describe(
				'pagination.cursor from the reply before. Keep the other fields the same.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Number of items per page (1 to 1000, default 100)'),
		startDate: when.describe(
			'First day to return (YYYY-MM-DD), as a calendar day in timezone. At most 396 days ago.',
		),
		endDate: when.describe(
			'Last day to return (YYYY-MM-DD), inclusive. Not after today in timezone, and at most 31 days from startDate counting both.',
		),
		timezone: z
			.string()
			.describe(
				'IANA time zone that decides where each day starts and ends, the same as the time zone picker on the dashboard.',
			),
	}),
	'helpdesk.listActivity': z.strictObject({
		agentId: z.string().min(1).describe('Agent ID, from agents.list'),
		cursor: z
			.string()
			.optional()
			.describe(
				'pagination.cursor from the reply before. Keep the other fields the same.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('Number of items per page (1 to 1000, default 100)'),
		startDate: when.describe(
			'First day to return (YYYY-MM-DD), as a calendar day in timezone. At most 396 days ago.',
		),
		endDate: when.describe(
			'Last day to return (YYYY-MM-DD), inclusive. Not after today in timezone, and at most 31 days from startDate counting both.',
		),
		timezone: z
			.string()
			.describe(
				'IANA time zone that decides where each day starts and ends, the same as the time zone picker on the dashboard.',
			),
	}),
	'whatsapp.listTemplates': z.strictObject({
		agentId: z.string().min(1).describe('Agent ID, from agents.list'),
	}),
	'whatsapp.sendTemplate': z.strictObject({
		agentId: z.string().min(1).describe('Agent ID, from agents.list'),
		to: z
			.string()
			.min(1)
			.describe(
				'Recipient phone number in international format (digits with country code, + and separators are tolerated).',
			),
		from: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Which of the agent’s connected WhatsApp business numbers to send from, in international format. Formatting is ignored when matching, so +1 415-555-2671 and 14155552671 are equivalent.',
			),
		template: z.strictObject({
			name: z.string().min(1).describe('Name of the approved template'),
			language: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Template language code (e.g. en_US). Optional when the template exists in a single language.',
				),
			variables: z
				.record(z.string(), z.record(z.string(), z.string()))
				.optional()
				.describe(
					'Values for the template variables, grouped by component (header, body) — the same grouping WhatsApp uses when it sends. Each component numbers its own placeholders from {{1}}, so a text header and the body can each declare a {{1}};',
				),
		}),
	}),
	'missions.sendEvent': z.strictObject({
		agentId: z.string().min(1).describe('Agent ID, from agents.list'),
		type: z
			.string()
			.describe(
				'Event name. A custom. prefix is optional: trial_started and custom.trial_started are the same event.',
			),
		properties: map
			.optional()
			.describe('Fields of the event, at most 8 KB as JSON.'),
		subject: z
			.strictObject({
				run_id: z.string().min(1).optional(),
				external_id: z.string().min(1).max(255).optional(),
				email: z.string().optional(),
				phone: z.string().max(32).optional(),
			})
			.describe(
				'Who the event is about, exactly one of: a person by external_id, email or phone (the contact is created when new), or a mission run by run_id.',
			),
		effect: z
			.enum(['wake', 'context', 'end_run'])
			.optional()
			.describe(
				'Required for a run subject, not allowed otherwise: wake the run, add to its context, or end it as succeeded.',
			),
		details: z
			.string()
			.max(500)
			.optional()
			.describe('A short note for a run subject.'),
		idempotency_key: z
			.string()
			.min(1)
			.max(200)
			.optional()
			.describe('Sending the same key again does nothing.'),
	}),
	'analytics.listConversations': z.strictObject({
		cursor: z
			.string()
			.optional()
			.describe(
				'pagination.cursor from the reply before. Keep the other fields the same.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Number of rows per page (1 to 100, default 100). Each page covers one agent and a window of days, so a page can hold fewer rows, or none, while hasMore is true.',
			),
		startDate: when.describe('First day to return (YYYY-MM-DD).'),
		endDate: when.describe(
			'Last day to return (YYYY-MM-DD), inclusive. Not after today, and at most 366 days from startDate counting both.',
		),
		agentId: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Comma-separated agent IDs to return. Omit it to return every agent in the workspace, one agent after another.',
			),
		timeZone: z
			.string()
			.optional()
			.describe(
				'IANA time zone that decides where each day starts and ends, e.g. America/New_York. Defaults to UTC.',
			),
	}),
	'analytics.listBreakdowns': z.strictObject({
		cursor: z
			.string()
			.optional()
			.describe(
				'pagination.cursor from the reply before. Keep the other fields the same.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Number of rows per page (1 to 100, default 100). Each page covers one agent and a window of days, so a page can hold fewer rows, or none, while hasMore is true.',
			),
		startDate: when.describe('First day to return (YYYY-MM-DD).'),
		endDate: when.describe(
			'Last day to return (YYYY-MM-DD), inclusive. Not after today, and at most 366 days from startDate counting both.',
		),
		agentId: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Comma-separated agent IDs to return. Omit it to return every agent in the workspace, one agent after another.',
			),
		timeZone: z
			.string()
			.optional()
			.describe(
				'IANA time zone that decides where each day starts and ends, e.g. America/New_York. Defaults to UTC.',
			),
	}),
	'analytics.listTopics': z.strictObject({
		cursor: z
			.string()
			.optional()
			.describe(
				'pagination.cursor from the reply before. Keep the other fields the same.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Number of rows per page (1 to 100, default 100). Each page covers one agent and a window of days, so a page can hold fewer rows, or none, while hasMore is true.',
			),
		startDate: when.describe('First day to return (YYYY-MM-DD).'),
		endDate: when.describe(
			'Last day to return (YYYY-MM-DD), inclusive. Not after today, and at most 366 days from startDate counting both.',
		),
		agentId: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Comma-separated agent IDs to return. Omit it to return every agent in the workspace, one agent after another.',
			),
	}),
	'analytics.listActiveUsers': z.strictObject({
		cursor: z
			.string()
			.optional()
			.describe(
				'pagination.cursor from the reply before. Keep the other fields the same.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Number of rows per page (1 to 100, default 100). Each page covers one agent and a window of days, so a page can hold fewer rows, or none, while hasMore is true.',
			),
		startDate: when.describe('First day to return (YYYY-MM-DD).'),
		endDate: when.describe(
			'Last day to return (YYYY-MM-DD), inclusive. Not after today, and at most 366 days from startDate counting both.',
		),
		agentId: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Comma-separated agent IDs to return. Omit it to return every agent in the workspace, one agent after another.',
			),
	}),
	'analytics.listWidgets': z.strictObject({
		cursor: z
			.string()
			.optional()
			.describe(
				'pagination.cursor from the reply before. Keep the other fields the same.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Number of rows per page (1 to 100, default 100). Each page covers one agent and a window of days, so a page can hold fewer rows, or none, while hasMore is true.',
			),
		startDate: when.describe('First day to return (YYYY-MM-DD).'),
		endDate: when.describe(
			'Last day to return (YYYY-MM-DD), inclusive. Not after today, and at most 366 days from startDate counting both.',
		),
		agentId: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Comma-separated agent IDs to return. Omit it to return every agent in the workspace, one agent after another.',
			),
		timeZone: z
			.string()
			.optional()
			.describe(
				'IANA time zone that decides where each day starts and ends, e.g. America/New_York. Defaults to UTC.',
			),
	}),
	'analytics.listCredits': z.strictObject({
		cursor: z
			.string()
			.optional()
			.describe(
				'pagination.cursor from the reply before. Keep the other fields the same.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Number of rows per page (1 to 100, default 100). Each page covers one agent and a window of days, so a page can hold fewer rows, or none, while hasMore is true.',
			),
		startDate: when.describe('First day to return (YYYY-MM-DD).'),
		endDate: when.describe(
			'Last day to return (YYYY-MM-DD), inclusive. Not after today, and at most 366 days from startDate counting both.',
		),
		agentId: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Comma-separated agent IDs to return. Omit it to return every agent in the workspace, one agent after another.',
			),
	}),
	'analytics.listHelpdesk': z.strictObject({
		cursor: z
			.string()
			.optional()
			.describe(
				'pagination.cursor from the reply before. Keep the other fields the same.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Number of rows per page (1 to 100, default 100). Each page covers one agent and a window of days, so a page can hold fewer rows, or none, while hasMore is true.',
			),
		startDate: when.describe('First day to return (YYYY-MM-DD).'),
		endDate: when.describe(
			'Last day to return (YYYY-MM-DD), inclusive. Not after today, and at most 366 days from startDate counting both.',
		),
		agentId: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Comma-separated agent IDs to return. Omit it to return every agent in the workspace, one agent after another.',
			),
	}),
	'analytics.listHelpdeskChannels': z.strictObject({
		cursor: z
			.string()
			.optional()
			.describe(
				'pagination.cursor from the reply before. Keep the other fields the same.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Number of rows per page (1 to 100, default 100). Each page covers one agent and a window of days, so a page can hold fewer rows, or none, while hasMore is true.',
			),
		startDate: when.describe('First day to return (YYYY-MM-DD).'),
		endDate: when.describe(
			'Last day to return (YYYY-MM-DD), inclusive. Not after today, and at most 366 days from startDate counting both.',
		),
		agentId: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Comma-separated agent IDs to return. Omit it to return every agent in the workspace, one agent after another.',
			),
	}),
	'analytics.listHelpdeskOperators': z.strictObject({
		cursor: z
			.string()
			.optional()
			.describe(
				'pagination.cursor from the reply before. Keep the other fields the same.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Number of rows per page (1 to 100, default 100). Each page covers one agent and a window of days, so a page can hold fewer rows, or none, while hasMore is true.',
			),
		startDate: when.describe('First day to return (YYYY-MM-DD).'),
		endDate: when.describe(
			'Last day to return (YYYY-MM-DD), inclusive. Not after today, and at most 366 days from startDate counting both.',
		),
		agentId: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Comma-separated agent IDs to return. Omit it to return every agent in the workspace, one agent after another.',
			),
	}),
	'auditLogs.list': z.strictObject({
		cursor: z
			.string()
			.optional()
			.describe(
				'pagination.cursor from the reply before. Keep the other fields the same.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Number of items per page (1 to 100, default 20)'),
		startDate: when
			.optional()
			.describe('From this day or time on, as YYYY-MM-DD or ISO 8601'),
		endDate: when
			.optional()
			.describe('Up to this day or time, as YYYY-MM-DD or ISO 8601'),
		entityType: z
			.enum([
				'agent',
				'action',
				'procedure',
				'widget',
				'integration',
				'channel',
				'conversation',
				'source',
				'campaign',
				'contact',
				'company',
				'hipaa_webhook',
				'audit_log_webhook',
				'connected_app',
				'usage_alert',
				'scheduled_report',
				'member',
				'api_key',
				'billing',
				'helpdesk',
				'help_page',
				'data_field',
				'test',
				'mission',
				'ticket',
				'lead',
				'data_submission',
			])
			.optional()
			.describe('Only this kind of thing'),
		action: z
			.enum([
				'create',
				'update',
				'delete',
				'send',
				'cancel',
				'regenerate',
				'verify',
				'transfer',
				'run',
				'restore',
				'view',
				'retry',
				'export',
				'sign_in',
				'join',
			])
			.optional()
			.describe('Only this kind of change'),
	}),
	'agents.setIcon': z.strictObject({
		agentId: z.string().min(1).describe('Agent ID, from agents.list'),
		file: FileInputSchema,
	}),
	'agents.setProfilePicture': z.strictObject({
		agentId: z.string().min(1).describe('Agent ID, from agents.list'),
		file: FileInputSchema,
	}),
	'agents.removeIcon': z.strictObject({
		agentId: z.string().min(1).describe('Agent ID, from agents.list'),
	}),
	'agents.removeProfilePicture': z.strictObject({
		agentId: z.string().min(1).describe('Agent ID, from agents.list'),
	}),
};

// Outputs keep fields the vendor adds later. Only what every reply carries is required.
export const chatbaseEndpointOutputSchemas = {
	'agents.list': z.looseObject({
		data: z.array(
			z.looseObject({
				id: z.string().nullish(),
				name: z.string().nullish(),
				instructions: z.string().nullish(),
				channelInstructions: channelInstructionsRecord.nullish(),
				model: z.string().nullish(),
				autoRetrain: z.boolean().nullish(),
				temp: z.number().nullish(),
				modelFallbackEnabled: z.boolean().nullish(),
				visibility: z.string().nullish(),
				allowedDomains: z.array(z.string()).nullish(),
				isDirectIframeAccessBlocked: z.boolean().nullish(),
				profilePictureUrl: z.string().nullish(),
				suggestedMessages: z
					.array(z.union([suggestedMessageRecord, suggestedMessageRecord2]))
					.nullish(),
				initialMessages: z.array(z.string()).nullish(),
				creditLimit: z.number().nullish(),
				conversationRetentionDays: z.number().nullish(),
				creditsUsed: z.number().nullish(),
				notificationsSettings: notificationsSettingsRecord.nullish(),
				ipRateLimits: agentIpRateLimitsRecord.nullish(),
				spamSettings: agentSpamSettingsRecord.nullish(),
				blockedCountries: z.array(z.string()).nullish(),
				voiceSettings: voiceSettingsRecord.nullish(),
				styles: agentStylesRecord.nullish(),
				createdAt: z.string().nullish(),
				lastMessageAt: z.string().nullish(),
				lastTrainedAt: z.string().nullish(),
				status: z.string().nullish(),
				size: z.number().nullish(),
			}),
		),
		pagination: paginationRecord,
	}),
	'agents.get': z.looseObject({
		id: z.string(),
		name: z.string().nullish(),
		instructions: z.string().nullish(),
		channelInstructions: channelInstructionsRecord.nullish(),
		model: z.string().nullish(),
		autoRetrain: z.boolean().nullish(),
		temp: z.number().nullish(),
		modelFallbackEnabled: z.boolean().nullish(),
		visibility: z.string().nullish(),
		allowedDomains: z.array(z.string()).nullish(),
		isDirectIframeAccessBlocked: z.boolean().nullish(),
		profilePictureUrl: z.string().nullish(),
		suggestedMessages: z
			.array(z.union([suggestedMessageRecord, suggestedMessageRecord2]))
			.nullish(),
		initialMessages: z.array(z.string()).nullish(),
		creditLimit: z.number().nullish(),
		conversationRetentionDays: z.number().nullish(),
		creditsUsed: z.number().nullish(),
		notificationsSettings: notificationsSettingsRecord.nullish(),
		ipRateLimits: agentIpRateLimitsRecord.nullish(),
		spamSettings: agentSpamSettingsRecord.nullish(),
		blockedCountries: z.array(z.string()).nullish(),
		voiceSettings: voiceSettingsRecord.nullish(),
		styles: agentStylesRecord.nullish(),
		createdAt: z.string().nullish(),
		lastMessageAt: z.string().nullish(),
		lastTrainedAt: z.string().nullish(),
		status: z.string().nullish(),
		size: z.number().nullish(),
	}),
	'agents.create': z.looseObject({
		id: z.string(),
		pendingSteps: z.array(z.string()).nullish(),
	}),
	'agents.clone': z.looseObject({
		id: z.string(),
		pendingSteps: z.array(z.string()).nullish(),
	}),
	'agents.update': z.looseObject({ success: z.boolean() }),
	'agents.updateStyles': z.looseObject({ success: z.boolean() }),
	'agents.setAutoRetrain': z.looseObject({ success: z.boolean() }),
	'agents.remove': z.looseObject({ success: z.boolean() }),
	'agents.getAnalytics': z.looseObject({
		buckets: z.array(
			z.looseObject({
				start: z.number().nullish(),
				end: z.number().nullish(),
				conversations: z.number().nullish(),
				messages: z.number().nullish(),
				positive: z.number().nullish(),
				neutral: z.number().nullish(),
				negative: z.number().nullish(),
				escalated: z.number().nullish(),
				thumbsUp: z.number().nullish(),
				thumbsDown: z.number().nullish(),
				ticketsByStatus: z
					.array(
						z.looseObject({
							value: z.string().nullish(),
							count: z.number().nullish(),
						}),
					)
					.nullish(),
				procedures: z
					.array(
						z.looseObject({
							value: z.string().nullish(),
							count: z.number().nullish(),
						}),
					)
					.nullish(),
				tools: z
					.array(
						z.looseObject({
							value: z.string().nullish(),
							count: z.number().nullish(),
						}),
					)
					.nullish(),
				actionTypes: z
					.array(
						z.looseObject({
							value: z.string().nullish(),
							count: z.number().nullish(),
						}),
					)
					.nullish(),
			}),
		),
		sources: z
			.array(
				z.looseObject({
					value: z.string().nullish(),
					count: z.number().nullish(),
				}),
			)
			.nullish(),
		toolsUsed: z
			.array(
				z.looseObject({
					value: z.string().nullish(),
					count: z.number().nullish(),
				}),
			)
			.nullish(),
		countries: z
			.array(
				z.looseObject({
					value: z.string().nullish(),
					count: z.number().nullish(),
				}),
			)
			.nullish(),
		confidence: z.array(z.number()).nullish(),
		conversationsByHour: z.array(z.number()).nullish(),
		creditsByDay: z
			.array(
				z.looseObject({
					date: z.string().nullish(),
					credits: z.number().nullish(),
				}),
			)
			.nullish(),
	}),
	'agents.chat': z.looseObject({
		data: z.looseObject({
			id: z.string().nullish(),
			role: z.string().nullish(),
			parts: z
				.array(
					z.union([
						z.looseObject({
							type: z.string().nullish(),
							text: z.string().nullish(),
						}),
						partRecord,
						partRecord2,
					]),
				)
				.nullish(),
			metadata: metadataRecord.nullish(),
		}),
	}),
	'conversations.retry': z.looseObject({
		data: z.looseObject({
			id: z.string().nullish(),
			role: z.string().nullish(),
			parts: z
				.array(
					z.union([
						z.looseObject({
							type: z.string().nullish(),
							text: z.string().nullish(),
						}),
						partRecord,
						partRecord2,
					]),
				)
				.nullish(),
			metadata: metadataRecord.nullish(),
		}),
	}),
	'conversations.submitToolResult': z.looseObject({
		data: z.looseObject({ success: z.boolean().nullish() }),
	}),
	'conversations.list': z.looseObject({
		data: z.array(
			z.looseObject({
				id: z.string().nullish(),
				title: z.string().nullish(),
				createdAt: z.number().nullish(),
				updatedAt: z.number().nullish(),
				userId: z.string().nullish(),
				status: z.string().nullish(),
				parentConversationId: z.string().nullish(),
				parentSummary: z.string().nullish(),
			}),
		),
		pagination: paginationRecord,
	}),
	'conversations.search': z.looseObject({
		data: z.array(
			z.looseObject({
				id: z.string().nullish(),
				title: z.string().nullish(),
				createdAt: z.number().nullish(),
				updatedAt: z.number().nullish(),
				userId: z.string().nullish(),
				source: z.string().nullish(),
				embedOrigin: z.string().nullish(),
				status: z.string().nullish(),
				parentConversationId: z.string().nullish(),
				parentSummary: z.string().nullish(),
				sentiment: z.string().nullish(),
				country: z.string().nullish(),
				topics: z.array(z.string()).nullish(),
				snippet: z
					.union([
						z.looseObject({
							speaker: z.string().nullish(),
							highlights: z
								.array(
									z.looseObject({
										value: z.string().nullish(),
										isHit: z.boolean().nullish(),
									}),
								)
								.nullish(),
						}),
						z.json(),
					])
					.nullish(),
			}),
		),
		pagination: z.looseObject({
			cursor: z.string().nullish(),
			hasMore: z.boolean(),
			total: z.number().nullish(),
		}),
	}),
	'conversations.export': z.looseObject({
		data: z.array(
			z.looseObject({
				id: z.string().nullish(),
				title: z.string().nullish(),
				createdAt: z.number().nullish(),
				updatedAt: z.number().nullish(),
				userId: z.string().nullish(),
				source: z.string().nullish(),
				embedOrigin: z.string().nullish(),
				status: z.string().nullish(),
				parentConversationId: z.string().nullish(),
				parentSummary: z.string().nullish(),
				sentiment: z.string().nullish(),
				country: z.string().nullish(),
				topics: z.array(z.string()).nullish(),
				messages: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							role: z.string().nullish(),
							parts: z
								.array(
									z.union([
										z.looseObject({
											type: z.string().nullish(),
											text: z.string().nullish(),
										}),
										z.looseObject({
											type: z.string().nullish(),
											toolCallId: z.string().nullish(),
											toolName: z.string().nullish(),
										}),
										partRecord2,
									]),
								)
								.nullish(),
							createdAt: z.number().nullish(),
							feedback: z.string().nullish(),
							metadata: z
								.looseObject({ score: z.number().nullish() })
								.nullish(),
						}),
					)
					.nullish(),
			}),
		),
		pagination: paginationRecord,
	}),
	'conversations.get': z.looseObject({
		data: z.looseObject({
			id: z.string().nullish(),
			title: z.string().nullish(),
			createdAt: z.number().nullish(),
			updatedAt: z.number().nullish(),
			userId: z.string().nullish(),
			status: z.string().nullish(),
			parentConversationId: z.string().nullish(),
			parentSummary: z.string().nullish(),
			messages: z.array(conversationMessageRecord).nullish(),
		}),
		pagination: paginationRecord,
	}),
	'conversations.listMessages': z.looseObject({
		data: z.array(conversationMessageRecord),
		pagination: paginationRecord,
	}),
	'conversations.listForUser': z.looseObject({
		data: z.array(
			z.looseObject({
				id: z.string().nullish(),
				title: z.string().nullish(),
				createdAt: z.number().nullish(),
				updatedAt: z.number().nullish(),
				userId: z.string().nullish(),
				status: z.string().nullish(),
				parentConversationId: z.string().nullish(),
				parentSummary: z.string().nullish(),
			}),
		),
		pagination: paginationRecord,
	}),
	'conversations.setStatus': z.looseObject({
		data: z.looseObject({
			id: z.string().nullish(),
			status: z.string().nullish(),
		}),
	}),
	'conversations.setFeedback': z.looseObject({
		data: conversationMessageRecord,
	}),
	'conversations.remove': z.looseObject({ success: z.boolean() }),
	'conversations.removeForUser': z.looseObject({
		data: z.looseObject({
			deletedCount: z.number().nullish(),
			skippedCount: z.number().nullish(),
		}),
	}),
	'leads.list': z.looseObject({
		data: z.array(
			z.looseObject({
				id: z.number().nullish(),
				conversationId: z.string().nullish(),
				name: z.string().nullish(),
				email: z.string().nullish(),
				phone: z.string().nullish(),
				whatsappUsername: z.string().nullish(),
				profileUrl: z.string().nullish(),
				customFields: map.nullish(),
				createdAt: z.number().nullish(),
			}),
		),
		pagination: leadsPaginationMetaRecord,
	}),
	'collectedData.list': z.looseObject({
		data: z.array(
			z.looseObject({
				id: z.string().nullish(),
				conversationId: z.string().nullish(),
				actionId: z.string().nullish(),
				actionName: z.string().nullish(),
				customFields: map.nullish(),
				createdAt: z.number().nullish(),
			}),
		),
		pagination: leadsPaginationMetaRecord,
	}),
	'contacts.list': z.looseObject({
		message: z.string().nullish(),
		data: z.array(contactRecord),
		total: z.number().nullish(),
		pages: z
			.looseObject({
				page: z.number().nullish(),
				per_page: z.number().nullish(),
				total_pages: z.number().nullish(),
			})
			.nullish(),
	}),
	'contacts.get': z.looseObject({
		message: z.string().nullish(),
		data: contactRecord,
	}),
	'contacts.createMany': z.looseObject({
		message: z.string().nullish(),
		data: z.array(contactRecord),
	}),
	'contacts.update': z.looseObject({
		message: z.string().nullish(),
		data: contactRecord,
	}),
	'contacts.setIdentity': z.looseObject({
		message: z.string().nullish(),
		data: contactRecord,
	}),
	'contacts.remove': z.looseObject({
		message: z.string().nullish(),
		data: contactRecord,
	}),
	'contactAttributes.list': z.looseObject({
		message: z.string().nullish(),
		data: z.array(dataRecord),
	}),
	'contactAttributes.create': z.looseObject({
		message: z.string().nullish(),
		data: dataRecord,
	}),
	'contactAttributes.update': z.looseObject({
		message: z.string().nullish(),
		data: dataRecord,
	}),
	'sources.list': z.looseObject({
		data: z.array(
			z.looseObject({
				id: z.string().nullish(),
				type: z.string().nullish(),
				name: z.string().nullish(),
				size: z.number().nullish(),
				createdAt: z.string().nullish(),
				status: z.string().nullish(),
				metadata: z
					.union([
						z.looseObject({ type: z.string().nullish() }),
						metadataRecord2,
						z.json(),
					])
					.nullish(),
			}),
		),
		pagination: paginationRecord,
	}),
	'sources.getSummary': z.looseObject({
		links: sourceTypeCountRecord,
		files: sourceTypeCountRecord.nullish(),
		qnas: sourceTypeCountRecord.nullish(),
		notionPages: sourceTypeCountRecord.nullish(),
		texts: sourceTypeCountRecord.nullish(),
		zendeskTickets: sourceTypeCountRecord.nullish(),
		salesforceCases: sourceTypeCountRecord.nullish(),
		zendeskMacros: sourceTypeCountRecord.nullish(),
		shouldRetrain: z.boolean().nullish(),
	}),
	'sources.get': z.looseObject({
		id: z.string(),
		type: z.string().nullish(),
		name: z.string().nullish(),
		size: z.number().nullish(),
		createdAt: z.string().nullish(),
		status: z.string().nullish(),
		metadata: z
			.union([
				z.looseObject({ type: z.string().nullish() }),
				metadataRecord2,
				z.json(),
			])
			.nullish(),
	}),
	'sources.createText': z.looseObject({
		id: z.string(),
		type: z.string().nullish(),
		name: z.string().nullish(),
		size: z.number().nullish(),
		createdAt: z.string().nullish(),
		status: z.string().nullish(),
		metadata: z
			.union([
				z.looseObject({ type: z.string().nullish() }),
				metadataRecord2,
				z.json(),
			])
			.nullish(),
	}),
	'sources.createQuestions': z.looseObject({
		id: z.string(),
		type: z.string().nullish(),
		name: z.string().nullish(),
		size: z.number().nullish(),
		createdAt: z.string().nullish(),
		status: z.string().nullish(),
		metadata: z
			.union([
				z.looseObject({ type: z.string().nullish() }),
				metadataRecord2,
				z.json(),
			])
			.nullish(),
	}),
	'sources.createLink': z.looseObject({
		id: z.string(),
		type: z.string().nullish(),
		name: z.string().nullish(),
		size: z.number().nullish(),
		createdAt: z.string().nullish(),
		status: z.string().nullish(),
		metadata: z
			.union([
				z.looseObject({ type: z.string().nullish() }),
				metadataRecord2,
				z.json(),
			])
			.nullish(),
	}),
	'sources.createFile': z.looseObject({
		id: z.string(),
		type: z.string().nullish(),
		name: z.string().nullish(),
		size: z.number().nullish(),
		createdAt: z.string().nullish(),
		status: z.string().nullish(),
		metadata: z
			.union([
				z.looseObject({ type: z.string().nullish() }),
				metadataRecord2,
				z.json(),
			])
			.nullish(),
	}),
	'sources.updateText': z.looseObject({
		id: z.string(),
		type: z.string().nullish(),
		name: z.string().nullish(),
		size: z.number().nullish(),
		createdAt: z.string().nullish(),
		status: z.string().nullish(),
		metadata: z
			.union([
				z.looseObject({ type: z.string().nullish() }),
				metadataRecord2,
				z.json(),
			])
			.nullish(),
	}),
	'sources.updateQuestions': z.looseObject({
		id: z.string(),
		type: z.string().nullish(),
		name: z.string().nullish(),
		size: z.number().nullish(),
		createdAt: z.string().nullish(),
		status: z.string().nullish(),
		metadata: z
			.union([
				z.looseObject({ type: z.string().nullish() }),
				metadataRecord2,
				z.json(),
			])
			.nullish(),
	}),
	'sources.updateLink': z.looseObject({
		id: z.string(),
		type: z.string().nullish(),
		name: z.string().nullish(),
		size: z.number().nullish(),
		createdAt: z.string().nullish(),
		status: z.string().nullish(),
		metadata: z
			.union([
				z.looseObject({ type: z.string().nullish() }),
				metadataRecord2,
				z.json(),
			])
			.nullish(),
	}),
	'sources.updateFile': z.looseObject({
		id: z.string(),
		type: z.string().nullish(),
		name: z.string().nullish(),
		size: z.number().nullish(),
		createdAt: z.string().nullish(),
		status: z.string().nullish(),
		metadata: z
			.union([
				z.looseObject({ type: z.string().nullish() }),
				metadataRecord2,
				z.json(),
			])
			.nullish(),
	}),
	'sources.remove': z.looseObject({
		id: z.string(),
		type: z.string().nullish(),
		name: z.string().nullish(),
		size: z.number().nullish(),
		createdAt: z.string().nullish(),
		status: z.string().nullish(),
		metadata: z
			.union([
				z.looseObject({ type: z.string().nullish() }),
				metadataRecord2,
				z.json(),
			])
			.nullish(),
	}),
	'actions.list': z.looseObject({
		data: z.array(
			z.looseObject({
				id: z.string().nullish(),
				name: z.string().nullish(),
				type: z.string().nullish(),
				status: z.string().nullish(),
				procedureOnly: z.boolean().nullish(),
			}),
		),
		pagination: paginationRecord,
	}),
	'actions.get': z.looseObject({
		id: z.string(),
		name: z.string().nullish(),
		type: z.string().nullish(),
		status: z.string().nullish(),
		procedureOnly: z.boolean().nullish(),
		whenToUse: z.string().nullish(),
		fields: z
			.array(
				z.union([
					actionInputFieldRecord,
					actionFormFieldRecord,
					actionWidgetFieldRecord,
				]),
			)
			.nullish(),
		channels: z.array(channelRecord).nullish(),
	}),
	'actions.update': z.looseObject({
		id: z.string(),
		name: z.string().nullish(),
		type: z.string().nullish(),
		status: z.string().nullish(),
		procedureOnly: z.boolean().nullish(),
		whenToUse: z.string().nullish(),
		fields: z
			.array(
				z.union([
					actionInputFieldRecord,
					actionFormFieldRecord,
					actionWidgetFieldRecord,
				]),
			)
			.nullish(),
		channels: z.array(channelRecord).nullish(),
		warnings: z.array(z.string()).nullish(),
	}),
	'actions.remove': z.looseObject({ success: z.boolean() }),
	'procedures.list': z.looseObject({
		data: z.array(
			z.looseObject({
				id: z.string().nullish(),
				name: z.string().nullish(),
				status: z.string().nullish(),
				trigger: z.string().nullish(),
				unavailableActions: z.array(z.string()).nullish(),
			}),
		),
		pagination: paginationRecord,
	}),
	'procedures.get': z.looseObject({
		id: z.string(),
		name: z.string().nullish(),
		status: z.string().nullish(),
		trigger: z.string().nullish(),
		unavailableActions: z.array(z.string()).nullish(),
		steps: z
			.array(
				z.union([
					z.looseObject({
						kind: z.string().nullish(),
						text: z.string().nullish(),
					}),
					z.looseObject({
						kind: z.string().nullish(),
						branches: z
							.array(
								z.looseObject({
									condition: z.string().nullish(),
									steps: z.array(map).nullish(),
								}),
							)
							.nullish(),
						otherwise: z
							.looseObject({ steps: z.array(map).nullish() })
							.nullish(),
					}),
				]),
			)
			.nullish(),
	}),
	'procedures.create': z.looseObject({
		id: z.string(),
		name: z.string().nullish(),
		status: z.string().nullish(),
		trigger: z.string().nullish(),
		unavailableActions: z.array(z.string()).nullish(),
		steps: z
			.array(
				z.union([
					z.looseObject({
						kind: z.string().nullish(),
						text: z.string().nullish(),
					}),
					z.looseObject({
						kind: z.string().nullish(),
						branches: z
							.array(
								z.looseObject({
									condition: z.string().nullish(),
									steps: z.array(map).nullish(),
								}),
							)
							.nullish(),
						otherwise: z
							.looseObject({ steps: z.array(map).nullish() })
							.nullish(),
					}),
				]),
			)
			.nullish(),
	}),
	'procedures.update': z.looseObject({
		id: z.string(),
		name: z.string().nullish(),
		status: z.string().nullish(),
		trigger: z.string().nullish(),
		unavailableActions: z.array(z.string()).nullish(),
		steps: z
			.array(
				z.union([
					z.looseObject({
						kind: z.string().nullish(),
						text: z.string().nullish(),
					}),
					z.looseObject({
						kind: z.string().nullish(),
						branches: z
							.array(
								z.looseObject({
									condition: z.string().nullish(),
									steps: z.array(map).nullish(),
								}),
							)
							.nullish(),
						otherwise: z
							.looseObject({ steps: z.array(map).nullish() })
							.nullish(),
					}),
				]),
			)
			.nullish(),
	}),
	'procedures.remove': z.looseObject({ success: z.boolean() }),
	'tickets.list': z.looseObject({
		data: z.array(
			z.looseObject({
				ticketNumber: z.number().nullish(),
				subject: z.string().nullish(),
				statusCategory: z.string().nullish(),
				statusId: z.string().nullish(),
				assigneeId: z.string().nullish(),
				customer: ticketCustomerRecord.nullish(),
				channel: z.string().nullish(),
				conversationId: z.string().nullish(),
				teamId: z.string().nullish(),
				priority: z.string().nullish(),
				createdAt: z.string().nullish(),
				updatedAt: z.string().nullish(),
				lastMessageAt: z.string().nullish(),
				messages: z
					.looseObject({
						data: z.array(messageRecord).nullish(),
						pagination: z
							.looseObject({
								cursor: z.string().nullish(),
								hasMore: z.boolean().nullish(),
								total: z.number().nullish(),
							})
							.nullish(),
					})
					.nullish(),
			}),
		),
		pagination: z.looseObject({
			cursor: z.string().nullish(),
			hasMore: z.boolean(),
			total: z.number().nullish(),
		}),
	}),
	'tickets.search': z.looseObject({
		data: z.array(
			z.looseObject({
				ticketNumber: z.number().nullish(),
				subject: z.string().nullish(),
				statusCategory: z.string().nullish(),
				statusId: z.string().nullish(),
				assigneeId: z.string().nullish(),
				customer: ticketCustomerRecord.nullish(),
				channel: z.string().nullish(),
				conversationId: z.string().nullish(),
				teamId: z.string().nullish(),
				priority: z.string().nullish(),
				createdAt: z.string().nullish(),
				updatedAt: z.string().nullish(),
				lastMessageAt: z.string().nullish(),
			}),
		),
		pagination: leadsPaginationMetaRecord,
	}),
	'tickets.get': z.looseObject({
		ticketNumber: z.number(),
		subject: z.string().nullish(),
		description: z.string().nullish(),
		statusCategory: z.string().nullish(),
		statusId: z.string().nullish(),
		assigneeId: z.string().nullish(),
		customer: ticketCustomerRecord.nullish(),
		metadata: map.nullish(),
		channel: z.string().nullish(),
		conversationId: z.string().nullish(),
		teamId: z.string().nullish(),
		priority: z.string().nullish(),
		createdAt: z.string().nullish(),
		updatedAt: z.string().nullish(),
		lastMessageAt: z.string().nullish(),
		tags: z.array(z.string()).nullish(),
		customFields: map.nullish(),
	}),
	'tickets.listMessages': z.looseObject({
		data: z.array(messageRecord),
		pagination: paginationRecord,
	}),
	'tickets.create': z.looseObject({
		ticketNumber: z.number(),
		subject: z.string().nullish(),
		description: z.string().nullish(),
		statusCategory: z.string().nullish(),
		statusId: z.string().nullish(),
		assigneeId: z.string().nullish(),
		customer: ticketCustomerRecord.nullish(),
		metadata: map.nullish(),
		channel: z.string().nullish(),
		conversationId: z.string().nullish(),
		teamId: z.string().nullish(),
		priority: z.string().nullish(),
		createdAt: z.string().nullish(),
		updatedAt: z.string().nullish(),
		lastMessageAt: z.string().nullish(),
		tags: z.array(z.string()).nullish(),
		customFields: map.nullish(),
	}),
	'tickets.reply': z.looseObject({
		id: z.string(),
		type: z.string().nullish(),
		sender: z
			.looseObject({
				type: z.string().nullish(),
				id: z.string().nullish(),
				name: z.string().nullish(),
				email: z.string().nullish(),
			})
			.nullish(),
		content: z.string().nullish(),
		contentText: z.string().nullish(),
		createdAt: z.string().nullish(),
	}),
	'tickets.addNote': z.looseObject({
		id: z.string(),
		type: z.string().nullish(),
		sender: z
			.looseObject({
				type: z.string().nullish(),
				id: z.string().nullish(),
				name: z.string().nullish(),
				email: z.string().nullish(),
			})
			.nullish(),
		content: z.string().nullish(),
		contentText: z.string().nullish(),
		createdAt: z.string().nullish(),
	}),
	'tickets.update': z.looseObject({
		ticketNumber: z.number(),
		subject: z.string().nullish(),
		description: z.string().nullish(),
		statusCategory: z.string().nullish(),
		statusId: z.string().nullish(),
		assigneeId: z.string().nullish(),
		customer: ticketCustomerRecord.nullish(),
		metadata: map.nullish(),
		channel: z.string().nullish(),
		conversationId: z.string().nullish(),
		teamId: z.string().nullish(),
		priority: z.string().nullish(),
		createdAt: z.string().nullish(),
		updatedAt: z.string().nullish(),
		lastMessageAt: z.string().nullish(),
		tags: z.array(z.string()).nullish(),
		customFields: map.nullish(),
	}),
	'tickets.setStatus': z.looseObject({
		ticketNumber: z.number(),
		subject: z.string().nullish(),
		description: z.string().nullish(),
		statusCategory: z.string().nullish(),
		statusId: z.string().nullish(),
		assigneeId: z.string().nullish(),
		customer: ticketCustomerRecord.nullish(),
		metadata: map.nullish(),
		channel: z.string().nullish(),
		conversationId: z.string().nullish(),
		teamId: z.string().nullish(),
		priority: z.string().nullish(),
		createdAt: z.string().nullish(),
		updatedAt: z.string().nullish(),
		lastMessageAt: z.string().nullish(),
		tags: z.array(z.string()).nullish(),
		customFields: map.nullish(),
	}),
	'tickets.merge': z.looseObject({
		ticketNumber: z.number(),
		subject: z.string().nullish(),
		description: z.string().nullish(),
		statusCategory: z.string().nullish(),
		statusId: z.string().nullish(),
		assigneeId: z.string().nullish(),
		customer: ticketCustomerRecord.nullish(),
		metadata: map.nullish(),
		channel: z.string().nullish(),
		conversationId: z.string().nullish(),
		teamId: z.string().nullish(),
		priority: z.string().nullish(),
		createdAt: z.string().nullish(),
		updatedAt: z.string().nullish(),
		lastMessageAt: z.string().nullish(),
		tags: z.array(z.string()).nullish(),
		customFields: map.nullish(),
	}),
	'helpdesk.listStatuses': z.array(
		z.looseObject({
			id: z.string().nullish(),
			category: z.string().nullish(),
			externalLabel: z.string().nullish(),
			internalLabel: z.string().nullish(),
			color: z.string().nullish(),
			isDefault: z.boolean().nullish(),
			position: z.number().nullish(),
		}),
	),
	'helpdesk.listFields': z.array(
		z.looseObject({
			id: z.string().nullish(),
			internalLabel: z.string().nullish(),
			externalLabel: z.string().nullish(),
			type: z.string().nullish(),
			isList: z.boolean().nullish(),
			options: z
				.array(
					z.looseObject({
						id: z.string().nullish(),
						internalLabel: z.string().nullish(),
						externalLabel: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
	),
	'helpdesk.listTeams': z.array(
		z.looseObject({
			id: z.string().nullish(),
			name: z.string().nullish(),
			isDefault: z.boolean().nullish(),
			memberCount: z.number().nullish(),
		}),
	),
	'helpdesk.listAttendance': z.looseObject({
		data: z.array(
			z.looseObject({
				date: z.string().nullish(),
				operator: attendanceOperatorRecord.nullish(),
				teams: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							name: z.string().nullish(),
						}),
					)
					.nullish(),
				shiftNumber: z.number().nullish(),
				shiftCount: z.number().nullish(),
				shiftName: z.string().nullish(),
				scheduledStart: z.string().nullish(),
				scheduledEnd: z.string().nullish(),
				timeScheduledMinutes: z.number().nullish(),
				loggedStart: z.string().nullish(),
				loggedEnd: z.string().nullish(),
				sessions: z
					.array(
						z.looseObject({
							start: z.string().nullish(),
							end: z.string().nullish(),
						}),
					)
					.nullish(),
				timeLoggedMinutes: z.number().nullish(),
				productiveTimeMinutes: z.number().nullish(),
				breaksMinutes: z.number().nullish(),
				lateMinutes: z.number().nullish(),
				leftEarlyMinutes: z.number().nullish(),
				overtimeMinutes: z.number().nullish(),
				unplannedTimeOff: z.boolean().nullish(),
				plannedTimeOff: z.boolean().nullish(),
				plannedTimeOffMinutes: z.number().nullish(),
				occupancyPercent: z.number().nullish(),
				adherencePercent: z.number().nullish(),
				conformancePercent: z.number().nullish(),
				utilizationPercent: z.number().nullish(),
			}),
		),
		pagination: leadsPaginationMetaRecord,
	}),
	'helpdesk.listActivity': z.looseObject({
		data: z.array(
			z.looseObject({
				id: z.string().nullish(),
				operator: attendanceOperatorRecord.nullish(),
				kind: z.string().nullish(),
				ticketNumber: z.number().nullish(),
				startedAt: z.string().nullish(),
				lastSeenAt: z.string().nullish(),
				endedAt: z.string().nullish(),
			}),
		),
		pagination: leadsPaginationMetaRecord,
	}),
	'whatsapp.listTemplates': z.looseObject({
		templates: z.array(
			z.looseObject({
				id: z.string().nullish(),
				name: z.string().nullish(),
				language: z.string().nullish(),
				category: z.string().nullish(),
				status: z.string().nullish(),
				parameterFormat: z.string().nullish(),
				wabaId: z.string().nullish(),
				variables: z
					.record(z.string(), z.array(z.string()).nullable())
					.nullish(),
				components: z
					.array(
						z.looseObject({
							type: z.string().nullish(),
							format: z.string().nullish(),
							text: z.string().nullish(),
							buttons: z
								.array(
									z.looseObject({
										type: z.string().nullish(),
										text: z.string().nullish(),
										url: z.string().nullish(),
									}),
								)
								.nullish(),
						}),
					)
					.nullish(),
			}),
		),
		complete: z.boolean().nullish(),
		unavailableWabaIds: z.array(z.string()).nullish(),
		senders: z
			.array(
				z.looseObject({
					from: z.string().nullish(),
					wabaId: z.string().nullish(),
					verifiedName: z.string().nullish(),
				}),
			)
			.nullish(),
	}),
	'whatsapp.sendTemplate': z.looseObject({
		messageId: z.string().nullish(),
		conversationId: z.string().nullish(),
		to: z.string(),
	}),
	'missions.sendEvent': z.looseObject({ id: z.string() }),
	'analytics.listConversations': z.looseObject({
		data: z.array(
			z.looseObject({
				agentId: z.string().nullish(),
				date: z.string().nullish(),
				conversations: z.number().nullish(),
				messages: z.number().nullish(),
				escalated: z.number().nullish(),
				positive: z.number().nullish(),
				negative: z.number().nullish(),
				neutral: z.number().nullish(),
				thumbsUp: z.number().nullish(),
				thumbsDown: z.number().nullish(),
			}),
		),
		pagination: leadsPaginationMetaRecord,
	}),
	'analytics.listBreakdowns': z.looseObject({
		data: z.array(
			z.looseObject({
				agentId: z.string().nullish(),
				date: z.string().nullish(),
				dimension: z.string().nullish(),
				value: z.string().nullish(),
				conversations: z.number().nullish(),
			}),
		),
		pagination: leadsPaginationMetaRecord,
	}),
	'analytics.listTopics': z.looseObject({
		data: z.array(
			z.looseObject({
				agentId: z.string().nullish(),
				date: z.string().nullish(),
				topicId: z.string().nullish(),
				topic: z.string().nullish(),
				subtopicId: z.string().nullish(),
				subtopic: z.string().nullish(),
				conversations: z.number().nullish(),
			}),
		),
		pagination: leadsPaginationMetaRecord,
	}),
	'analytics.listActiveUsers': z.looseObject({
		data: z.array(
			z.looseObject({
				agentId: z.string().nullish(),
				date: z.string().nullish(),
				dailyActiveUsers: z.number().nullish(),
				weeklyActiveUsers: z.number().nullish(),
			}),
		),
		pagination: leadsPaginationMetaRecord,
	}),
	'analytics.listWidgets': z.looseObject({
		data: z.array(
			z.looseObject({
				agentId: z.string().nullish(),
				date: z.string().nullish(),
				widgetId: z.string().nullish(),
				trackingId: z.string().nullish(),
				appearances: z.number().nullish(),
				impressions: z.number().nullish(),
				interactions: z.number().nullish(),
			}),
		),
		pagination: leadsPaginationMetaRecord,
	}),
	'analytics.listCredits': z.looseObject({
		data: z.array(
			z.looseObject({
				agentId: z.string().nullish(),
				date: z.string().nullish(),
				credits: z.number().nullish(),
			}),
		),
		pagination: leadsPaginationMetaRecord,
	}),
	'analytics.listHelpdesk': z.looseObject({
		data: z.array(
			z.looseObject({
				agentId: z.string().nullish(),
				date: z.string().nullish(),
				ticketsCreated: z.number().nullish(),
				ticketsSolved: z.number().nullish(),
				ticketsUnsolved: z.number().nullish(),
				agentRepliesSent: z.number().nullish(),
				medianFirstResponseSeconds: z.number().nullish(),
				medianResponseSeconds: z.number().nullish(),
				medianTimeToCloseSeconds: z.number().nullish(),
				surveysSent: z.number().nullish(),
				surveysAnswered: z.number().nullish(),
				surveysPositive: z.number().nullish(),
				ratings: helpdeskRatingCountsRecord.nullish(),
				ticketsClosed: z.number().nullish(),
				firstContactResolved: z.number().nullish(),
				firstReplyResolved: z.number().nullish(),
			}),
		),
		pagination: leadsPaginationMetaRecord,
	}),
	'analytics.listHelpdeskChannels': z.looseObject({
		data: z.array(
			z.looseObject({
				agentId: z.string().nullish(),
				startDate: z.string().nullish(),
				endDate: z.string().nullish(),
				channel: z.string().nullish(),
				tickets: z.number().nullish(),
			}),
		),
		pagination: leadsPaginationMetaRecord,
	}),
	'analytics.listHelpdeskOperators': z.looseObject({
		data: z.array(
			z.looseObject({
				agentId: z.string().nullish(),
				startDate: z.string().nullish(),
				endDate: z.string().nullish(),
				operatorId: z.string().nullish(),
				operatorName: z.string().nullish(),
				ticketsSolved: z.number().nullish(),
				ticketsReplied: z.number().nullish(),
				repliesSent: z.number().nullish(),
				surveysAnswered: z.number().nullish(),
				ratings: helpdeskRatingCountsRecord.nullish(),
				medianFirstResponseSeconds: z.number().nullish(),
				medianResponseSeconds: z.number().nullish(),
				medianTimeToCloseSeconds: z.number().nullish(),
			}),
		),
		pagination: leadsPaginationMetaRecord,
	}),
	'auditLogs.list': z.looseObject({
		data: z.array(
			z.looseObject({
				id: z.string().nullish(),
				action: z.string().nullish(),
				entityType: z.string().nullish(),
				entityId: z.string().nullish(),
				userId: z.string().nullish(),
				actorEmail: z.string().nullish(),
				actorName: z.string().nullish(),
				changes: map.nullish(),
				metadata: map.nullish(),
				createdAt: z.string().nullish(),
			}),
		),
		pagination: z.looseObject({
			cursor: z.string().nullish(),
			hasMore: z.boolean(),
		}),
	}),
	'agents.setIcon': z.looseObject({ message: z.string() }),
	'agents.setProfilePicture': z.looseObject({ message: z.string() }),
	'agents.removeIcon': z.looseObject({ message: z.string() }),
	'agents.removeProfilePicture': z.looseObject({ message: z.string() }),
};
