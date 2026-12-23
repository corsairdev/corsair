import { chatbotPath, coreEndpoint } from './helpers';

export const LeadEndpoints = {
	list: coreEndpoint(
		'getLeads',
		'GET',
		(input) => `${chatbotPath(input.chatbot_id)}/leads`,
	),
} as const;
