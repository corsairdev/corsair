import { coreEndpoint } from './helpers';

export const UserEndpoints = {
	get: coreEndpoint('getUser', 'GET', () => 'me'),
	listChatbots: coreEndpoint('getChatbots', 'GET', () => 'me/chatbots'),
} as const;
