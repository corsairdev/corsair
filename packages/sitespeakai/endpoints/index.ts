import { AgencyClientEndpoints } from './agency/clients';
import { AgencyWebhookEndpoints } from './agency/webhooks';
import { AnalyticsEndpoints } from './analytics';
import { ChatbotEndpoints } from './chatbot';
import { ConversationEndpoints } from './conversations';
import { LeadEndpoints } from './leads';
import { PromptEndpoints } from './prompts';
import { QueryEndpoints } from './query';
import { SourceEndpoints } from './sources';
import { UpdatedAnswerEndpoints } from './updated-answers';
import { UserEndpoints } from './user';

export const Endpoints = {
	listClients: AgencyClientEndpoints.list,
	getClient: AgencyClientEndpoints.get,
	createClient: AgencyClientEndpoints.create,
	updateClient: AgencyClientEndpoints.update,
	addTopupCredits: AgencyClientEndpoints.addTopupCredits,
	listClientChatbots: AgencyClientEndpoints.listChatbots,
	createClientChatbot: AgencyClientEndpoints.createChatbot,
	pauseClient: AgencyClientEndpoints.pause,
	resumeClient: AgencyClientEndpoints.resume,
	suspendClient: AgencyClientEndpoints.suspend,
	listWebhooks: AgencyWebhookEndpoints.list,
	createWebhook: AgencyWebhookEndpoints.create,
	updateWebhook: AgencyWebhookEndpoints.update,
	deleteWebhook: AgencyWebhookEndpoints.delete,
	testWebhook: AgencyWebhookEndpoints.test,
	listWebhookDeliveries: AgencyWebhookEndpoints.listDeliveries,
	getChatbot: ChatbotEndpoints.get,
	getAnalytics: AnalyticsEndpoints.get,
	getConversations: ConversationEndpoints.list,
	getEcho: UpdatedAnswerEndpoints.list,
	createEcho: UpdatedAnswerEndpoints.create,
	deleteEcho: UpdatedAnswerEndpoints.delete,
	getLeads: LeadEndpoints.list,
	getPrompts: PromptEndpoints.list,
	queryChatbot: QueryEndpoints.ask,
	getSources: SourceEndpoints.list,
	getUser: UserEndpoints.get,
	getChatbots: UserEndpoints.listChatbots,
} as const;

export { agencySchemas } from './schemas/agency';
export { coreSchemas } from './schemas/core';
