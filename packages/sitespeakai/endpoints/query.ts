import { chatbotPath, coreEndpoint, omit } from './helpers';

export const QueryEndpoints = {
	ask: coreEndpoint(
		'queryChatbot',
		'POST',
		(input) => `${chatbotPath(input.chatbot_id)}/query`,
		(input) => omit(input, 'chatbot_id'),
	),
} as const;
