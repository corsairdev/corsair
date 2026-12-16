// The apps on sheet A-301. Names, counts and operation names are real: each
// app's `counts.api` and its api paths in explorer/data/catalog.json (12-16).
// `ops` is what the schedule's search field looks through: every operation for
// the smaller apps, a selection for GitHub, Stripe, Linear and Salesforce.

export type ScheduleApp = {
	id: string;
	name: string;
	count: number;
	examples: string[];
	ops: string[];
};

export const SCHEDULE_APPS: ScheduleApp[] = [
	{
		id: 'github',
		name: 'GitHub',
		count: 1250,
		examples: ['issues.create', 'pullRequests.merge', 'search.code'],
		ops: 'issues.create pullRequests.merge search.code meta.get orgs.get gists.get meta.root orgs.list users.get checks.get emojis.get forks.list gists.fork gists.list gists.star git.getRef git.getTag issues.get teams.list users.list events.list git.getBlob git.getTree issues.list issues.lock meta.getZen orgs.delete orgs.update users.block comments.get forks.create gists.create gists.delete gists.unstar gists.update licenses.get releases.get search.users teams.create users.follow users.update checks.create checks.update comments.list git.createRef git.createTag git.deleteRef git.getCommit git.updateRef issues.unlock issues.update rateLimit.get releases.list search.issues search.labels search.topics users.getById users.unblock workflows.get apps.getBySlug apps.listPlans git.createBlob git.createTree orgs.blockUser search.commits users.unfollow workflows.list apps.checkToken apps.resetToken apps.scopeToken checks.getSuite comments.delete comments.update discussions.get gists.listForks issues.getEvent issues.getLabel markdown.render meta.getOctocat orgs.getOrgRole orgs.getWebhook releases.create releases.update teams.getByName apps.deleteToken discussions.list gists.getComment gists.listPublic git.createCommit issues.addLabels issues.getParent issues.setLabels orgs.listForUser orgs.listMembers orgs.pingWebhook orgs.unblockUser pullRequests.get repositories.get activity.getFeeds checks.listForRef events.listForOrg gists.getRevision gists.listCommits gists.listForUser gists.listStarred issues.listEvents issues.listForOrg issues.pinComment orgs.listOrgRoles orgs.listWebhooks orgs.removeMember actions.deleteRepoSecret actions.getRepoPublicKey actions.getRepoSecret actions.getRepoVariable actions.listRepoSecrets agents.deleteRepoSecret agents.getRepoPublicKey agents.getRepoSecret agents.getRepoVariable agents.listRepoSecrets agents.listRepoVariables apps.getRepoInstallation apps.getWebhookDelivery codespaces.getRepoSecret comments.listForIssue dependabot.getRepoSecret events.listForNetwork events.listForRepository events.listForUser events.listForUserOrg events.listPublicForUser gists.createComment gists.deleteComment gists.listComments gists.updateComment issues.addAssignees issues.addRelatesTo issues.addSubIssue issues.approveSuggestion issues.createComment issues.createLabel issues.createMilestone issues.deleteLabel issues.deleteMilestone issues.dismissSuggestion issues.getIssueArtifact issues.getMilestone issues.listAssignees issues.listEventsForRepo issues.listLabelsForRepo issues.listLabelsOnIssue issues.listMilestones issues.listRelatesTo issues.listSubIssues issues.listSuggestions issues.removeAllLabels issues.removeAssignees issues.removeLabel issues.removeRelatesTo issues.removeSubIssue issues.unpinComment issues.updateLabel issues.updateMilestone licenses.getForRepo orgs.createIssueField orgs.createIssueType orgs.createWebhook orgs.deleteIssueField orgs.deleteIssueType orgs.deleteWebhook orgs.getWebhookDelivery orgs.listIssueFields orgs.listIssueTypes orgs.updateIssueField orgs.updateIssueType orgs.updateWebhook pullRequests.create pullRequests.getReview pullRequests.list pullRequests.listCommits pullRequests.listFiles pullRequests.listReviews pullRequests.mergeAsync pullRequests.update pullRequestStacks.add pullRequestStacks.create pullRequestStacks.get pullRequestStacks.list reactions.createForIssue reactions.deleteForIssue reactions.listForIssue reactions.listForRelease repositories.createInOrg repositories.delete repositories.deleteFile repositories.getAutolink repositories.getBranch repositories.getClones repositories.getCommit'.split(
			' ',
		),
	},
	{
		id: 'stripe',
		name: 'Stripe',
		count: 557,
		examples: ['invoices.list', 'charges.list', 'refunds.create'],
		ops: 'invoices.list charges.list refunds.create files.get plans.get events.get files.list plans.list prices.get quotes.get quotes.pdf taxIds.get tokens.get topups.get account.get balance.get charges.get coupons.get events.list payouts.get prices.list quotes.list refunds.get reviews.get sources.get taxIds.list topups.list accounts.get coupons.list disputes.get files.create invoices.get invoices.pay mandates.get payouts.list plans.create plans.delete plans.update products.get refunds.list reviews.list taxCodes.get taxRates.get accounts.list customers.get disputes.list fileLinks.get prices.create prices.search prices.update products.list quotes.accept quotes.cancel quotes.create quotes.update taxCodes.list taxIds.create taxIds.delete taxRates.list tokens.create topups.cancel topups.create topups.update transfers.get charges.create charges.search charges.update coupons.create coupons.delete coupons.update customers.list disputes.close fileLinks.list payouts.cancel payouts.create payouts.update refunds.cancel refunds.update sources.create sources.update sources.verify transfers.list accounts.create accounts.delete accounts.reject accounts.update charges.capture creditNotes.get disputes.update invoices.create invoices.delete invoices.search invoices.update payouts.reverse products.create products.delete products.search products.update reviews.approve taxRates.create taxRates.update countrySpecs.get creditNotes.list customers.create customers.delete customers.search customers.update customers.verify fileLinks.create fileLinks.update charges.getRefund charges.listRefunds customers.createSource customers.createTaxId customers.deleteDiscount customers.deleteSource customers.deleteTaxId customers.getCashBalance customers.getSource customers.getTaxId customers.listSources customers.listTaxIds customers.updateSource customerSessions.create invoiceitems.create invoiceitems.delete invoiceitems.get invoiceitems.list invoiceitems.update invoicePayments.get invoicePayments.list invoices.addLines invoices.attachPayment invoices.createPreview invoices.finalizeInvoice invoices.listLines invoices.removeLines invoices.sendInvoice invoices.updateLine invoices.updateLines invoices.voidInvoice reporting.reportRuns.get subscriptionItems.create subscriptionItems.delete subscriptionItems.get subscriptionItems.list subscriptionItems.update subscriptions.cancel subscriptions.create subscriptions.get subscriptions.list subscriptions.migrate subscriptions.pause subscriptions.resume subscriptions.search subscriptions.update webhookEndpoints.create webhookEndpoints.delete webhookEndpoints.get webhookEndpoints.list webhookEndpoints.update'.split(
			' ',
		),
	},
	{
		id: 'linear',
		name: 'Linear',
		count: 431,
		examples: ['issues.update', 'issues.create', 'cycles.list'],
		ops: 'issues.update issues.create cycles.list users.me teams.get users.get cycles.get emojis.get issues.get teams.list users.list emojis.list issues.list comments.get files.upload issues.share projects.get releases.get teams.create teams.delete teams.update users.update webhooks.get comments.list customers.get cycles.update documents.get emojis.create emojis.delete favorites.get issues.delete issues.search projects.list releases.list releases.sync templates.get users.suspend webhooks.list customers.list cycles.archive documents.list favorites.list issues.archive issues.unshare templates.list agentSkills.get attachments.get comments.create comments.delete comments.update contacts.create customViews.get customers.merge cycles.shiftAll documents.share initiatives.get issueLabels.get issues.addLabel projects.create projects.delete projects.search projects.update releases.create releases.delete releases.search releases.update search.semantic teamKeys.delete teams.unarchive usageAlerts.get users.unsuspend webhooks.create webhooks.delete webhooks.update agentSkills.list attachments.list comments.listAll comments.resolve customViews.list customers.create customers.delete customers.unsync customers.update customers.upsert documents.create documents.delete documents.search documents.update favorites.create favorites.delete favorites.update initiatives.list integrations.get issueLabels.list issues.subscribe issues.unarchive jiraProjects.get reactions.create reactions.delete releaseNotes.get releases.archive templates.create templates.delete templates.search templates.update usageAlerts.list userSettings.get users.changeRole agentSessions.get applications.info comments.unresolve customerNeeds.archive customerNeeds.create customerNeeds.delete customerNeeds.get customerNeeds.list customerNeeds.unarchive customerNeeds.update customerStatuses.create customerStatuses.delete customerStatuses.get customerStatuses.list customerStatuses.update customerTiers.create customerTiers.delete customerTiers.get customerTiers.list customerTiers.update files.dangerouslyDelete files.uploadImageFromUrl files.uploadImport issueImports.checkCsv issueImports.checkJql issueImports.checkSync issueImports.createAsana issueImports.createJira issueImports.delete issueImports.process issueImports.update issueLabels.create issueLabels.delete issueLabels.restore issueLabels.retire issueLabels.update issueRelations.create issueRelations.delete issueRelations.get issueRelations.list issueRelations.listAll issueRelations.update issues.batchCreate issues.batchUpdate issues.createCsvExport issues.filterSuggestion issues.findByBranchName issues.priorityValues issues.removeLabel issues.setReminder issues.unsubscribe issueToReleases.create issueToReleases.delete issueToReleases.get issueToReleases.list releaseNotes.create releaseNotes.delete releaseNotes.list releaseNotes.update releasePipelines.archive releasePipelines.create releasePipelines.delete releasePipelines.get releasePipelines.list releasePipelines.update releases.complete releases.unarchive releaseStages.archive releaseStages.create releaseStages.get releaseStages.list releaseStages.unarchive releaseStages.update webhooks.rotateSecret'.split(
			' ',
		),
	},
	{
		id: 'salesforce',
		name: 'Salesforce',
		count: 225,
		examples: ['leads.createLead', 'soqlSosl.query', 'tasks.logCall'],
		ops: 'leads.createLead soqlSosl.query tasks.logCall uiApi.getApp leads.getLead notes.getNote uiApi.getApps leads.listLeads metadata.getApi notes.listNotes soqlSosl.search tasks.sendEmail files.deleteFile files.uploadFile leads.deleteLead leads.updateLead notes.createNote notes.deleteNote notes.updateNote tasks.createTask tasks.updateTask leads.searchLeads metadata.getTheme notes.searchNotes soqlSosl.queryAll tasks.searchTasks jobs.uploadJobData tasks.completeTask uiApi.updateRecord accounts.getAccount contacts.getContact files.getFileShares jobs.deleteJobQuery metadata.getSupport tasks.sendMassEmail uiApi.createARecord files.getFileContent jobs.closeOrAbortJob jobs.getQueryJobInfo metadata.cloneRecord metadata.getSobjects metadata.getUserInfo uiApi.updateFavorite accounts.listAccounts campaigns.getCampaign contacts.listContacts metadata.getOrgLimits soqlSosl.runSoqlQuery soqlSosl.toolingQuery uiApi.getPhotoActions uiApi.listViewResults accounts.createAccount accounts.deleteAccount accounts.updateAccount contacts.createContact contacts.deleteContact contacts.updateContact leads.retrieveLeadById metadata.deleteSobject metadata.updateSobject tasks.logEmailActivity accounts.searchAccounts campaigns.listCampaigns contacts.getContactById contacts.searchContacts jobs.getQueryJobResults uiApi.createRecordUiApi uiApi.getCompactLayouts campaigns.createCampaign campaigns.deleteCampaign campaigns.updateCampaign files.getFileInformation metadata.getChildRecords metadata.getQuickActions metadata.getRecordCounts metadata.setUserPassword soqlSosl.getSearchLayout uiApi.getLastSelectedApp uiApi.getListViewActions uiApi.getListViewResults uiApi.getObjectListViews uiApi.getSobjectListView campaigns.searchCampaigns metadata.getConsentAction metadata.getGlobalActions metadata.getSObjectRecord metadata.headQuickActions soqlSosl.executeSoqlQuery uiApi.getSobjectListViews analyticsReports.getReport analyticsReports.runReport contacts.updateContactById metadata.createCustomField metadata.deleteSobjectRows metadata.headActionsCustom metadata.sobjectRowsUpdate notes.removeNoteObjectById soqlSosl.executeSoslSearch campaigns.addLeadToCampaign composite.createSobjectTree metadata.createCustomObject metadata.getSObjectsUpdated notes.getNoteByIdWithFields tasks.sendEmailFromTemplate uiApi.getAllNavigationItems uiApi.getMruListViewRecords uiApi.getRelatedListActions analyticsReports.listReports analyticsReports.queryReport campaigns.removeFromCampaign'.split(
			' ',
		),
	},
	{
		id: 'slack',
		name: 'Slack',
		count: 142,
		examples: ['messages.post', 'files.upload', 'reactions.add'],
		ops: 'messages.post files.upload reactions.add admin.conversationsGetTeams admin.conversationsSearch admin.conversationsSetTeams admin.listTeams auth.teamsList auth.test bookmarks.add bookmarks.edit bookmarks.list bookmarks.remove bots.get calls.add calls.end calls.get calls.participantsAdd calls.participantsRemove calls.update canvases.accessDelete canvases.accessSet canvases.create canvases.delete canvases.edit canvases.findSections canvases.getContent channels.acceptSharedInvite channels.approveSharedInvite channels.archive channels.close channels.create channels.createCanvas channels.declineSharedInvite channels.externalInvitePermissionsSet channels.get channels.getHistory channels.getMembers channels.getReplies channels.invite channels.inviteShared channels.join channels.kick channels.leave channels.list channels.listConnectInvites channels.listMine channels.markRead channels.open channels.rename channels.requestSharedInviteApprove channels.requestSharedInviteDeny channels.requestSharedInviteList channels.setPurpose channels.setTopic channels.unarchive dnd.endDnd dnd.endSnooze dnd.get dnd.getTeam dnd.setSnooze emoji.list files.commentsDelete files.delete files.download files.get files.list files.remoteAdd files.remoteGet files.remoteList files.remoteRemove files.remoteShare files.remoteUpdate files.revokePublicURL files.search files.sharedPublicURL lists.accessDelete lists.accessSet lists.create lists.downloadGet lists.downloadStart lists.itemsCreate lists.itemsDelete lists.itemsDeleteMultiple lists.itemsGet lists.itemsList lists.itemsUpdate lists.update messages.delete messages.deleteScheduled messages.getPermalink messages.listScheduled messages.postEphemeral messages.postMeMessage messages.schedule messages.search messages.searchAll messages.searchRealTime messages.update pins.add pins.list pins.remove reactions.get reactions.list reactions.remove reminders.add stars.add stars.list stars.remove team.accessLogs team.billableInfo team.billingInfo team.externalTeamsDisconnect team.externalTeamsList team.get team.getProfile team.integrationLogs team.preferencesList userGroups.create userGroups.disable userGroups.enable userGroups.list userGroups.listUsers userGroups.setUsers userGroups.update users.deletePhoto users.discoverableContactsLookup users.get users.getByEmail users.getPresence users.getProfile users.list users.setPresence users.updateProfile workflows.featuredAdd workflows.featuredList workflows.featuredRemove workflows.featuredSet workflows.triggersPermissionsAdd workflows.triggersPermissionsList workflows.triggersPermissionsRemove workflows.triggersPermissionsSet'.split(
			' ',
		),
	},
	{
		id: 'notion',
		name: 'Notion',
		count: 74,
		examples: ['pages.createPage', 'dataSources.query', 'comments.create'],
		ops: 'pages.createPage dataSources.query comments.create agents.batch agents.delete agents.get agents.getInsights agents.query agents.update agents.updateCreditLimit asyncTasks.get blocks.appendBlock blocks.delete blocks.get blocks.getManyChildBlocks blocks.update comments.delete comments.get comments.list comments.update customEmojis.list dataSources.create dataSources.createPage dataSources.get dataSources.listTemplates dataSources.search dataSources.update databasePages.createDatabasePage databasePages.getDatabasePage databasePages.getManyDatabasePages databasePages.updateDatabasePage databases.create databases.getDatabase databases.getManyDatabases databases.listDataSources databases.searchDatabase databases.update fileUploads.complete fileUploads.create fileUploads.get fileUploads.list fileUploads.send meetingNotes.create meetingNotes.createPage meetingNotes.query meetingNotes.updatePage pages.archivePage pages.get pages.getMarkdown pages.getProperty pages.move pages.searchPage pages.update pages.updateMarkdown sessions.cancel sessions.get sessions.query sessions.queryEvents sessions.send skills.get skills.getPlugin skills.listPlugins skills.upload users.getManyUsers users.getUser users.me views.create views.createQuery views.delete views.deleteQuery views.get views.getQueryResults views.list views.update'.split(
			' ',
		),
	},
	{
		id: 'figma',
		name: 'Figma',
		count: 50,
		examples: ['files.getNodes', 'comments.add', 'files.renderImages'],
		ops: 'files.getNodes comments.add files.renderImages activityLogs.list comments.addReaction comments.delete comments.deleteReaction comments.getReactions comments.list components.get components.getComponentSet components.getComponentSetsForFile components.getComponentSetsForTeam components.getForFile components.getForTeam designTools.designTokensToTailwind designTools.discoverResources designTools.downloadImages designTools.extractDesignTokens designTools.extractPrototypeInteractions devResources.create devResources.delete devResources.get devResources.update files.getImageFills files.getJSON files.getMetadata files.getProjectFiles files.getStyles files.getVersions libraryAnalytics.componentActions libraryAnalytics.componentUsages libraryAnalytics.styleActions libraryAnalytics.styleUsages libraryAnalytics.variableActions libraryAnalytics.variableUsages payments.get projects.getTeamProjects styles.get styles.getForTeam users.getCurrent variables.createModifyDelete variables.getLocal variables.getPublished webhooks.create webhooks.delete webhooks.get webhooks.getRequests webhooks.list webhooks.update'.split(
			' ',
		),
	},
	{
		id: 'hubspot',
		name: 'HubSpot',
		count: 35,
		examples: ['deals.create', 'contacts.search', 'tickets.update'],
		ops: 'deals.create contacts.search tickets.update companies.create companies.delete companies.get companies.getMany companies.getRecentlyCreated companies.getRecentlyUpdated companies.searchByDomain companies.update contactLists.addContact contactLists.removeContact contacts.create contacts.delete contacts.get contacts.getMany contacts.getRecentlyCreated contacts.getRecentlyUpdated contacts.update deals.delete deals.get deals.getMany deals.getRecentlyCreated deals.getRecentlyUpdated deals.search deals.update engagements.create engagements.delete engagements.get engagements.getMany tickets.create tickets.delete tickets.get tickets.getMany'.split(
			' ',
		),
	},
	{
		id: 'jira',
		name: 'Jira',
		count: 32,
		examples: ['issues.create', 'issues.transition', 'sprints.list'],
		ops: 'issues.create issues.transition sprints.list comments.add comments.delete comments.get comments.list comments.update groups.create groups.getAll issues.addAttachment issues.addWatcher issues.assign issues.bulkCreate issues.bulkFetch issues.delete issues.edit issues.get issues.getTransitions issues.linkIssues issues.removeWatcher issues.search projects.create projects.get projects.getRoles projects.list sprints.create sprints.listBoards sprints.moveIssues users.find users.getAll users.getCurrent'.split(
			' ',
		),
	},
	{
		id: 'gmail',
		name: 'Gmail',
		count: 24,
		examples: ['messages.send', 'messages.list', 'drafts.create'],
		ops: 'messages.send messages.list drafts.create drafts.delete drafts.get drafts.list drafts.send drafts.update labels.create labels.delete labels.get labels.list labels.update messages.batchModify messages.get messages.getAttachment messages.modify messages.trash messages.untrash threads.get threads.list threads.modify threads.trash threads.untrash'.split(
			' ',
		),
	},
	{
		id: 'zendesk',
		name: 'Zendesk',
		count: 11,
		examples: ['tickets.update', 'tickets.list', 'tickets.delete'],
		ops: 'tickets.update tickets.list tickets.delete comments.list tickets.create tickets.get users.create users.delete users.get users.list users.update'.split(
			' ',
		),
	},
	{
		id: 'googlecalendar',
		name: 'Google Calendar',
		count: 6,
		examples: ['events.create', 'calendar.getAvailability', 'events.update'],
		ops: 'events.create calendar.getAvailability events.update events.delete events.get events.getMany'.split(
			' ',
		),
	},
];
