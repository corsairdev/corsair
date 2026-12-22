import { chatbotPath, coreEndpoint, omit } from './helpers';

export const AnalyticsEndpoints = {
	get: coreEndpoint(
		'getAnalytics',
		'GET',
		(input) => `${chatbotPath(input.chatbot_id)}/analytics`,
		undefined,
		(input) => omit(input, 'chatbot_id'),
	),
} as const;
