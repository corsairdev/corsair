import { chatbotPath, coreEndpoint } from './helpers';

export const ChatbotEndpoints = {
	get: coreEndpoint('getChatbot', 'GET', (input) =>
		chatbotPath(input.chatbot_id),
	),
} as const;
