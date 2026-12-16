import type { z } from 'zod';
import { endpointSchemas } from './catalog';
export const EndpointInputSchemas = {
	'calls.list': endpointSchemas['calls.list'].input,
	'calls.get': endpointSchemas['calls.get'].input,
	'calls.update': endpointSchemas['calls.update'].input,
	'calls.getCallJourney': endpointSchemas['calls.getCallJourney'].input,
	'calls.getVoiceAgentData': endpointSchemas['calls.getVoiceAgentData'].input,
	'contacts.list': endpointSchemas['contacts.list'].input,
	'contacts.create': endpointSchemas['contacts.create'].input,
	'contacts.update': endpointSchemas['contacts.update'].input,
	'contacts.delete': endpointSchemas['contacts.delete'].input,
	'contacts.get': endpointSchemas['contacts.get'].input,
	'contacts.updateContactStatus':
		endpointSchemas['contacts.updateContactStatus'].input,
	'contacts.bulkAddContactsToBlacklist':
		endpointSchemas['contacts.bulkAddContactsToBlacklist'].input,
	'contacts.listBlacklistContacts':
		endpointSchemas['contacts.listBlacklistContacts'].input,
	'phoneNumbers.listAllPhoneNumbers':
		endpointSchemas['phoneNumbers.listAllPhoneNumbers'].input,
	'phoneNumbers.getAPhoneNumber':
		endpointSchemas['phoneNumbers.getAPhoneNumber'].input,
	'phoneNumbers.detectIncomingNumber':
		endpointSchemas['phoneNumbers.detectIncomingNumber'].input,
	'rcs.list': endpointSchemas['rcs.list'].input,
	'rcs.get': endpointSchemas['rcs.get'].input,
	'rcs.sendMessage': endpointSchemas['rcs.sendMessage'].input,
	'rcsTemplates.listAllTemplates':
		endpointSchemas['rcsTemplates.listAllTemplates'].input,
	'rcsTemplates.createACardTemplate':
		endpointSchemas['rcsTemplates.createACardTemplate'].input,
	'rcsTemplates.createACarouselTemplate':
		endpointSchemas['rcsTemplates.createACarouselTemplate'].input,
	'rcsTemplates.createAMediaTemplate':
		endpointSchemas['rcsTemplates.createAMediaTemplate'].input,
	'rcsTemplates.createATextTemplate':
		endpointSchemas['rcsTemplates.createATextTemplate'].input,
	'rcs.listRCSSenders': endpointSchemas['rcs.listRCSSenders'].input,
	'specialDates.listAllSpecialDates':
		endpointSchemas['specialDates.listAllSpecialDates'].input,
	'specialDates.createASpecialDate':
		endpointSchemas['specialDates.createASpecialDate'].input,
	'specialDates.deleteASpecialDate':
		endpointSchemas['specialDates.deleteASpecialDate'].input,
	'specialDates.getASpecialDate':
		endpointSchemas['specialDates.getASpecialDate'].input,
	'specialDates.updateASpecialDate':
		endpointSchemas['specialDates.updateASpecialDate'].input,
	'callAnalytics.accountAnalytics':
		endpointSchemas['callAnalytics.accountAnalytics'].input,
	'callAnalytics.agentAnalytics':
		endpointSchemas['callAnalytics.agentAnalytics'].input,
	'callAnalytics.numberAnalytics':
		endpointSchemas['callAnalytics.numberAnalytics'].input,
	'sms.list': endpointSchemas['sms.list'].input,
	'sms.get': endpointSchemas['sms.get'].input,
	'sms.checkReply': endpointSchemas['sms.checkReply'].input,
	'sms.send': endpointSchemas['sms.send'].input,
	'smsTags.listAllTags': endpointSchemas['smsTags.listAllTags'].input,
	'smsTags.createATag': endpointSchemas['smsTags.createATag'].input,
	'smsTags.getATag': endpointSchemas['smsTags.getATag'].input,
	'smsTags.deleteATag': endpointSchemas['smsTags.deleteATag'].input,
	'smsThreads.listAllThreads':
		endpointSchemas['smsThreads.listAllThreads'].input,
	'smsThreads.getAThread': endpointSchemas['smsThreads.getAThread'].input,
	'smsThreads.addTagToThread':
		endpointSchemas['smsThreads.addTagToThread'].input,
	'smsThreads.removeTagFromThread':
		endpointSchemas['smsThreads.removeTagFromThread'].input,
	'smsGroups.listAllGroups': endpointSchemas['smsGroups.listAllGroups'].input,
	'smsGroups.createAGroup': endpointSchemas['smsGroups.createAGroup'].input,
	'smsGroups.getAGroup': endpointSchemas['smsGroups.getAGroup'].input,
	'smsGroups.deleteAGroup': endpointSchemas['smsGroups.deleteAGroup'].input,
	'smsGroups.listGroupMessages':
		endpointSchemas['smsGroups.listGroupMessages'].input,
	'smsGroups.sendMessageInAGroup':
		endpointSchemas['smsGroups.sendMessageInAGroup'].input,
	'smsGroups.getAGroupMessage':
		endpointSchemas['smsGroups.getAGroupMessage'].input,
	'smsGroups.addMembersToAGroup':
		endpointSchemas['smsGroups.addMembersToAGroup'].input,
	'smsGroups.removeMembersFromAGroup':
		endpointSchemas['smsGroups.removeMembersFromAGroup'].input,
	'userGroups.listAllUserGroups':
		endpointSchemas['userGroups.listAllUserGroups'].input,
	'userGroups.createAUserGroup':
		endpointSchemas['userGroups.createAUserGroup'].input,
	'userGroups.getAUserGroup': endpointSchemas['userGroups.getAUserGroup'].input,
	'userGroups.updateAUserGroup':
		endpointSchemas['userGroups.updateAUserGroup'].input,
	'userGroups.deleteAUserGroup':
		endpointSchemas['userGroups.deleteAUserGroup'].input,
	'userGroups.addMembersToAUserGroup':
		endpointSchemas['userGroups.addMembersToAUserGroup'].input,
	'userGroups.removeMembersFromAUserGroup':
		endpointSchemas['userGroups.removeMembersFromAUserGroup'].input,
	'users.list': endpointSchemas['users.list'].input,
	'users.get': endpointSchemas['users.get'].input,
	'users.updateUserAvailability':
		endpointSchemas['users.updateUserAvailability'].input,
	'voiceAgents.listAllVoiceAgents':
		endpointSchemas['voiceAgents.listAllVoiceAgents'].input,
	'voiceAgents.initiateACall':
		endpointSchemas['voiceAgents.initiateACall'].input,
	'whatsapp.list': endpointSchemas['whatsapp.list'].input,
	'whatsapp.get': endpointSchemas['whatsapp.get'].input,
	'whatsapp.sendMessage': endpointSchemas['whatsapp.sendMessage'].input,
	'whatsappTemplates.listAllTemplates':
		endpointSchemas['whatsappTemplates.listAllTemplates'].input,
	'whatsapp.checkMessageReply':
		endpointSchemas['whatsapp.checkMessageReply'].input,
	'dialerCalls.list': endpointSchemas['dialerCalls.list'].input,
	'dialerCalls.get': endpointSchemas['dialerCalls.get'].input,
	'dialerCampaigns.listAllCampaigns':
		endpointSchemas['dialerCampaigns.listAllCampaigns'].input,
	'dialerCampaigns.createCampaign':
		endpointSchemas['dialerCampaigns.createCampaign'].input,
	'dialerCampaigns.getACampaign':
		endpointSchemas['dialerCampaigns.getACampaign'].input,
	'dialerCampaigns.updateCampaign':
		endpointSchemas['dialerCampaigns.updateCampaign'].input,
	'dialerCampaigns.listCampaignContacts':
		endpointSchemas['dialerCampaigns.listCampaignContacts'].input,
	'dialerCampaigns.addContactToACampaign':
		endpointSchemas['dialerCampaigns.addContactToACampaign'].input,
	'dialerCampaigns.removeContactFromACampaign':
		endpointSchemas['dialerCampaigns.removeContactFromACampaign'].input,
	'dialerContacts.list': endpointSchemas['dialerContacts.list'].input,
	'dialerContacts.create': endpointSchemas['dialerContacts.create'].input,
	'dialerContacts.get': endpointSchemas['dialerContacts.get'].input,
	'dialerContacts.update': endpointSchemas['dialerContacts.update'].input,
	'dialerContacts.delete': endpointSchemas['dialerContacts.delete'].input,
	'dialerContacts.bulkImportContacts':
		endpointSchemas['dialerContacts.bulkImportContacts'].input,
	'dialerContacts.getBulkImportStatus':
		endpointSchemas['dialerContacts.getBulkImportStatus'].input,
	'dialerContacts.bulkAddContactsToDNCA':
		endpointSchemas['dialerContacts.bulkAddContactsToDNCA'].input,
	'dialerContacts.listContactCustomFields':
		endpointSchemas['dialerContacts.listContactCustomFields'].input,
	'dialerCampaigns.updateContactsTimeZone':
		endpointSchemas['dialerCampaigns.updateContactsTimeZone'].input,
	'dialerContacts.bulkDeleteContacts':
		endpointSchemas['dialerContacts.bulkDeleteContacts'].input,
	'dialerAnalytics.agentAnalytics':
		endpointSchemas['dialerAnalytics.agentAnalytics'].input,
	'conversationIntelligence.listCalls':
		endpointSchemas['conversationIntelligence.listCalls'].input,
	'conversationIntelligence.getCall':
		endpointSchemas['conversationIntelligence.getCall'].input,
	'conversationIntelligence.listMeetings':
		endpointSchemas['conversationIntelligence.listMeetings'].input,
	'conversationIntelligence.getMeeting':
		endpointSchemas['conversationIntelligence.getMeeting'].input,
	'appointments.listAvailableSlots':
		endpointSchemas['appointments.listAvailableSlots'].input,
	'appointments.createAnAppointment':
		endpointSchemas['appointments.createAnAppointment'].input,
	'appointments.getAnAppointment':
		endpointSchemas['appointments.getAnAppointment'].input,
	'webhookSubscriptions.list':
		endpointSchemas['webhookSubscriptions.list'].input,
	'webhookSubscriptions.create':
		endpointSchemas['webhookSubscriptions.create'].input,
	'webhookSubscriptions.delete':
		endpointSchemas['webhookSubscriptions.delete'].input,
};
export const EndpointOutputSchemas = {
	'calls.list': endpointSchemas['calls.list'].output,
	'calls.get': endpointSchemas['calls.get'].output,
	'calls.update': endpointSchemas['calls.update'].output,
	'calls.getCallJourney': endpointSchemas['calls.getCallJourney'].output,
	'calls.getVoiceAgentData': endpointSchemas['calls.getVoiceAgentData'].output,
	'contacts.list': endpointSchemas['contacts.list'].output,
	'contacts.create': endpointSchemas['contacts.create'].output,
	'contacts.update': endpointSchemas['contacts.update'].output,
	'contacts.delete': endpointSchemas['contacts.delete'].output,
	'contacts.get': endpointSchemas['contacts.get'].output,
	'contacts.updateContactStatus':
		endpointSchemas['contacts.updateContactStatus'].output,
	'contacts.bulkAddContactsToBlacklist':
		endpointSchemas['contacts.bulkAddContactsToBlacklist'].output,
	'contacts.listBlacklistContacts':
		endpointSchemas['contacts.listBlacklistContacts'].output,
	'phoneNumbers.listAllPhoneNumbers':
		endpointSchemas['phoneNumbers.listAllPhoneNumbers'].output,
	'phoneNumbers.getAPhoneNumber':
		endpointSchemas['phoneNumbers.getAPhoneNumber'].output,
	'phoneNumbers.detectIncomingNumber':
		endpointSchemas['phoneNumbers.detectIncomingNumber'].output,
	'rcs.list': endpointSchemas['rcs.list'].output,
	'rcs.get': endpointSchemas['rcs.get'].output,
	'rcs.sendMessage': endpointSchemas['rcs.sendMessage'].output,
	'rcsTemplates.listAllTemplates':
		endpointSchemas['rcsTemplates.listAllTemplates'].output,
	'rcsTemplates.createACardTemplate':
		endpointSchemas['rcsTemplates.createACardTemplate'].output,
	'rcsTemplates.createACarouselTemplate':
		endpointSchemas['rcsTemplates.createACarouselTemplate'].output,
	'rcsTemplates.createAMediaTemplate':
		endpointSchemas['rcsTemplates.createAMediaTemplate'].output,
	'rcsTemplates.createATextTemplate':
		endpointSchemas['rcsTemplates.createATextTemplate'].output,
	'rcs.listRCSSenders': endpointSchemas['rcs.listRCSSenders'].output,
	'specialDates.listAllSpecialDates':
		endpointSchemas['specialDates.listAllSpecialDates'].output,
	'specialDates.createASpecialDate':
		endpointSchemas['specialDates.createASpecialDate'].output,
	'specialDates.deleteASpecialDate':
		endpointSchemas['specialDates.deleteASpecialDate'].output,
	'specialDates.getASpecialDate':
		endpointSchemas['specialDates.getASpecialDate'].output,
	'specialDates.updateASpecialDate':
		endpointSchemas['specialDates.updateASpecialDate'].output,
	'callAnalytics.accountAnalytics':
		endpointSchemas['callAnalytics.accountAnalytics'].output,
	'callAnalytics.agentAnalytics':
		endpointSchemas['callAnalytics.agentAnalytics'].output,
	'callAnalytics.numberAnalytics':
		endpointSchemas['callAnalytics.numberAnalytics'].output,
	'sms.list': endpointSchemas['sms.list'].output,
	'sms.get': endpointSchemas['sms.get'].output,
	'sms.checkReply': endpointSchemas['sms.checkReply'].output,
	'sms.send': endpointSchemas['sms.send'].output,
	'smsTags.listAllTags': endpointSchemas['smsTags.listAllTags'].output,
	'smsTags.createATag': endpointSchemas['smsTags.createATag'].output,
	'smsTags.getATag': endpointSchemas['smsTags.getATag'].output,
	'smsTags.deleteATag': endpointSchemas['smsTags.deleteATag'].output,
	'smsThreads.listAllThreads':
		endpointSchemas['smsThreads.listAllThreads'].output,
	'smsThreads.getAThread': endpointSchemas['smsThreads.getAThread'].output,
	'smsThreads.addTagToThread':
		endpointSchemas['smsThreads.addTagToThread'].output,
	'smsThreads.removeTagFromThread':
		endpointSchemas['smsThreads.removeTagFromThread'].output,
	'smsGroups.listAllGroups': endpointSchemas['smsGroups.listAllGroups'].output,
	'smsGroups.createAGroup': endpointSchemas['smsGroups.createAGroup'].output,
	'smsGroups.getAGroup': endpointSchemas['smsGroups.getAGroup'].output,
	'smsGroups.deleteAGroup': endpointSchemas['smsGroups.deleteAGroup'].output,
	'smsGroups.listGroupMessages':
		endpointSchemas['smsGroups.listGroupMessages'].output,
	'smsGroups.sendMessageInAGroup':
		endpointSchemas['smsGroups.sendMessageInAGroup'].output,
	'smsGroups.getAGroupMessage':
		endpointSchemas['smsGroups.getAGroupMessage'].output,
	'smsGroups.addMembersToAGroup':
		endpointSchemas['smsGroups.addMembersToAGroup'].output,
	'smsGroups.removeMembersFromAGroup':
		endpointSchemas['smsGroups.removeMembersFromAGroup'].output,
	'userGroups.listAllUserGroups':
		endpointSchemas['userGroups.listAllUserGroups'].output,
	'userGroups.createAUserGroup':
		endpointSchemas['userGroups.createAUserGroup'].output,
	'userGroups.getAUserGroup':
		endpointSchemas['userGroups.getAUserGroup'].output,
	'userGroups.updateAUserGroup':
		endpointSchemas['userGroups.updateAUserGroup'].output,
	'userGroups.deleteAUserGroup':
		endpointSchemas['userGroups.deleteAUserGroup'].output,
	'userGroups.addMembersToAUserGroup':
		endpointSchemas['userGroups.addMembersToAUserGroup'].output,
	'userGroups.removeMembersFromAUserGroup':
		endpointSchemas['userGroups.removeMembersFromAUserGroup'].output,
	'users.list': endpointSchemas['users.list'].output,
	'users.get': endpointSchemas['users.get'].output,
	'users.updateUserAvailability':
		endpointSchemas['users.updateUserAvailability'].output,
	'voiceAgents.listAllVoiceAgents':
		endpointSchemas['voiceAgents.listAllVoiceAgents'].output,
	'voiceAgents.initiateACall':
		endpointSchemas['voiceAgents.initiateACall'].output,
	'whatsapp.list': endpointSchemas['whatsapp.list'].output,
	'whatsapp.get': endpointSchemas['whatsapp.get'].output,
	'whatsapp.sendMessage': endpointSchemas['whatsapp.sendMessage'].output,
	'whatsappTemplates.listAllTemplates':
		endpointSchemas['whatsappTemplates.listAllTemplates'].output,
	'whatsapp.checkMessageReply':
		endpointSchemas['whatsapp.checkMessageReply'].output,
	'dialerCalls.list': endpointSchemas['dialerCalls.list'].output,
	'dialerCalls.get': endpointSchemas['dialerCalls.get'].output,
	'dialerCampaigns.listAllCampaigns':
		endpointSchemas['dialerCampaigns.listAllCampaigns'].output,
	'dialerCampaigns.createCampaign':
		endpointSchemas['dialerCampaigns.createCampaign'].output,
	'dialerCampaigns.getACampaign':
		endpointSchemas['dialerCampaigns.getACampaign'].output,
	'dialerCampaigns.updateCampaign':
		endpointSchemas['dialerCampaigns.updateCampaign'].output,
	'dialerCampaigns.listCampaignContacts':
		endpointSchemas['dialerCampaigns.listCampaignContacts'].output,
	'dialerCampaigns.addContactToACampaign':
		endpointSchemas['dialerCampaigns.addContactToACampaign'].output,
	'dialerCampaigns.removeContactFromACampaign':
		endpointSchemas['dialerCampaigns.removeContactFromACampaign'].output,
	'dialerContacts.list': endpointSchemas['dialerContacts.list'].output,
	'dialerContacts.create': endpointSchemas['dialerContacts.create'].output,
	'dialerContacts.get': endpointSchemas['dialerContacts.get'].output,
	'dialerContacts.update': endpointSchemas['dialerContacts.update'].output,
	'dialerContacts.delete': endpointSchemas['dialerContacts.delete'].output,
	'dialerContacts.bulkImportContacts':
		endpointSchemas['dialerContacts.bulkImportContacts'].output,
	'dialerContacts.getBulkImportStatus':
		endpointSchemas['dialerContacts.getBulkImportStatus'].output,
	'dialerContacts.bulkAddContactsToDNCA':
		endpointSchemas['dialerContacts.bulkAddContactsToDNCA'].output,
	'dialerContacts.listContactCustomFields':
		endpointSchemas['dialerContacts.listContactCustomFields'].output,
	'dialerCampaigns.updateContactsTimeZone':
		endpointSchemas['dialerCampaigns.updateContactsTimeZone'].output,
	'dialerContacts.bulkDeleteContacts':
		endpointSchemas['dialerContacts.bulkDeleteContacts'].output,
	'dialerAnalytics.agentAnalytics':
		endpointSchemas['dialerAnalytics.agentAnalytics'].output,
	'conversationIntelligence.listCalls':
		endpointSchemas['conversationIntelligence.listCalls'].output,
	'conversationIntelligence.getCall':
		endpointSchemas['conversationIntelligence.getCall'].output,
	'conversationIntelligence.listMeetings':
		endpointSchemas['conversationIntelligence.listMeetings'].output,
	'conversationIntelligence.getMeeting':
		endpointSchemas['conversationIntelligence.getMeeting'].output,
	'appointments.listAvailableSlots':
		endpointSchemas['appointments.listAvailableSlots'].output,
	'appointments.createAnAppointment':
		endpointSchemas['appointments.createAnAppointment'].output,
	'appointments.getAnAppointment':
		endpointSchemas['appointments.getAnAppointment'].output,
	'webhookSubscriptions.list':
		endpointSchemas['webhookSubscriptions.list'].output,
	'webhookSubscriptions.create':
		endpointSchemas['webhookSubscriptions.create'].output,
	'webhookSubscriptions.delete':
		endpointSchemas['webhookSubscriptions.delete'].output,
};
export type JustcallOperationId = keyof typeof EndpointInputSchemas;
export type JustcallEndpointInputs = {
	[K in JustcallOperationId]: z.input<(typeof EndpointInputSchemas)[K]>;
};
export type JustcallEndpointOutputs = {
	[K in JustcallOperationId]: z.output<(typeof EndpointOutputSchemas)[K]>;
};
