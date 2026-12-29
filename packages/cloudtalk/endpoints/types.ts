import type { z } from 'zod';
import { endpointSchemas } from './catalog';
export const EndpointInputSchemas = {
	'agents.list': endpointSchemas['agents.list'].input,
	'agents.addAnAgent': endpointSchemas['agents.addAnAgent'].input,
	'agents.editAnAgent': endpointSchemas['agents.editAnAgent'].input,
	'agents.deleteAnAgent': endpointSchemas['agents.deleteAnAgent'].input,
	'groups.listGroups': endpointSchemas['groups.listGroups'].input,
	'groups.addAgentToGroup': endpointSchemas['groups.addAgentToGroup'].input,
	'groups.removeAgentFromGroup':
		endpointSchemas['groups.removeAgentFromGroup'].input,
	'bulks.contactActions': endpointSchemas['bulks.contactActions'].input,
	'campaigns.listCampaigns': endpointSchemas['campaigns.listCampaigns'].input,
	'campaigns.addCampaign': endpointSchemas['campaigns.addCampaign'].input,
	'campaigns.editCampaign': endpointSchemas['campaigns.editCampaign'].input,
	'campaigns.deleteCampaign': endpointSchemas['campaigns.deleteCampaign'].input,
	'contacts.list': endpointSchemas['contacts.list'].input,
	'contacts.create': endpointSchemas['contacts.create'].input,
	'contacts.listNotes': endpointSchemas['contacts.listNotes'].input,
	'contacts.addNote': endpointSchemas['contacts.addNote'].input,
	'contacts.editNote': endpointSchemas['contacts.editNote'].input,
	'contacts.deleteNote': endpointSchemas['contacts.deleteNote'].input,
	'contacts.listActivities': endpointSchemas['contacts.listActivities'].input,
	'contacts.addActivity': endpointSchemas['contacts.addActivity'].input,
	'contacts.editActivity': endpointSchemas['contacts.editActivity'].input,
	'contacts.deleteActivity': endpointSchemas['contacts.deleteActivity'].input,
	'numbers.unregisterANumber':
		endpointSchemas['numbers.unregisterANumber'].input,
	'utilities.listCountries': endpointSchemas['utilities.listCountries'].input,
	'utilities.listBlacklist': endpointSchemas['utilities.listBlacklist'].input,
	'utilities.addNumberToBlacklist':
		endpointSchemas['utilities.addNumberToBlacklist'].input,
	'utilities.editNumberOnBlacklist':
		endpointSchemas['utilities.editNumberOnBlacklist'].input,
	'utilities.deleteNumberFromBlacklist':
		endpointSchemas['utilities.deleteNumberFromBlacklist'].input,
	'sms.sendSms': endpointSchemas['sms.sendSms'].input,
	'calls.list': endpointSchemas['calls.list'].input,
	'calls.get': endpointSchemas['calls.get'].input,
	'calls.deleteCallRecording':
		endpointSchemas['calls.deleteCallRecording'].input,
	'calls.create': endpointSchemas['calls.create'].input,
	'calls.groupStatistics': endpointSchemas['calls.groupStatistics'].input,
	'conversationIntelligence.summary':
		endpointSchemas['conversationIntelligence.summary'].input,
	'conversationIntelligence.overallSentiment':
		endpointSchemas['conversationIntelligence.overallSentiment'].input,
	'conversationIntelligence.talkListenRatio':
		endpointSchemas['conversationIntelligence.talkListenRatio'].input,
	'conversationIntelligence.topics':
		endpointSchemas['conversationIntelligence.topics'].input,
	'conversationIntelligence.transcription':
		endpointSchemas['conversationIntelligence.transcription'].input,
	'conversationIntelligence.smartNotes':
		endpointSchemas['conversationIntelligence.smartNotes'].input,
	'voiceAgents.initiateVoiceAgentCall':
		endpointSchemas['voiceAgents.initiateVoiceAgentCall'].input,
	'voiceAgents.stopOutboundVoiceAgentCalls':
		endpointSchemas['voiceAgents.stopOutboundVoiceAgentCalls'].input,
	'voiceAgents.listVoiceAgents':
		endpointSchemas['voiceAgents.listVoiceAgents'].input,
	'voiceAgents.createAVoiceAgent':
		endpointSchemas['voiceAgents.createAVoiceAgent'].input,
	'voiceAgents.getAVoiceAgent':
		endpointSchemas['voiceAgents.getAVoiceAgent'].input,
	'voiceAgents.replaceAVoiceAgent':
		endpointSchemas['voiceAgents.replaceAVoiceAgent'].input,
	'voiceAgents.deleteAVoiceAgent':
		endpointSchemas['voiceAgents.deleteAVoiceAgent'].input,
	'voiceAgents.attachAKnowledgeBaseToAVoiceAgent':
		endpointSchemas['voiceAgents.attachAKnowledgeBaseToAVoiceAgent'].input,
	'voiceAgents.detachAKnowledgeBaseFromAVoiceAgent':
		endpointSchemas['voiceAgents.detachAKnowledgeBaseFromAVoiceAgent'].input,
	'knowledgeBases.listKnowledgeBases':
		endpointSchemas['knowledgeBases.listKnowledgeBases'].input,
	'knowledgeBases.createAKnowledgeBase':
		endpointSchemas['knowledgeBases.createAKnowledgeBase'].input,
	'knowledgeBases.uploadAKnowledgeBaseFile':
		endpointSchemas['knowledgeBases.uploadAKnowledgeBaseFile'].input,
	'knowledgeBases.deleteAKnowledgeBase':
		endpointSchemas['knowledgeBases.deleteAKnowledgeBase'].input,
	'dialerCampaigns.createADialerCampaign':
		endpointSchemas['dialerCampaigns.createADialerCampaign'].input,
	'dialerCampaigns.listDialerCampaigns':
		endpointSchemas['dialerCampaigns.listDialerCampaigns'].input,
	'dialerCampaigns.getADialerCampaign':
		endpointSchemas['dialerCampaigns.getADialerCampaign'].input,
	'dialerCampaigns.updateADialerCampaign':
		endpointSchemas['dialerCampaigns.updateADialerCampaign'].input,
	'dialerCampaigns.deleteADialerCampaign':
		endpointSchemas['dialerCampaigns.deleteADialerCampaign'].input,
	'dialerCampaigns.replaceACampaignsAssociations':
		endpointSchemas['dialerCampaigns.replaceACampaignsAssociations'].input,
	'dialerCampaigns.getACampaignsAssociations':
		endpointSchemas['dialerCampaigns.getACampaignsAssociations'].input,
	'dialerCampaigns.replaceACampaignsDispositionButtons':
		endpointSchemas['dialerCampaigns.replaceACampaignsDispositionButtons']
			.input,
	'dialerCampaigns.getACampaignsDispositionButtons':
		endpointSchemas['dialerCampaigns.getACampaignsDispositionButtons'].input,
	'dialer.listDispositionTags':
		endpointSchemas['dialer.listDispositionTags'].input,
	'dialerCampaigns.getACampaignsStatistics':
		endpointSchemas['dialerCampaigns.getACampaignsStatistics'].input,
	'dialerCampaigns.listACampaignsContacts':
		endpointSchemas['dialerCampaigns.listACampaignsContacts'].input,
	'dialerCampaigns.peekAtTheNextContactsToBeDialed':
		endpointSchemas['dialerCampaigns.peekAtTheNextContactsToBeDialed'].input,
	'dialerCampaigns.getOneCampaignContact':
		endpointSchemas['dialerCampaigns.getOneCampaignContact'].input,
	'dialerCampaigns.requestACampaignDataExport':
		endpointSchemas['dialerCampaigns.requestACampaignDataExport'].input,
	'dialerExports.getAnExportJobsStatus':
		endpointSchemas['dialerExports.getAnExportJobsStatus'].input,
	'dialerScripts.createACallScript':
		endpointSchemas['dialerScripts.createACallScript'].input,
	'dialerScripts.listCallScripts':
		endpointSchemas['dialerScripts.listCallScripts'].input,
	'dialerScripts.getACallScript':
		endpointSchemas['dialerScripts.getACallScript'].input,
	'dialerScripts.updateACallScript':
		endpointSchemas['dialerScripts.updateACallScript'].input,
	'dialerScripts.archiveACallScript':
		endpointSchemas['dialerScripts.archiveACallScript'].input,
	'dialerSurveys.createASurvey':
		endpointSchemas['dialerSurveys.createASurvey'].input,
	'dialerSurveys.listSurveys':
		endpointSchemas['dialerSurveys.listSurveys'].input,
	'dialerSurveys.getASurvey': endpointSchemas['dialerSurveys.getASurvey'].input,
	'dialerSurveys.renameOrArchiveASurvey':
		endpointSchemas['dialerSurveys.renameOrArchiveASurvey'].input,
	'dialerSurveys.replaceASurveysQuestions':
		endpointSchemas['dialerSurveys.replaceASurveysQuestions'].input,
	'webhookSubscriptions.listWebhookEventTypes':
		endpointSchemas['webhookSubscriptions.listWebhookEventTypes'].input,
	'webhookSubscriptions.listWebhookEndpoints':
		endpointSchemas['webhookSubscriptions.listWebhookEndpoints'].input,
	'webhookSubscriptions.createAWebhookEndpoint':
		endpointSchemas['webhookSubscriptions.createAWebhookEndpoint'].input,
	'webhookSubscriptions.getAWebhookEndpoint':
		endpointSchemas['webhookSubscriptions.getAWebhookEndpoint'].input,
	'webhookSubscriptions.updateAWebhookEndpoint':
		endpointSchemas['webhookSubscriptions.updateAWebhookEndpoint'].input,
	'webhookSubscriptions.deleteAWebhookEndpoint':
		endpointSchemas['webhookSubscriptions.deleteAWebhookEndpoint'].input,
	'webhookSubscriptions.sendATestEvent':
		endpointSchemas['webhookSubscriptions.sendATestEvent'].input,
	'webhookSubscriptions.listDeliveries':
		endpointSchemas['webhookSubscriptions.listDeliveries'].input,
	'webhookSubscriptions.getADelivery':
		endpointSchemas['webhookSubscriptions.getADelivery'].input,
	'webhookSubscriptions.retryADelivery':
		endpointSchemas['webhookSubscriptions.retryADelivery'].input,
	'contacts.lookUpContacts': endpointSchemas['contacts.lookUpContacts'].input,
	'contacts.bulkUpsertContacts':
		endpointSchemas['contacts.bulkUpsertContacts'].input,
	'contacts.get': endpointSchemas['contacts.get'].input,
	'contacts.update': endpointSchemas['contacts.update'].input,
	'contacts.delete': endpointSchemas['contacts.delete'].input,
	'contacts.addTagsToAContact':
		endpointSchemas['contacts.addTagsToAContact'].input,
	'contacts.removeTagsFromAContact':
		endpointSchemas['contacts.removeTagsFromAContact'].input,
	'contacts.listContactTags': endpointSchemas['contacts.listContactTags'].input,
	'contacts.createAContactTag':
		endpointSchemas['contacts.createAContactTag'].input,
	'contacts.renameAContactTag':
		endpointSchemas['contacts.renameAContactTag'].input,
	'contacts.deleteAContactTag':
		endpointSchemas['contacts.deleteAContactTag'].input,
	'contacts.listContactFields':
		endpointSchemas['contacts.listContactFields'].input,
	'callTags.listCallTags': endpointSchemas['callTags.listCallTags'].input,
	'callTags.listACallsTags': endpointSchemas['callTags.listACallsTags'].input,
	'callTags.addTagsToACall': endpointSchemas['callTags.addTagsToACall'].input,
	'callTags.removeTagsFromACall':
		endpointSchemas['callTags.removeTagsFromACall'].input,
	'insightCards.sendAnInsightCard':
		endpointSchemas['insightCards.sendAnInsightCard'].input,
	'userStatus.listUserStatuses':
		endpointSchemas['userStatus.listUserStatuses'].input,
	'userStatus.getAUsersStatus':
		endpointSchemas['userStatus.getAUsersStatus'].input,
	'userStatus.setAUsersStatus':
		endpointSchemas['userStatus.setAUsersStatus'].input,
	'userStatus.listUserStatusTypes':
		endpointSchemas['userStatus.listUserStatusTypes'].input,
	'messages.send': endpointSchemas['messages.send'].input,
	'messages.listMessages': endpointSchemas['messages.listMessages'].input,
	'messages.bulkSendMessages':
		endpointSchemas['messages.bulkSendMessages'].input,
	'messages.get': endpointSchemas['messages.get'].input,
	'conversations.listConversations':
		endpointSchemas['conversations.listConversations'].input,
	'conversations.lookUpConversations':
		endpointSchemas['conversations.lookUpConversations'].input,
	'conversations.getAConversation':
		endpointSchemas['conversations.getAConversation'].input,
	'conversations.markAConversationRead':
		endpointSchemas['conversations.markAConversationRead'].input,
	'conversations.listAConversationsMessages':
		endpointSchemas['conversations.listAConversationsMessages'].input,
	'messages.listWhatsAppTemplates':
		endpointSchemas['messages.listWhatsAppTemplates'].input,
	'messages.uploadMedia': endpointSchemas['messages.uploadMedia'].input,
	'numbers.listAndSearchNumbers':
		endpointSchemas['numbers.listAndSearchNumbers'].input,
	'numbers.getANumber': endpointSchemas['numbers.getANumber'].input,
	'numbers.updateANumber': endpointSchemas['numbers.updateANumber'].input,
	'numbers.listTheUsersOfANumber':
		endpointSchemas['numbers.listTheUsersOfANumber'].input,
	'callFlows.getANumbersCallFlow':
		endpointSchemas['callFlows.getANumbersCallFlow'].input,
	'callFlows.replaceANumbersCallFlow':
		endpointSchemas['callFlows.replaceANumbersCallFlow'].input,
	'callFlows.deleteANumbersCallFlow':
		endpointSchemas['callFlows.deleteANumbersCallFlow'].input,
	'callFlows.validateACallFlow':
		endpointSchemas['callFlows.validateACallFlow'].input,
	'callFlows.listCallFlowStepTypes':
		endpointSchemas['callFlows.listCallFlowStepTypes'].input,
	'callFlows.listCallFlowVersions':
		endpointSchemas['callFlows.listCallFlowVersions'].input,
	'callFlows.getACallFlowVersion':
		endpointSchemas['callFlows.getACallFlowVersion'].input,
	'callFlows.restoreACallFlowVersion':
		endpointSchemas['callFlows.restoreACallFlowVersion'].input,
	'callFlows.publishACallFlowDraft':
		endpointSchemas['callFlows.publishACallFlowDraft'].input,
	'callFlows.listVoicemailBoxes':
		endpointSchemas['callFlows.listVoicemailBoxes'].input,
	'businessHours.getCompanyBusinessHours':
		endpointSchemas['businessHours.getCompanyBusinessHours'].input,
	'businessHours.replaceCompanyBusinessHours':
		endpointSchemas['businessHours.replaceCompanyBusinessHours'].input,
	'businessHours.getANumbersBusinessHours':
		endpointSchemas['businessHours.getANumbersBusinessHours'].input,
	'businessHours.replaceANumbersBusinessHours':
		endpointSchemas['businessHours.replaceANumbersBusinessHours'].input,
	'businessHours.listPublicHolidays':
		endpointSchemas['businessHours.listPublicHolidays'].input,
	'sounds.listSounds': endpointSchemas['sounds.listSounds'].input,
	'sounds.createASound': endpointSchemas['sounds.createASound'].input,
	'sounds.getASound': endpointSchemas['sounds.getASound'].input,
	'sounds.download': endpointSchemas['sounds.download'].input,
	'sounds.renameASound': endpointSchemas['sounds.renameASound'].input,
	'sounds.deleteASound': endpointSchemas['sounds.deleteASound'].input,
	'sounds.listTextToSpeechVoices':
		endpointSchemas['sounds.listTextToSpeechVoices'].input,
	'sounds.uploadASoundFile': endpointSchemas['sounds.uploadASoundFile'].input,
};
export const EndpointOutputSchemas = {
	'agents.list': endpointSchemas['agents.list'].output,
	'agents.addAnAgent': endpointSchemas['agents.addAnAgent'].output,
	'agents.editAnAgent': endpointSchemas['agents.editAnAgent'].output,
	'agents.deleteAnAgent': endpointSchemas['agents.deleteAnAgent'].output,
	'groups.listGroups': endpointSchemas['groups.listGroups'].output,
	'groups.addAgentToGroup': endpointSchemas['groups.addAgentToGroup'].output,
	'groups.removeAgentFromGroup':
		endpointSchemas['groups.removeAgentFromGroup'].output,
	'bulks.contactActions': endpointSchemas['bulks.contactActions'].output,
	'campaigns.listCampaigns': endpointSchemas['campaigns.listCampaigns'].output,
	'campaigns.addCampaign': endpointSchemas['campaigns.addCampaign'].output,
	'campaigns.editCampaign': endpointSchemas['campaigns.editCampaign'].output,
	'campaigns.deleteCampaign':
		endpointSchemas['campaigns.deleteCampaign'].output,
	'contacts.list': endpointSchemas['contacts.list'].output,
	'contacts.create': endpointSchemas['contacts.create'].output,
	'contacts.listNotes': endpointSchemas['contacts.listNotes'].output,
	'contacts.addNote': endpointSchemas['contacts.addNote'].output,
	'contacts.editNote': endpointSchemas['contacts.editNote'].output,
	'contacts.deleteNote': endpointSchemas['contacts.deleteNote'].output,
	'contacts.listActivities': endpointSchemas['contacts.listActivities'].output,
	'contacts.addActivity': endpointSchemas['contacts.addActivity'].output,
	'contacts.editActivity': endpointSchemas['contacts.editActivity'].output,
	'contacts.deleteActivity': endpointSchemas['contacts.deleteActivity'].output,
	'numbers.unregisterANumber':
		endpointSchemas['numbers.unregisterANumber'].output,
	'utilities.listCountries': endpointSchemas['utilities.listCountries'].output,
	'utilities.listBlacklist': endpointSchemas['utilities.listBlacklist'].output,
	'utilities.addNumberToBlacklist':
		endpointSchemas['utilities.addNumberToBlacklist'].output,
	'utilities.editNumberOnBlacklist':
		endpointSchemas['utilities.editNumberOnBlacklist'].output,
	'utilities.deleteNumberFromBlacklist':
		endpointSchemas['utilities.deleteNumberFromBlacklist'].output,
	'sms.sendSms': endpointSchemas['sms.sendSms'].output,
	'calls.list': endpointSchemas['calls.list'].output,
	'calls.get': endpointSchemas['calls.get'].output,
	'calls.deleteCallRecording':
		endpointSchemas['calls.deleteCallRecording'].output,
	'calls.create': endpointSchemas['calls.create'].output,
	'calls.groupStatistics': endpointSchemas['calls.groupStatistics'].output,
	'conversationIntelligence.summary':
		endpointSchemas['conversationIntelligence.summary'].output,
	'conversationIntelligence.overallSentiment':
		endpointSchemas['conversationIntelligence.overallSentiment'].output,
	'conversationIntelligence.talkListenRatio':
		endpointSchemas['conversationIntelligence.talkListenRatio'].output,
	'conversationIntelligence.topics':
		endpointSchemas['conversationIntelligence.topics'].output,
	'conversationIntelligence.transcription':
		endpointSchemas['conversationIntelligence.transcription'].output,
	'conversationIntelligence.smartNotes':
		endpointSchemas['conversationIntelligence.smartNotes'].output,
	'voiceAgents.initiateVoiceAgentCall':
		endpointSchemas['voiceAgents.initiateVoiceAgentCall'].output,
	'voiceAgents.stopOutboundVoiceAgentCalls':
		endpointSchemas['voiceAgents.stopOutboundVoiceAgentCalls'].output,
	'voiceAgents.listVoiceAgents':
		endpointSchemas['voiceAgents.listVoiceAgents'].output,
	'voiceAgents.createAVoiceAgent':
		endpointSchemas['voiceAgents.createAVoiceAgent'].output,
	'voiceAgents.getAVoiceAgent':
		endpointSchemas['voiceAgents.getAVoiceAgent'].output,
	'voiceAgents.replaceAVoiceAgent':
		endpointSchemas['voiceAgents.replaceAVoiceAgent'].output,
	'voiceAgents.deleteAVoiceAgent':
		endpointSchemas['voiceAgents.deleteAVoiceAgent'].output,
	'voiceAgents.attachAKnowledgeBaseToAVoiceAgent':
		endpointSchemas['voiceAgents.attachAKnowledgeBaseToAVoiceAgent'].output,
	'voiceAgents.detachAKnowledgeBaseFromAVoiceAgent':
		endpointSchemas['voiceAgents.detachAKnowledgeBaseFromAVoiceAgent'].output,
	'knowledgeBases.listKnowledgeBases':
		endpointSchemas['knowledgeBases.listKnowledgeBases'].output,
	'knowledgeBases.createAKnowledgeBase':
		endpointSchemas['knowledgeBases.createAKnowledgeBase'].output,
	'knowledgeBases.uploadAKnowledgeBaseFile':
		endpointSchemas['knowledgeBases.uploadAKnowledgeBaseFile'].output,
	'knowledgeBases.deleteAKnowledgeBase':
		endpointSchemas['knowledgeBases.deleteAKnowledgeBase'].output,
	'dialerCampaigns.createADialerCampaign':
		endpointSchemas['dialerCampaigns.createADialerCampaign'].output,
	'dialerCampaigns.listDialerCampaigns':
		endpointSchemas['dialerCampaigns.listDialerCampaigns'].output,
	'dialerCampaigns.getADialerCampaign':
		endpointSchemas['dialerCampaigns.getADialerCampaign'].output,
	'dialerCampaigns.updateADialerCampaign':
		endpointSchemas['dialerCampaigns.updateADialerCampaign'].output,
	'dialerCampaigns.deleteADialerCampaign':
		endpointSchemas['dialerCampaigns.deleteADialerCampaign'].output,
	'dialerCampaigns.replaceACampaignsAssociations':
		endpointSchemas['dialerCampaigns.replaceACampaignsAssociations'].output,
	'dialerCampaigns.getACampaignsAssociations':
		endpointSchemas['dialerCampaigns.getACampaignsAssociations'].output,
	'dialerCampaigns.replaceACampaignsDispositionButtons':
		endpointSchemas['dialerCampaigns.replaceACampaignsDispositionButtons']
			.output,
	'dialerCampaigns.getACampaignsDispositionButtons':
		endpointSchemas['dialerCampaigns.getACampaignsDispositionButtons'].output,
	'dialer.listDispositionTags':
		endpointSchemas['dialer.listDispositionTags'].output,
	'dialerCampaigns.getACampaignsStatistics':
		endpointSchemas['dialerCampaigns.getACampaignsStatistics'].output,
	'dialerCampaigns.listACampaignsContacts':
		endpointSchemas['dialerCampaigns.listACampaignsContacts'].output,
	'dialerCampaigns.peekAtTheNextContactsToBeDialed':
		endpointSchemas['dialerCampaigns.peekAtTheNextContactsToBeDialed'].output,
	'dialerCampaigns.getOneCampaignContact':
		endpointSchemas['dialerCampaigns.getOneCampaignContact'].output,
	'dialerCampaigns.requestACampaignDataExport':
		endpointSchemas['dialerCampaigns.requestACampaignDataExport'].output,
	'dialerExports.getAnExportJobsStatus':
		endpointSchemas['dialerExports.getAnExportJobsStatus'].output,
	'dialerScripts.createACallScript':
		endpointSchemas['dialerScripts.createACallScript'].output,
	'dialerScripts.listCallScripts':
		endpointSchemas['dialerScripts.listCallScripts'].output,
	'dialerScripts.getACallScript':
		endpointSchemas['dialerScripts.getACallScript'].output,
	'dialerScripts.updateACallScript':
		endpointSchemas['dialerScripts.updateACallScript'].output,
	'dialerScripts.archiveACallScript':
		endpointSchemas['dialerScripts.archiveACallScript'].output,
	'dialerSurveys.createASurvey':
		endpointSchemas['dialerSurveys.createASurvey'].output,
	'dialerSurveys.listSurveys':
		endpointSchemas['dialerSurveys.listSurveys'].output,
	'dialerSurveys.getASurvey':
		endpointSchemas['dialerSurveys.getASurvey'].output,
	'dialerSurveys.renameOrArchiveASurvey':
		endpointSchemas['dialerSurveys.renameOrArchiveASurvey'].output,
	'dialerSurveys.replaceASurveysQuestions':
		endpointSchemas['dialerSurveys.replaceASurveysQuestions'].output,
	'webhookSubscriptions.listWebhookEventTypes':
		endpointSchemas['webhookSubscriptions.listWebhookEventTypes'].output,
	'webhookSubscriptions.listWebhookEndpoints':
		endpointSchemas['webhookSubscriptions.listWebhookEndpoints'].output,
	'webhookSubscriptions.createAWebhookEndpoint':
		endpointSchemas['webhookSubscriptions.createAWebhookEndpoint'].output,
	'webhookSubscriptions.getAWebhookEndpoint':
		endpointSchemas['webhookSubscriptions.getAWebhookEndpoint'].output,
	'webhookSubscriptions.updateAWebhookEndpoint':
		endpointSchemas['webhookSubscriptions.updateAWebhookEndpoint'].output,
	'webhookSubscriptions.deleteAWebhookEndpoint':
		endpointSchemas['webhookSubscriptions.deleteAWebhookEndpoint'].output,
	'webhookSubscriptions.sendATestEvent':
		endpointSchemas['webhookSubscriptions.sendATestEvent'].output,
	'webhookSubscriptions.listDeliveries':
		endpointSchemas['webhookSubscriptions.listDeliveries'].output,
	'webhookSubscriptions.getADelivery':
		endpointSchemas['webhookSubscriptions.getADelivery'].output,
	'webhookSubscriptions.retryADelivery':
		endpointSchemas['webhookSubscriptions.retryADelivery'].output,
	'contacts.lookUpContacts': endpointSchemas['contacts.lookUpContacts'].output,
	'contacts.bulkUpsertContacts':
		endpointSchemas['contacts.bulkUpsertContacts'].output,
	'contacts.get': endpointSchemas['contacts.get'].output,
	'contacts.update': endpointSchemas['contacts.update'].output,
	'contacts.delete': endpointSchemas['contacts.delete'].output,
	'contacts.addTagsToAContact':
		endpointSchemas['contacts.addTagsToAContact'].output,
	'contacts.removeTagsFromAContact':
		endpointSchemas['contacts.removeTagsFromAContact'].output,
	'contacts.listContactTags':
		endpointSchemas['contacts.listContactTags'].output,
	'contacts.createAContactTag':
		endpointSchemas['contacts.createAContactTag'].output,
	'contacts.renameAContactTag':
		endpointSchemas['contacts.renameAContactTag'].output,
	'contacts.deleteAContactTag':
		endpointSchemas['contacts.deleteAContactTag'].output,
	'contacts.listContactFields':
		endpointSchemas['contacts.listContactFields'].output,
	'callTags.listCallTags': endpointSchemas['callTags.listCallTags'].output,
	'callTags.listACallsTags': endpointSchemas['callTags.listACallsTags'].output,
	'callTags.addTagsToACall': endpointSchemas['callTags.addTagsToACall'].output,
	'callTags.removeTagsFromACall':
		endpointSchemas['callTags.removeTagsFromACall'].output,
	'insightCards.sendAnInsightCard':
		endpointSchemas['insightCards.sendAnInsightCard'].output,
	'userStatus.listUserStatuses':
		endpointSchemas['userStatus.listUserStatuses'].output,
	'userStatus.getAUsersStatus':
		endpointSchemas['userStatus.getAUsersStatus'].output,
	'userStatus.setAUsersStatus':
		endpointSchemas['userStatus.setAUsersStatus'].output,
	'userStatus.listUserStatusTypes':
		endpointSchemas['userStatus.listUserStatusTypes'].output,
	'messages.send': endpointSchemas['messages.send'].output,
	'messages.listMessages': endpointSchemas['messages.listMessages'].output,
	'messages.bulkSendMessages':
		endpointSchemas['messages.bulkSendMessages'].output,
	'messages.get': endpointSchemas['messages.get'].output,
	'conversations.listConversations':
		endpointSchemas['conversations.listConversations'].output,
	'conversations.lookUpConversations':
		endpointSchemas['conversations.lookUpConversations'].output,
	'conversations.getAConversation':
		endpointSchemas['conversations.getAConversation'].output,
	'conversations.markAConversationRead':
		endpointSchemas['conversations.markAConversationRead'].output,
	'conversations.listAConversationsMessages':
		endpointSchemas['conversations.listAConversationsMessages'].output,
	'messages.listWhatsAppTemplates':
		endpointSchemas['messages.listWhatsAppTemplates'].output,
	'messages.uploadMedia': endpointSchemas['messages.uploadMedia'].output,
	'numbers.listAndSearchNumbers':
		endpointSchemas['numbers.listAndSearchNumbers'].output,
	'numbers.getANumber': endpointSchemas['numbers.getANumber'].output,
	'numbers.updateANumber': endpointSchemas['numbers.updateANumber'].output,
	'numbers.listTheUsersOfANumber':
		endpointSchemas['numbers.listTheUsersOfANumber'].output,
	'callFlows.getANumbersCallFlow':
		endpointSchemas['callFlows.getANumbersCallFlow'].output,
	'callFlows.replaceANumbersCallFlow':
		endpointSchemas['callFlows.replaceANumbersCallFlow'].output,
	'callFlows.deleteANumbersCallFlow':
		endpointSchemas['callFlows.deleteANumbersCallFlow'].output,
	'callFlows.validateACallFlow':
		endpointSchemas['callFlows.validateACallFlow'].output,
	'callFlows.listCallFlowStepTypes':
		endpointSchemas['callFlows.listCallFlowStepTypes'].output,
	'callFlows.listCallFlowVersions':
		endpointSchemas['callFlows.listCallFlowVersions'].output,
	'callFlows.getACallFlowVersion':
		endpointSchemas['callFlows.getACallFlowVersion'].output,
	'callFlows.restoreACallFlowVersion':
		endpointSchemas['callFlows.restoreACallFlowVersion'].output,
	'callFlows.publishACallFlowDraft':
		endpointSchemas['callFlows.publishACallFlowDraft'].output,
	'callFlows.listVoicemailBoxes':
		endpointSchemas['callFlows.listVoicemailBoxes'].output,
	'businessHours.getCompanyBusinessHours':
		endpointSchemas['businessHours.getCompanyBusinessHours'].output,
	'businessHours.replaceCompanyBusinessHours':
		endpointSchemas['businessHours.replaceCompanyBusinessHours'].output,
	'businessHours.getANumbersBusinessHours':
		endpointSchemas['businessHours.getANumbersBusinessHours'].output,
	'businessHours.replaceANumbersBusinessHours':
		endpointSchemas['businessHours.replaceANumbersBusinessHours'].output,
	'businessHours.listPublicHolidays':
		endpointSchemas['businessHours.listPublicHolidays'].output,
	'sounds.listSounds': endpointSchemas['sounds.listSounds'].output,
	'sounds.createASound': endpointSchemas['sounds.createASound'].output,
	'sounds.getASound': endpointSchemas['sounds.getASound'].output,
	'sounds.download': endpointSchemas['sounds.download'].output,
	'sounds.renameASound': endpointSchemas['sounds.renameASound'].output,
	'sounds.deleteASound': endpointSchemas['sounds.deleteASound'].output,
	'sounds.listTextToSpeechVoices':
		endpointSchemas['sounds.listTextToSpeechVoices'].output,
	'sounds.uploadASoundFile': endpointSchemas['sounds.uploadASoundFile'].output,
};
export type CloudtalkOperationId = keyof typeof EndpointInputSchemas;
export type CloudtalkEndpointInputs = {
	[K in CloudtalkOperationId]: z.input<(typeof EndpointInputSchemas)[K]>;
};
export type CloudtalkEndpointOutputs = {
	[K in CloudtalkOperationId]: z.output<(typeof EndpointOutputSchemas)[K]>;
};
