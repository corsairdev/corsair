import type { z } from 'zod';
import { endpointSchemas } from './catalog';
export const EndpointInputSchemas = {
	'lists.list': endpointSchemas['lists.list'].input,
	'lists.create': endpointSchemas['lists.create'].input,
	'lists.get': endpointSchemas['lists.get'].input,
	'lists.update': endpointSchemas['lists.update'].input,
	'lists.delete': endpointSchemas['lists.delete'].input,
	'lists.copyListRows': endpointSchemas['lists.copyListRows'].input,
	'lists.deriveCompanyList': endpointSchemas['lists.deriveCompanyList'].input,
	'lists.getListFilterValues':
		endpointSchemas['lists.getListFilterValues'].input,
	'lists.listListRows': endpointSchemas['lists.listListRows'].input,
	'lists.addListMembers': endpointSchemas['lists.addListMembers'].input,
	'lists.removeListMembers': endpointSchemas['lists.removeListMembers'].input,
	'lists.uploadListContacts': endpointSchemas['lists.uploadListContacts'].input,
	'lists.listListColumns': endpointSchemas['lists.listListColumns'].input,
	'lists.createListColumn': endpointSchemas['lists.createListColumn'].input,
	'lists.deleteListColumn': endpointSchemas['lists.deleteListColumn'].input,
	'smartColumns.createSmartColumn':
		endpointSchemas['smartColumns.createSmartColumn'].input,
	'smartColumns.getSmartColumnJobStatus':
		endpointSchemas['smartColumns.getSmartColumnJobStatus'].input,
	'smartColumns.getSmartColumn':
		endpointSchemas['smartColumns.getSmartColumn'].input,
	'smartColumns.updateSmartColumn':
		endpointSchemas['smartColumns.updateSmartColumn'].input,
	'smartColumns.rerunSmartColumn':
		endpointSchemas['smartColumns.rerunSmartColumn'].input,
	'lists.getSmartColumnCellProvenance':
		endpointSchemas['lists.getSmartColumnCellProvenance'].input,
	'lists.updateColumnValues': endpointSchemas['lists.updateColumnValues'].input,
	'lists.enrichList': endpointSchemas['lists.enrichList'].input,
	'lists.enrichListRow': endpointSchemas['lists.enrichListRow'].input,
	'lists.pushListToCrm': endpointSchemas['lists.pushListToCrm'].input,
	'lists.exportList': endpointSchemas['lists.exportList'].input,
	'exports.download': endpointSchemas['exports.download'].input,
	'exports.get': endpointSchemas['exports.get'].input,
	'campaigns.create': endpointSchemas['campaigns.create'].input,
	'campaigns.list': endpointSchemas['campaigns.list'].input,
	'campaigns.get': endpointSchemas['campaigns.get'].input,
	'campaigns.update': endpointSchemas['campaigns.update'].input,
	'campaigns.delete': endpointSchemas['campaigns.delete'].input,
	'campaignSteps.listCampaignSteps':
		endpointSchemas['campaignSteps.listCampaignSteps'].input,
	'campaignSteps.createCampaignStep':
		endpointSchemas['campaignSteps.createCampaignStep'].input,
	'campaignSteps.updateCampaignStep':
		endpointSchemas['campaignSteps.updateCampaignStep'].input,
	'campaignSteps.deleteCampaignStep':
		endpointSchemas['campaignSteps.deleteCampaignStep'].input,
	'campaigns.approveCampaign':
		endpointSchemas['campaigns.approveCampaign'].input,
	'campaigns.getCampaignReadiness':
		endpointSchemas['campaigns.getCampaignReadiness'].input,
	'knowledgeHubs.list': endpointSchemas['knowledgeHubs.list'].input,
	'knowledgeHubs.create': endpointSchemas['knowledgeHubs.create'].input,
	'knowledgeHubs.setDefaultKnowledgeHub':
		endpointSchemas['knowledgeHubs.setDefaultKnowledgeHub'].input,
	'knowledgeHubs.listLearnedFacts':
		endpointSchemas['knowledgeHubs.listLearnedFacts'].input,
	'knowledgeHubs.updateLearnedFact':
		endpointSchemas['knowledgeHubs.updateLearnedFact'].input,
	'knowledgeHubs.deleteLearnedFact':
		endpointSchemas['knowledgeHubs.deleteLearnedFact'].input,
	'knowledgeHubs.get': endpointSchemas['knowledgeHubs.get'].input,
	'knowledgeHubs.update': endpointSchemas['knowledgeHubs.update'].input,
	'knowledgeHubs.delete': endpointSchemas['knowledgeHubs.delete'].input,
	'knowledgeHubs.refreshKnowledgeHubWebsite':
		endpointSchemas['knowledgeHubs.refreshKnowledgeHubWebsite'].input,
	'knowledgeHubs.listKnowledgeHubPages':
		endpointSchemas['knowledgeHubs.listKnowledgeHubPages'].input,
	'knowledgeHubs.createKnowledgeHubPage':
		endpointSchemas['knowledgeHubs.createKnowledgeHubPage'].input,
	'knowledgeHubs.updateKnowledgeHubPage':
		endpointSchemas['knowledgeHubs.updateKnowledgeHubPage'].input,
	'knowledgeHubs.deleteKnowledgeHubPage':
		endpointSchemas['knowledgeHubs.deleteKnowledgeHubPage'].input,
	'knowledgeHubs.regenerateKnowledgeHubPage':
		endpointSchemas['knowledgeHubs.regenerateKnowledgeHubPage'].input,
	'knowledgeHubs.uploadKnowledgeHubAttachment':
		endpointSchemas['knowledgeHubs.uploadKnowledgeHubAttachment'].input,
	'knowledgeHubs.downloadAttachment':
		endpointSchemas['knowledgeHubs.downloadAttachment'].input,
	'knowledgeHubs.getKnowledgeHubAttachment':
		endpointSchemas['knowledgeHubs.getKnowledgeHubAttachment'].input,
	'knowledgeHubs.deleteKnowledgeHubAttachment':
		endpointSchemas['knowledgeHubs.deleteKnowledgeHubAttachment'].input,
	'imports.uploadLarge': endpointSchemas['imports.uploadLarge'].input,
	'imports.create': endpointSchemas['imports.create'].input,
	'imports.parseFile': endpointSchemas['imports.parseFile'].input,
	'imports.commitImport': endpointSchemas['imports.commitImport'].input,
	'analytics.getCampaignAnalytics':
		endpointSchemas['analytics.getCampaignAnalytics'].input,
	'analytics.getDialerAnalytics':
		endpointSchemas['analytics.getDialerAnalytics'].input,
	'analytics.getEnrichmentAnalytics':
		endpointSchemas['analytics.getEnrichmentAnalytics'].input,
	'analytics.getWebsiteIntentAnalytics':
		endpointSchemas['analytics.getWebsiteIntentAnalytics'].input,
	'analytics.getAgentAnalytics':
		endpointSchemas['analytics.getAgentAnalytics'].input,
	'websiteVisitors.list': endpointSchemas['websiteVisitors.list'].input,
	'websiteTracking.get': endpointSchemas['websiteTracking.get'].input,
	'websiteTracking.update': endpointSchemas['websiteTracking.update'].input,
	'linkedin.getLinkedinConnectionStatus':
		endpointSchemas['linkedin.getLinkedinConnectionStatus'].input,
	'linkedin.listLinkedinInvitations':
		endpointSchemas['linkedin.listLinkedinInvitations'].input,
	'linkedin.sendLinkedinInvitation':
		endpointSchemas['linkedin.sendLinkedinInvitation'].input,
	'linkedin.listLinkedinConnections':
		endpointSchemas['linkedin.listLinkedinConnections'].input,
	'linkedin.listLinkedinChats':
		endpointSchemas['linkedin.listLinkedinChats'].input,
	'linkedin.getLinkedinChat': endpointSchemas['linkedin.getLinkedinChat'].input,
	'conversations.list': endpointSchemas['conversations.list'].input,
	'conversations.bulkUpdateConversations':
		endpointSchemas['conversations.bulkUpdateConversations'].input,
	'conversations.countConversations':
		endpointSchemas['conversations.countConversations'].input,
	'conversations.get': endpointSchemas['conversations.get'].input,
	'conversations.update': endpointSchemas['conversations.update'].input,
	'conversations.replyToConversation':
		endpointSchemas['conversations.replyToConversation'].input,
	'messages.sendMessage': endpointSchemas['messages.sendMessage'].input,
	'messages.cancelScheduledEmails':
		endpointSchemas['messages.cancelScheduledEmails'].input,
	'accounts.list': endpointSchemas['accounts.list'].input,
	'accounts.getSendingAccount':
		endpointSchemas['accounts.getSendingAccount'].input,
	'accounts.updateSendingAccount':
		endpointSchemas['accounts.updateSendingAccount'].input,
	'accounts.disconnectSendingAccount':
		endpointSchemas['accounts.disconnectSendingAccount'].input,
	'accounts.connectSmtpMailbox':
		endpointSchemas['accounts.connectSmtpMailbox'].input,
	'accounts.importSmtpMailboxes':
		endpointSchemas['accounts.importSmtpMailboxes'].input,
	'accounts.getSmtpMailboxImportStatus':
		endpointSchemas['accounts.getSmtpMailboxImportStatus'].input,
	'accounts.pauseMailbox': endpointSchemas['accounts.pauseMailbox'].input,
	'accounts.resumeMailbox': endpointSchemas['accounts.resumeMailbox'].input,
	'accounts.startMailboxWarmup':
		endpointSchemas['accounts.startMailboxWarmup'].input,
	'accounts.pauseMailboxWarmup':
		endpointSchemas['accounts.pauseMailboxWarmup'].input,
	'team.listTeamMembers': endpointSchemas['team.listTeamMembers'].input,
	'writingStyles.list': endpointSchemas['writingStyles.list'].input,
	'integrations.list': endpointSchemas['integrations.list'].input,
	'jobs.get': endpointSchemas['jobs.get'].input,
	'jobs.cancelJob': endpointSchemas['jobs.cancelJob'].input,
	'jobs.resumeJob': endpointSchemas['jobs.resumeJob'].input,
	'account.getCreditsUsage': endpointSchemas['account.getCreditsUsage'].input,
	'account.getMe': endpointSchemas['account.getMe'].input,
	'account.getCredits': endpointSchemas['account.getCredits'].input,
	'pricing.getDataPricing': endpointSchemas['pricing.getDataPricing'].input,
	'people.countPeople': endpointSchemas['people.countPeople'].input,
	'companies.countCompanies': endpointSchemas['companies.countCompanies'].input,
	'companies.resolveCompany': endpointSchemas['companies.resolveCompany'].input,
	'companies.listCompanyPeople':
		endpointSchemas['companies.listCompanyPeople'].input,
	'people.findPersonEmail': endpointSchemas['people.findPersonEmail'].input,
	'people.findPersonPhone': endpointSchemas['people.findPersonPhone'].input,
	'people.findPersonByEmail': endpointSchemas['people.findPersonByEmail'].input,
	'people.findPersonByPhone': endpointSchemas['people.findPersonByPhone'].input,
	'emails.verifyEmail': endpointSchemas['emails.verifyEmail'].input,
	'people.startPeopleEnrichJob':
		endpointSchemas['people.startPeopleEnrichJob'].input,
	'people.getPeopleEnrichJob':
		endpointSchemas['people.getPeopleEnrichJob'].input,
	'emails.startEmailVerifyJob':
		endpointSchemas['emails.startEmailVerifyJob'].input,
	'emails.getEmailVerifyJob': endpointSchemas['emails.getEmailVerifyJob'].input,
	'prospects.getProspectFilterOptions':
		endpointSchemas['prospects.getProspectFilterOptions'].input,
	'prospects.autocompleteProspectSearchField':
		endpointSchemas['prospects.autocompleteProspectSearchField'].input,
	'prospects.searchProspects':
		endpointSchemas['prospects.searchProspects'].input,
	'prospects.saveProspectSearchToList':
		endpointSchemas['prospects.saveProspectSearchToList'].input,
	'prospects.savePeopleToList':
		endpointSchemas['prospects.savePeopleToList'].input,
	'campaigns.stopCampaign': endpointSchemas['campaigns.stopCampaign'].input,
	'campaigns.duplicateCampaign':
		endpointSchemas['campaigns.duplicateCampaign'].input,
	'campaigns.listCampaignVariables':
		endpointSchemas['campaigns.listCampaignVariables'].input,
	'campaigns.getCampaignStats':
		endpointSchemas['campaigns.getCampaignStats'].input,
	'campaigns.listCampaignLeads':
		endpointSchemas['campaigns.listCampaignLeads'].input,
	'campaigns.exportCampaignLeads':
		endpointSchemas['campaigns.exportCampaignLeads'].input,
	'campaigns.removeCampaignLead':
		endpointSchemas['campaigns.removeCampaignLead'].input,
	'campaigns.stopCampaignLead':
		endpointSchemas['campaigns.stopCampaignLead'].input,
	'campaigns.resumeCampaignLead':
		endpointSchemas['campaigns.resumeCampaignLead'].input,
	'campaigns.addCampaignList':
		endpointSchemas['campaigns.addCampaignList'].input,
	'campaigns.addCampaignContacts':
		endpointSchemas['campaigns.addCampaignContacts'].input,
	'campaigns.stopContactInCampaigns':
		endpointSchemas['campaigns.stopContactInCampaigns'].input,
	'campaignSteps.copyCampaignSplitArm':
		endpointSchemas['campaignSteps.copyCampaignSplitArm'].input,
	'campaigns.getCampaignSplitResults':
		endpointSchemas['campaigns.getCampaignSplitResults'].input,
	'campaignSteps.generateCampaignStepPreview':
		endpointSchemas['campaignSteps.generateCampaignStepPreview'].input,
	'campaignSteps.sendCampaignStepTestEmail':
		endpointSchemas['campaignSteps.sendCampaignStepTestEmail'].input,
	'campaignSteps.regenerateCampaignStepTopics':
		endpointSchemas['campaignSteps.regenerateCampaignStepTopics'].input,
	'campaigns.listScheduledSends':
		endpointSchemas['campaigns.listScheduledSends'].input,
	'campaigns.regenerateScheduledSends':
		endpointSchemas['campaigns.regenerateScheduledSends'].input,
	'scheduledSends.update': endpointSchemas['scheduledSends.update'].input,
	'scheduledSends.skipScheduledSend':
		endpointSchemas['scheduledSends.skipScheduledSend'].input,
	'scheduledSends.approveScheduledSends':
		endpointSchemas['scheduledSends.approveScheduledSends'].input,
	'scheduledSends.declineScheduledSends':
		endpointSchemas['scheduledSends.declineScheduledSends'].input,
	'campaignTemplates.list': endpointSchemas['campaignTemplates.list'].input,
	'campaignTemplates.create': endpointSchemas['campaignTemplates.create'].input,
	'campaignTemplates.delete': endpointSchemas['campaignTemplates.delete'].input,
	'trackingDomains.list': endpointSchemas['trackingDomains.list'].input,
	'trackingDomains.create': endpointSchemas['trackingDomains.create'].input,
	'trackingDomains.update': endpointSchemas['trackingDomains.update'].input,
	'trackingDomains.delete': endpointSchemas['trackingDomains.delete'].input,
	'trackingDomains.verifyTrackingDomain':
		endpointSchemas['trackingDomains.verifyTrackingDomain'].input,
	'agents.listAgentTypes': endpointSchemas['agents.listAgentTypes'].input,
	'agents.list': endpointSchemas['agents.list'].input,
	'agents.createWebMonitorAgent':
		endpointSchemas['agents.createWebMonitorAgent'].input,
	'agents.createPersonStartingNewJobAgent':
		endpointSchemas['agents.createPersonStartingNewJobAgent'].input,
	'agents.createLinkedinPostsAgent':
		endpointSchemas['agents.createLinkedinPostsAgent'].input,
	'agents.createPersonDiscoveryViaFiltersAgent':
		endpointSchemas['agents.createPersonDiscoveryViaFiltersAgent'].input,
	'agents.createJobPostingsAgent':
		endpointSchemas['agents.createJobPostingsAgent'].input,
	'agents.createJobPostingInLocationAgent':
		endpointSchemas['agents.createJobPostingInLocationAgent'].input,
	'agents.createFirstPersonHiredInCompanyDepartmentAgent':
		endpointSchemas['agents.createFirstPersonHiredInCompanyDepartmentAgent']
			.input,
	'agents.createFirstPersonHiredInternationallyAgent':
		endpointSchemas['agents.createFirstPersonHiredInternationallyAgent'].input,
	'agents.createCompanyHeadcountGrowthAgent':
		endpointSchemas['agents.createCompanyHeadcountGrowthAgent'].input,
	'agents.createCompanyHeadcountGrowthOverBaselineAgent':
		endpointSchemas['agents.createCompanyHeadcountGrowthOverBaselineAgent']
			.input,
	'agents.createCompanyDepartmentHeadcountAgent':
		endpointSchemas['agents.createCompanyDepartmentHeadcountAgent'].input,
	'agents.createCompanyEmployeeJobLocationInTwoCountriesAgent':
		endpointSchemas[
			'agents.createCompanyEmployeeJobLocationInTwoCountriesAgent'
		].input,
	'agents.createFundingAnnouncementsAgent':
		endpointSchemas['agents.createFundingAnnouncementsAgent'].input,
	'agents.createPeopleWatcherAgent':
		endpointSchemas['agents.createPeopleWatcherAgent'].input,
	'agents.createCompaniesWatcherAgent':
		endpointSchemas['agents.createCompaniesWatcherAgent'].input,
	'agents.createJobChangesWatcherAgent':
		endpointSchemas['agents.createJobChangesWatcherAgent'].input,
	'agents.createLinkedinProfileAgent':
		endpointSchemas['agents.createLinkedinProfileAgent'].input,
	'agents.createLinkedinPostAgent':
		endpointSchemas['agents.createLinkedinPostAgent'].input,
	'agents.autocompleteAgentField':
		endpointSchemas['agents.autocompleteAgentField'].input,
	'agents.get': endpointSchemas['agents.get'].input,
	'agents.update': endpointSchemas['agents.update'].input,
	'agents.delete': endpointSchemas['agents.delete'].input,
	'agents.activateAgent': endpointSchemas['agents.activateAgent'].input,
	'agents.pauseAgent': endpointSchemas['agents.pauseAgent'].input,
	'agents.duplicateAgent': endpointSchemas['agents.duplicateAgent'].input,
	'research.listResearchProviders':
		endpointSchemas['research.listResearchProviders'].input,
	'research.startResearchRun':
		endpointSchemas['research.startResearchRun'].input,
	'research.listResearchRuns':
		endpointSchemas['research.listResearchRuns'].input,
	'research.getResearchRun': endpointSchemas['research.getResearchRun'].input,
	'research.listResearchRunEvents':
		endpointSchemas['research.listResearchRunEvents'].input,
	'research.cancelResearchRun':
		endpointSchemas['research.cancelResearchRun'].input,
	'companies.getCompanyFilterOptions':
		endpointSchemas['companies.getCompanyFilterOptions'].input,
	'companies.autocompleteCompanySearchField':
		endpointSchemas['companies.autocompleteCompanySearchField'].input,
	'companies.searchCompanies':
		endpointSchemas['companies.searchCompanies'].input,
	'companies.saveCompanySearchToList':
		endpointSchemas['companies.saveCompanySearchToList'].input,
	'companies.saveSelectedCompaniesToList':
		endpointSchemas['companies.saveSelectedCompaniesToList'].input,
	'savedSearches.list': endpointSchemas['savedSearches.list'].input,
	'savedSearches.createSavedSearch':
		endpointSchemas['savedSearches.createSavedSearch'].input,
	'savedSearches.getSavedSearch':
		endpointSchemas['savedSearches.getSavedSearch'].input,
	'savedSearches.updateSavedSearch':
		endpointSchemas['savedSearches.updateSavedSearch'].input,
	'savedSearches.deleteSavedSearch':
		endpointSchemas['savedSearches.deleteSavedSearch'].input,
	'savedSearches.runSavedSearch':
		endpointSchemas['savedSearches.runSavedSearch'].input,
	'folders.list': endpointSchemas['folders.list'].input,
	'folders.create': endpointSchemas['folders.create'].input,
	'folders.renameFolder': endpointSchemas['folders.renameFolder'].input,
	'folders.delete': endpointSchemas['folders.delete'].input,
	'exclusions.list': endpointSchemas['exclusions.list'].input,
	'exclusions.create': endpointSchemas['exclusions.create'].input,
	'exclusions.delete': endpointSchemas['exclusions.delete'].input,
	'contacts.resolveContactByLinkedinUrl':
		endpointSchemas['contacts.resolveContactByLinkedinUrl'].input,
	'contacts.enrichContact': endpointSchemas['contacts.enrichContact'].input,
	'contacts.startContactEnrichmentJob':
		endpointSchemas['contacts.startContactEnrichmentJob'].input,
	'contacts.get': endpointSchemas['contacts.get'].input,
	'contacts.update': endpointSchemas['contacts.update'].input,
	'contacts.listContactActivities':
		endpointSchemas['contacts.listContactActivities'].input,
	'contacts.addContactEmail': endpointSchemas['contacts.addContactEmail'].input,
	'contacts.removeContactEmail':
		endpointSchemas['contacts.removeContactEmail'].input,
	'contacts.addContactPhone': endpointSchemas['contacts.addContactPhone'].input,
	'contacts.removeContactPhone':
		endpointSchemas['contacts.removeContactPhone'].input,
	'contacts.rateContactEmail':
		endpointSchemas['contacts.rateContactEmail'].input,
	'contacts.rateContactPhone':
		endpointSchemas['contacts.rateContactPhone'].input,
	'contacts.startDedupeScan': endpointSchemas['contacts.startDedupeScan'].input,
	'contacts.startDedupeMerge':
		endpointSchemas['contacts.startDedupeMerge'].input,
	'contacts.getDedupeJob': endpointSchemas['contacts.getDedupeJob'].input,
};
export const EndpointOutputSchemas = {
	'lists.list': endpointSchemas['lists.list'].output,
	'lists.create': endpointSchemas['lists.create'].output,
	'lists.get': endpointSchemas['lists.get'].output,
	'lists.update': endpointSchemas['lists.update'].output,
	'lists.delete': endpointSchemas['lists.delete'].output,
	'lists.copyListRows': endpointSchemas['lists.copyListRows'].output,
	'lists.deriveCompanyList': endpointSchemas['lists.deriveCompanyList'].output,
	'lists.getListFilterValues':
		endpointSchemas['lists.getListFilterValues'].output,
	'lists.listListRows': endpointSchemas['lists.listListRows'].output,
	'lists.addListMembers': endpointSchemas['lists.addListMembers'].output,
	'lists.removeListMembers': endpointSchemas['lists.removeListMembers'].output,
	'lists.uploadListContacts':
		endpointSchemas['lists.uploadListContacts'].output,
	'lists.listListColumns': endpointSchemas['lists.listListColumns'].output,
	'lists.createListColumn': endpointSchemas['lists.createListColumn'].output,
	'lists.deleteListColumn': endpointSchemas['lists.deleteListColumn'].output,
	'smartColumns.createSmartColumn':
		endpointSchemas['smartColumns.createSmartColumn'].output,
	'smartColumns.getSmartColumnJobStatus':
		endpointSchemas['smartColumns.getSmartColumnJobStatus'].output,
	'smartColumns.getSmartColumn':
		endpointSchemas['smartColumns.getSmartColumn'].output,
	'smartColumns.updateSmartColumn':
		endpointSchemas['smartColumns.updateSmartColumn'].output,
	'smartColumns.rerunSmartColumn':
		endpointSchemas['smartColumns.rerunSmartColumn'].output,
	'lists.getSmartColumnCellProvenance':
		endpointSchemas['lists.getSmartColumnCellProvenance'].output,
	'lists.updateColumnValues':
		endpointSchemas['lists.updateColumnValues'].output,
	'lists.enrichList': endpointSchemas['lists.enrichList'].output,
	'lists.enrichListRow': endpointSchemas['lists.enrichListRow'].output,
	'lists.pushListToCrm': endpointSchemas['lists.pushListToCrm'].output,
	'lists.exportList': endpointSchemas['lists.exportList'].output,
	'exports.download': endpointSchemas['exports.download'].output,
	'exports.get': endpointSchemas['exports.get'].output,
	'campaigns.create': endpointSchemas['campaigns.create'].output,
	'campaigns.list': endpointSchemas['campaigns.list'].output,
	'campaigns.get': endpointSchemas['campaigns.get'].output,
	'campaigns.update': endpointSchemas['campaigns.update'].output,
	'campaigns.delete': endpointSchemas['campaigns.delete'].output,
	'campaignSteps.listCampaignSteps':
		endpointSchemas['campaignSteps.listCampaignSteps'].output,
	'campaignSteps.createCampaignStep':
		endpointSchemas['campaignSteps.createCampaignStep'].output,
	'campaignSteps.updateCampaignStep':
		endpointSchemas['campaignSteps.updateCampaignStep'].output,
	'campaignSteps.deleteCampaignStep':
		endpointSchemas['campaignSteps.deleteCampaignStep'].output,
	'campaigns.approveCampaign':
		endpointSchemas['campaigns.approveCampaign'].output,
	'campaigns.getCampaignReadiness':
		endpointSchemas['campaigns.getCampaignReadiness'].output,
	'knowledgeHubs.list': endpointSchemas['knowledgeHubs.list'].output,
	'knowledgeHubs.create': endpointSchemas['knowledgeHubs.create'].output,
	'knowledgeHubs.setDefaultKnowledgeHub':
		endpointSchemas['knowledgeHubs.setDefaultKnowledgeHub'].output,
	'knowledgeHubs.listLearnedFacts':
		endpointSchemas['knowledgeHubs.listLearnedFacts'].output,
	'knowledgeHubs.updateLearnedFact':
		endpointSchemas['knowledgeHubs.updateLearnedFact'].output,
	'knowledgeHubs.deleteLearnedFact':
		endpointSchemas['knowledgeHubs.deleteLearnedFact'].output,
	'knowledgeHubs.get': endpointSchemas['knowledgeHubs.get'].output,
	'knowledgeHubs.update': endpointSchemas['knowledgeHubs.update'].output,
	'knowledgeHubs.delete': endpointSchemas['knowledgeHubs.delete'].output,
	'knowledgeHubs.refreshKnowledgeHubWebsite':
		endpointSchemas['knowledgeHubs.refreshKnowledgeHubWebsite'].output,
	'knowledgeHubs.listKnowledgeHubPages':
		endpointSchemas['knowledgeHubs.listKnowledgeHubPages'].output,
	'knowledgeHubs.createKnowledgeHubPage':
		endpointSchemas['knowledgeHubs.createKnowledgeHubPage'].output,
	'knowledgeHubs.updateKnowledgeHubPage':
		endpointSchemas['knowledgeHubs.updateKnowledgeHubPage'].output,
	'knowledgeHubs.deleteKnowledgeHubPage':
		endpointSchemas['knowledgeHubs.deleteKnowledgeHubPage'].output,
	'knowledgeHubs.regenerateKnowledgeHubPage':
		endpointSchemas['knowledgeHubs.regenerateKnowledgeHubPage'].output,
	'knowledgeHubs.uploadKnowledgeHubAttachment':
		endpointSchemas['knowledgeHubs.uploadKnowledgeHubAttachment'].output,
	'knowledgeHubs.downloadAttachment':
		endpointSchemas['knowledgeHubs.downloadAttachment'].output,
	'knowledgeHubs.getKnowledgeHubAttachment':
		endpointSchemas['knowledgeHubs.getKnowledgeHubAttachment'].output,
	'knowledgeHubs.deleteKnowledgeHubAttachment':
		endpointSchemas['knowledgeHubs.deleteKnowledgeHubAttachment'].output,
	'imports.uploadLarge': endpointSchemas['imports.uploadLarge'].output,
	'imports.create': endpointSchemas['imports.create'].output,
	'imports.parseFile': endpointSchemas['imports.parseFile'].output,
	'imports.commitImport': endpointSchemas['imports.commitImport'].output,
	'analytics.getCampaignAnalytics':
		endpointSchemas['analytics.getCampaignAnalytics'].output,
	'analytics.getDialerAnalytics':
		endpointSchemas['analytics.getDialerAnalytics'].output,
	'analytics.getEnrichmentAnalytics':
		endpointSchemas['analytics.getEnrichmentAnalytics'].output,
	'analytics.getWebsiteIntentAnalytics':
		endpointSchemas['analytics.getWebsiteIntentAnalytics'].output,
	'analytics.getAgentAnalytics':
		endpointSchemas['analytics.getAgentAnalytics'].output,
	'websiteVisitors.list': endpointSchemas['websiteVisitors.list'].output,
	'websiteTracking.get': endpointSchemas['websiteTracking.get'].output,
	'websiteTracking.update': endpointSchemas['websiteTracking.update'].output,
	'linkedin.getLinkedinConnectionStatus':
		endpointSchemas['linkedin.getLinkedinConnectionStatus'].output,
	'linkedin.listLinkedinInvitations':
		endpointSchemas['linkedin.listLinkedinInvitations'].output,
	'linkedin.sendLinkedinInvitation':
		endpointSchemas['linkedin.sendLinkedinInvitation'].output,
	'linkedin.listLinkedinConnections':
		endpointSchemas['linkedin.listLinkedinConnections'].output,
	'linkedin.listLinkedinChats':
		endpointSchemas['linkedin.listLinkedinChats'].output,
	'linkedin.getLinkedinChat':
		endpointSchemas['linkedin.getLinkedinChat'].output,
	'conversations.list': endpointSchemas['conversations.list'].output,
	'conversations.bulkUpdateConversations':
		endpointSchemas['conversations.bulkUpdateConversations'].output,
	'conversations.countConversations':
		endpointSchemas['conversations.countConversations'].output,
	'conversations.get': endpointSchemas['conversations.get'].output,
	'conversations.update': endpointSchemas['conversations.update'].output,
	'conversations.replyToConversation':
		endpointSchemas['conversations.replyToConversation'].output,
	'messages.sendMessage': endpointSchemas['messages.sendMessage'].output,
	'messages.cancelScheduledEmails':
		endpointSchemas['messages.cancelScheduledEmails'].output,
	'accounts.list': endpointSchemas['accounts.list'].output,
	'accounts.getSendingAccount':
		endpointSchemas['accounts.getSendingAccount'].output,
	'accounts.updateSendingAccount':
		endpointSchemas['accounts.updateSendingAccount'].output,
	'accounts.disconnectSendingAccount':
		endpointSchemas['accounts.disconnectSendingAccount'].output,
	'accounts.connectSmtpMailbox':
		endpointSchemas['accounts.connectSmtpMailbox'].output,
	'accounts.importSmtpMailboxes':
		endpointSchemas['accounts.importSmtpMailboxes'].output,
	'accounts.getSmtpMailboxImportStatus':
		endpointSchemas['accounts.getSmtpMailboxImportStatus'].output,
	'accounts.pauseMailbox': endpointSchemas['accounts.pauseMailbox'].output,
	'accounts.resumeMailbox': endpointSchemas['accounts.resumeMailbox'].output,
	'accounts.startMailboxWarmup':
		endpointSchemas['accounts.startMailboxWarmup'].output,
	'accounts.pauseMailboxWarmup':
		endpointSchemas['accounts.pauseMailboxWarmup'].output,
	'team.listTeamMembers': endpointSchemas['team.listTeamMembers'].output,
	'writingStyles.list': endpointSchemas['writingStyles.list'].output,
	'integrations.list': endpointSchemas['integrations.list'].output,
	'jobs.get': endpointSchemas['jobs.get'].output,
	'jobs.cancelJob': endpointSchemas['jobs.cancelJob'].output,
	'jobs.resumeJob': endpointSchemas['jobs.resumeJob'].output,
	'account.getCreditsUsage': endpointSchemas['account.getCreditsUsage'].output,
	'account.getMe': endpointSchemas['account.getMe'].output,
	'account.getCredits': endpointSchemas['account.getCredits'].output,
	'pricing.getDataPricing': endpointSchemas['pricing.getDataPricing'].output,
	'people.countPeople': endpointSchemas['people.countPeople'].output,
	'companies.countCompanies':
		endpointSchemas['companies.countCompanies'].output,
	'companies.resolveCompany':
		endpointSchemas['companies.resolveCompany'].output,
	'companies.listCompanyPeople':
		endpointSchemas['companies.listCompanyPeople'].output,
	'people.findPersonEmail': endpointSchemas['people.findPersonEmail'].output,
	'people.findPersonPhone': endpointSchemas['people.findPersonPhone'].output,
	'people.findPersonByEmail':
		endpointSchemas['people.findPersonByEmail'].output,
	'people.findPersonByPhone':
		endpointSchemas['people.findPersonByPhone'].output,
	'emails.verifyEmail': endpointSchemas['emails.verifyEmail'].output,
	'people.startPeopleEnrichJob':
		endpointSchemas['people.startPeopleEnrichJob'].output,
	'people.getPeopleEnrichJob':
		endpointSchemas['people.getPeopleEnrichJob'].output,
	'emails.startEmailVerifyJob':
		endpointSchemas['emails.startEmailVerifyJob'].output,
	'emails.getEmailVerifyJob':
		endpointSchemas['emails.getEmailVerifyJob'].output,
	'prospects.getProspectFilterOptions':
		endpointSchemas['prospects.getProspectFilterOptions'].output,
	'prospects.autocompleteProspectSearchField':
		endpointSchemas['prospects.autocompleteProspectSearchField'].output,
	'prospects.searchProspects':
		endpointSchemas['prospects.searchProspects'].output,
	'prospects.saveProspectSearchToList':
		endpointSchemas['prospects.saveProspectSearchToList'].output,
	'prospects.savePeopleToList':
		endpointSchemas['prospects.savePeopleToList'].output,
	'campaigns.stopCampaign': endpointSchemas['campaigns.stopCampaign'].output,
	'campaigns.duplicateCampaign':
		endpointSchemas['campaigns.duplicateCampaign'].output,
	'campaigns.listCampaignVariables':
		endpointSchemas['campaigns.listCampaignVariables'].output,
	'campaigns.getCampaignStats':
		endpointSchemas['campaigns.getCampaignStats'].output,
	'campaigns.listCampaignLeads':
		endpointSchemas['campaigns.listCampaignLeads'].output,
	'campaigns.exportCampaignLeads':
		endpointSchemas['campaigns.exportCampaignLeads'].output,
	'campaigns.removeCampaignLead':
		endpointSchemas['campaigns.removeCampaignLead'].output,
	'campaigns.stopCampaignLead':
		endpointSchemas['campaigns.stopCampaignLead'].output,
	'campaigns.resumeCampaignLead':
		endpointSchemas['campaigns.resumeCampaignLead'].output,
	'campaigns.addCampaignList':
		endpointSchemas['campaigns.addCampaignList'].output,
	'campaigns.addCampaignContacts':
		endpointSchemas['campaigns.addCampaignContacts'].output,
	'campaigns.stopContactInCampaigns':
		endpointSchemas['campaigns.stopContactInCampaigns'].output,
	'campaignSteps.copyCampaignSplitArm':
		endpointSchemas['campaignSteps.copyCampaignSplitArm'].output,
	'campaigns.getCampaignSplitResults':
		endpointSchemas['campaigns.getCampaignSplitResults'].output,
	'campaignSteps.generateCampaignStepPreview':
		endpointSchemas['campaignSteps.generateCampaignStepPreview'].output,
	'campaignSteps.sendCampaignStepTestEmail':
		endpointSchemas['campaignSteps.sendCampaignStepTestEmail'].output,
	'campaignSteps.regenerateCampaignStepTopics':
		endpointSchemas['campaignSteps.regenerateCampaignStepTopics'].output,
	'campaigns.listScheduledSends':
		endpointSchemas['campaigns.listScheduledSends'].output,
	'campaigns.regenerateScheduledSends':
		endpointSchemas['campaigns.regenerateScheduledSends'].output,
	'scheduledSends.update': endpointSchemas['scheduledSends.update'].output,
	'scheduledSends.skipScheduledSend':
		endpointSchemas['scheduledSends.skipScheduledSend'].output,
	'scheduledSends.approveScheduledSends':
		endpointSchemas['scheduledSends.approveScheduledSends'].output,
	'scheduledSends.declineScheduledSends':
		endpointSchemas['scheduledSends.declineScheduledSends'].output,
	'campaignTemplates.list': endpointSchemas['campaignTemplates.list'].output,
	'campaignTemplates.create':
		endpointSchemas['campaignTemplates.create'].output,
	'campaignTemplates.delete':
		endpointSchemas['campaignTemplates.delete'].output,
	'trackingDomains.list': endpointSchemas['trackingDomains.list'].output,
	'trackingDomains.create': endpointSchemas['trackingDomains.create'].output,
	'trackingDomains.update': endpointSchemas['trackingDomains.update'].output,
	'trackingDomains.delete': endpointSchemas['trackingDomains.delete'].output,
	'trackingDomains.verifyTrackingDomain':
		endpointSchemas['trackingDomains.verifyTrackingDomain'].output,
	'agents.listAgentTypes': endpointSchemas['agents.listAgentTypes'].output,
	'agents.list': endpointSchemas['agents.list'].output,
	'agents.createWebMonitorAgent':
		endpointSchemas['agents.createWebMonitorAgent'].output,
	'agents.createPersonStartingNewJobAgent':
		endpointSchemas['agents.createPersonStartingNewJobAgent'].output,
	'agents.createLinkedinPostsAgent':
		endpointSchemas['agents.createLinkedinPostsAgent'].output,
	'agents.createPersonDiscoveryViaFiltersAgent':
		endpointSchemas['agents.createPersonDiscoveryViaFiltersAgent'].output,
	'agents.createJobPostingsAgent':
		endpointSchemas['agents.createJobPostingsAgent'].output,
	'agents.createJobPostingInLocationAgent':
		endpointSchemas['agents.createJobPostingInLocationAgent'].output,
	'agents.createFirstPersonHiredInCompanyDepartmentAgent':
		endpointSchemas['agents.createFirstPersonHiredInCompanyDepartmentAgent']
			.output,
	'agents.createFirstPersonHiredInternationallyAgent':
		endpointSchemas['agents.createFirstPersonHiredInternationallyAgent'].output,
	'agents.createCompanyHeadcountGrowthAgent':
		endpointSchemas['agents.createCompanyHeadcountGrowthAgent'].output,
	'agents.createCompanyHeadcountGrowthOverBaselineAgent':
		endpointSchemas['agents.createCompanyHeadcountGrowthOverBaselineAgent']
			.output,
	'agents.createCompanyDepartmentHeadcountAgent':
		endpointSchemas['agents.createCompanyDepartmentHeadcountAgent'].output,
	'agents.createCompanyEmployeeJobLocationInTwoCountriesAgent':
		endpointSchemas[
			'agents.createCompanyEmployeeJobLocationInTwoCountriesAgent'
		].output,
	'agents.createFundingAnnouncementsAgent':
		endpointSchemas['agents.createFundingAnnouncementsAgent'].output,
	'agents.createPeopleWatcherAgent':
		endpointSchemas['agents.createPeopleWatcherAgent'].output,
	'agents.createCompaniesWatcherAgent':
		endpointSchemas['agents.createCompaniesWatcherAgent'].output,
	'agents.createJobChangesWatcherAgent':
		endpointSchemas['agents.createJobChangesWatcherAgent'].output,
	'agents.createLinkedinProfileAgent':
		endpointSchemas['agents.createLinkedinProfileAgent'].output,
	'agents.createLinkedinPostAgent':
		endpointSchemas['agents.createLinkedinPostAgent'].output,
	'agents.autocompleteAgentField':
		endpointSchemas['agents.autocompleteAgentField'].output,
	'agents.get': endpointSchemas['agents.get'].output,
	'agents.update': endpointSchemas['agents.update'].output,
	'agents.delete': endpointSchemas['agents.delete'].output,
	'agents.activateAgent': endpointSchemas['agents.activateAgent'].output,
	'agents.pauseAgent': endpointSchemas['agents.pauseAgent'].output,
	'agents.duplicateAgent': endpointSchemas['agents.duplicateAgent'].output,
	'research.listResearchProviders':
		endpointSchemas['research.listResearchProviders'].output,
	'research.startResearchRun':
		endpointSchemas['research.startResearchRun'].output,
	'research.listResearchRuns':
		endpointSchemas['research.listResearchRuns'].output,
	'research.getResearchRun': endpointSchemas['research.getResearchRun'].output,
	'research.listResearchRunEvents':
		endpointSchemas['research.listResearchRunEvents'].output,
	'research.cancelResearchRun':
		endpointSchemas['research.cancelResearchRun'].output,
	'companies.getCompanyFilterOptions':
		endpointSchemas['companies.getCompanyFilterOptions'].output,
	'companies.autocompleteCompanySearchField':
		endpointSchemas['companies.autocompleteCompanySearchField'].output,
	'companies.searchCompanies':
		endpointSchemas['companies.searchCompanies'].output,
	'companies.saveCompanySearchToList':
		endpointSchemas['companies.saveCompanySearchToList'].output,
	'companies.saveSelectedCompaniesToList':
		endpointSchemas['companies.saveSelectedCompaniesToList'].output,
	'savedSearches.list': endpointSchemas['savedSearches.list'].output,
	'savedSearches.createSavedSearch':
		endpointSchemas['savedSearches.createSavedSearch'].output,
	'savedSearches.getSavedSearch':
		endpointSchemas['savedSearches.getSavedSearch'].output,
	'savedSearches.updateSavedSearch':
		endpointSchemas['savedSearches.updateSavedSearch'].output,
	'savedSearches.deleteSavedSearch':
		endpointSchemas['savedSearches.deleteSavedSearch'].output,
	'savedSearches.runSavedSearch':
		endpointSchemas['savedSearches.runSavedSearch'].output,
	'folders.list': endpointSchemas['folders.list'].output,
	'folders.create': endpointSchemas['folders.create'].output,
	'folders.renameFolder': endpointSchemas['folders.renameFolder'].output,
	'folders.delete': endpointSchemas['folders.delete'].output,
	'exclusions.list': endpointSchemas['exclusions.list'].output,
	'exclusions.create': endpointSchemas['exclusions.create'].output,
	'exclusions.delete': endpointSchemas['exclusions.delete'].output,
	'contacts.resolveContactByLinkedinUrl':
		endpointSchemas['contacts.resolveContactByLinkedinUrl'].output,
	'contacts.enrichContact': endpointSchemas['contacts.enrichContact'].output,
	'contacts.startContactEnrichmentJob':
		endpointSchemas['contacts.startContactEnrichmentJob'].output,
	'contacts.get': endpointSchemas['contacts.get'].output,
	'contacts.update': endpointSchemas['contacts.update'].output,
	'contacts.listContactActivities':
		endpointSchemas['contacts.listContactActivities'].output,
	'contacts.addContactEmail':
		endpointSchemas['contacts.addContactEmail'].output,
	'contacts.removeContactEmail':
		endpointSchemas['contacts.removeContactEmail'].output,
	'contacts.addContactPhone':
		endpointSchemas['contacts.addContactPhone'].output,
	'contacts.removeContactPhone':
		endpointSchemas['contacts.removeContactPhone'].output,
	'contacts.rateContactEmail':
		endpointSchemas['contacts.rateContactEmail'].output,
	'contacts.rateContactPhone':
		endpointSchemas['contacts.rateContactPhone'].output,
	'contacts.startDedupeScan':
		endpointSchemas['contacts.startDedupeScan'].output,
	'contacts.startDedupeMerge':
		endpointSchemas['contacts.startDedupeMerge'].output,
	'contacts.getDedupeJob': endpointSchemas['contacts.getDedupeJob'].output,
};
export type FuseaiOperationId = keyof typeof EndpointInputSchemas;
export type FuseaiEndpointInputs = {
	[K in FuseaiOperationId]: z.input<(typeof EndpointInputSchemas)[K]>;
};
export type FuseaiEndpointOutputs = {
	[K in FuseaiOperationId]: z.output<(typeof EndpointOutputSchemas)[K]>;
};
