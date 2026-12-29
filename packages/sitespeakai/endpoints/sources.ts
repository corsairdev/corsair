import { chatbotPath, coreEndpoint } from './helpers';

export const SourceEndpoints = {
	list: coreEndpoint(
		'getSources',
		'GET',
		(input) => `${chatbotPath(input.chatbot_id)}/sources`,
	),
} as const;
