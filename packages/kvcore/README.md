# @corsair-dev/kvcore

Manage contacts, listings, agents, offices and transactions in BoldTrail, formerly kvCORE, from Inside Real Estate.

## Install

```bash
pnpm add @corsair-dev/kvcore
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `calls.get` | `kvcore.api.calls.get` | `read` | Read one call with a contact. |
| `calls.list` | `kvcore.api.calls.list` | `read` | List the calls with a contact. |
| `calls.log` | `kvcore.api.calls.log` | `destructive` | Record a call that took place with a contact. It does not call anybody. An inbound call, or an outbound one with result 3, can move a new contact to the status Active, and a new status can start a campaign that texts or emails them. calls.logUnanswered records a call that nobody took. |
| `calls.logUnanswered` | `kvcore.api.calls.logUnanswered` | `write` | Record an outbound call that did not reach the contact. It does not call anybody. calls.log records all other calls. |
| `calls.update` | `kvcore.api.calls.update` | `destructive` | Change a recorded call. Send its date, direction and result too: BoldTrail puts the current time, outbound and contacted in when they are left out. An inbound call, or an outbound one with result 3, can move a new contact to the status Active, and a new status can start a campaign that texts or emails them. |
| `contacts.addTags` | `kvcore.api.contacts.addTags` | `destructive` | Add tags to a contact. This can start a campaign that sends them texts and emails. A tag can also start listing alerts by email. The other tags stay, and a tag that is new to BoldTrail is created. |
| `contacts.askQuestion` | `kvcore.api.contacts.askQuestion` | `destructive` | Send a question about a property to the agent, in the name of the contact. It does the same as Request Information on the website. |
| `contacts.create` | `kvcore.api.contacts.create` | `write` | Add a contact quietly: nobody is notified, and the permissions for texts, emails and calls are switched off. With all three switched off, BoldTrail sends them nothing. Without assigned_agent_id the lead routing rules choose an agent. BoldTrail allows duplicates, so look with contacts.list first. It can take 30 seconds before notes can be added. Use contacts.createLead when the contact agreed to messages or the agent should hear about it. |
| `contacts.createLead` | `kvcore.api.contacts.createLead` | `destructive` | Add a contact and say which messages they agreed to. This can start automated texts, emails and campaigns to them, and tell the agent about the new lead. BoldTrail allows duplicates, so look with contacts.list first. |
| `contacts.delete` | `kvcore.api.contacts.delete` | `destructive` | Delete a contact. Nobody can see it in BoldTrail any more, and the API has no way to bring it back. |
| `contacts.get` | `kvcore.api.contacts.get` | `read` | Read one contact: details, status, agent, search interests and permissions for email, text and phone. |
| `contacts.list` | `kvcore.api.contacts.list` | `read` | List and search contacts. BoldTrail allows duplicates, so search by email or name here before you create one. |
| `contacts.listListingViews` | `kvcore.api.contacts.listListingViews` | `read` | List the listings a contact looked at or saved on the website. |
| `contacts.listMarketReports` | `kvcore.api.contacts.listMarketReports` | `read` | List the market reports a contact gets, with their area and how often they go out. |
| `contacts.listTags` | `kvcore.api.contacts.listTags` | `read` | List the tags of a contact. |
| `contacts.recordListingView` | `kvcore.api.contacts.recordListingView` | `destructive` | Record that a contact looked at a listing, or saved it. BoldTrail texts or emails contacts by itself when they save a listing or look at one several times, and does not say whether a view added through the API counts. |
| `contacts.removeTags` | `kvcore.api.contacts.removeTags` | `destructive` | Take tags off a contact. This can start a campaign that sends them texts and emails. Campaigns can wait for a tag to be gone. The tags themselves stay in BoldTrail, and a locked tag needs an admin. An error says so when a tag is still there afterwards. |
| `contacts.requestShowing` | `kvcore.api.contacts.requestShowing` | `destructive` | Ask the agent for a showing of a property, in the name of the contact. It does the same as Request Tour on the website. |
| `contacts.scheduleCall` | `kvcore.api.contacts.scheduleCall` | `write` | Put a call with a contact on the task list, with a reminder. It does not call anybody. |
| `contacts.sendEmail` | `kvcore.api.contacts.sendEmail` | `destructive` | Send an email to a contact. |
| `contacts.sendText` | `kvcore.api.contacts.sendText` | `destructive` | Send a text message to a contact. Check with contacts.get that text_on is 1. |
| `contacts.update` | `kvcore.api.contacts.update` | `write` | Change the details of a contact, such as name, email, phone, address or property wishes. The agent is not notified. Status, agent, privacy and permissions for messages change with contacts.updateSettings. The permissions stay on for a new number or address, so switch them off there when the person did not agree to messages at it. It stops when the contact has no agent, because BoldTrail then gives the contact to one by its lead routing rules: name the agent with contacts.updateSettings first. The contact is read right before the change, and its saved permissions for texts, emails and calls go along, because BoldTrail switches automated texts on when an update says nothing about them. BoldTrail cannot refuse a change when somebody else saved in between, so do not change the permissions of the same contact at the same moment. |
| `contacts.updateSettings` | `kvcore.api.contacts.updateSettings` | `destructive` | Change the status, agent, privacy or message permissions of a contact. A new status can start or stop campaigns that message them, and a permission set to 1 lets BoldTrail send them automated messages. Status 6 archives the contact. An agent can only be set while there is none. A contact without an agent gets one by the lead routing rules of the account unless you name one here. The contact is read right before the change, and its saved permissions for texts, emails and calls go along, because BoldTrail switches automated texts on when an update says nothing about them. BoldTrail cannot refuse a change when somebody else saved in between, so do not change the permissions of the same contact at the same moment. |
| `languages.list` | `kvcore.api.languages.list` | `read` | List the languages that a user profile can have, with their IDs. |
| `listings.create` | `kvcore.api.listings.create` | `destructive` | Add a manual listing, such as a coming soon home. With status 1 it is on the market and visitors of the website can see it. |
| `listings.delete` | `kvcore.api.listings.delete` | `destructive` | Remove a manual listing, also from the website. |
| `listings.get` | `kvcore.api.listings.get` | `read` | Read one manual listing. |
| `listings.list` | `kvcore.api.listings.list` | `read` | List the listings that were typed in by hand. MLS listings are not in here. The reference shows 10 on a page, so look at last_page. |
| `listings.listPropertyTypes` | `kvcore.api.listings.listPropertyTypes` | `read` | List the property types and their IDs. |
| `listings.update` | `kvcore.api.listings.update` | `destructive` | Change a manual listing, also on the website. Read it with listings.get first and send every value it should keep: BoldTrail does not say what happens to the ones left out, and names 0 as the default for basement. Photos are replaced as a whole. |
| `notes.create` | `kvcore.api.notes.create` | `write` | Add a note to a contact. BoldTrail makes a tag of every #word in a note, and a tag can start a campaign, so a # before a word is refused. contacts.addTags adds tags. |
| `notes.get` | `kvcore.api.notes.get` | `read` | Read one note on a contact. |
| `notes.list` | `kvcore.api.notes.list` | `read` | List the notes on a contact. |
| `notes.update` | `kvcore.api.notes.update` | `write` | Change a note on a contact. Send the title, text and date it should have: BoldTrail puts the current time in when the date is left out. BoldTrail makes a tag of every #word in a note, and a tag can start a campaign, so a # before a word is refused. contacts.addTags adds tags. |
| `offices.addUser` | `kvcore.api.offices.addUser` | `destructive` | Add a user to an office. An office admin can manage its people and their contacts. |
| `offices.create` | `kvcore.api.offices.create` | `destructive` | Create an office. With visibility 1 it is on the website at once. |
| `offices.delete` | `kvcore.api.offices.delete` | `destructive` | Remove an office. BoldTrail does not say what happens to its people and contacts. |
| `offices.get` | `kvcore.api.offices.get` | `read` | Read one office. |
| `offices.list` | `kvcore.api.offices.list` | `read` | List the offices of the company. |
| `offices.removeUser` | `kvcore.api.offices.removeUser` | `destructive` | Take a user out of an office. The user stays in the account. |
| `offices.update` | `kvcore.api.offices.update` | `destructive` | Change an office, also on the website. |
| `offices.updateUser` | `kvcore.api.offices.updateUser` | `destructive` | Change whether a user is admin of an office, and whether it is their primary office. |
| `openHouses.list` | `kvcore.api.openHouses.list` | `read` | List the open houses between two days, with the tag that their visitors get. |
| `openHouses.listContacts` | `kvcore.api.openHouses.listContacts` | `read` | List the contacts who came to an open house. |
| `searchAlerts.create` | `kvcore.api.searchAlerts.create` | `destructive` | Set up a listing alert for a contact. While it is active, BoldTrail emails them new listings by itself. Look with searchAlerts.list first: BoldTrail does not say what happens to an alert that already has this number. |
| `searchAlerts.delete` | `kvcore.api.searchAlerts.delete` | `destructive` | Delete a listing alert. The contact gets no more emails from it. |
| `searchAlerts.list` | `kvcore.api.searchAlerts.list` | `read` | List the listing alerts of a contact. There can be two. BoldTrail returns areas, types and options as JSON text. |
| `searchAlerts.listResults` | `kvcore.api.searchAlerts.listResults` | `read` | List the listings that a search alert found lately. |
| `searchAlerts.send` | `kvcore.api.searchAlerts.send` | `destructive` | Email the current results of a listing alert to the contact now. |
| `searchAlerts.update` | `kvcore.api.searchAlerts.update` | `destructive` | Change a listing alert of a contact. While it is active, BoldTrail emails them new listings by itself. Send every setting the alert should keep: BoldTrail does not say what happens to the ones left out. |
| `superAccount.archiveContacts` | `kvcore.api.superAccount.archiveContacts` | `destructive` | Archive contacts of a child account. It needs a super account token. |
| `superAccount.deleteContacts` | `kvcore.api.superAccount.deleteContacts` | `destructive` | Delete contacts of a child account. It needs a super account token. |
| `superAccount.deleteSyncedEmail` | `kvcore.api.superAccount.deleteSyncedEmail` | `destructive` | Remove a scheduled email from every child account again. The email has to be at least 6 hours away. Its templates go too when nothing else uses them. It needs a super account token. |
| `superAccount.listAccounts` | `kvcore.api.superAccount.listAccounts` | `read` | List the child accounts. It needs a super account token. |
| `superAccount.listUsers` | `kvcore.api.superAccount.listUsers` | `read` | List the users of all child accounts. It needs a super account token. |
| `superAccount.listVacations` | `kvcore.api.superAccount.listVacations` | `read` | List everybody who is on vacation, in all child accounts. It needs a super account token. |
| `superAccount.refreshCampaigns` | `kvcore.api.superAccount.refreshCampaigns` | `destructive` | Replace the copies of super account campaigns in one child account with the current versions. Changes that the account made to them are lost, and running campaigns go on with the new steps. It needs a super account token. |
| `superAccount.refreshTemplates` | `kvcore.api.superAccount.refreshTemplates` | `destructive` | Replace the copies of super account templates in child accounts with the current versions. Changes that the accounts made to them are lost, and running campaigns use the new text. It needs a super account token. |
| `superAccount.syncScheduledEmail` | `kvcore.api.superAccount.syncScheduledEmail` | `destructive` | Copy a scheduled email to every child account, which then sends it to its own contacts. The email has to be at least 6 hours away and filtered by hashtag. It needs a super account token. |
| `superAccount.syncScheduledEmailToUsers` | `kvcore.api.superAccount.syncScheduledEmailToUsers` | `destructive` | Copy a scheduled email to chosen users of child accounts, who then send it to their contacts. The email has to be at least 6 hours away. The reply lists the user IDs that were skipped. It needs a super account token. |
| `superAccount.transferContact` | `kvcore.api.superAccount.transferContact` | `destructive` | Move a contact from an agent in one child account to an agent in another. It leaves the old account with its alerts, actions, tasks, valuations and questions, and campaigns of the new agent can start. Without to_lender_id it loses its lender. It needs a super account token. |
| `teams.addUser` | `kvcore.api.teams.addUser` | `destructive` | Add a user to a team. A team admin can manage its people and their contacts. |
| `teams.create` | `kvcore.api.teams.create` | `destructive` | Create a team. With visibility 1 it is on the website at once. |
| `teams.delete` | `kvcore.api.teams.delete` | `destructive` | Remove a team. BoldTrail does not say what happens to its people and contacts. |
| `teams.get` | `kvcore.api.teams.get` | `read` | Read one team. |
| `teams.list` | `kvcore.api.teams.list` | `read` | List the teams of the company. |
| `teams.removeUser` | `kvcore.api.teams.removeUser` | `destructive` | Take a user out of a team. |
| `teams.update` | `kvcore.api.teams.update` | `destructive` | Change a team, also on the website. |
| `testimonials.create` | `kvcore.api.testimonials.create` | `destructive` | Add a review of an agent. With status 1 it is on the website at once. Only publish what a client really wrote. |
| `testimonials.delete` | `kvcore.api.testimonials.delete` | `destructive` | Delete a review, also from the website. |
| `testimonials.get` | `kvcore.api.testimonials.get` | `read` | Read one review. |
| `testimonials.list` | `kvcore.api.testimonials.list` | `read` | List the reviews on a website. |
| `testimonials.update` | `kvcore.api.testimonials.update` | `destructive` | Change a review, also on the website. Send the whole review. |
| `transactions.addContact` | `kvcore.api.transactions.addContact` | `write` | Add a contact to a transaction with a role. When a transaction system is connected, BoldTrail moves matching contacts to the status Contract or Closed, and a new status can start a campaign that texts or emails them. It does not say whether a change through the API does the same. |
| `transactions.addUser` | `kvcore.api.transactions.addUser` | `write` | Add a user, such as the agent, to a transaction with a role. |
| `transactions.create` | `kvcore.api.transactions.create` | `write` | Record a transaction for a property that is being bought or sold. It is a record in BoldTrail and moves no money. When a transaction system is connected, BoldTrail moves matching contacts to the status Contract or Closed, and a new status can start a campaign that texts or emails them. It does not say whether a change through the API does the same. |
| `transactions.delete` | `kvcore.api.transactions.delete` | `destructive` | Delete a transaction. |
| `transactions.get` | `kvcore.api.transactions.get` | `read` | Read one transaction: property, prices, commission rates and dates. |
| `transactions.getContact` | `kvcore.api.transactions.getContact` | `read` | Read one link between a contact and a transaction. |
| `transactions.getUser` | `kvcore.api.transactions.getUser` | `read` | Read one link between a user, such as the agent, and a transaction. |
| `transactions.list` | `kvcore.api.transactions.list` | `read` | List the transactions. |
| `transactions.listContacts` | `kvcore.api.transactions.listContacts` | `read` | List which contacts belong to which transactions, with the ID of each link. |
| `transactions.listUsers` | `kvcore.api.transactions.listUsers` | `read` | List which users belong to which transactions, with the ID of each link. |
| `transactions.removeContact` | `kvcore.api.transactions.removeContact` | `destructive` | Take a contact off a transaction. The contact stays in BoldTrail. |
| `transactions.removeUser` | `kvcore.api.transactions.removeUser` | `destructive` | Take a user, such as the agent, off a transaction. The user stays in BoldTrail. |
| `transactions.update` | `kvcore.api.transactions.update` | `write` | Change a transaction. BoldTrail does not say what happens to fields you leave out, so read it first and send back what it should keep. When a transaction system is connected, BoldTrail moves matching contacts to the status Contract or Closed, and a new status can start a campaign that texts or emails them. It does not say whether a change through the API does the same. |
| `transactions.updateContact` | `kvcore.api.transactions.updateContact` | `write` | Put another contact in the place of the one in this link. When a transaction system is connected, BoldTrail moves matching contacts to the status Contract or Closed, and a new status can start a campaign that texts or emails them. It does not say whether a change through the API does the same. |
| `transactions.updateUser` | `kvcore.api.transactions.updateUser` | `write` | Put another user, such as the agent, in the place of the one in this link. |
| `users.addLanguage` | `kvcore.api.users.addLanguage` | `write` | Add a language to the profile of a user. |
| `users.create` | `kvcore.api.users.create` | `destructive` | Create a user in the company, with a website of their own. The welcome email with the link to set a password is a step of its own: an admin sends it in BoldTrail. |
| `users.delete` | `kvcore.api.users.delete` | `destructive` | Remove a user from BoldTrail for good. Their contacts go to the agent, or through the routing rules of the office, team or company you name, and get a tag with the name of the old agent, which can start a campaign that texts or emails them. |
| `users.get` | `kvcore.api.users.get` | `read` | Read one user: contact details, role, status, license and website settings. |
| `users.getCourseStatus` | `kvcore.api.users.getCourseStatus` | `read` | Read how far a user is with the Agent Success course. |
| `users.getDetails` | `kvcore.api.users.getDetails` | `read` | Read the extended details of a user, such as signature, license status and sender address. |
| `users.getPipeline` | `kvcore.api.users.getPipeline` | `read` | Count the contacts of a user by status. |
| `users.getVacation` | `kvcore.api.users.getVacation` | `read` | Read whether a user is on vacation, and until when. |
| `users.getWebsite` | `kvcore.api.users.getWebsite` | `read` | Read the website domain and website ID of a user. testimonials.list takes that ID. |
| `users.list` | `kvcore.api.users.list` | `read` | List the agents, lenders and staff of the company. The reference shows 10 on a page, so look at last_page. |
| `users.listCalls` | `kvcore.api.users.listCalls` | `read` | List the calls of a user. |
| `users.listEntities` | `kvcore.api.users.listEntities` | `read` | List the offices, teams and company a user belongs to, and where they are admin. |
| `users.listLanguages` | `kvcore.api.users.listLanguages` | `read` | List the languages a user speaks. |
| `users.listScheduledDeletions` | `kvcore.api.users.listScheduledDeletions` | `read` | List the users who will be deleted on a set date, in this account and its child accounts. BoldTrail answers 404 when there are none. |
| `users.listTasks` | `kvcore.api.users.listTasks` | `read` | List the tasks of a user. |
| `users.removeLanguage` | `kvcore.api.users.removeLanguage` | `write` | Take a language off the profile of a user. |
| `users.scheduleDeletion` | `kvcore.api.users.scheduleDeletion` | `destructive` | Set the day on which users are deleted. The API has no way to take it back, so check the IDs with users.get. On that day their contacts go to the company admin account and get the tag from{DeletedUsersName}, which can start a campaign that texts or emails them. |
| `users.setSender` | `kvcore.api.users.setSender` | `destructive` | Change the name and address that contacts see on the emails of a user, or the address for commission mail. |
| `users.setVacation` | `kvcore.api.users.setVacation` | `destructive` | Start or end the vacation of a user. New leads can go to others meanwhile. Without vacation_end_date it lasts until you send vacation 0. A start in the future begins by itself, and the reply says vacation 0 until then. |
| `users.update` | `kvcore.api.users.update` | `destructive` | Change the email, role, admin rights, status or visibility of a user, or which phone numbers the website shows. The email has to be unique. Fields you leave out stay. |
| `users.updateDetails` | `kvcore.api.users.updateDetails` | `write` | Change the extended details of a user, such as license status, emergency contact or experience. These are personal data. users.setSender changes the name and address on their emails. |
| `users.updateProfile` | `kvcore.api.users.updateProfile` | `write` | Change the name, phone numbers, photo, social links or external ID of a user. The website shows them where the user allows it. Fields you leave out stay. |
| `websites.getForOffice` | `kvcore.api.websites.getForOffice` | `read` | Find the website of an office, with its website ID. |
| `websites.getForTeam` | `kvcore.api.websites.getForTeam` | `read` | Find the website of a team, with its website ID. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/kvcore

## License

Apache-2.0
