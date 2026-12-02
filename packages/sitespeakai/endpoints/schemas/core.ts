import { z } from 'zod';
import { ChatbotSchema, NullableString, UserSchema } from './common';

const N = z.number().nullish();
// Chatbot settings flags come back as 0/1 numbers in the documented example;
// accept booleans too in case the API normalises them.
const Flag = z.union([z.number(), z.boolean()]).nullish();

const ChatbotSettingsSchema = z
	.object({
		id: z.string(),
		user_id: NullableString,
		name: NullableString,
		description: NullableString,
		welcome_message: NullableString,
		placeholder: NullableString,
		accent_color: NullableString,
		launcher_icon: NullableString,
		launcher_text: NullableString,
		header_icon: NullableString,
		share_icon: NullableString,
		font_size: NullableString,
		header_size: NullableString,
		height: N,
		sources_label: NullableString,
		enable_sources: Flag,
		hide_powered_by: Flag,
		enable_hide_chatbot: Flag,
		position: NullableString,
		domain: NullableString,
		domain_id: NullableString,
		domain_verified: Flag,
		goals_prompt: NullableString,
		system_prompt: NullableString,
		user_prompt: NullableString,
		default_answer: NullableString,
		default_language: NullableString,
		history_count: N,
		gpt_model: NullableString,
		temperature: N,
		topK: N,
		enable_escalations: Flag,
		enable_escalations_notification: Flag,
		escalations_email: NullableString,
		escalate_message_threshold: N,
		enable_chatgpt_fallback: Flag,
		fallback_excluded_topics: z.unknown().nullish(),
		created_at: NullableString,
		updated_at: NullableString,
		deleted_at: NullableString,
	})
	.loose();

const AnalyticsSchema = z
	.object({
		fromDate: NullableString,
		toDate: NullableString,
		totalConversations: N,
		averageConversationsPerDay: N,
		answeredQuestionsPercentage: N,
		negativeSentimentPercentage: N,
		messagesPerConversation: N,
		positiveFeedback: N,
		negativeFeedback: N,
		uniqueLinkClicks: N,
		leads: N,
		previousPeriodConversations: N,
		previousPeriodAnsweredQuestionsPercentage: N,
		previousPeriodNegativeSentimentPercentage: N,
		previousPeriodMessagesPerConversation: N,
		previousPeriodPositiveFeedback: N,
		previousPeriodNegativeFeedback: N,
		conversationsPerDay: z.record(z.string(), z.number().nullable()).nullish(),
		popular: z
			.object({
				popularLinks: z
					.array(
						z
							.object({
								id: NullableString,
								url: NullableString,
								title: NullableString,
								conversations_count: N,
							})
							.loose(),
					)
					.nullish(),
				popularCategories: z
					.array(
						z.object({ name: NullableString, conversations_count: N }).loose(),
					)
					.nullish(),
				popularEvents: z
					.array(z.object({ value: NullableString, click_count: N }).loose())
					.nullish(),
				topCountries: z
					.array(
						z
							.object({
								country: NullableString,
								country_code: NullableString,
								visitors_count: N,
							})
							.loose(),
					)
					.nullish(),
			})
			.loose()
			.nullish(),
		insights: z
			.object({
				period_type: NullableString,
				answered_questions: z
					.object({
						insight_data: z
							.array(
								z
									.object({
										summary_question: NullableString,
										theme: NullableString,
										frequency: N,
										examples: z.array(z.string()).nullish(),
									})
									.loose(),
							)
							.nullish(),
					})
					.loose()
					.nullish(),
				unanswered_questions: z.unknown().nullish(),
			})
			.loose()
			.nullish(),
	})
	.loose();

const ConversationEntrySchema = z
	.object({
		id: z.string(),
		chatbot_id: NullableString,
		visitor_id: NullableString,
		thread_id: NullableString,
		entry: NullableString,
		/** `user` or `bot` in the documented example. */
		speaker: NullableString,
		avatar: NullableString,
		status: NullableString,
		feedback: z.unknown().nullish(),
		category_id: NullableString,
		created_at: NullableString,
		updated_at: NullableString,
		deleted_at: NullableString,
		sources: z.array(z.unknown()).nullish(),
	})
	.loose();

const UpdatedAnswerSchema = z
	.object({
		id: z.string(),
		chatbot_id: NullableString,
		question: NullableString,
		suggested_answer: NullableString,
		vector_id: NullableString,
		created_at: NullableString,
		updated_at: NullableString,
	})
	.loose();

const LeadSchema = z
	.object({
		id: z.string(),
		chatbot_id: NullableString,
		visitor_id: NullableString,
		name: NullableString,
		email: NullableString,
		phone: NullableString,
		status: NullableString,
		last_entry_at: NullableString,
		created_at: NullableString,
		updated_at: NullableString,
	})
	.loose();

const SuggestedMessageSchema = z
	.object({
		id: z.string(),
		chatbot_id: NullableString,
		name: NullableString,
		prompt: NullableString,
		type: NullableString,
		action: z.unknown().nullish(),
		created_at: NullableString,
		updated_at: NullableString,
	})
	.loose();

const SourceSchema = z
	.object({
		id: z.string(),
		chatbot_id: NullableString,
		type: NullableString,
		indexer: NullableString,
		indexer_id: NullableString,
		url: NullableString,
		path: NullableString,
		title: NullableString,
		status: NullableString,
		sync_frequency: NullableString,
		trained_at: NullableString,
		created_at: NullableString,
		updated_at: NullableString,
		deleted_at: NullableString,
	})
	.loose();

const chatbotId = z
	.string()
	.min(1)
	.describe('The chatbot ID, shown on the chatbot settings page');

export const coreSchemas = {
	getChatbot: {
		input: z.object({ chatbot_id: chatbotId }),
		output: ChatbotSettingsSchema,
	},
	getAnalytics: {
		input: z.object({
			chatbot_id: chatbotId,
			from: z
				.string()
				.date()
				.optional()
				.describe('Start date (YYYY-MM-DD). Defaults to 30 days ago.'),
			to: z
				.string()
				.date()
				.optional()
				.describe(
					'End date (YYYY-MM-DD). Defaults to today; the range is capped at 366 days.',
				),
		}),
		output: AnalyticsSchema,
	},
	getConversations: {
		input: z.object({
			chatbot_id: chatbotId,
			conversation_id: z
				.string()
				.optional()
				.describe('Only return messages of this conversation (visitor)'),
			include_deleted: z.boolean().optional(),
			include_sources: z.boolean().optional(),
			limit: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe('Maximum entries to return. Defaults to 10.'),
			order: z.enum(['asc', 'desc']).optional(),
		}),
		output: z.array(ConversationEntrySchema),
	},
	getEcho: {
		input: z.object({ chatbot_id: chatbotId }),
		output: z.array(UpdatedAnswerSchema),
	},
	createEcho: {
		input: z.object({
			chatbot_id: chatbotId,
			question: z.string().min(1),
			suggested_answer: z.string().min(1),
		}),
		output: z
			.object({
				message: NullableString,
				finetune: UpdatedAnswerSchema.nullish(),
			})
			.loose(),
	},
	deleteEcho: {
		input: z.object({
			chatbot_id: chatbotId,
			finetune_id: z
				.string()
				.min(1)
				.describe('ID of the updated answer to delete'),
		}),
		output: z.object({ message: NullableString }).loose(),
	},
	getLeads: {
		input: z.object({ chatbot_id: chatbotId }),
		output: z.array(LeadSchema),
	},
	getPrompts: {
		input: z.object({ chatbot_id: chatbotId }),
		output: z.array(SuggestedMessageSchema),
	},
	queryChatbot: {
		input: z.object({
			chatbot_id: chatbotId,
			prompt: z.string().min(1),
			conversation_id: z
				.string()
				.optional()
				.describe('Groups questions and answers into one conversation'),
			format: z
				.enum(['html', 'markdown'])
				.optional()
				.describe('Answer format. Defaults to markdown.'),
		}),
		output: z
			.object({
				text: NullableString,
				urls: z.array(z.string()).nullish(),
			})
			.loose(),
	},
	getSources: {
		input: z.object({ chatbot_id: chatbotId }),
		output: z.array(SourceSchema),
	},
	getUser: {
		input: z.object({}),
		output: z.object({ user: UserSchema }).loose(),
	},
	getChatbots: { input: z.object({}), output: z.array(ChatbotSchema) },
} as const;
