# @corsair-dev/guru

Search and manage Guru cards, collections, folders, announcements and knowledge agents.

## Install

```bash
pnpm add @corsair-dev/guru
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `analytics.list` | `guru.api.analytics.list` | `read` | Returns all events for the team. Date range parameters can be added. A maximum of 500 events will be returned. If more than 500 events exist, a link to the next page of results will be included in the Link header Pass nextPageToken as token to continue listing. |
| `announcements.create` | `guru.api.announcements.create` | `destructive` | Create an announcement in the authenticated Guru workspace. |
| `announcements.delete` | `guru.api.announcements.delete` | `destructive` | Delete an announcement in the authenticated Guru workspace. |
| `announcements.get` | `guru.api.announcements.get` | `read` | Get full Announcement by ID in the authenticated Guru workspace. |
| `announcements.list` | `guru.api.announcements.list` | `read` | Returns all announcements owned by the authenticated user. A maximum of 50 announcements will be returned. If more than 50 announcements exist, a link to the next page of results will be included in the Link header Pass nextPageToken as token to continue listing. |
| `announcements.listForTeam` | `guru.api.announcements.listForTeam` | `read` | Get Team Announcements in the authenticated Guru workspace. Pass nextPageToken as token to continue listing. |
| `announcements.markRead` | `guru.api.announcements.markRead` | `write` | Mark an announcement as read in the authenticated Guru workspace. |
| `announcements.sendReminder` | `guru.api.announcements.sendReminder` | `destructive` | Sends announcement reminders to any users who have not yet read the announcement. |
| `announcementStats.exportUsers` | `guru.api.announcementStats.exportUsers` | `destructive` | Initiates the export of user details for the announcement with the given announcementId. Results will be emailed when available. |
| `announcementStats.get` | `guru.api.announcementStats.get` | `read` | Get Full Announcement Stats in the authenticated Guru workspace. |
| `announcementStats.getSummary` | `guru.api.announcementStats.getSummary` | `read` | Get Announcement Stats Summary in the authenticated Guru workspace. |
| `announcementStats.listUsers` | `guru.api.announcementStats.listUsers` | `read` | Get Announcement User Stats in the authenticated Guru workspace. Pass nextPageToken as token to continue listing. |
| `answers.archive` | `guru.api.answers.archive` | `destructive` | Archive an answer in the authenticated Guru workspace. |
| `answers.assign` | `guru.api.answers.assign` | `destructive` | Assign an answer to an expert in the authenticated Guru workspace. |
| `answers.restore` | `guru.api.answers.restore` | `destructive` | Restore an archived answer in the authenticated Guru workspace. |
| `answers.unassign` | `guru.api.answers.unassign` | `destructive` | Unassign an answer from an expert in the authenticated Guru workspace. |
| `cardComments.create` | `guru.api.cardComments.create` | `destructive` | Comment content is required. |
| `cardComments.delete` | `guru.api.cardComments.delete` | `destructive` | Delete a card comment in the authenticated Guru workspace. |
| `cardComments.get` | `guru.api.cardComments.get` | `read` | Find a card comment by ID in the authenticated Guru workspace. |
| `cardComments.list` | `guru.api.cardComments.list` | `read` | Returns all undeleted card comments accessible to the authenticated user. A maximum of 25 card comments will be returned. If more than 25 card comments exist, a link to the next page of results will be included in the Link header Pass nextPageToken as token to continue listing. |
| `cardComments.listAll` | `guru.api.cardComments.listAll` | `read` | Get comments across all cards visible to the current user in the authenticated Guru workspace. Pass nextPageToken as token to continue listing. |
| `cardComments.reopen` | `guru.api.cardComments.reopen` | `write` | Set a comment's status to open in the authenticated Guru workspace. |
| `cardComments.resolve` | `guru.api.cardComments.resolve` | `write` | Set a comment's status to resolved in the authenticated Guru workspace. |
| `cardComments.update` | `guru.api.cardComments.update` | `destructive` | Update a card comment in the authenticated Guru workspace. |
| `cardFavoriteLists.list` | `guru.api.cardFavoriteLists.list` | `read` | List favorite lists including this card in the authenticated Guru workspace. Pass nextPageToken as token to continue listing. |
| `cardFolders.list` | `guru.api.cardFolders.list` | `read` | List folders a card is on in the authenticated Guru workspace. Pass nextPageToken as token to continue listing. |
| `cardManager.search` | `guru.api.cardManager.search` | `read` | A maximum of 50 cards will be returned. If more than 50 cards exist, a link to the next page of results will be included in the Link header Pass nextPageToken as token to continue listing. |
| `cardManager.searchByQuery` | `guru.api.cardManager.searchByQuery` | `read` | A maximum of 50 cards will be returned. If more than 50 cards exist, a link to the next page of results will be included in the Link header Pass nextPageToken as token to continue listing. |
| `cards.create` | `guru.api.cards.create` | `destructive` | Content and title are required. Card share status should be set to TEAM to make a card team shared. Omitting the share status value or setting it to PRIVATE will result in a card that is only accessible by the card owner. This endpoint allows the verifier to be set upon card creation, rather than requiring a separate call. A card with TEAM share status is shared with the workspace. |
| `cards.delete` | `guru.api.cards.delete` | `destructive` | Delete card in the authenticated Guru workspace. |
| `cards.get` | `guru.api.cards.get` | `read` | Load the card and the card teams and collaborators. If there are more than 25 teams or collaborators, a Link header will be provided for the next page of results. Pass nextPageToken as token to continue listing. |
| `cards.listUnverified` | `guru.api.cards.listUnverified` | `read` | Returns all unverified cards accessible by the authenticated user. A maximum of 50 cards will be returned. If more than 50 cards exist, a link to the next page of results will be included in the Link header Pass nextPageToken as token to continue listing. |
| `cards.search` | `guru.api.cards.search` | `read` | A maximum of 50 cards will be returned. If more than 50 cards exist, a link to the next page of results will be included in the Link header Pass nextPageToken as token to continue listing. |
| `cards.unverify` | `guru.api.cards.unverify` | `write` | Mark the card with the given cardId as unverified. |
| `cards.update` | `guru.api.cards.update` | `destructive` | This endpoint allows the verifier to be set upon card creation, rather than requiring a separate call. Content and title are required. Card share status should be set to TEAM to make a card team shared. Omitting the share status value or setting it to PRIVATE will result in a card that is only accessible by the card owner. If tags are omitted or an empty list, then all existing tags will be removed from the card. A card with TEAM share status is shared with the workspace. |
| `cards.verify` | `guru.api.cards.verify` | `write` | Verify card in the authenticated Guru workspace. |
| `cardTemplates.create` | `guru.api.cardTemplates.create` | `write` | Create a card template in the authenticated Guru workspace. |
| `cardTemplates.delete` | `guru.api.cardTemplates.delete` | `destructive` | Delete a card template in the authenticated Guru workspace. |
| `cardTemplates.get` | `guru.api.cardTemplates.get` | `read` | Get a card template in the authenticated Guru workspace. |
| `cardTemplates.list` | `guru.api.cardTemplates.list` | `read` | List card templates in the authenticated Guru workspace. Pass nextPageToken as token to continue listing. |
| `cardTemplates.update` | `guru.api.cardTemplates.update` | `write` | Update a card template in the authenticated Guru workspace. |
| `cardVerifiers.get` | `guru.api.cardVerifiers.get` | `read` | Get a card verifier in the authenticated Guru workspace. |
| `cardVerifiers.list` | `guru.api.cardVerifiers.list` | `read` | List card verifiers in the authenticated Guru workspace. Pass nextPageToken as token to continue listing. |
| `cardVerifiers.replace` | `guru.api.cardVerifiers.replace` | `destructive` | Create a card verifier and delete all existing verifiers. |
| `cardVersions.get` | `guru.api.cardVersions.get` | `read` | version may be 'lastVerified' which will return the most recently verified version of the card. |
| `cardVersions.list` | `guru.api.cardVersions.list` | `read` | List a card's version history in the authenticated Guru workspace. Pass nextPageToken as token to continue listing. |
| `collectionAccess.create` | `guru.api.collectionAccess.create` | `destructive` | Give a group access to a collection in the authenticated Guru workspace. |
| `collectionAccess.delete` | `guru.api.collectionAccess.delete` | `destructive` | Delete a group's access to a collection in the authenticated Guru workspace. |
| `collectionAccess.list` | `guru.api.collectionAccess.list` | `read` | Get details of all groups with access to a collection. Pass nextPageToken as token to continue listing. |
| `collectionAccess.update` | `guru.api.collectionAccess.update` | `destructive` | Update a group's access to a collection in the authenticated Guru workspace. |
| `collectionAuthors.list` | `guru.api.collectionAuthors.list` | `read` | Get details of all groups with author access to a collection. Pass nextPageToken as token to continue listing. |
| `collections.create` | `guru.api.collections.create` | `write` | Create a collection in the authenticated Guru workspace. |
| `collections.delete` | `guru.api.collections.delete` | `destructive` | Delete a collection in the authenticated Guru workspace. |
| `collections.get` | `guru.api.collections.get` | `read` | Find a collection by ID in the authenticated Guru workspace. |
| `collections.list` | `guru.api.collections.list` | `read` | Returns all undeleted collections accessible to the authenticated user Pass nextPageToken as token to continue listing. |
| `collections.update` | `guru.api.collections.update` | `destructive` | Update a collection in the authenticated Guru workspace. |
| `commentReplies.create` | `guru.api.commentReplies.create` | `destructive` | Create a new reply to a comment in the authenticated Guru workspace. |
| `commentReplies.delete` | `guru.api.commentReplies.delete` | `destructive` | Delete a comment reply in the authenticated Guru workspace. |
| `commentReplies.list` | `guru.api.commentReplies.list` | `read` | Returns all replies to a single comment accessible to the authenticated user. A maximum of 25 card comments will be returned. If more than 25 card comments exist, a link to the next page of results will be included in the Link header Pass nextPageToken as token to continue listing. |
| `commentReplies.update` | `guru.api.commentReplies.update` | `destructive` | Update a comment reply in the authenticated Guru workspace. |
| `documents.search` | `guru.api.documents.search` | `read` | Search across Guru and your connected Sources. Pass nextPageToken as token to continue listing. |
| `folderItems.list` | `guru.api.folderItems.list` | `read` | Gets items (cards and folders) that live directly within a folder. A maximum of 50 folder items will be returned. If more than 50 items exist, a link to the next page of results will be included in the Link header Pass nextPageToken as token to continue listing. |
| `folderPermissions.list` | `guru.api.folderPermissions.list` | `read` | Get folder permissions in the authenticated Guru workspace. Pass nextPageToken as token to continue listing. |
| `folderPermissions.listEffective` | `guru.api.folderPermissions.listEffective` | `read` | Get permissions that are applied to a folder - this includes permissions configured on the folder itself, as well as permissions that are configured at a folder higher up in the hierarchy. |
| `folders.create` | `guru.api.folders.create` | `write` | Title is required in the authenticated Guru workspace. |
| `folders.delete` | `guru.api.folders.delete` | `destructive` | Delete folder in the authenticated Guru workspace. |
| `folders.exportPdf` | `guru.api.folders.exportPdf` | `read` | Timeout set to 2 minutes. If you experience a timeout, please contact our support team. |
| `folders.get` | `guru.api.folders.get` | `read` | Including a Folder's ID will load information about a single folder with its cards and sections. With this call, you can also return a 'Home Folder', which is what we call the structure that lists what Folders exist within a collection. To return this information, set the `folderId` to `homeBoardSlug` from the collection's response. |
| `folders.getParent` | `guru.api.folders.getParent` | `read` | Get folder parent in the authenticated Guru workspace. |
| `folders.list` | `guru.api.folders.list` | `read` | Returns all undeleted folders the current user has access to. A maximum of 110 folders will be returned. If more than 110 folders exist, a link to the next page of results will be included in the Link header Pass nextPageToken as token to continue listing. |
| `folders.search` | `guru.api.folders.search` | `read` | Search for folders in the authenticated Guru workspace. Pass nextPageToken as token to continue listing. |
| `folders.update` | `guru.api.folders.update` | `destructive` | Update folder in the authenticated Guru workspace. |
| `groupCollections.list` | `guru.api.groupCollections.list` | `read` | List group collection access in the authenticated Guru workspace. Pass nextPageToken as token to continue listing. |
| `groupMembers.addMany` | `guru.api.groupMembers.addMany` | `destructive` | Add a user group member in the authenticated Guru workspace. Pass nextPageToken as token to continue listing. |
| `groupMembers.list` | `guru.api.groupMembers.list` | `read` | Returns all group members. A maximum of 100 group members will be returned. If more than 100 group members exist, a link to the next page of results will be included in the Link header Pass nextPageToken as token to continue listing. |
| `groupMembers.remove` | `guru.api.groupMembers.remove` | `destructive` | Delete a user group member in the authenticated Guru workspace. |
| `groups.create` | `guru.api.groups.create` | `write` | Add a user group in the authenticated Guru workspace. |
| `groups.delete` | `guru.api.groups.delete` | `destructive` | Delete a user group in the authenticated Guru workspace. |
| `groups.get` | `guru.api.groups.get` | `read` | Get a user group in the authenticated Guru workspace. |
| `groups.list` | `guru.api.groups.list` | `read` | Returns all groups on the team. Pass nextPageToken as token to continue listing. |
| `groups.update` | `guru.api.groups.update` | `write` | Update a user group in the authenticated Guru workspace. |
| `knowledgeAgentAccess.create` | `guru.api.knowledgeAgentAccess.create` | `destructive` | Create Knowledge Agent Groups in the authenticated Guru workspace. |
| `knowledgeAgentAccess.delete` | `guru.api.knowledgeAgentAccess.delete` | `destructive` | Delete Knowledge Agent Groups in the authenticated Guru workspace. |
| `knowledgeAgentAccess.list` | `guru.api.knowledgeAgentAccess.list` | `read` | Get Knowledge Agent Groups in the authenticated Guru workspace. Pass nextPageToken as token to continue listing. |
| `knowledgeAgentAccess.update` | `guru.api.knowledgeAgentAccess.update` | `destructive` | Update Knowledge Agent Groups in the authenticated Guru workspace. |
| `knowledgeAgents.create` | `guru.api.knowledgeAgents.create` | `destructive` | Create Knowledge Agent in the authenticated Guru workspace. |
| `knowledgeAgents.get` | `guru.api.knowledgeAgents.get` | `read` | Get Knowledge Agent in the authenticated Guru workspace. |
| `knowledgeAgents.list` | `guru.api.knowledgeAgents.list` | `read` | Get Knowledge Agents in the authenticated Guru workspace. Pass nextPageToken as token to continue listing. |
| `knowledgeAgents.update` | `guru.api.knowledgeAgents.update` | `destructive` | Update Knowledge Agent in the authenticated Guru workspace. |
| `knowledgeAgentSources.list` | `guru.api.knowledgeAgentSources.list` | `read` | Get accessible sources for a Knowledge Agent in the authenticated Guru workspace. |
| `mentions.list` | `guru.api.mentions.list` | `read` | List user mentions in the authenticated Guru workspace. Pass nextPageToken as token to continue listing. |
| `people.get` | `guru.api.people.get` | `read` | Get the profile for a person in the authenticated Guru workspace. |
| `people.listDirectReports` | `guru.api.people.listDirectReports` | `read` | Lists all users that report to this user in the authenticated Guru workspace. Pass nextPageToken as token to continue listing. |
| `people.update` | `guru.api.people.update` | `destructive` | Update the profile for a person in the authenticated Guru workspace. |
| `questions.ask` | `guru.api.questions.ask` | `destructive` | Ask a question asynchronously in the authenticated Guru workspace. Read the result using questions.getResult. |
| `questions.getResult` | `guru.api.questions.getResult` | `read` | Get the result of an async ask operation in the authenticated Guru workspace. |
| `tagCategories.create` | `guru.api.tagCategories.create` | `write` | Create a tag category in the authenticated Guru workspace. |
| `tagCategories.delete` | `guru.api.tagCategories.delete` | `destructive` | Delete a tag category in the authenticated Guru workspace. |
| `tagCategories.list` | `guru.api.tagCategories.list` | `read` | List tag categories in the authenticated Guru workspace. Pass nextPageToken as token to continue listing. |
| `tagCategories.update` | `guru.api.tagCategories.update` | `write` | Update a tag category in the authenticated Guru workspace. |
| `tags.create` | `guru.api.tags.create` | `write` | Create a tag in the authenticated Guru workspace. |
| `tags.get` | `guru.api.tags.get` | `read` | Get a tag in the authenticated Guru workspace. |
| `tags.update` | `guru.api.tags.update` | `write` | Update a tag in the authenticated Guru workspace. |
| `teamMembers.list` | `guru.api.teamMembers.list` | `read` | Returns all team members. A maximum of 50 team members will be returned. If more than 50 team members exist, a link to the next page of results will be included in the Link header Pass nextPageToken as token to continue listing. |
| `teams.getStats` | `guru.api.teams.getStats` | `read` | Team stats will include counts of trusted and unverified cards, as well as overall trust score and team card count. |
| `teams.list` | `guru.api.teams.list` | `read` | List Guru teams available to the authenticated token. Pass nextPageToken as token to continue listing. |
| `users.me` | `guru.api.users.me` | `read` | Get basic information about the authenticated user or collection, including their team, and their authentication token. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/guru

## License

Apache-2.0
