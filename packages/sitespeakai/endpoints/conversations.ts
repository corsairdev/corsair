import { chatbotPath, coreEndpoint, omit } from './helpers';

export const ConversationEndpoints = {
	list: coreEndpoint(
		'getConversations',
		'GET',
		(input) => `${chatbotPath(input.chatbot_id)}/conversations`,
		undefined,
		(input) => omit(input, 'chatbot_id'),
	),
} as const;
