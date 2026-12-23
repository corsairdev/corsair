# @corsair-dev/bird

Manage Bird email, SMS, WhatsApp, voice, webhooks, and platform resources (597 operations).

## Install

```bash
pnpm add @corsair-dev/bird
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `accessRestrictions.createWorkspaceMtlsCertificateAuthority` | `bird.api.accessRestrictions.createWorkspaceMtlsCertificateAuthority` | `destructive` | Add an mTLS certificate authority. |
| `accessRestrictions.deleteWorkspaceMtlsCertificateAuthority` | `bird.api.accessRestrictions.deleteWorkspaceMtlsCertificateAuthority` | `destructive` | Remove an mTLS certificate authority. |
| `accessRestrictions.getWorkspaceMtlsCertificateAuthority` | `bird.api.accessRestrictions.getWorkspaceMtlsCertificateAuthority` | `read` | Get an mTLS certificate authority. |
| `accessRestrictions.getWorkspaceMtlsSettings` | `bird.api.accessRestrictions.getWorkspaceMtlsSettings` | `read` | Get the mTLS settings. |
| `accessRestrictions.listWorkspaceMtlsCertificateAuthorities` | `bird.api.accessRestrictions.listWorkspaceMtlsCertificateAuthorities` | `read` | List mTLS certificate authorities. |
| `accessRestrictions.updateWorkspaceMtlsSettings` | `bird.api.accessRestrictions.updateWorkspaceMtlsSettings` | `destructive` | Update the mTLS settings. |
| `ambBusinessAccounts.create` | `bird.api.ambBusinessAccounts.create` | `write` | Create an Apple Messages for Business record. |
| `ambBusinessAccounts.createRestoreAmbBusinessAccount` | `bird.api.ambBusinessAccounts.createRestoreAmbBusinessAccount` | `write` | Reconnect an Apple business account. |
| `ambBusinessAccounts.createSubmission` | `bird.api.ambBusinessAccounts.createSubmission` | `write` | Submit an Apple Messages for Business business for review. |
| `ambBusinessAccounts.delete` | `bird.api.ambBusinessAccounts.delete` | `destructive` | Disconnect an Apple business account. |
| `ambBusinessAccounts.get` | `bird.api.ambBusinessAccounts.get` | `read` | Get an Apple Messages for Business record. |
| `ambBusinessAccounts.getChannelSettings` | `bird.api.ambBusinessAccounts.getChannelSettings` | `read` | Get Apple Messages for Business channel settings. |
| `ambBusinessAccounts.list` | `bird.api.ambBusinessAccounts.list` | `read` | List Apple Messages for Business records. |
| `ambBusinessAccounts.listEvents` | `bird.api.ambBusinessAccounts.listEvents` | `read` | List Apple business account events. |
| `ambBusinessAccounts.listSubmissions` | `bird.api.ambBusinessAccounts.listSubmissions` | `read` | List Apple Messages for Business submissions. |
| `ambBusinessAccounts.update` | `bird.api.ambBusinessAccounts.update` | `write` | Update an Apple Messages for Business record. |
| `ambBusinessAccounts.updateChannelSettings` | `bird.api.ambBusinessAccounts.updateChannelSettings` | `write` | Update Apple Messages for Business channel settings. |
| `ambConversations.createAuthentication` | `bird.api.ambConversations.createAuthentication` | `write` | Request conversation authentication. |
| `ambConversations.createTyping` | `bird.api.ambConversations.createTyping` | `destructive` | Send a typing indicator. |
| `ambConversations.get` | `bird.api.ambConversations.get` | `read` | Get a conversation using the Bird API. |
| `ambConversations.getAuthentication` | `bird.api.ambConversations.getAuthentication` | `read` | Get an authentication request. |
| `ambConversations.list` | `bird.api.ambConversations.list` | `read` | List conversations using the Bird API. |
| `ambConversations.listMessages` | `bird.api.ambConversations.listMessages` | `read` | List messages in a conversation. |
| `ambConversations.update` | `bird.api.ambConversations.update` | `write` | Update a conversation. |
| `ambMessages.create` | `bird.api.ambMessages.create` | `destructive` | Send a message using the Bird API. |
| `ambMessages.createAttachment` | `bird.api.ambMessages.createAttachment` | `destructive` | Upload an attachment. |
| `ambMessages.get` | `bird.api.ambMessages.get` | `read` | Get a message using the Bird API. |
| `ambMessages.getAMBMessageAttachment` | `bird.api.ambMessages.getAMBMessageAttachment` | `read` | Get a message attachment. |
| `ambMessages.getAttachment` | `bird.api.ambMessages.getAttachment` | `read` | Get an attachment using the Bird API. |
| `ambMessages.getAttachmentContent` | `bird.api.ambMessages.getAttachmentContent` | `read` | Download an attachment. |
| `ambMessages.list` | `bird.api.ambMessages.list` | `read` | List messages using the Bird API. |
| `ambMessages.listEvents` | `bird.api.ambMessages.listEvents` | `read` | List events for a message. |
| `ambRoutingRules.create` | `bird.api.ambRoutingRules.create` | `write` | Create an Apple Messages for Business routing rule. |
| `ambRoutingRules.delete` | `bird.api.ambRoutingRules.delete` | `destructive` | Delete an Apple Messages for Business routing rule. |
| `ambRoutingRules.get` | `bird.api.ambRoutingRules.get` | `read` | Get an Apple Messages for Business routing rule. |
| `ambRoutingRules.list` | `bird.api.ambRoutingRules.list` | `read` | List Apple Messages for Business routing rules. |
| `ambRoutingRules.update` | `bird.api.ambRoutingRules.update` | `write` | Update an Apple Messages for Business routing rule. |
| `ambStats.getByBusiness` | `bird.api.ambStats.getByBusiness` | `read` | Get outbound Apple Messages for Business statistics by business. |
| `ambStats.getByCategory` | `bird.api.ambStats.getByCategory` | `read` | Get outbound Apple Messages for Business statistics by category. |
| `ambStats.getByErrorCode` | `bird.api.ambStats.getByErrorCode` | `read` | Get outbound Apple Messages for Business statistics by error code. |
| `ambStats.getByGroup` | `bird.api.ambStats.getByGroup` | `read` | Get outbound Apple Messages for Business statistics by group. |
| `ambStats.getByIntent` | `bird.api.ambStats.getByIntent` | `read` | Get outbound Apple Messages for Business statistics by intent. |
| `ambStats.getByMessageKind` | `bird.api.ambStats.getByMessageKind` | `read` | Get outbound Apple Messages for Business statistics by message kind. |
| `ambStats.getByTag` | `bird.api.ambStats.getByTag` | `read` | Get outbound Apple Messages for Business statistics by tag. |
| `ambStats.getConversationStatsDaily` | `bird.api.ambStats.getConversationStatsDaily` | `read` | Get daily Apple Messages for Business conversation statistics. |
| `ambStats.getConversationStatsHourly` | `bird.api.ambStats.getConversationStatsHourly` | `read` | Get hourly Apple Messages for Business conversation statistics. |
| `ambStats.getConversationStatsSummary` | `bird.api.ambStats.getConversationStatsSummary` | `read` | Get aggregate Apple Messages for Business conversation statistics. |
| `ambStats.getDaily` | `bird.api.ambStats.getDaily` | `read` | Get daily outbound Apple Messages for Business statistics. |
| `ambStats.getHourly` | `bird.api.ambStats.getHourly` | `read` | Get hourly outbound Apple Messages for Business statistics. |
| `ambStats.getInboundStatsByBusiness` | `bird.api.ambStats.getInboundStatsByBusiness` | `read` | Get inbound Apple Messages for Business statistics by business. |
| `ambStats.getInboundStatsByIntent` | `bird.api.ambStats.getInboundStatsByIntent` | `read` | Get inbound Apple Messages for Business statistics by intent. |
| `ambStats.getInboundStatsDaily` | `bird.api.ambStats.getInboundStatsDaily` | `read` | Get daily inbound Apple Messages for Business statistics. |
| `ambStats.getInboundStatsHourly` | `bird.api.ambStats.getInboundStatsHourly` | `read` | Get hourly inbound Apple Messages for Business statistics. |
| `ambStats.getInboundStatsSummary` | `bird.api.ambStats.getInboundStatsSummary` | `read` | Get aggregate inbound Apple Messages for Business statistics. |
| `ambStats.getSummary` | `bird.api.ambStats.getSummary` | `read` | Get aggregate outbound Apple Messages for Business statistics. |
| `ambSuppressions.create` | `bird.api.ambSuppressions.create` | `write` | Create an Apple Messages for Business suppression. |
| `ambSuppressions.delete` | `bird.api.ambSuppressions.delete` | `destructive` | End an Apple Messages for Business suppression. |
| `ambSuppressions.get` | `bird.api.ambSuppressions.get` | `read` | Get an Apple Messages for Business suppression. |
| `ambSuppressions.list` | `bird.api.ambSuppressions.list` | `read` | List Apple Messages for Business suppressions. |
| `ambTemplates.get` | `bird.api.ambTemplates.get` | `read` | Get an Apple Messages template. |
| `ambTemplates.getVersion` | `bird.api.ambTemplates.getVersion` | `read` | Get an Apple Messages template version. |
| `ambTemplates.getVersionLanguage` | `bird.api.ambTemplates.getVersionLanguage` | `read` | Get an Apple Messages template version's language. |
| `ambTemplates.list` | `bird.api.ambTemplates.list` | `read` | List Apple Messages templates. |
| `ambTemplates.listVersionLanguages` | `bird.api.ambTemplates.listVersionLanguages` | `read` | List an Apple Messages template version's languages. |
| `ambTemplates.listVersions` | `bird.api.ambTemplates.listVersions` | `read` | List an Apple Messages template's versions. |
| `assetFolders.create` | `bird.api.assetFolders.create` | `write` | Create a folder in the media library. |
| `assetFolders.delete` | `bird.api.assetFolders.delete` | `destructive` | Delete a folder and move its contents up. |
| `assetFolders.get` | `bird.api.assetFolders.get` | `read` | Get a media-library folder by ID. |
| `assetFolders.list` | `bird.api.assetFolders.list` | `read` | List workspace media-library folders. |
| `assetFolders.update` | `bird.api.assetFolders.update` | `write` | Rename or move a media-library folder. |
| `assets.create` | `bird.api.assets.create` | `write` | Create a media-library asset. |
| `assets.delete` | `bird.api.assets.delete` | `destructive` | Remove an asset from the media library. |
| `assets.get` | `bird.api.assets.get` | `read` | Get a media-library asset by ID. |
| `assets.list` | `bird.api.assets.list` | `read` | List workspace media-library assets. |
| `assets.listReferences` | `bird.api.assets.listReferences` | `read` | List editable resources that use an asset. |
| `assets.update` | `bird.api.assets.update` | `write` | Update asset metadata or folder placement. |
| `assetUploads.cancelSession` | `bird.api.assetUploads.cancelSession` | `write` | Cancel a media-library upload. |
| `assetUploads.createBrowserHandoff` | `bird.api.assetUploads.createBrowserHandoff` | `write` | Open a browser fallback for a media upload. |
| `assetUploads.createInstruction` | `bird.api.assetUploads.createInstruction` | `write` | Refresh a media-library upload instruction. |
| `assetUploads.createSession` | `bird.api.assetUploads.createSession` | `write` | Create a media-library upload session. |
| `assetUploads.getSession` | `bird.api.assetUploads.getSession` | `read` | Get a media-library upload session. |
| `assetUploads.publishSession` | `bird.api.assetUploads.publishSession` | `destructive` | Complete a media-library upload. |
| `attachments.createComplianceAttachment` | `bird.api.attachments.createComplianceAttachment` | `write` | Create a registration attachment. |
| `attachments.deleteComplianceAttachment` | `bird.api.attachments.deleteComplianceAttachment` | `destructive` | Delete a registration attachment. |
| `attachments.getComplianceAttachment` | `bird.api.attachments.getComplianceAttachment` | `read` | Get a registration attachment. |
| `attachments.listComplianceAttachments` | `bird.api.attachments.listComplianceAttachments` | `read` | List registration attachments. |
| `billing.getAmbRatesExport` | `bird.api.billing.getAmbRatesExport` | `read` | Get Apple Messages for Business rates as CSV. |
| `billing.getEmailRatesExport` | `bird.api.billing.getEmailRatesExport` | `read` | Get email rates as CSV. |
| `billing.getLookupEmailRatesExport` | `bird.api.billing.getLookupEmailRatesExport` | `read` | Get email lookup rates as CSV. |
| `billing.getLookupPhoneNumberRatesExport` | `bird.api.billing.getLookupPhoneNumberRatesExport` | `read` | Get phone number lookup rates as CSV. |
| `billing.getMmsInboundRatesExport` | `bird.api.billing.getMmsInboundRatesExport` | `read` | Get MMS receiving rates as CSV. |
| `billing.getMmsOutboundRatesExport` | `bird.api.billing.getMmsOutboundRatesExport` | `read` | Get MMS sending rates as CSV. |
| `billing.getSms10DlcRatesExport` | `bird.api.billing.getSms10DlcRatesExport` | `read` | Get US 10DLC registration rates as CSV. |
| `billing.getSmsInboundRatesExport` | `bird.api.billing.getSmsInboundRatesExport` | `read` | Get SMS receiving rates as CSV. |
| `billing.getSmsOutboundRatesExport` | `bird.api.billing.getSmsOutboundRatesExport` | `read` | Get SMS sending rates as CSV. |
| `billing.getSmsSenderRatesExport` | `bird.api.billing.getSmsSenderRatesExport` | `read` | Get SMS sender rates as CSV. |
| `billing.getVoiceFeatureRatesExport` | `bird.api.billing.getVoiceFeatureRatesExport` | `read` | Get call feature rates as CSV. |
| `billing.getVoiceInboundRatesExport` | `bird.api.billing.getVoiceInboundRatesExport` | `read` | Get inbound call rates as CSV. |
| `billing.getVoiceOutboundRatePrefixes` | `bird.api.billing.getVoiceOutboundRatePrefixes` | `read` | Get the dialled prefixes of voice breakout codes as CSV. |
| `billing.getVoiceOutboundRatesExport` | `bird.api.billing.getVoiceOutboundRatesExport` | `read` | Get outbound call rates as CSV. |
| `billing.getWhatsappOutboundRatesExport` | `bird.api.billing.getWhatsappOutboundRatesExport` | `read` | Get WhatsApp sending rates as CSV. |
| `billing.listAmbRates` | `bird.api.billing.listAmbRates` | `read` | List Apple Messages for Business rates. |
| `billing.listEmailRates` | `bird.api.billing.listEmailRates` | `read` | List email rates using the Bird API. |
| `billing.listLookupEmailRates` | `bird.api.billing.listLookupEmailRates` | `read` | List email lookup rates. |
| `billing.listLookupPhoneNumberRates` | `bird.api.billing.listLookupPhoneNumberRates` | `read` | List phone number lookup rates. |
| `billing.listMmsInboundRates` | `bird.api.billing.listMmsInboundRates` | `read` | List MMS receiving rates. |
| `billing.listMmsOutboundRates` | `bird.api.billing.listMmsOutboundRates` | `read` | List MMS sending rates. |
| `billing.listNumberRates` | `bird.api.billing.listNumberRates` | `read` | List number rates using the Bird API. |
| `billing.listOperatorNetworks` | `bird.api.billing.listOperatorNetworks` | `read` | List operator networks. |
| `billing.listSms10DlcRates` | `bird.api.billing.listSms10DlcRates` | `read` | List US 10DLC registration rates. |
| `billing.listSmsInboundRates` | `bird.api.billing.listSmsInboundRates` | `read` | List SMS receiving rates. |
| `billing.listSmsOutboundRates` | `bird.api.billing.listSmsOutboundRates` | `read` | List SMS sending rates. |
| `billing.listSmsSenderRates` | `bird.api.billing.listSmsSenderRates` | `read` | List SMS sender rates. |
| `billing.listVoiceFeatureRates` | `bird.api.billing.listVoiceFeatureRates` | `read` | List call feature rates. |
| `billing.listVoiceInboundRates` | `bird.api.billing.listVoiceInboundRates` | `read` | List inbound call rates. |
| `billing.listVoiceOutboundRates` | `bird.api.billing.listVoiceOutboundRates` | `read` | List outbound call rates. |
| `billing.listWallets` | `bird.api.billing.listWallets` | `read` | List wallets using the Bird API. |
| `billing.listWhatsappOutboundRates` | `bird.api.billing.listWhatsappOutboundRates` | `read` | List WhatsApp sending rates. |
| `compliance.createIdentity` | `bird.api.compliance.createIdentity` | `write` | Create an identity using the Bird API. |
| `compliance.createWorkspaceComplianceSubmission` | `bird.api.compliance.createWorkspaceComplianceSubmission` | `write` | Create a registration submission. |
| `compliance.deleteIdentity` | `bird.api.compliance.deleteIdentity` | `destructive` | Delete an identity using the Bird API. |
| `compliance.getDocumentTemplate` | `bird.api.compliance.getDocumentTemplate` | `read` | Get a blank registration form. |
| `compliance.getIdentity` | `bird.api.compliance.getIdentity` | `read` | Get an identity using the Bird API. |
| `compliance.getWorkspaceComplianceRequirements` | `bird.api.compliance.getWorkspaceComplianceRequirements` | `read` | Get what a registration needs. |
| `compliance.getWorkspaceComplianceSubmission` | `bird.api.compliance.getWorkspaceComplianceSubmission` | `read` | Get a submission using the Bird API. |
| `compliance.listIdentities` | `bird.api.compliance.listIdentities` | `read` | List identities using the Bird API. |
| `compliance.sendWorkspaceComplianceSubmissionContactConfirmation` | `bird.api.compliance.sendWorkspaceComplianceSubmissionContactConfirmation` | `destructive` | Send the contact's confirmation link again. |
| `compliance.updateIdentity` | `bird.api.compliance.updateIdentity` | `write` | Update an identity name. |
| `compliance.updateWorkspaceComplianceSubmission` | `bird.api.compliance.updateWorkspaceComplianceSubmission` | `write` | Update compliance answers. |
| `docs.getPage` | `bird.api.docs.getPage` | `read` | Get a documentation page. |
| `docs.getSearch` | `bird.api.docs.getSearch` | `read` | Get documentation search results. |
| `domains.create` | `bird.api.domains.create` | `destructive` | Create a sending domain. |
| `domains.createReleaseTrackingDomain` | `bird.api.domains.createReleaseTrackingDomain` | `write` | Release link tracking configuration. |
| `domains.createShareDomainDnsRecords` | `bird.api.domains.createShareDomainDnsRecords` | `write` | Share a domain's DNS records by email. |
| `domains.delete` | `bird.api.domains.delete` | `destructive` | Delete a sending domain. |
| `domains.get` | `bird.api.domains.get` | `read` | Get a sending domain. |
| `domains.list` | `bird.api.domains.list` | `read` | List sending domains. |
| `domains.listEvents` | `bird.api.domains.listEvents` | `read` | List domain events using the Bird API. |
| `domains.update` | `bird.api.domains.update` | `destructive` | Update a sending domain. |
| `domains.verify` | `bird.api.domains.verify` | `write` | Verify a domain using the Bird API. |
| `emailAudiences.assignContacts` | `bird.api.emailAudiences.assignContacts` | `write` | Assign contacts to an audience. |
| `emailAudiences.create` | `bird.api.emailAudiences.create` | `write` | Create an audience using the Bird API. |
| `emailAudiences.createUnassignAudienceContacts` | `bird.api.emailAudiences.createUnassignAudienceContacts` | `write` | Unassign contacts from an audience. |
| `emailAudiences.delete` | `bird.api.emailAudiences.delete` | `destructive` | Delete an audience using the Bird API. |
| `emailAudiences.deleteUnassignAudienceContact` | `bird.api.emailAudiences.deleteUnassignAudienceContact` | `destructive` | Unassign a contact from an audience. |
| `emailAudiences.get` | `bird.api.emailAudiences.get` | `read` | Get an audience using the Bird API. |
| `emailAudiences.getMembership` | `bird.api.emailAudiences.getMembership` | `read` | Get audience membership. |
| `emailAudiences.getMembershipStatistics` | `bird.api.emailAudiences.getMembershipStatistics` | `read` | Get audience membership statistics. |
| `emailAudiences.list` | `bird.api.emailAudiences.list` | `read` | List audiences using the Bird API. |
| `emailAudiences.listContacts` | `bird.api.emailAudiences.listContacts` | `read` | List an audience's contacts. |
| `emailAudiences.update` | `bird.api.emailAudiences.update` | `write` | Update an audience using the Bird API. |
| `emailBlocks.create` | `bird.api.emailBlocks.create` | `write` | Create a reusable email block. |
| `emailBlocks.createDuplicateEmailBlock` | `bird.api.emailBlocks.createDuplicateEmailBlock` | `write` | Duplicate a reusable email block. |
| `emailBlocks.deleteLanguage` | `bird.api.emailBlocks.deleteLanguage` | `destructive` | Delete a reusable block language. |
| `emailBlocks.get` | `bird.api.emailBlocks.get` | `read` | Get a reusable email block. |
| `emailBlocks.getLanguage` | `bird.api.emailBlocks.getLanguage` | `read` | Get a reusable block language. |
| `emailBlocks.getRevision` | `bird.api.emailBlocks.getRevision` | `read` | Get a published block revision. |
| `emailBlocks.list` | `bird.api.emailBlocks.list` | `read` | List reusable email blocks. |
| `emailBlocks.listLanguages` | `bird.api.emailBlocks.listLanguages` | `read` | List reusable block languages. |
| `emailBlocks.listRevisions` | `bird.api.emailBlocks.listRevisions` | `read` | List published block revisions. |
| `emailBlocks.publish` | `bird.api.emailBlocks.publish` | `destructive` | Publish a reusable email block. |
| `emailBlocks.update` | `bird.api.emailBlocks.update` | `write` | Update a reusable email block. |
| `emailBlocks.upsertLanguage` | `bird.api.emailBlocks.upsertLanguage` | `write` | Upsert a reusable block language. |
| `emailBlocks.validateFragment` | `bird.api.emailBlocks.validateFragment` | `read` | Validate a reusable email section. |
| `emailBroadcasts.cancel` | `bird.api.emailBroadcasts.cancel` | `destructive` | Cancel a broadcast using the Bird API. |
| `emailBroadcasts.create` | `bird.api.emailBroadcasts.create` | `destructive` | Create a broadcast using the Bird API. |
| `emailBroadcasts.delete` | `bird.api.emailBroadcasts.delete` | `destructive` | Delete a broadcast using the Bird API. |
| `emailBroadcasts.get` | `bird.api.emailBroadcasts.get` | `read` | Get a broadcast using the Bird API. |
| `emailBroadcasts.getCounts` | `bird.api.emailBroadcasts.getCounts` | `read` | Get a broadcast's audience counts. |
| `emailBroadcasts.getExport` | `bird.api.emailBroadcasts.getExport` | `read` | Export broadcasts as CSV. |
| `emailBroadcasts.getRecipientsExport` | `bird.api.emailBroadcasts.getRecipientsExport` | `read` | Export a broadcast's recipients as CSV. |
| `emailBroadcasts.getSendQuota` | `bird.api.emailBroadcasts.getSendQuota` | `read` | Get the email send allowance for a broadcast. |
| `emailBroadcasts.list` | `bird.api.emailBroadcasts.list` | `read` | List broadcasts using the Bird API. |
| `emailBroadcasts.listClickedLinks` | `bird.api.emailBroadcasts.listClickedLinks` | `read` | List a broadcast's clicked links. |
| `emailBroadcasts.listEvents` | `bird.api.emailBroadcasts.listEvents` | `read` | List events for a broadcast. |
| `emailBroadcasts.listRecipients` | `bird.api.emailBroadcasts.listRecipients` | `read` | List recipients of a broadcast. |
| `emailBroadcasts.preview` | `bird.api.emailBroadcasts.preview` | `read` | Preview a broadcast for a contact. |
| `emailBroadcasts.resume` | `bird.api.emailBroadcasts.resume` | `destructive` | Resume a broadcast using the Bird API. |
| `emailBroadcasts.send` | `bird.api.emailBroadcasts.send` | `destructive` | Send a broadcast using the Bird API. |
| `emailBroadcasts.sendTest` | `bird.api.emailBroadcasts.sendTest` | `destructive` | Send a rendered broadcast test. |
| `emailBroadcasts.update` | `bird.api.emailBroadcasts.update` | `destructive` | Update a broadcast using the Bird API. |
| `emailBroadcasts.validate` | `bird.api.emailBroadcasts.validate` | `read` | Validate a broadcast. |
| `emailCompetitive.createWatchlistBrand` | `bird.api.emailCompetitive.createWatchlistBrand` | `write` | Add a competitor brand to the watchlist. |
| `emailCompetitive.deleteWatchlistBrand` | `bird.api.emailCompetitive.deleteWatchlistBrand` | `destructive` | Remove a competitor brand from the watchlist. |
| `emailCompetitive.getBrand` | `bird.api.emailCompetitive.getBrand` | `read` | Get a watched brand's figures. |
| `emailCompetitive.getBrandCampaign` | `bird.api.emailCompetitive.getBrandCampaign` | `read` | Get one campaign a watched brand sent. |
| `emailCompetitive.getBrandCampaigns` | `bird.api.emailCompetitive.getBrandCampaigns` | `read` | Get the campaigns a watched brand sent. |
| `emailCompetitive.getBrandSendTime` | `bird.api.emailCompetitive.getBrandSendTime` | `read` | Get when a watched brand sends. |
| `emailCompetitive.getNotableCampaigns` | `bird.api.emailCompetitive.getNotableCampaigns` | `read` | Get the notable campaigns across watched brands. |
| `emailCompetitive.getVolumeSeries` | `bird.api.emailCompetitive.getVolumeSeries` | `read` | Get send volume over time for watched brands. |
| `emailCompetitive.getWatchlist` | `bird.api.emailCompetitive.getWatchlist` | `read` | Get the competitor watchlist with its latest figures. |
| `emailCompetitive.searchBrands` | `bird.api.emailCompetitive.searchBrands` | `read` | Search brands to add to the watchlist. |
| `emailContacts.create` | `bird.api.emailContacts.create` | `write` | Create a contact using the Bird API. |
| `emailContacts.createArchiveContactProperty` | `bird.api.emailContacts.createArchiveContactProperty` | `write` | Archive a contact property. |
| `emailContacts.createBatch` | `bird.api.emailContacts.createBatch` | `write` | Create or update contacts in bulk. |
| `emailContacts.createProperty` | `bird.api.emailContacts.createProperty` | `write` | Create a contact property. |
| `emailContacts.createUnarchiveContactProperty` | `bird.api.emailContacts.createUnarchiveContactProperty` | `write` | Unarchive a contact property. |
| `emailContacts.delete` | `bird.api.emailContacts.delete` | `destructive` | Delete a contact using the Bird API. |
| `emailContacts.get` | `bird.api.emailContacts.get` | `read` | Get a contact using the Bird API. |
| `emailContacts.getProperty` | `bird.api.emailContacts.getProperty` | `read` | Get a contact property. |
| `emailContacts.list` | `bird.api.emailContacts.list` | `read` | List contacts using the Bird API. |
| `emailContacts.listProperties` | `bird.api.emailContacts.listProperties` | `read` | List contact properties. |
| `emailContacts.update` | `bird.api.emailContacts.update` | `write` | Update a contact using the Bird API. |
| `emailContacts.updateProperty` | `bird.api.emailContacts.updateProperty` | `write` | Update a contact property. |
| `emailInboundAddresses.createAddress` | `bird.api.emailInboundAddresses.createAddress` | `write` | Create an inbound address. |
| `emailInboundAddresses.deleteAddress` | `bird.api.emailInboundAddresses.deleteAddress` | `destructive` | Delete an inbound address. |
| `emailInboundAddresses.getAddress` | `bird.api.emailInboundAddresses.getAddress` | `read` | Get an inbound address. |
| `emailInboundAddresses.list` | `bird.api.emailInboundAddresses.list` | `read` | List inbound addresses. |
| `emailInboundAddresses.updateAddress` | `bird.api.emailInboundAddresses.updateAddress` | `write` | Update an inbound address. |
| `emailInboundMessages.get` | `bird.api.emailInboundMessages.get` | `read` | Get a received email. |
| `emailInboundMessages.getAttachment` | `bird.api.emailInboundMessages.getAttachment` | `read` | Get a received email's attachment. |
| `emailInboundMessages.getBody` | `bird.api.emailInboundMessages.getBody` | `read` | Get a received email's body. |
| `emailInboundMessages.getRaw` | `bird.api.emailInboundMessages.getRaw` | `read` | Get a received email's raw content. |
| `emailInboundMessages.list` | `bird.api.emailInboundMessages.list` | `read` | List received emails. |
| `emailInboundMessages.listAttachments` | `bird.api.emailInboundMessages.listAttachments` | `read` | List a received email's attachments. |
| `emailInboundRoutes.create` | `bird.api.emailInboundRoutes.create` | `write` | Create an inbound route. |
| `emailInboundRoutes.delete` | `bird.api.emailInboundRoutes.delete` | `destructive` | Delete an inbound route. |
| `emailInboundRoutes.get` | `bird.api.emailInboundRoutes.get` | `read` | Get an inbound route. |
| `emailInboundRoutes.list` | `bird.api.emailInboundRoutes.list` | `read` | List inbound routes using the Bird API. |
| `emailInboundRoutes.update` | `bird.api.emailInboundRoutes.update` | `write` | Update an inbound route. |
| `emailInboxInsights.createSeedTest` | `bird.api.emailInboxInsights.createSeedTest` | `write` | Register a seed test and get its addresses. |
| `emailInboxInsights.getAuthentication` | `bird.api.emailInboxInsights.getAuthentication` | `read` | Get email authentication standing for a sending domain. |
| `emailInboxInsights.getBlocklists` | `bird.api.emailInboxInsights.getBlocklists` | `read` | Check whether a sending domain's infrastructure is blocklisted. |
| `emailInboxInsights.getComplaints` | `bird.api.emailInboxInsights.getComplaints` | `read` | Get the Google-reported spam rate for a sending domain. |
| `emailInboxInsights.getDomains` | `bird.api.emailInboxInsights.getDomains` | `read` | List sending domains and their Inbox Insights status. |
| `emailInboxInsights.getIndustryBenchmark` | `bird.api.emailInboxInsights.getIndustryBenchmark` | `read` | Get the industry placement benchmark for a sending domain. |
| `emailInboxInsights.getPlacement` | `bird.api.emailInboxInsights.getPlacement` | `read` | Get inbox placement for a sending domain. |
| `emailInboxInsights.getSeedTestConfiguration` | `bird.api.emailInboxInsights.getSeedTestConfiguration` | `read` | Get the choices available for a new seed test. |
| `emailInboxInsights.getSeedTests` | `bird.api.emailInboxInsights.getSeedTests` | `read` | Get seed tests for a sending domain. |
| `emailInboxInsights.getSpamTraps` | `bird.api.emailInboxInsights.getSpamTraps` | `read` | Get spam-trap hits for a sending domain. |
| `emailInboxInsights.updateDomain` | `bird.api.emailInboxInsights.updateDomain` | `destructive` | Switch Inbox Insights on or off for a sending domain. |
| `emailInboxInsights.upsertDomainMonitoring` | `bird.api.emailInboxInsights.upsertDomainMonitoring` | `destructive` | Switch Inbox Insights on for the workspace's main sending domain. |
| `emailMailboxes.createMailbox` | `bird.api.emailMailboxes.createMailbox` | `write` | Create a mailbox using the Bird API. |
| `emailMailboxes.createMailboxForwardingAddress` | `bird.api.emailMailboxes.createMailboxForwardingAddress` | `write` | Create a mailbox forwarding address. |
| `emailMailboxes.createMailboxReceiveRule` | `bird.api.emailMailboxes.createMailboxReceiveRule` | `write` | Create a receive rule. |
| `emailMailboxes.createRestoreMailbox` | `bird.api.emailMailboxes.createRestoreMailbox` | `write` | Restore a deleted mailbox. |
| `emailMailboxes.deleteMailbox` | `bird.api.emailMailboxes.deleteMailbox` | `destructive` | Delete a mailbox using the Bird API. |
| `emailMailboxes.deleteMailboxReceiveRule` | `bird.api.emailMailboxes.deleteMailboxReceiveRule` | `destructive` | Delete a receive rule. |
| `emailMailboxes.getMailbox` | `bird.api.emailMailboxes.getMailbox` | `read` | Get a mailbox using the Bird API. |
| `emailMailboxes.getMailboxStats` | `bird.api.emailMailboxes.getMailboxStats` | `read` | Get mailbox email statistics. |
| `emailMailboxes.list` | `bird.api.emailMailboxes.list` | `read` | List mailboxes using the Bird API. |
| `emailMailboxes.listMailboxReceiveRules` | `bird.api.emailMailboxes.listMailboxReceiveRules` | `read` | List receive rules using the Bird API. |
| `emailMailboxes.resumeMailbox` | `bird.api.emailMailboxes.resumeMailbox` | `destructive` | Resume a suspended mailbox. |
| `emailMailboxes.updateMailbox` | `bird.api.emailMailboxes.updateMailbox` | `write` | Update a mailbox using the Bird API. |
| `emailMessages.cancel` | `bird.api.emailMessages.cancel` | `destructive` | Cancel a scheduled message. |
| `emailMessages.createBatch` | `bird.api.emailMessages.createBatch` | `destructive` | Create a batch of email messages. |
| `emailMessages.get` | `bird.api.emailMessages.get` | `read` | Get a message using the Bird API. |
| `emailMessages.getAttachment` | `bird.api.emailMessages.getAttachment` | `read` | Get a message attachment. |
| `emailMessages.getContent` | `bird.api.emailMessages.getContent` | `read` | Get stored message content. |
| `emailMessages.list` | `bird.api.emailMessages.list` | `read` | List messages using the Bird API. |
| `emailMessages.listEvents` | `bird.api.emailMessages.listEvents` | `read` | List events for a message. |
| `emailMessages.listRecipients` | `bird.api.emailMessages.listRecipients` | `read` | List recipients of a message. |
| `emailMessages.send` | `bird.api.emailMessages.send` | `destructive` | Create an email message. |
| `emailSeeding.cancelAutomaticSeedingRun` | `bird.api.emailSeeding.cancelAutomaticSeedingRun` | `write` | Cancel a seeding run. |
| `emailSeeding.getAutomaticSeedingRun` | `bird.api.emailSeeding.getAutomaticSeedingRun` | `read` | Get a seeding run using the Bird API. |
| `emailSeeding.getAutomaticSeedingSettings` | `bird.api.emailSeeding.getAutomaticSeedingSettings` | `read` | Get automatic seeding settings. |
| `emailSeeding.listAutomaticSeedingRuns` | `bird.api.emailSeeding.listAutomaticSeedingRuns` | `read` | List seeding runs using the Bird API. |
| `emailSeeding.listAutomaticSeedingSources` | `bird.api.emailSeeding.listAutomaticSeedingSources` | `read` | List automatic seeding source observations. |
| `emailSeeding.rotateAutomaticSeedingAddress` | `bird.api.emailSeeding.rotateAutomaticSeedingAddress` | `destructive` | Rotate the automatic seeding address. |
| `emailSeeding.updateAutomaticSeedingSettings` | `bird.api.emailSeeding.updateAutomaticSeedingSettings` | `write` | Update automatic seeding settings. |
| `emailSmtpConfigs.get` | `bird.api.emailSmtpConfigs.get` | `read` | Get an SMTP config using the Bird API. |
| `emailSmtpConfigs.list` | `bird.api.emailSmtpConfigs.list` | `read` | List SMTP configs using the Bird API. |
| `emailSmtpConfigs.update` | `bird.api.emailSmtpConfigs.update` | `write` | Update the SMTP config for an API key. |
| `emailStats.getByBounceCode` | `bird.api.emailStats.getByBounceCode` | `read` | Get bounces by SMTP error code. |
| `emailStats.getByBrand` | `bird.api.emailStats.getByBrand` | `read` | Get statistics by Brand. |
| `emailStats.getByBroadcast` | `bird.api.emailStats.getByBroadcast` | `read` | Get statistics by broadcast. |
| `emailStats.getByCategory` | `bird.api.emailStats.getByCategory` | `read` | Get statistics by category. |
| `emailStats.getByClient` | `bird.api.emailStats.getByClient` | `read` | Get engagement by email client. |
| `emailStats.getByComplaintType` | `bird.api.emailStats.getByComplaintType` | `read` | Get complaints by type. |
| `emailStats.getByLocation` | `bird.api.emailStats.getByLocation` | `read` | Get engagement by location. |
| `emailStats.getByMailboxProvider` | `bird.api.emailStats.getByMailboxProvider` | `read` | Get statistics by mailbox provider. |
| `emailStats.getByMailboxProviderRegion` | `bird.api.emailStats.getByMailboxProviderRegion` | `read` | Get statistics by mailbox provider region. |
| `emailStats.getByRecipientDomain` | `bird.api.emailStats.getByRecipientDomain` | `read` | Get statistics by recipient domain. |
| `emailStats.getBySendingDomain` | `bird.api.emailStats.getBySendingDomain` | `read` | Get statistics by sending domain. |
| `emailStats.getBySendingIp` | `bird.api.emailStats.getBySendingIp` | `read` | Get statistics by sending IP. |
| `emailStats.getByTag` | `bird.api.emailStats.getByTag` | `read` | Get statistics by tag. |
| `emailStats.getByTemplate` | `bird.api.emailStats.getByTemplate` | `read` | Get statistics by template. |
| `emailStats.getDaily` | `bird.api.emailStats.getDaily` | `read` | Get daily sending statistics. |
| `emailStats.getHealth` | `bird.api.emailStats.getHealth` | `read` | Get sending health and deliverability limits. |
| `emailStats.getHourly` | `bird.api.emailStats.getHourly` | `read` | Get hourly sending statistics. |
| `emailStats.getQuery` | `bird.api.emailStats.getQuery` | `write` | Query email delivery and engagement metrics. |
| `emailStats.getSummary` | `bird.api.emailStats.getSummary` | `read` | Get aggregate email statistics. |
| `emailSuppressions.create` | `bird.api.emailSuppressions.create` | `write` | Create an email suppression. |
| `emailSuppressions.delete` | `bird.api.emailSuppressions.delete` | `destructive` | Delete an email suppression. |
| `emailSuppressions.get` | `bird.api.emailSuppressions.get` | `read` | Get an email suppression. |
| `emailSuppressions.list` | `bird.api.emailSuppressions.list` | `read` | List email suppressions. |
| `emailTemplates.create` | `bird.api.emailTemplates.create` | `write` | Create an email template. |
| `emailTemplates.createDuplicateEmailTemplate` | `bird.api.emailTemplates.createDuplicateEmailTemplate` | `write` | Duplicate an email template. |
| `emailTemplates.createRollbackEmailTemplate` | `bird.api.emailTemplates.createRollbackEmailTemplate` | `write` | Roll back an email template. |
| `emailTemplates.delete` | `bird.api.emailTemplates.delete` | `destructive` | Delete an email template. |
| `emailTemplates.deleteLanguage` | `bird.api.emailTemplates.deleteLanguage` | `destructive` | Delete one language from a draft. |
| `emailTemplates.deleteVersion` | `bird.api.emailTemplates.deleteVersion` | `destructive` | Delete an email template draft. |
| `emailTemplates.get` | `bird.api.emailTemplates.get` | `read` | Get an email template. |
| `emailTemplates.getLanguage` | `bird.api.emailTemplates.getLanguage` | `read` | Get one language of a version. |
| `emailTemplates.getParameters` | `bird.api.emailTemplates.getParameters` | `read` | Get published email template parameters. |
| `emailTemplates.getPreview` | `bird.api.emailTemplates.getPreview` | `write` | Get an email template preview. |
| `emailTemplates.getVersion` | `bird.api.emailTemplates.getVersion` | `read` | Get an email template version. |
| `emailTemplates.list` | `bird.api.emailTemplates.list` | `read` | List email templates. |
| `emailTemplates.listBroadcasts` | `bird.api.emailTemplates.listBroadcasts` | `read` | List the broadcasts blocking a template delete. |
| `emailTemplates.listVersionLanguages` | `bird.api.emailTemplates.listVersionLanguages` | `read` | List a version's languages. |
| `emailTemplates.listVersions` | `bird.api.emailTemplates.listVersions` | `read` | List email template versions. |
| `emailTemplates.submitVersion` | `bird.api.emailTemplates.submitVersion` | `write` | Submit an email template version. |
| `emailTemplates.update` | `bird.api.emailTemplates.update` | `write` | Update an email template. |
| `emailTemplates.updateLanguage` | `bird.api.emailTemplates.updateLanguage` | `write` | Update one language of a draft. |
| `emailTemplates.upsertLanguage` | `bird.api.emailTemplates.upsertLanguage` | `write` | Upsert one language of a draft. |
| `emailThreads.cancelMailboxScheduledMessage` | `bird.api.emailThreads.cancelMailboxScheduledMessage` | `destructive` | Cancel a scheduled mailbox send. |
| `emailThreads.createMailboxMessage` | `bird.api.emailThreads.createMailboxMessage` | `write` | Create a message from a mailbox. |
| `emailThreads.createReplyEmailThreadMessage` | `bird.api.emailThreads.createReplyEmailThreadMessage` | `write` | Reply to a thread message. |
| `emailThreads.createRestoreEmailThread` | `bird.api.emailThreads.createRestoreEmailThread` | `write` | Restore a thread from trash. |
| `emailThreads.delete` | `bird.api.emailThreads.delete` | `destructive` | Delete a thread using the Bird API. |
| `emailThreads.deleteMessage` | `bird.api.emailThreads.deleteMessage` | `destructive` | Delete a message in a thread. |
| `emailThreads.get` | `bird.api.emailThreads.get` | `read` | Get a thread using the Bird API. |
| `emailThreads.getMailboxScheduledMessage` | `bird.api.emailThreads.getMailboxScheduledMessage` | `read` | Get a scheduled mailbox send. |
| `emailThreads.getMessage` | `bird.api.emailThreads.getMessage` | `read` | Get a message in a thread. |
| `emailThreads.getMessageAttachment` | `bird.api.emailThreads.getMessageAttachment` | `read` | Get a thread message's attachment. |
| `emailThreads.getMessageBody` | `bird.api.emailThreads.getMessageBody` | `read` | Get a thread message's original body. |
| `emailThreads.getMessageRaw` | `bird.api.emailThreads.getMessageRaw` | `read` | Get a thread message's raw content. |
| `emailThreads.list` | `bird.api.emailThreads.list` | `read` | List threads using the Bird API. |
| `emailThreads.listMailboxMessages` | `bird.api.emailThreads.listMailboxMessages` | `read` | List a mailbox's messages. |
| `emailThreads.listMailboxScheduledMessages` | `bird.api.emailThreads.listMailboxScheduledMessages` | `read` | List scheduled mailbox sends. |
| `emailThreads.listMessageAttachments` | `bird.api.emailThreads.listMessageAttachments` | `read` | List a thread message's attachments. |
| `emailThreads.listMessages` | `bird.api.emailThreads.listMessages` | `read` | List messages in a thread. |
| `emailThreads.update` | `bird.api.emailThreads.update` | `write` | Update a thread using the Bird API. |
| `emailThreads.updateMessage` | `bird.api.emailThreads.updateMessage` | `write` | Update a message in a thread. |
| `esimOffers.get` | `bird.api.esimOffers.get` | `read` | Get an eSIM offer using the Bird API. |
| `esimOffers.getRequirements` | `bird.api.esimOffers.getRequirements` | `read` | Get country identification requirements for an eSIM offer. |
| `esimOffers.list` | `bird.api.esimOffers.list` | `read` | List eSIM offers using the Bird API. |
| `esims.cancelOrder` | `bird.api.esims.cancelOrder` | `destructive` | Cancel an unfunded order. |
| `esims.cancelRecurringSubscription` | `bird.api.esims.cancelRecurringSubscription` | `destructive` | Cancel recurring eSIM renewal. |
| `esims.createAssignment` | `bird.api.esims.createAssignment` | `destructive` | Assign an eSIM to a person. |
| `esims.createDeliverEsimCredentials` | `bird.api.esims.createDeliverEsimCredentials` | `destructive` | Send install credentials to the traveler. |
| `esims.createInstallLink` | `bird.api.esims.createInstallLink` | `destructive` | Create a hosted install link. |
| `esims.createOrder` | `bird.api.esims.createOrder` | `destructive` | Order a data package. |
| `esims.createRecurringSubscription` | `bird.api.esims.createRecurringSubscription` | `destructive` | Create a recurring eSIM subscription. |
| `esims.createSubscriber` | `bird.api.esims.createSubscriber` | `destructive` | Create an eSIM subscriber. |
| `esims.createSuspendEsim` | `bird.api.esims.createSuspendEsim` | `destructive` | Suspend an eSIM using the Bird API. |
| `esims.deleteInstallLink` | `bird.api.esims.deleteInstallLink` | `destructive` | Revoke a hosted install link. |
| `esims.deletePackage` | `bird.api.esims.deletePackage` | `destructive` | Remove a data package. |
| `esims.deleteReleaseEsim` | `bird.api.esims.deleteReleaseEsim` | `destructive` | Release an eSIM using the Bird API. |
| `esims.get` | `bird.api.esims.get` | `read` | Get an eSIM using the Bird API. |
| `esims.getAssignment` | `bird.api.esims.getAssignment` | `read` | Get an eSIM assignment. |
| `esims.getCredentials` | `bird.api.esims.getCredentials` | `destructive` | Get eSIM install credentials. |
| `esims.getOfferCheckoutOptions` | `bird.api.esims.getOfferCheckoutOptions` | `read` | Get eSIM checkout options. |
| `esims.getOfferRecurrence` | `bird.api.esims.getOfferRecurrence` | `read` | Get recurring eSIM offer terms. |
| `esims.getOrder` | `bird.api.esims.getOrder` | `read` | Get an order using the Bird API. |
| `esims.getPackage` | `bird.api.esims.getPackage` | `read` | Get a data package using the Bird API. |
| `esims.getRecurringSubscription` | `bird.api.esims.getRecurringSubscription` | `read` | Get a recurring eSIM subscription. |
| `esims.getSettings` | `bird.api.esims.getSettings` | `read` | Get the eSIM settings. |
| `esims.getSubscriber` | `bird.api.esims.getSubscriber` | `read` | Get an eSIM subscriber. |
| `esims.list` | `bird.api.esims.list` | `read` | List eSIMs using the Bird API. |
| `esims.listCompatibleOffers` | `bird.api.esims.listCompatibleOffers` | `read` | List offers an eSIM can take. |
| `esims.listDeliveries` | `bird.api.esims.listDeliveries` | `read` | List an eSIM's credential deliveries. |
| `esims.listOrders` | `bird.api.esims.listOrders` | `read` | List orders using the Bird API. |
| `esims.listPackages` | `bird.api.esims.listPackages` | `read` | List an eSIM's data packages. |
| `esims.listRecurringPeriods` | `bird.api.esims.listRecurringPeriods` | `read` | List recurring eSIM periods. |
| `esims.listRecurringSubscriptions` | `bird.api.esims.listRecurringSubscriptions` | `read` | List recurring eSIM subscriptions. |
| `esims.listSubscribers` | `bird.api.esims.listSubscribers` | `read` | List eSIM subscribers. |
| `esims.resume` | `bird.api.esims.resume` | `destructive` | Resume an eSIM using the Bird API. |
| `esims.update` | `bird.api.esims.update` | `destructive` | Update an eSIM using the Bird API. |
| `esims.updateSettings` | `bird.api.esims.updateSettings` | `destructive` | Update the eSIM settings. |
| `esimZones.get` | `bird.api.esimZones.get` | `read` | Get an eSIM coverage zone. |
| `esimZones.list` | `bird.api.esimZones.list` | `read` | List eSIM coverage zones. |
| `labels.create` | `bird.api.labels.create` | `write` | Create a label using the Bird API. |
| `labels.delete` | `bird.api.labels.delete` | `destructive` | Delete a label using the Bird API. |
| `labels.get` | `bird.api.labels.get` | `read` | Get a label using the Bird API. |
| `labels.list` | `bird.api.labels.list` | `read` | List labels using the Bird API. |
| `labels.update` | `bird.api.labels.update` | `write` | Update a label using the Bird API. |
| `lookup.createEmailLookup` | `bird.api.lookup.createEmailLookup` | `write` | Create an email address lookup. |
| `lookup.createEmailLookupBatch` | `bird.api.lookup.createEmailLookupBatch` | `write` | Create a batch of email address lookups. |
| `lookup.createPhoneNumberLookup` | `bird.api.lookup.createPhoneNumberLookup` | `write` | Create a phone number lookup. |
| `lookup.getEmailLookup` | `bird.api.lookup.getEmailLookup` | `read` | Get an email address lookup by URL. |
| `lookup.getPhoneNumberLookup` | `bird.api.lookup.getPhoneNumberLookup` | `read` | Get a phone number lookup by URL. |
| `numbers.cancelWorkspaceNumber` | `bird.api.numbers.cancelWorkspaceNumber` | `destructive` | Cancel a dedicated number. |
| `numbers.cancelWorkspaceNumberBulk` | `bird.api.numbers.cancelWorkspaceNumberBulk` | `destructive` | Cancel multiple dedicated numbers. |
| `numbers.createOrder` | `bird.api.numbers.createOrder` | `destructive` | Create a number order. |
| `numbers.createReleaseWorkspaceNumber` | `bird.api.numbers.createReleaseWorkspaceNumber` | `destructive` | Release a dedicated number. |
| `numbers.getAvailableNumber` | `bird.api.numbers.getAvailableNumber` | `read` | Get an available phone number. |
| `numbers.getOrder` | `bird.api.numbers.getOrder` | `read` | Get a number order using the Bird API. |
| `numbers.getWorkspaceNumber` | `bird.api.numbers.getWorkspaceNumber` | `read` | Get an allocated number. |
| `numbers.listAvailableNumbers` | `bird.api.numbers.listAvailableNumbers` | `read` | List available phone numbers. |
| `numbers.listOrders` | `bird.api.numbers.listOrders` | `read` | List your number orders. |
| `numbers.listWorkspaceNumbers` | `bird.api.numbers.listWorkspaceNumbers` | `read` | List your allocated numbers. |
| `numbers.updateWorkspaceNumber` | `bird.api.numbers.updateWorkspaceNumber` | `destructive` | Update an allocated number. |
| `preferences.create` | `bird.api.preferences.create` | `write` | Record a preference using the Bird API. |
| `preferences.delete` | `bird.api.preferences.delete` | `destructive` | Delete a preference using the Bird API. |
| `preferences.get` | `bird.api.preferences.get` | `read` | Get a preference using the Bird API. |
| `preferences.list` | `bird.api.preferences.list` | `read` | List preferences using the Bird API. |
| `preferences.listContactPreferences` | `bird.api.preferences.listContactPreferences` | `read` | List a contact's preferences. |
| `quotas.listWorkspaceQuotas` | `bird.api.quotas.listWorkspaceQuotas` | `read` | List workspace quotas. |
| `rateLimits.listWorkspaceRateLimits` | `bird.api.rateLimits.listWorkspaceRateLimits` | `read` | List workspace rate limits. |
| `realtimeApps.create` | `bird.api.realtimeApps.create` | `write` | Create a Realtime app. |
| `realtimeApps.createKey` | `bird.api.realtimeApps.createKey` | `destructive` | Create a Realtime app key. |
| `realtimeApps.delete` | `bird.api.realtimeApps.delete` | `destructive` | Delete a Realtime app. |
| `realtimeApps.get` | `bird.api.realtimeApps.get` | `read` | Get a Realtime app using the Bird API. |
| `realtimeApps.list` | `bird.api.realtimeApps.list` | `read` | List Realtime apps using the Bird API. |
| `realtimeApps.listKeys` | `bird.api.realtimeApps.listKeys` | `destructive` | List a Realtime app's keys. |
| `realtimeApps.listRegions` | `bird.api.realtimeApps.listRegions` | `read` | List Realtime regions. |
| `realtimeApps.revokeKey` | `bird.api.realtimeApps.revokeKey` | `destructive` | Revoke a Realtime app key. |
| `realtimeApps.update` | `bird.api.realtimeApps.update` | `write` | Update a Realtime app. |
| `smsKeywordRules.create` | `bird.api.smsKeywordRules.create` | `write` | Create an SMS keyword rule. |
| `smsKeywordRules.delete` | `bird.api.smsKeywordRules.delete` | `destructive` | Delete an SMS keyword rule. |
| `smsKeywordRules.get` | `bird.api.smsKeywordRules.get` | `read` | Get an SMS keyword rule. |
| `smsKeywordRules.list` | `bird.api.smsKeywordRules.list` | `read` | List SMS keyword rules. |
| `smsKeywordRules.update` | `bird.api.smsKeywordRules.update` | `write` | Update an SMS keyword rule. |
| `smsMessages.createBatch` | `bird.api.smsMessages.createBatch` | `destructive` | Create a batch of SMS messages. |
| `smsMessages.get` | `bird.api.smsMessages.get` | `read` | Get an SMS message using the Bird API. |
| `smsMessages.getMedia` | `bird.api.smsMessages.getMedia` | `read` | Get an SMS message's media. |
| `smsMessages.list` | `bird.api.smsMessages.list` | `read` | List SMS messages using the Bird API. |
| `smsMessages.listEvents` | `bird.api.smsMessages.listEvents` | `read` | List events for an SMS message. |
| `smsMessages.send` | `bird.api.smsMessages.send` | `destructive` | Create an SMS message. |
| `smsMessagingProfiles.create` | `bird.api.smsMessagingProfiles.create` | `write` | Create an SMS messaging profile. |
| `smsMessagingProfiles.delete` | `bird.api.smsMessagingProfiles.delete` | `destructive` | Delete an SMS messaging profile. |
| `smsMessagingProfiles.get` | `bird.api.smsMessagingProfiles.get` | `read` | Get an SMS messaging profile. |
| `smsMessagingProfiles.list` | `bird.api.smsMessagingProfiles.list` | `read` | List SMS messaging profiles. |
| `smsMessagingProfiles.update` | `bird.api.smsMessagingProfiles.update` | `write` | Update an SMS messaging profile. |
| `smsSenders.createWorkspaceSmsSender` | `bird.api.smsSenders.createWorkspaceSmsSender` | `destructive` | Create an SMS sender. |
| `smsSenders.createWorkspaceSmsSenderRegistration` | `bird.api.smsSenders.createWorkspaceSmsSenderRegistration` | `destructive` | Create a sender registration for a country. |
| `smsSenders.getWorkspaceSmsSender` | `bird.api.smsSenders.getWorkspaceSmsSender` | `read` | Get an SMS sender using the Bird API. |
| `smsSenders.listWorkspaceSmsSenderRequirements` | `bird.api.smsSenders.listWorkspaceSmsSenderRequirements` | `read` | List what a sender needs to send. |
| `smsSenders.listWorkspaceSmsSenders` | `bird.api.smsSenders.listWorkspaceSmsSenders` | `read` | List your SMS senders. |
| `smsStats.getByCarrier` | `bird.api.smsStats.getByCarrier` | `read` | Get outbound SMS statistics by carrier. |
| `smsStats.getByCategory` | `bird.api.smsStats.getByCategory` | `read` | Get outbound SMS statistics by category. |
| `smsStats.getByContentType` | `bird.api.smsStats.getByContentType` | `read` | Get outbound SMS statistics by message type. |
| `smsStats.getByCostCenter` | `bird.api.smsStats.getByCostCenter` | `read` | Get outbound SMS statistics by cost center. |
| `smsStats.getByCountry` | `bird.api.smsStats.getByCountry` | `read` | Get outbound SMS statistics by country. |
| `smsStats.getByErrorCode` | `bird.api.smsStats.getByErrorCode` | `read` | Get outbound SMS statistics by error code. |
| `smsStats.getByOriginator` | `bird.api.smsStats.getByOriginator` | `read` | Get outbound SMS statistics by originator. |
| `smsStats.getByStatus` | `bird.api.smsStats.getByStatus` | `read` | Get outbound SMS statistics by status. |
| `smsStats.getByTag` | `bird.api.smsStats.getByTag` | `read` | Get outbound SMS statistics by tag. |
| `smsStats.getDaily` | `bird.api.smsStats.getDaily` | `read` | Get daily outbound SMS statistics. |
| `smsStats.getHourly` | `bird.api.smsStats.getHourly` | `read` | Get hourly outbound SMS statistics. |
| `smsStats.getInboundStatsByContentType` | `bird.api.smsStats.getInboundStatsByContentType` | `read` | Get inbound SMS statistics by message type. |
| `smsStats.getInboundStatsByCountry` | `bird.api.smsStats.getInboundStatsByCountry` | `read` | Get inbound SMS statistics by country. |
| `smsStats.getInboundStatsByNumber` | `bird.api.smsStats.getInboundStatsByNumber` | `read` | Get inbound SMS statistics by number. |
| `smsStats.getInboundStatsByOperator` | `bird.api.smsStats.getInboundStatsByOperator` | `read` | Get inbound SMS statistics by operator. |
| `smsStats.getInboundStatsDaily` | `bird.api.smsStats.getInboundStatsDaily` | `read` | Get daily inbound SMS statistics. |
| `smsStats.getInboundStatsHourly` | `bird.api.smsStats.getInboundStatsHourly` | `read` | Get hourly inbound SMS statistics. |
| `smsStats.getInboundStatsSummary` | `bird.api.smsStats.getInboundStatsSummary` | `read` | Get aggregate inbound SMS statistics. |
| `smsStats.getSummary` | `bird.api.smsStats.getSummary` | `read` | Get aggregate outbound SMS statistics. |
| `smsSuppressions.create` | `bird.api.smsSuppressions.create` | `write` | Create an SMS suppression. |
| `smsSuppressions.delete` | `bird.api.smsSuppressions.delete` | `destructive` | End an SMS suppression. |
| `smsSuppressions.get` | `bird.api.smsSuppressions.get` | `read` | Get an SMS suppression. |
| `smsSuppressions.list` | `bird.api.smsSuppressions.list` | `read` | List SMS suppressions. |
| `smsTemplates.get` | `bird.api.smsTemplates.get` | `read` | Get an SMS template using the Bird API. |
| `smsTemplates.getVersion` | `bird.api.smsTemplates.getVersion` | `read` | Get an SMS template version. |
| `smsTemplates.getVersionLanguage` | `bird.api.smsTemplates.getVersionLanguage` | `read` | Get an SMS template version's language. |
| `smsTemplates.list` | `bird.api.smsTemplates.list` | `read` | List SMS templates using the Bird API. |
| `smsTemplates.listVersionLanguages` | `bird.api.smsTemplates.listVersionLanguages` | `read` | List an SMS template version's languages. |
| `smsTemplates.listVersions` | `bird.api.smsTemplates.listVersions` | `read` | List an SMS template's versions. |
| `verifyVerifications.create` | `bird.api.verifyVerifications.create` | `destructive` | Create a verification. |
| `verifyVerifications.createCheck` | `bird.api.verifyVerifications.createCheck` | `destructive` | Create a verification passcode check. |
| `verifyVerifications.createNextChannel` | `bird.api.verifyVerifications.createNextChannel` | `destructive` | Create the next verification channel attempt. |
| `voiceCalls.create` | `bird.api.voiceCalls.create` | `destructive` | Create a call using the Bird API. |
| `voiceCalls.getTranscript` | `bird.api.voiceCalls.getTranscript` | `read` | Get a call's transcript. |
| `voiceCalls.listRecordings` | `bird.api.voiceCalls.listRecordings` | `read` | List a call's recordings and transcripts. |
| `voiceDestinations.list` | `bird.api.voiceDestinations.list` | `read` | List Voice destination countries. |
| `voiceDestinations.update` | `bird.api.voiceDestinations.update` | `write` | Update enabled Voice destination countries. |
| `voiceLegs.get` | `bird.api.voiceLegs.get` | `read` | Get a leg using the Bird API. |
| `voiceLegs.getRecordingAudio` | `bird.api.voiceLegs.getRecordingAudio` | `read` | Get a leg recording's audio. |
| `voiceLegs.list` | `bird.api.voiceLegs.list` | `read` | List legs using the Bird API. |
| `voiceNumbers.get` | `bird.api.voiceNumbers.get` | `read` | Get a voice number using the Bird API. |
| `voiceNumbers.getSettings` | `bird.api.voiceNumbers.getSettings` | `read` | Get the voice settings. |
| `voiceNumbers.list` | `bird.api.voiceNumbers.list` | `read` | List the numbers you can use for voice. |
| `voiceNumbers.update` | `bird.api.voiceNumbers.update` | `write` | Update a voice number. |
| `voiceNumbers.updateSettings` | `bird.api.voiceNumbers.updateSettings` | `write` | Update the voice settings. |
| `voiceRingGroups.create` | `bird.api.voiceRingGroups.create` | `write` | Create a ring group using the Bird API. |
| `voiceRingGroups.createMember` | `bird.api.voiceRingGroups.createMember` | `write` | Add a member to a ring group. |
| `voiceRingGroups.delete` | `bird.api.voiceRingGroups.delete` | `destructive` | Delete a ring group using the Bird API. |
| `voiceRingGroups.deleteMember` | `bird.api.voiceRingGroups.deleteMember` | `destructive` | Remove a member from a ring group. |
| `voiceRingGroups.get` | `bird.api.voiceRingGroups.get` | `read` | Get a ring group using the Bird API. |
| `voiceRingGroups.list` | `bird.api.voiceRingGroups.list` | `read` | List ring groups using the Bird API. |
| `voiceRingGroups.listMembers` | `bird.api.voiceRingGroups.listMembers` | `read` | List a ring group's members. |
| `voiceRingGroups.update` | `bird.api.voiceRingGroups.update` | `write` | Update a ring group using the Bird API. |
| `voiceTrunks.create` | `bird.api.voiceTrunks.create` | `write` | Create a SIP trunk using the Bird API. |
| `voiceTrunks.createGateway` | `bird.api.voiceTrunks.createGateway` | `write` | Create a gateway on a SIP trunk. |
| `voiceTrunks.createSessionCredential` | `bird.api.voiceTrunks.createSessionCredential` | `write` | Create a SIP session credential. |
| `voiceTrunks.delete` | `bird.api.voiceTrunks.delete` | `destructive` | Delete a SIP trunk using the Bird API. |
| `voiceTrunks.deleteGateway` | `bird.api.voiceTrunks.deleteGateway` | `destructive` | Delete a SIP trunk gateway. |
| `voiceTrunks.get` | `bird.api.voiceTrunks.get` | `read` | Get a SIP trunk using the Bird API. |
| `voiceTrunks.getGateway` | `bird.api.voiceTrunks.getGateway` | `read` | Get a SIP trunk gateway. |
| `voiceTrunks.list` | `bird.api.voiceTrunks.list` | `read` | List SIP trunks using the Bird API. |
| `voiceTrunks.listGateways` | `bird.api.voiceTrunks.listGateways` | `read` | List a SIP trunk's gateways. |
| `voiceTrunks.update` | `bird.api.voiceTrunks.update` | `write` | Update a SIP trunk using the Bird API. |
| `voiceTrunks.updateGateway` | `bird.api.voiceTrunks.updateGateway` | `write` | Update a SIP trunk gateway. |
| `voiceVerifiedNumbers.create` | `bird.api.voiceVerifiedNumbers.create` | `write` | Create a verified number. |
| `voiceVerifiedNumbers.delete` | `bird.api.voiceVerifiedNumbers.delete` | `destructive` | Delete a verified number. |
| `voiceVerifiedNumbers.get` | `bird.api.voiceVerifiedNumbers.get` | `read` | Get a verified number. |
| `voiceVerifiedNumbers.list` | `bird.api.voiceVerifiedNumbers.list` | `read` | List verified numbers. |
| `voiceVerifiedNumbers.update` | `bird.api.voiceVerifiedNumbers.update` | `write` | Update a verified number. |
| `voiceVerifiedNumbers.verify` | `bird.api.voiceVerifiedNumbers.verify` | `write` | Verify number ownership. |
| `webhooks.create` | `bird.api.webhooks.create` | `write` | Create a webhook endpoint. |
| `webhooks.createCallbackReplay` | `bird.api.webhooks.createCallbackReplay` | `write` | Replay failed callback deliveries. |
| `webhooks.createWorkspaceWebhookClientCertificateSigningRequest` | `bird.api.webhooks.createWorkspaceWebhookClientCertificateSigningRequest` | `write` | Create a webhook client certificate signing request. |
| `webhooks.delete` | `bird.api.webhooks.delete` | `destructive` | Delete a webhook endpoint. |
| `webhooks.get` | `bird.api.webhooks.get` | `read` | Get a webhook endpoint. |
| `webhooks.getWorkspaceWebhookClientCertificate` | `bird.api.webhooks.getWorkspaceWebhookClientCertificate` | `read` | Get the webhook client certificate. |
| `webhooks.list` | `bird.api.webhooks.list` | `read` | List webhook endpoints. |
| `webhooks.listAttempts` | `bird.api.webhooks.listAttempts` | `read` | List delivery attempts. |
| `webhooks.listCallbackAttempts` | `bird.api.webhooks.listCallbackAttempts` | `read` | List callback delivery attempts. |
| `webhooks.replay` | `bird.api.webhooks.replay` | `destructive` | Replay failed deliveries. |
| `webhooks.rotateCallbackSigningSecret` | `bird.api.webhooks.rotateCallbackSigningSecret` | `destructive` | Rotate callback signing secret. |
| `webhooks.rotateSecret` | `bird.api.webhooks.rotateSecret` | `destructive` | Rotate webhook signing secret. |
| `webhooks.submitWorkspaceWebhookClientCertificate` | `bird.api.webhooks.submitWorkspaceWebhookClientCertificate` | `write` | Upload the webhook client certificate. |
| `webhooks.test` | `bird.api.webhooks.test` | `destructive` | Test a webhook with a sample event. |
| `webhooks.update` | `bird.api.webhooks.update` | `write` | Update a webhook endpoint. |
| `webhooks.updateWorkspaceWebhookClientCertificate` | `bird.api.webhooks.updateWorkspaceWebhookClientCertificate` | `write` | Update the webhook client certificate settings. |
| `whatsappAgentNotifications.create` | `bird.api.whatsappAgentNotifications.create` | `destructive` | Send an agent a notification. |
| `whatsappAgentNotifications.get` | `bird.api.whatsappAgentNotifications.get` | `read` | Get a notification sent to an agent. |
| `whatsappAgentNotifications.list` | `bird.api.whatsappAgentNotifications.list` | `read` | List the notifications sent to your agents. |
| `whatsappBusinessAccounts.get` | `bird.api.whatsappBusinessAccounts.get` | `read` | Get a WhatsApp Business Account. |
| `whatsappBusinessAccounts.getReachEstimate` | `bird.api.whatsappBusinessAccounts.getReachEstimate` | `read` | Estimate marketing reach for a maximum price. |
| `whatsappBusinessAccounts.list` | `bird.api.whatsappBusinessAccounts.list` | `read` | List WhatsApp Business Accounts. |
| `whatsappConversations.get` | `bird.api.whatsappConversations.get` | `read` | Get a WhatsApp conversation. |
| `whatsappConversations.getMessage` | `bird.api.whatsappConversations.getMessage` | `read` | Get a message in a WhatsApp conversation. |
| `whatsappConversations.list` | `bird.api.whatsappConversations.list` | `read` | List WhatsApp conversations. |
| `whatsappConversations.listEvents` | `bird.api.whatsappConversations.listEvents` | `read` | List WhatsApp conversation events. |
| `whatsappConversations.listMessages` | `bird.api.whatsappConversations.listMessages` | `read` | List messages in a WhatsApp conversation. |
| `whatsappConversations.update` | `bird.api.whatsappConversations.update` | `write` | Update a WhatsApp conversation. |
| `whatsappGroups.create` | `bird.api.whatsappGroups.create` | `write` | Create a WhatsApp group. |
| `whatsappGroups.createApproveWhatsappGroupJoinRequests` | `bird.api.whatsappGroups.createApproveWhatsappGroupJoinRequests` | `write` | Approve WhatsApp group join requests. |
| `whatsappGroups.createPinnedMessage` | `bird.api.whatsappGroups.createPinnedMessage` | `write` | Pin a message in a WhatsApp group. |
| `whatsappGroups.createRejectWhatsappGroupJoinRequests` | `bird.api.whatsappGroups.createRejectWhatsappGroupJoinRequests` | `write` | Reject WhatsApp group join requests. |
| `whatsappGroups.delete` | `bird.api.whatsappGroups.delete` | `destructive` | Delete a WhatsApp group. |
| `whatsappGroups.deleteParticipant` | `bird.api.whatsappGroups.deleteParticipant` | `destructive` | Remove a participant from a WhatsApp group. |
| `whatsappGroups.deletePinnedMessage` | `bird.api.whatsappGroups.deletePinnedMessage` | `destructive` | Unpin a message in a WhatsApp group. |
| `whatsappGroups.get` | `bird.api.whatsappGroups.get` | `read` | Get a WhatsApp group. |
| `whatsappGroups.list` | `bird.api.whatsappGroups.list` | `read` | List WhatsApp groups. |
| `whatsappGroups.listJoinRequests` | `bird.api.whatsappGroups.listJoinRequests` | `read` | List a WhatsApp group's join requests. |
| `whatsappGroups.rotateInviteLink` | `bird.api.whatsappGroups.rotateInviteLink` | `destructive` | Rotate a WhatsApp group's invite link. |
| `whatsappGroups.update` | `bird.api.whatsappGroups.update` | `write` | Update a WhatsApp group. |
| `whatsappKeywordRules.create` | `bird.api.whatsappKeywordRules.create` | `write` | Create a WhatsApp keyword rule. |
| `whatsappKeywordRules.delete` | `bird.api.whatsappKeywordRules.delete` | `destructive` | Delete a WhatsApp keyword rule. |
| `whatsappKeywordRules.get` | `bird.api.whatsappKeywordRules.get` | `read` | Get a WhatsApp keyword rule. |
| `whatsappKeywordRules.list` | `bird.api.whatsappKeywordRules.list` | `read` | List WhatsApp keyword rules. |
| `whatsappKeywordRules.update` | `bird.api.whatsappKeywordRules.update` | `write` | Update a WhatsApp keyword rule. |
| `whatsappMessages.createFile` | `bird.api.whatsappMessages.createFile` | `destructive` | Upload a WhatsApp file. |
| `whatsappMessages.deleteReaction` | `bird.api.whatsappMessages.deleteReaction` | `destructive` | Remove your reaction from a WhatsApp message. |
| `whatsappMessages.get` | `bird.api.whatsappMessages.get` | `read` | Get a WhatsApp message. |
| `whatsappMessages.getFile` | `bird.api.whatsappMessages.getFile` | `read` | Get a WhatsApp file using the Bird API. |
| `whatsappMessages.getFileContent` | `bird.api.whatsappMessages.getFileContent` | `read` | Download a WhatsApp file. |
| `whatsappMessages.getMedia` | `bird.api.whatsappMessages.getMedia` | `read` | Get a WhatsApp message's media. |
| `whatsappMessages.list` | `bird.api.whatsappMessages.list` | `read` | List WhatsApp messages. |
| `whatsappMessages.listEvents` | `bird.api.whatsappMessages.listEvents` | `read` | List events for a WhatsApp message. |
| `whatsappMessages.listReactionEvents` | `bird.api.whatsappMessages.listReactionEvents` | `read` | List reaction events for a WhatsApp message. |
| `whatsappMessages.send` | `bird.api.whatsappMessages.send` | `destructive` | Send a WhatsApp message. |
| `whatsappMessages.sendReadReceipt` | `bird.api.whatsappMessages.sendReadReceipt` | `destructive` | Mark a WhatsApp message as read. |
| `whatsappMessages.upsertReaction` | `bird.api.whatsappMessages.upsertReaction` | `destructive` | React to a WhatsApp message. |
| `whatsappNumbers.create` | `bird.api.whatsappNumbers.create` | `write` | Create a WhatsApp number connection. |
| `whatsappNumbers.createOrganizationWorkspaceWhatsappNumber` | `bird.api.whatsappNumbers.createOrganizationWorkspaceWhatsappNumber` | `write` | Connect a number from your multi-partner solution. |
| `whatsappNumbers.delete` | `bird.api.whatsappNumbers.delete` | `destructive` | Delete a WhatsApp number connection. |
| `whatsappNumbers.get` | `bird.api.whatsappNumbers.get` | `read` | Get a WhatsApp number. |
| `whatsappNumbers.getProfile` | `bird.api.whatsappNumbers.getProfile` | `read` | Get a WhatsApp number's business profile. |
| `whatsappNumbers.list` | `bird.api.whatsappNumbers.list` | `read` | List WhatsApp numbers. |
| `whatsappNumbers.listEvents` | `bird.api.whatsappNumbers.listEvents` | `read` | List WhatsApp number events. |
| `whatsappNumbers.update` | `bird.api.whatsappNumbers.update` | `write` | Update a WhatsApp number. |
| `whatsappStats.getByCountry` | `bird.api.whatsappStats.getByCountry` | `read` | Get outbound WhatsApp statistics by country. |
| `whatsappStats.getByErrorCode` | `bird.api.whatsappStats.getByErrorCode` | `read` | Get outbound WhatsApp statistics by error code. |
| `whatsappStats.getByPhoneNumber` | `bird.api.whatsappStats.getByPhoneNumber` | `read` | Get outbound WhatsApp statistics by phone number. |
| `whatsappStats.getByTag` | `bird.api.whatsappStats.getByTag` | `read` | Get outbound WhatsApp statistics by tag. |
| `whatsappStats.getByTemplate` | `bird.api.whatsappStats.getByTemplate` | `read` | Get outbound WhatsApp statistics by template. |
| `whatsappStats.getByTemplateCategory` | `bird.api.whatsappStats.getByTemplateCategory` | `read` | Get outbound WhatsApp statistics by message category. |
| `whatsappStats.getDaily` | `bird.api.whatsappStats.getDaily` | `read` | Get daily outbound WhatsApp statistics. |
| `whatsappStats.getHourly` | `bird.api.whatsappStats.getHourly` | `read` | Get hourly outbound WhatsApp statistics. |
| `whatsappStats.getInboundStatsByAd` | `bird.api.whatsappStats.getInboundStatsByAd` | `read` | Get inbound WhatsApp statistics by ad. |
| `whatsappStats.getInboundStatsByPhoneNumber` | `bird.api.whatsappStats.getInboundStatsByPhoneNumber` | `read` | Get inbound WhatsApp statistics by phone number. |
| `whatsappStats.getInboundStatsByPost` | `bird.api.whatsappStats.getInboundStatsByPost` | `read` | Get inbound WhatsApp statistics by post. |
| `whatsappStats.getInboundStatsDaily` | `bird.api.whatsappStats.getInboundStatsDaily` | `read` | Get daily inbound WhatsApp statistics. |
| `whatsappStats.getInboundStatsHourly` | `bird.api.whatsappStats.getInboundStatsHourly` | `read` | Get hourly inbound WhatsApp statistics. |
| `whatsappStats.getInboundStatsSummary` | `bird.api.whatsappStats.getInboundStatsSummary` | `read` | Get aggregate inbound WhatsApp statistics. |
| `whatsappStats.getSummary` | `bird.api.whatsappStats.getSummary` | `read` | Get aggregate outbound WhatsApp statistics. |
| `whatsappSuppressions.create` | `bird.api.whatsappSuppressions.create` | `write` | Create a WhatsApp suppression. |
| `whatsappSuppressions.delete` | `bird.api.whatsappSuppressions.delete` | `destructive` | End a WhatsApp suppression. |
| `whatsappSuppressions.get` | `bird.api.whatsappSuppressions.get` | `read` | Get a WhatsApp suppression. |
| `whatsappSuppressions.list` | `bird.api.whatsappSuppressions.list` | `read` | List WhatsApp suppressions. |
| `whatsappTemplates.create` | `bird.api.whatsappTemplates.create` | `write` | Create a message template. |
| `whatsappTemplates.createDiscardWhatsappTemplateLanguageEdits` | `bird.api.whatsappTemplates.createDiscardWhatsappTemplateLanguageEdits` | `write` | Discard a language's draft edits back to its submitted copy. |
| `whatsappTemplates.createDraft` | `bird.api.whatsappTemplates.createDraft` | `write` | Create a template draft. |
| `whatsappTemplates.createDuplicateWhatsappTemplate` | `bird.api.whatsappTemplates.createDuplicateWhatsappTemplate` | `write` | Duplicate a message template. |
| `whatsappTemplates.delete` | `bird.api.whatsappTemplates.delete` | `destructive` | Delete a message template. |
| `whatsappTemplates.deleteLanguage` | `bird.api.whatsappTemplates.deleteLanguage` | `destructive` | Delete a language from the draft. |
| `whatsappTemplates.deleteVersion` | `bird.api.whatsappTemplates.deleteVersion` | `destructive` | Delete a template's open draft. |
| `whatsappTemplates.get` | `bird.api.whatsappTemplates.get` | `read` | Get a message template. |
| `whatsappTemplates.getVersion` | `bird.api.whatsappTemplates.getVersion` | `read` | Get a template version. |
| `whatsappTemplates.getVersionLanguage` | `bird.api.whatsappTemplates.getVersionLanguage` | `read` | Get a version's language. |
| `whatsappTemplates.list` | `bird.api.whatsappTemplates.list` | `read` | List available message templates. |
| `whatsappTemplates.listEvents` | `bird.api.whatsappTemplates.listEvents` | `read` | List WhatsApp template events. |
| `whatsappTemplates.listVersionLanguages` | `bird.api.whatsappTemplates.listVersionLanguages` | `read` | List a version's languages. |
| `whatsappTemplates.listVersions` | `bird.api.whatsappTemplates.listVersions` | `read` | List a template's versions. |
| `whatsappTemplates.submitVersion` | `bird.api.whatsappTemplates.submitVersion` | `write` | Submit a template version for review. |
| `whatsappTemplates.update` | `bird.api.whatsappTemplates.update` | `write` | Update a message template. |
| `whatsappTemplates.upsertLanguage` | `bird.api.whatsappTemplates.upsertLanguage` | `write` | Upsert a language's content. |
| `workspaces.create` | `bird.api.workspaces.create` | `write` | Create a workspace using the Bird API. |
| `workspaces.delete` | `bird.api.workspaces.delete` | `destructive` | Delete a workspace in the organization. |
| `workspaces.get` | `bird.api.workspaces.get` | `read` | Get a workspace in the organization. |
| `workspaces.getCurrent` | `bird.api.workspaces.getCurrent` | `read` | Get the current workspace. |
| `workspaces.list` | `bird.api.workspaces.list` | `read` | List workspaces using the Bird API. |
| `workspaces.update` | `bird.api.workspaces.update` | `write` | Update a workspace in the organization. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 67 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/bird

## License

Apache-2.0
