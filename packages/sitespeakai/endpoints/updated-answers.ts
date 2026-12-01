import { pathSegment } from '../client';
import { chatbotPath, coreEndpoint, omit } from './helpers';

export const UpdatedAnswerEndpoints = {
	list: coreEndpoint(
		'getEcho',
		'GET',
		(input) => `${chatbotPath(input.chatbot_id)}/finetunes`,
	),
	create: coreEndpoint(
		'createEcho',
		'POST',
		(input) => `${chatbotPath(input.chatbot_id)}/finetunes`,
		(input) => omit(input, 'chatbot_id'),
	),
	delete: coreEndpoint(
		'deleteEcho',
		'DELETE',
		(input) =>
			`${chatbotPath(input.chatbot_id)}/finetunes/${pathSegment(input.finetune_id)}`,
	),
} as const;
