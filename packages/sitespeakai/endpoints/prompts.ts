import { chatbotPath, coreEndpoint } from './helpers';

export const PromptEndpoints = {
	list: coreEndpoint(
		'getPrompts',
		'GET',
		(input) => `${chatbotPath(input.chatbot_id)}/prompts`,
	),
} as const;
