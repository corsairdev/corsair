# @corsair-dev/espocrm

Manage CRM records and their relationships on an EspoCRM instance.

## Install

```bash
pnpm add @corsair-dev/espocrm
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `accounts.calls.link` | `espocrm.api.accounts.calls.link` | `destructive` | Add existing records on the calls relationship of this Account record. |
| `accounts.calls.list` | `espocrm.api.accounts.calls.list` | `read` | List calls linked to the record. Use offset and maxSize to select a page. |
| `accounts.calls.unlink` | `espocrm.api.accounts.calls.unlink` | `destructive` | Remove existing records on the calls relationship of this Account record. |
| `accounts.callsPrimary.link` | `espocrm.api.accounts.callsPrimary.link` | `destructive` | Add existing records on the callsPrimary relationship of this Account record. |
| `accounts.callsPrimary.list` | `espocrm.api.accounts.callsPrimary.list` | `read` | List callsPrimary linked to the record. Use offset and maxSize to select a page. |
| `accounts.callsPrimary.unlink` | `espocrm.api.accounts.callsPrimary.unlink` | `destructive` | Remove existing records on the callsPrimary relationship of this Account record. |
| `accounts.cases.link` | `espocrm.api.accounts.cases.link` | `destructive` | Add existing records on the cases relationship of this Account record. |
| `accounts.cases.list` | `espocrm.api.accounts.cases.list` | `read` | List cases linked to the record. Use offset and maxSize to select a page. |
| `accounts.cases.unlink` | `espocrm.api.accounts.cases.unlink` | `destructive` | Remove existing records on the cases relationship of this Account record. |
| `accounts.contacts.link` | `espocrm.api.accounts.contacts.link` | `destructive` | Add existing records on the contacts relationship of this Account record. |
| `accounts.contacts.list` | `espocrm.api.accounts.contacts.list` | `read` | List contacts linked to the record. Use offset and maxSize to select a page. |
| `accounts.contacts.unlink` | `espocrm.api.accounts.contacts.unlink` | `destructive` | Remove existing records on the contacts relationship of this Account record. |
| `accounts.contactsPrimary.link` | `espocrm.api.accounts.contactsPrimary.link` | `destructive` | Add existing records on the contactsPrimary relationship of this Account record. |
| `accounts.contactsPrimary.list` | `espocrm.api.accounts.contactsPrimary.list` | `read` | List contactsPrimary linked to the record. Use offset and maxSize to select a page. |
| `accounts.contactsPrimary.unlink` | `espocrm.api.accounts.contactsPrimary.unlink` | `destructive` | Remove existing records on the contactsPrimary relationship of this Account record. |
| `accounts.create` | `espocrm.api.accounts.create` | `destructive` | Create an Account record with the writable fields available to the connected API user. |
| `accounts.delete` | `espocrm.api.accounts.delete` | `destructive` | Delete one existing Account record by ID. |
| `accounts.documents.link` | `espocrm.api.accounts.documents.link` | `destructive` | Add existing records on the documents relationship of this Account record. |
| `accounts.documents.list` | `espocrm.api.accounts.documents.list` | `read` | List documents linked to the record. Use offset and maxSize to select a page. |
| `accounts.documents.unlink` | `espocrm.api.accounts.documents.unlink` | `destructive` | Remove existing records on the documents relationship of this Account record. |
| `accounts.emails.link` | `espocrm.api.accounts.emails.link` | `destructive` | Add existing records on the emails relationship of this Account record. |
| `accounts.emails.list` | `espocrm.api.accounts.emails.list` | `read` | List emails linked to the record. Use offset and maxSize to select a page. |
| `accounts.emails.unlink` | `espocrm.api.accounts.emails.unlink` | `destructive` | Remove existing records on the emails relationship of this Account record. |
| `accounts.emailsPrimary.link` | `espocrm.api.accounts.emailsPrimary.link` | `destructive` | Add existing records on the emailsPrimary relationship of this Account record. |
| `accounts.emailsPrimary.list` | `espocrm.api.accounts.emailsPrimary.list` | `read` | List emailsPrimary linked to the record. Use offset and maxSize to select a page. |
| `accounts.emailsPrimary.unlink` | `espocrm.api.accounts.emailsPrimary.unlink` | `destructive` | Remove existing records on the emailsPrimary relationship of this Account record. |
| `accounts.get` | `espocrm.api.accounts.get` | `read` | Read an existing Account record by its EspoCRM ID. |
| `accounts.list` | `espocrm.api.accounts.list` | `read` | List accounts. Use offset and maxSize to select a page. |
| `accounts.meetings.link` | `espocrm.api.accounts.meetings.link` | `destructive` | Add existing records on the meetings relationship of this Account record. |
| `accounts.meetings.list` | `espocrm.api.accounts.meetings.list` | `read` | List meetings linked to the record. Use offset and maxSize to select a page. |
| `accounts.meetings.unlink` | `espocrm.api.accounts.meetings.unlink` | `destructive` | Remove existing records on the meetings relationship of this Account record. |
| `accounts.meetingsPrimary.link` | `espocrm.api.accounts.meetingsPrimary.link` | `destructive` | Add existing records on the meetingsPrimary relationship of this Account record. |
| `accounts.meetingsPrimary.list` | `espocrm.api.accounts.meetingsPrimary.list` | `read` | List meetingsPrimary linked to the record. Use offset and maxSize to select a page. |
| `accounts.meetingsPrimary.unlink` | `espocrm.api.accounts.meetingsPrimary.unlink` | `destructive` | Remove existing records on the meetingsPrimary relationship of this Account record. |
| `accounts.opportunities.link` | `espocrm.api.accounts.opportunities.link` | `destructive` | Add existing records on the opportunities relationship of this Account record. |
| `accounts.opportunities.list` | `espocrm.api.accounts.opportunities.list` | `read` | List opportunities linked to the record. Use offset and maxSize to select a page. |
| `accounts.opportunities.unlink` | `espocrm.api.accounts.opportunities.unlink` | `destructive` | Remove existing records on the opportunities relationship of this Account record. |
| `accounts.portalUsers.link` | `espocrm.api.accounts.portalUsers.link` | `destructive` | Add existing records on the portalUsers relationship of this Account record. |
| `accounts.portalUsers.list` | `espocrm.api.accounts.portalUsers.list` | `read` | List portalUsers linked to the record. Use offset and maxSize to select a page. |
| `accounts.portalUsers.unlink` | `espocrm.api.accounts.portalUsers.unlink` | `destructive` | Remove existing records on the portalUsers relationship of this Account record. |
| `accounts.targetLists.link` | `espocrm.api.accounts.targetLists.link` | `destructive` | Add existing records on the targetLists relationship of this Account record. |
| `accounts.targetLists.list` | `espocrm.api.accounts.targetLists.list` | `read` | List targetLists linked to the record. Use offset and maxSize to select a page. |
| `accounts.targetLists.unlink` | `espocrm.api.accounts.targetLists.unlink` | `destructive` | Remove existing records on the targetLists relationship of this Account record. |
| `accounts.tasks.link` | `espocrm.api.accounts.tasks.link` | `destructive` | Add existing records on the tasks relationship of this Account record. |
| `accounts.tasks.list` | `espocrm.api.accounts.tasks.list` | `read` | List tasks linked to the record. Use offset and maxSize to select a page. |
| `accounts.tasks.unlink` | `espocrm.api.accounts.tasks.unlink` | `destructive` | Remove existing records on the tasks relationship of this Account record. |
| `accounts.tasksPrimary.link` | `espocrm.api.accounts.tasksPrimary.link` | `destructive` | Add existing records on the tasksPrimary relationship of this Account record. |
| `accounts.tasksPrimary.list` | `espocrm.api.accounts.tasksPrimary.list` | `read` | List tasksPrimary linked to the record. Use offset and maxSize to select a page. |
| `accounts.tasksPrimary.unlink` | `espocrm.api.accounts.tasksPrimary.unlink` | `destructive` | Remove existing records on the tasksPrimary relationship of this Account record. |
| `accounts.teams.link` | `espocrm.api.accounts.teams.link` | `destructive` | Add existing records on the teams relationship of this Account record. |
| `accounts.teams.list` | `espocrm.api.accounts.teams.list` | `read` | List teams linked to the record. Use offset and maxSize to select a page. |
| `accounts.teams.unlink` | `espocrm.api.accounts.teams.unlink` | `destructive` | Remove existing records on the teams relationship of this Account record. |
| `accounts.update` | `espocrm.api.accounts.update` | `destructive` | Update supplied fields on an existing Account record. |
| `calls.contacts.link` | `espocrm.api.calls.contacts.link` | `destructive` | Add existing records on the contacts relationship of this Call record. |
| `calls.contacts.list` | `espocrm.api.calls.contacts.list` | `read` | List contacts linked to the record. Use offset and maxSize to select a page. |
| `calls.contacts.unlink` | `espocrm.api.calls.contacts.unlink` | `destructive` | Remove existing records on the contacts relationship of this Call record. |
| `calls.create` | `espocrm.api.calls.create` | `destructive` | Create an Call record with the writable fields available to the connected API user. |
| `calls.delete` | `espocrm.api.calls.delete` | `destructive` | Delete one existing Call record by ID. |
| `calls.get` | `espocrm.api.calls.get` | `read` | Read an existing Call record by its EspoCRM ID. |
| `calls.leads.link` | `espocrm.api.calls.leads.link` | `destructive` | Add existing records on the leads relationship of this Call record. |
| `calls.leads.list` | `espocrm.api.calls.leads.list` | `read` | List leads linked to the record. Use offset and maxSize to select a page. |
| `calls.leads.unlink` | `espocrm.api.calls.leads.unlink` | `destructive` | Remove existing records on the leads relationship of this Call record. |
| `calls.list` | `espocrm.api.calls.list` | `read` | List calls. Use offset and maxSize to select a page. |
| `calls.teams.link` | `espocrm.api.calls.teams.link` | `destructive` | Add existing records on the teams relationship of this Call record. |
| `calls.teams.list` | `espocrm.api.calls.teams.list` | `read` | List teams linked to the record. Use offset and maxSize to select a page. |
| `calls.teams.unlink` | `espocrm.api.calls.teams.unlink` | `destructive` | Remove existing records on the teams relationship of this Call record. |
| `calls.update` | `espocrm.api.calls.update` | `destructive` | Update supplied fields on an existing Call record. |
| `calls.users.link` | `espocrm.api.calls.users.link` | `destructive` | Add existing records on the users relationship of this Call record. |
| `calls.users.list` | `espocrm.api.calls.users.list` | `read` | List users linked to the record. Use offset and maxSize to select a page. |
| `calls.users.unlink` | `espocrm.api.calls.users.unlink` | `destructive` | Remove existing records on the users relationship of this Call record. |
| `campaigns.accounts.link` | `espocrm.api.campaigns.accounts.link` | `destructive` | Add existing records on the accounts relationship of this Campaign record. |
| `campaigns.accounts.list` | `espocrm.api.campaigns.accounts.list` | `read` | List accounts linked to the record. Use offset and maxSize to select a page. |
| `campaigns.accounts.unlink` | `espocrm.api.campaigns.accounts.unlink` | `destructive` | Remove existing records on the accounts relationship of this Campaign record. |
| `campaigns.contacts.link` | `espocrm.api.campaigns.contacts.link` | `destructive` | Add existing records on the contacts relationship of this Campaign record. |
| `campaigns.contacts.list` | `espocrm.api.campaigns.contacts.list` | `read` | List contacts linked to the record. Use offset and maxSize to select a page. |
| `campaigns.contacts.unlink` | `espocrm.api.campaigns.contacts.unlink` | `destructive` | Remove existing records on the contacts relationship of this Campaign record. |
| `campaigns.create` | `espocrm.api.campaigns.create` | `destructive` | Create an Campaign record with the writable fields available to the connected API user. |
| `campaigns.delete` | `espocrm.api.campaigns.delete` | `destructive` | Delete one existing Campaign record by ID. |
| `campaigns.excludingTargetLists.link` | `espocrm.api.campaigns.excludingTargetLists.link` | `destructive` | Add existing records on the excludingTargetLists relationship of this Campaign record. |
| `campaigns.excludingTargetLists.list` | `espocrm.api.campaigns.excludingTargetLists.list` | `read` | List excludingTargetLists linked to the record. Use offset and maxSize to select a page. |
| `campaigns.excludingTargetLists.unlink` | `espocrm.api.campaigns.excludingTargetLists.unlink` | `destructive` | Remove existing records on the excludingTargetLists relationship of this Campaign record. |
| `campaigns.get` | `espocrm.api.campaigns.get` | `read` | Read an existing Campaign record by its EspoCRM ID. |
| `campaigns.leads.link` | `espocrm.api.campaigns.leads.link` | `destructive` | Add existing records on the leads relationship of this Campaign record. |
| `campaigns.leads.list` | `espocrm.api.campaigns.leads.list` | `read` | List leads linked to the record. Use offset and maxSize to select a page. |
| `campaigns.leads.unlink` | `espocrm.api.campaigns.leads.unlink` | `destructive` | Remove existing records on the leads relationship of this Campaign record. |
| `campaigns.list` | `espocrm.api.campaigns.list` | `read` | List campaigns. Use offset and maxSize to select a page. |
| `campaigns.opportunities.link` | `espocrm.api.campaigns.opportunities.link` | `destructive` | Add existing records on the opportunities relationship of this Campaign record. |
| `campaigns.opportunities.list` | `espocrm.api.campaigns.opportunities.list` | `read` | List opportunities linked to the record. Use offset and maxSize to select a page. |
| `campaigns.opportunities.unlink` | `espocrm.api.campaigns.opportunities.unlink` | `destructive` | Remove existing records on the opportunities relationship of this Campaign record. |
| `campaigns.targetLists.link` | `espocrm.api.campaigns.targetLists.link` | `destructive` | Add existing records on the targetLists relationship of this Campaign record. |
| `campaigns.targetLists.list` | `espocrm.api.campaigns.targetLists.list` | `read` | List targetLists linked to the record. Use offset and maxSize to select a page. |
| `campaigns.targetLists.unlink` | `espocrm.api.campaigns.targetLists.unlink` | `destructive` | Remove existing records on the targetLists relationship of this Campaign record. |
| `campaigns.teams.link` | `espocrm.api.campaigns.teams.link` | `destructive` | Add existing records on the teams relationship of this Campaign record. |
| `campaigns.teams.list` | `espocrm.api.campaigns.teams.list` | `read` | List teams linked to the record. Use offset and maxSize to select a page. |
| `campaigns.teams.unlink` | `espocrm.api.campaigns.teams.unlink` | `destructive` | Remove existing records on the teams relationship of this Campaign record. |
| `campaigns.update` | `espocrm.api.campaigns.update` | `destructive` | Update supplied fields on an existing Campaign record. |
| `cases.articles.link` | `espocrm.api.cases.articles.link` | `write` | Add existing records on the articles relationship of this Case record. |
| `cases.articles.list` | `espocrm.api.cases.articles.list` | `read` | List articles linked to the record. Use offset and maxSize to select a page. |
| `cases.articles.unlink` | `espocrm.api.cases.articles.unlink` | `destructive` | Remove existing records on the articles relationship of this Case record. |
| `cases.calls.link` | `espocrm.api.cases.calls.link` | `write` | Add existing records on the calls relationship of this Case record. |
| `cases.calls.list` | `espocrm.api.cases.calls.list` | `read` | List calls linked to the record. Use offset and maxSize to select a page. |
| `cases.calls.unlink` | `espocrm.api.cases.calls.unlink` | `destructive` | Remove existing records on the calls relationship of this Case record. |
| `cases.collaborators.link` | `espocrm.api.cases.collaborators.link` | `write` | Add existing records on the collaborators relationship of this Case record. |
| `cases.collaborators.list` | `espocrm.api.cases.collaborators.list` | `read` | List collaborators linked to the record. Use offset and maxSize to select a page. |
| `cases.collaborators.unlink` | `espocrm.api.cases.collaborators.unlink` | `destructive` | Remove existing records on the collaborators relationship of this Case record. |
| `cases.contacts.link` | `espocrm.api.cases.contacts.link` | `write` | Add existing records on the contacts relationship of this Case record. |
| `cases.contacts.list` | `espocrm.api.cases.contacts.list` | `read` | List contacts linked to the record. Use offset and maxSize to select a page. |
| `cases.contacts.unlink` | `espocrm.api.cases.contacts.unlink` | `destructive` | Remove existing records on the contacts relationship of this Case record. |
| `cases.create` | `espocrm.api.cases.create` | `write` | Create an Case record with the writable fields available to the connected API user. |
| `cases.delete` | `espocrm.api.cases.delete` | `destructive` | Delete one existing Case record by ID. |
| `cases.emails.link` | `espocrm.api.cases.emails.link` | `write` | Add existing records on the emails relationship of this Case record. |
| `cases.emails.list` | `espocrm.api.cases.emails.list` | `read` | List emails linked to the record. Use offset and maxSize to select a page. |
| `cases.emails.unlink` | `espocrm.api.cases.emails.unlink` | `destructive` | Remove existing records on the emails relationship of this Case record. |
| `cases.get` | `espocrm.api.cases.get` | `read` | Read an existing Case record by its EspoCRM ID. |
| `cases.list` | `espocrm.api.cases.list` | `read` | List cases. Use offset and maxSize to select a page. |
| `cases.meetings.link` | `espocrm.api.cases.meetings.link` | `write` | Add existing records on the meetings relationship of this Case record. |
| `cases.meetings.list` | `espocrm.api.cases.meetings.list` | `read` | List meetings linked to the record. Use offset and maxSize to select a page. |
| `cases.meetings.unlink` | `espocrm.api.cases.meetings.unlink` | `destructive` | Remove existing records on the meetings relationship of this Case record. |
| `cases.tasks.link` | `espocrm.api.cases.tasks.link` | `write` | Add existing records on the tasks relationship of this Case record. |
| `cases.tasks.list` | `espocrm.api.cases.tasks.list` | `read` | List tasks linked to the record. Use offset and maxSize to select a page. |
| `cases.tasks.unlink` | `espocrm.api.cases.tasks.unlink` | `destructive` | Remove existing records on the tasks relationship of this Case record. |
| `cases.teams.link` | `espocrm.api.cases.teams.link` | `destructive` | Add existing records on the teams relationship of this Case record. |
| `cases.teams.list` | `espocrm.api.cases.teams.list` | `read` | List teams linked to the record. Use offset and maxSize to select a page. |
| `cases.teams.unlink` | `espocrm.api.cases.teams.unlink` | `destructive` | Remove existing records on the teams relationship of this Case record. |
| `cases.update` | `espocrm.api.cases.update` | `write` | Update supplied fields on an existing Case record. |
| `contacts.accounts.link` | `espocrm.api.contacts.accounts.link` | `destructive` | Add existing records on the accounts relationship of this Contact record. |
| `contacts.accounts.list` | `espocrm.api.contacts.accounts.list` | `read` | List accounts linked to the record. Use offset and maxSize to select a page. |
| `contacts.accounts.unlink` | `espocrm.api.contacts.accounts.unlink` | `destructive` | Remove existing records on the accounts relationship of this Contact record. |
| `contacts.calls.link` | `espocrm.api.contacts.calls.link` | `destructive` | Add existing records on the calls relationship of this Contact record. |
| `contacts.calls.list` | `espocrm.api.contacts.calls.list` | `read` | List calls linked to the record. Use offset and maxSize to select a page. |
| `contacts.calls.unlink` | `espocrm.api.contacts.calls.unlink` | `destructive` | Remove existing records on the calls relationship of this Contact record. |
| `contacts.cases.link` | `espocrm.api.contacts.cases.link` | `destructive` | Add existing records on the cases relationship of this Contact record. |
| `contacts.cases.list` | `espocrm.api.contacts.cases.list` | `read` | List cases linked to the record. Use offset and maxSize to select a page. |
| `contacts.cases.unlink` | `espocrm.api.contacts.cases.unlink` | `destructive` | Remove existing records on the cases relationship of this Contact record. |
| `contacts.casesPrimary.link` | `espocrm.api.contacts.casesPrimary.link` | `destructive` | Add existing records on the casesPrimary relationship of this Contact record. |
| `contacts.casesPrimary.list` | `espocrm.api.contacts.casesPrimary.list` | `read` | List casesPrimary linked to the record. Use offset and maxSize to select a page. |
| `contacts.casesPrimary.unlink` | `espocrm.api.contacts.casesPrimary.unlink` | `destructive` | Remove existing records on the casesPrimary relationship of this Contact record. |
| `contacts.create` | `espocrm.api.contacts.create` | `destructive` | Create an Contact record with the writable fields available to the connected API user. |
| `contacts.delete` | `espocrm.api.contacts.delete` | `destructive` | Delete one existing Contact record by ID. |
| `contacts.documents.link` | `espocrm.api.contacts.documents.link` | `destructive` | Add existing records on the documents relationship of this Contact record. |
| `contacts.documents.list` | `espocrm.api.contacts.documents.list` | `read` | List documents linked to the record. Use offset and maxSize to select a page. |
| `contacts.documents.unlink` | `espocrm.api.contacts.documents.unlink` | `destructive` | Remove existing records on the documents relationship of this Contact record. |
| `contacts.emails.link` | `espocrm.api.contacts.emails.link` | `destructive` | Add existing records on the emails relationship of this Contact record. |
| `contacts.emails.list` | `espocrm.api.contacts.emails.list` | `read` | List emails linked to the record. Use offset and maxSize to select a page. |
| `contacts.emails.unlink` | `espocrm.api.contacts.emails.unlink` | `destructive` | Remove existing records on the emails relationship of this Contact record. |
| `contacts.get` | `espocrm.api.contacts.get` | `read` | Read an existing Contact record by its EspoCRM ID. |
| `contacts.list` | `espocrm.api.contacts.list` | `read` | List contacts. Use offset and maxSize to select a page. |
| `contacts.meetings.link` | `espocrm.api.contacts.meetings.link` | `destructive` | Add existing records on the meetings relationship of this Contact record. |
| `contacts.meetings.list` | `espocrm.api.contacts.meetings.list` | `read` | List meetings linked to the record. Use offset and maxSize to select a page. |
| `contacts.meetings.unlink` | `espocrm.api.contacts.meetings.unlink` | `destructive` | Remove existing records on the meetings relationship of this Contact record. |
| `contacts.opportunities.link` | `espocrm.api.contacts.opportunities.link` | `destructive` | Add existing records on the opportunities relationship of this Contact record. |
| `contacts.opportunities.list` | `espocrm.api.contacts.opportunities.list` | `read` | List opportunities linked to the record. Use offset and maxSize to select a page. |
| `contacts.opportunities.unlink` | `espocrm.api.contacts.opportunities.unlink` | `destructive` | Remove existing records on the opportunities relationship of this Contact record. |
| `contacts.opportunitiesPrimary.link` | `espocrm.api.contacts.opportunitiesPrimary.link` | `destructive` | Add existing records on the opportunitiesPrimary relationship of this Contact record. |
| `contacts.opportunitiesPrimary.list` | `espocrm.api.contacts.opportunitiesPrimary.list` | `read` | List opportunitiesPrimary linked to the record. Use offset and maxSize to select a page. |
| `contacts.opportunitiesPrimary.unlink` | `espocrm.api.contacts.opportunitiesPrimary.unlink` | `destructive` | Remove existing records on the opportunitiesPrimary relationship of this Contact record. |
| `contacts.targetLists.link` | `espocrm.api.contacts.targetLists.link` | `destructive` | Add existing records on the targetLists relationship of this Contact record. |
| `contacts.targetLists.list` | `espocrm.api.contacts.targetLists.list` | `read` | List targetLists linked to the record. Use offset and maxSize to select a page. |
| `contacts.targetLists.unlink` | `espocrm.api.contacts.targetLists.unlink` | `destructive` | Remove existing records on the targetLists relationship of this Contact record. |
| `contacts.tasks.link` | `espocrm.api.contacts.tasks.link` | `destructive` | Add existing records on the tasks relationship of this Contact record. |
| `contacts.tasks.list` | `espocrm.api.contacts.tasks.list` | `read` | List tasks linked to the record. Use offset and maxSize to select a page. |
| `contacts.tasks.unlink` | `espocrm.api.contacts.tasks.unlink` | `destructive` | Remove existing records on the tasks relationship of this Contact record. |
| `contacts.tasksPrimary.link` | `espocrm.api.contacts.tasksPrimary.link` | `destructive` | Add existing records on the tasksPrimary relationship of this Contact record. |
| `contacts.tasksPrimary.list` | `espocrm.api.contacts.tasksPrimary.list` | `read` | List tasksPrimary linked to the record. Use offset and maxSize to select a page. |
| `contacts.tasksPrimary.unlink` | `espocrm.api.contacts.tasksPrimary.unlink` | `destructive` | Remove existing records on the tasksPrimary relationship of this Contact record. |
| `contacts.teams.link` | `espocrm.api.contacts.teams.link` | `destructive` | Add existing records on the teams relationship of this Contact record. |
| `contacts.teams.list` | `espocrm.api.contacts.teams.list` | `read` | List teams linked to the record. Use offset and maxSize to select a page. |
| `contacts.teams.unlink` | `espocrm.api.contacts.teams.unlink` | `destructive` | Remove existing records on the teams relationship of this Contact record. |
| `contacts.update` | `espocrm.api.contacts.update` | `destructive` | Update supplied fields on an existing Contact record. |
| `documents.accounts.link` | `espocrm.api.documents.accounts.link` | `destructive` | Add existing records on the accounts relationship of this Document record. |
| `documents.accounts.list` | `espocrm.api.documents.accounts.list` | `read` | List accounts linked to the record. Use offset and maxSize to select a page. |
| `documents.accounts.unlink` | `espocrm.api.documents.accounts.unlink` | `destructive` | Remove existing records on the accounts relationship of this Document record. |
| `documents.contacts.link` | `espocrm.api.documents.contacts.link` | `destructive` | Add existing records on the contacts relationship of this Document record. |
| `documents.contacts.list` | `espocrm.api.documents.contacts.list` | `read` | List contacts linked to the record. Use offset and maxSize to select a page. |
| `documents.contacts.unlink` | `espocrm.api.documents.contacts.unlink` | `destructive` | Remove existing records on the contacts relationship of this Document record. |
| `documents.create` | `espocrm.api.documents.create` | `destructive` | Create an Document record with the writable fields available to the connected API user. |
| `documents.delete` | `espocrm.api.documents.delete` | `destructive` | Delete one existing Document record by ID. |
| `documents.get` | `espocrm.api.documents.get` | `read` | Read an existing Document record by its EspoCRM ID. |
| `documents.leads.link` | `espocrm.api.documents.leads.link` | `destructive` | Add existing records on the leads relationship of this Document record. |
| `documents.leads.list` | `espocrm.api.documents.leads.list` | `read` | List leads linked to the record. Use offset and maxSize to select a page. |
| `documents.leads.unlink` | `espocrm.api.documents.leads.unlink` | `destructive` | Remove existing records on the leads relationship of this Document record. |
| `documents.list` | `espocrm.api.documents.list` | `read` | List documents. Use offset and maxSize to select a page. |
| `documents.opportunities.link` | `espocrm.api.documents.opportunities.link` | `destructive` | Add existing records on the opportunities relationship of this Document record. |
| `documents.opportunities.list` | `espocrm.api.documents.opportunities.list` | `read` | List opportunities linked to the record. Use offset and maxSize to select a page. |
| `documents.opportunities.unlink` | `espocrm.api.documents.opportunities.unlink` | `destructive` | Remove existing records on the opportunities relationship of this Document record. |
| `documents.teams.link` | `espocrm.api.documents.teams.link` | `destructive` | Add existing records on the teams relationship of this Document record. |
| `documents.teams.list` | `espocrm.api.documents.teams.list` | `read` | List teams linked to the record. Use offset and maxSize to select a page. |
| `documents.teams.unlink` | `espocrm.api.documents.teams.unlink` | `destructive` | Remove existing records on the teams relationship of this Document record. |
| `documents.update` | `espocrm.api.documents.update` | `destructive` | Update supplied fields on an existing Document record. |
| `emails.assignedUsers.link` | `espocrm.api.emails.assignedUsers.link` | `destructive` | Add existing records on the assignedUsers relationship of this Email record. |
| `emails.assignedUsers.list` | `espocrm.api.emails.assignedUsers.list` | `read` | List assignedUsers linked to the record. Use offset and maxSize to select a page. |
| `emails.assignedUsers.unlink` | `espocrm.api.emails.assignedUsers.unlink` | `destructive` | Remove existing records on the assignedUsers relationship of this Email record. |
| `emails.create` | `espocrm.api.emails.create` | `destructive` | Create an Email record with the writable fields available to the connected API user. |
| `emails.delete` | `espocrm.api.emails.delete` | `destructive` | Delete one existing Email record by ID. |
| `emails.get` | `espocrm.api.emails.get` | `read` | Read an existing Email record by its EspoCRM ID. |
| `emails.list` | `espocrm.api.emails.list` | `read` | List emails. Use offset and maxSize to select a page. |
| `emails.replies.link` | `espocrm.api.emails.replies.link` | `destructive` | Add existing records on the replies relationship of this Email record. |
| `emails.replies.list` | `espocrm.api.emails.replies.list` | `read` | List replies linked to the record. Use offset and maxSize to select a page. |
| `emails.replies.unlink` | `espocrm.api.emails.replies.unlink` | `destructive` | Remove existing records on the replies relationship of this Email record. |
| `emails.tasks.link` | `espocrm.api.emails.tasks.link` | `destructive` | Add existing records on the tasks relationship of this Email record. |
| `emails.tasks.list` | `espocrm.api.emails.tasks.list` | `read` | List tasks linked to the record. Use offset and maxSize to select a page. |
| `emails.tasks.unlink` | `espocrm.api.emails.tasks.unlink` | `destructive` | Remove existing records on the tasks relationship of this Email record. |
| `emails.teams.link` | `espocrm.api.emails.teams.link` | `destructive` | Add existing records on the teams relationship of this Email record. |
| `emails.teams.list` | `espocrm.api.emails.teams.list` | `read` | List teams linked to the record. Use offset and maxSize to select a page. |
| `emails.teams.unlink` | `espocrm.api.emails.teams.unlink` | `destructive` | Remove existing records on the teams relationship of this Email record. |
| `emails.update` | `espocrm.api.emails.update` | `destructive` | Update supplied fields on an existing Email record. |
| `emails.users.link` | `espocrm.api.emails.users.link` | `destructive` | Add existing records on the users relationship of this Email record. |
| `emails.users.list` | `espocrm.api.emails.users.list` | `read` | List users linked to the record. Use offset and maxSize to select a page. |
| `emails.users.unlink` | `espocrm.api.emails.users.unlink` | `destructive` | Remove existing records on the users relationship of this Email record. |
| `knowledgeBaseArticles.cases.link` | `espocrm.api.knowledgeBaseArticles.cases.link` | `destructive` | Add existing records on the cases relationship of this KnowledgeBaseArticle record. |
| `knowledgeBaseArticles.cases.list` | `espocrm.api.knowledgeBaseArticles.cases.list` | `read` | List cases linked to the record. Use offset and maxSize to select a page. |
| `knowledgeBaseArticles.cases.unlink` | `espocrm.api.knowledgeBaseArticles.cases.unlink` | `destructive` | Remove existing records on the cases relationship of this KnowledgeBaseArticle record. |
| `knowledgeBaseArticles.create` | `espocrm.api.knowledgeBaseArticles.create` | `destructive` | Create an KnowledgeBaseArticle record with the writable fields available to the connected API user. |
| `knowledgeBaseArticles.delete` | `espocrm.api.knowledgeBaseArticles.delete` | `destructive` | Delete one existing KnowledgeBaseArticle record by ID. |
| `knowledgeBaseArticles.get` | `espocrm.api.knowledgeBaseArticles.get` | `read` | Read an existing KnowledgeBaseArticle record by its EspoCRM ID. |
| `knowledgeBaseArticles.list` | `espocrm.api.knowledgeBaseArticles.list` | `read` | List knowledgeBaseArticles. Use offset and maxSize to select a page. |
| `knowledgeBaseArticles.teams.link` | `espocrm.api.knowledgeBaseArticles.teams.link` | `destructive` | Add existing records on the teams relationship of this KnowledgeBaseArticle record. |
| `knowledgeBaseArticles.teams.list` | `espocrm.api.knowledgeBaseArticles.teams.list` | `read` | List teams linked to the record. Use offset and maxSize to select a page. |
| `knowledgeBaseArticles.teams.unlink` | `espocrm.api.knowledgeBaseArticles.teams.unlink` | `destructive` | Remove existing records on the teams relationship of this KnowledgeBaseArticle record. |
| `knowledgeBaseArticles.update` | `espocrm.api.knowledgeBaseArticles.update` | `destructive` | Update supplied fields on an existing KnowledgeBaseArticle record. |
| `leads.calls.link` | `espocrm.api.leads.calls.link` | `destructive` | Add existing records on the calls relationship of this Lead record. |
| `leads.calls.list` | `espocrm.api.leads.calls.list` | `read` | List calls linked to the record. Use offset and maxSize to select a page. |
| `leads.calls.unlink` | `espocrm.api.leads.calls.unlink` | `destructive` | Remove existing records on the calls relationship of this Lead record. |
| `leads.cases.link` | `espocrm.api.leads.cases.link` | `destructive` | Add existing records on the cases relationship of this Lead record. |
| `leads.cases.list` | `espocrm.api.leads.cases.list` | `read` | List cases linked to the record. Use offset and maxSize to select a page. |
| `leads.cases.unlink` | `espocrm.api.leads.cases.unlink` | `destructive` | Remove existing records on the cases relationship of this Lead record. |
| `leads.create` | `espocrm.api.leads.create` | `destructive` | Create an Lead record with the writable fields available to the connected API user. |
| `leads.delete` | `espocrm.api.leads.delete` | `destructive` | Delete one existing Lead record by ID. |
| `leads.documents.link` | `espocrm.api.leads.documents.link` | `destructive` | Add existing records on the documents relationship of this Lead record. |
| `leads.documents.list` | `espocrm.api.leads.documents.list` | `read` | List documents linked to the record. Use offset and maxSize to select a page. |
| `leads.documents.unlink` | `espocrm.api.leads.documents.unlink` | `destructive` | Remove existing records on the documents relationship of this Lead record. |
| `leads.emails.link` | `espocrm.api.leads.emails.link` | `destructive` | Add existing records on the emails relationship of this Lead record. |
| `leads.emails.list` | `espocrm.api.leads.emails.list` | `read` | List emails linked to the record. Use offset and maxSize to select a page. |
| `leads.emails.unlink` | `espocrm.api.leads.emails.unlink` | `destructive` | Remove existing records on the emails relationship of this Lead record. |
| `leads.get` | `espocrm.api.leads.get` | `read` | Read an existing Lead record by its EspoCRM ID. |
| `leads.list` | `espocrm.api.leads.list` | `read` | List leads. Use offset and maxSize to select a page. |
| `leads.meetings.link` | `espocrm.api.leads.meetings.link` | `destructive` | Add existing records on the meetings relationship of this Lead record. |
| `leads.meetings.list` | `espocrm.api.leads.meetings.list` | `read` | List meetings linked to the record. Use offset and maxSize to select a page. |
| `leads.meetings.unlink` | `espocrm.api.leads.meetings.unlink` | `destructive` | Remove existing records on the meetings relationship of this Lead record. |
| `leads.targetLists.link` | `espocrm.api.leads.targetLists.link` | `destructive` | Add existing records on the targetLists relationship of this Lead record. |
| `leads.targetLists.list` | `espocrm.api.leads.targetLists.list` | `read` | List targetLists linked to the record. Use offset and maxSize to select a page. |
| `leads.targetLists.unlink` | `espocrm.api.leads.targetLists.unlink` | `destructive` | Remove existing records on the targetLists relationship of this Lead record. |
| `leads.tasks.link` | `espocrm.api.leads.tasks.link` | `destructive` | Add existing records on the tasks relationship of this Lead record. |
| `leads.tasks.list` | `espocrm.api.leads.tasks.list` | `read` | List tasks linked to the record. Use offset and maxSize to select a page. |
| `leads.tasks.unlink` | `espocrm.api.leads.tasks.unlink` | `destructive` | Remove existing records on the tasks relationship of this Lead record. |
| `leads.teams.link` | `espocrm.api.leads.teams.link` | `destructive` | Add existing records on the teams relationship of this Lead record. |
| `leads.teams.list` | `espocrm.api.leads.teams.list` | `read` | List teams linked to the record. Use offset and maxSize to select a page. |
| `leads.teams.unlink` | `espocrm.api.leads.teams.unlink` | `destructive` | Remove existing records on the teams relationship of this Lead record. |
| `leads.update` | `espocrm.api.leads.update` | `destructive` | Update supplied fields on an existing Lead record. |
| `meetings.contacts.link` | `espocrm.api.meetings.contacts.link` | `destructive` | Add existing records on the contacts relationship of this Meeting record. |
| `meetings.contacts.list` | `espocrm.api.meetings.contacts.list` | `read` | List contacts linked to the record. Use offset and maxSize to select a page. |
| `meetings.contacts.unlink` | `espocrm.api.meetings.contacts.unlink` | `destructive` | Remove existing records on the contacts relationship of this Meeting record. |
| `meetings.create` | `espocrm.api.meetings.create` | `destructive` | Create an Meeting record with the writable fields available to the connected API user. |
| `meetings.delete` | `espocrm.api.meetings.delete` | `destructive` | Delete one existing Meeting record by ID. |
| `meetings.get` | `espocrm.api.meetings.get` | `read` | Read an existing Meeting record by its EspoCRM ID. |
| `meetings.leads.link` | `espocrm.api.meetings.leads.link` | `destructive` | Add existing records on the leads relationship of this Meeting record. |
| `meetings.leads.list` | `espocrm.api.meetings.leads.list` | `read` | List leads linked to the record. Use offset and maxSize to select a page. |
| `meetings.leads.unlink` | `espocrm.api.meetings.leads.unlink` | `destructive` | Remove existing records on the leads relationship of this Meeting record. |
| `meetings.list` | `espocrm.api.meetings.list` | `read` | List meetings. Use offset and maxSize to select a page. |
| `meetings.teams.link` | `espocrm.api.meetings.teams.link` | `destructive` | Add existing records on the teams relationship of this Meeting record. |
| `meetings.teams.list` | `espocrm.api.meetings.teams.list` | `read` | List teams linked to the record. Use offset and maxSize to select a page. |
| `meetings.teams.unlink` | `espocrm.api.meetings.teams.unlink` | `destructive` | Remove existing records on the teams relationship of this Meeting record. |
| `meetings.update` | `espocrm.api.meetings.update` | `destructive` | Update supplied fields on an existing Meeting record. |
| `meetings.users.link` | `espocrm.api.meetings.users.link` | `destructive` | Add existing records on the users relationship of this Meeting record. |
| `meetings.users.list` | `espocrm.api.meetings.users.list` | `read` | List users linked to the record. Use offset and maxSize to select a page. |
| `meetings.users.unlink` | `espocrm.api.meetings.users.unlink` | `destructive` | Remove existing records on the users relationship of this Meeting record. |
| `opportunities.calls.link` | `espocrm.api.opportunities.calls.link` | `write` | Add existing records on the calls relationship of this Opportunity record. |
| `opportunities.calls.list` | `espocrm.api.opportunities.calls.list` | `read` | List calls linked to the record. Use offset and maxSize to select a page. |
| `opportunities.calls.unlink` | `espocrm.api.opportunities.calls.unlink` | `destructive` | Remove existing records on the calls relationship of this Opportunity record. |
| `opportunities.contacts.link` | `espocrm.api.opportunities.contacts.link` | `write` | Add existing records on the contacts relationship of this Opportunity record. |
| `opportunities.contacts.list` | `espocrm.api.opportunities.contacts.list` | `read` | List contacts linked to the record. Use offset and maxSize to select a page. |
| `opportunities.contacts.unlink` | `espocrm.api.opportunities.contacts.unlink` | `destructive` | Remove existing records on the contacts relationship of this Opportunity record. |
| `opportunities.create` | `espocrm.api.opportunities.create` | `write` | Create an Opportunity record with the writable fields available to the connected API user. |
| `opportunities.delete` | `espocrm.api.opportunities.delete` | `destructive` | Delete one existing Opportunity record by ID. |
| `opportunities.documents.link` | `espocrm.api.opportunities.documents.link` | `write` | Add existing records on the documents relationship of this Opportunity record. |
| `opportunities.documents.list` | `espocrm.api.opportunities.documents.list` | `read` | List documents linked to the record. Use offset and maxSize to select a page. |
| `opportunities.documents.unlink` | `espocrm.api.opportunities.documents.unlink` | `destructive` | Remove existing records on the documents relationship of this Opportunity record. |
| `opportunities.emails.link` | `espocrm.api.opportunities.emails.link` | `write` | Add existing records on the emails relationship of this Opportunity record. |
| `opportunities.emails.list` | `espocrm.api.opportunities.emails.list` | `read` | List emails linked to the record. Use offset and maxSize to select a page. |
| `opportunities.emails.unlink` | `espocrm.api.opportunities.emails.unlink` | `destructive` | Remove existing records on the emails relationship of this Opportunity record. |
| `opportunities.get` | `espocrm.api.opportunities.get` | `read` | Read an existing Opportunity record by its EspoCRM ID. |
| `opportunities.list` | `espocrm.api.opportunities.list` | `read` | List opportunities. Use offset and maxSize to select a page. |
| `opportunities.meetings.link` | `espocrm.api.opportunities.meetings.link` | `write` | Add existing records on the meetings relationship of this Opportunity record. |
| `opportunities.meetings.list` | `espocrm.api.opportunities.meetings.list` | `read` | List meetings linked to the record. Use offset and maxSize to select a page. |
| `opportunities.meetings.unlink` | `espocrm.api.opportunities.meetings.unlink` | `destructive` | Remove existing records on the meetings relationship of this Opportunity record. |
| `opportunities.tasks.link` | `espocrm.api.opportunities.tasks.link` | `write` | Add existing records on the tasks relationship of this Opportunity record. |
| `opportunities.tasks.list` | `espocrm.api.opportunities.tasks.list` | `read` | List tasks linked to the record. Use offset and maxSize to select a page. |
| `opportunities.tasks.unlink` | `espocrm.api.opportunities.tasks.unlink` | `destructive` | Remove existing records on the tasks relationship of this Opportunity record. |
| `opportunities.teams.link` | `espocrm.api.opportunities.teams.link` | `destructive` | Add existing records on the teams relationship of this Opportunity record. |
| `opportunities.teams.list` | `espocrm.api.opportunities.teams.list` | `read` | List teams linked to the record. Use offset and maxSize to select a page. |
| `opportunities.teams.unlink` | `espocrm.api.opportunities.teams.unlink` | `destructive` | Remove existing records on the teams relationship of this Opportunity record. |
| `opportunities.update` | `espocrm.api.opportunities.update` | `write` | Update supplied fields on an existing Opportunity record. |
| `targetLists.accounts.link` | `espocrm.api.targetLists.accounts.link` | `destructive` | Add existing records on the accounts relationship of this TargetList record. |
| `targetLists.accounts.list` | `espocrm.api.targetLists.accounts.list` | `read` | List accounts linked to the record. Use offset and maxSize to select a page. |
| `targetLists.accounts.unlink` | `espocrm.api.targetLists.accounts.unlink` | `destructive` | Remove existing records on the accounts relationship of this TargetList record. |
| `targetLists.campaigns.link` | `espocrm.api.targetLists.campaigns.link` | `destructive` | Add existing records on the campaigns relationship of this TargetList record. |
| `targetLists.campaigns.list` | `espocrm.api.targetLists.campaigns.list` | `read` | List campaigns linked to the record. Use offset and maxSize to select a page. |
| `targetLists.campaigns.unlink` | `espocrm.api.targetLists.campaigns.unlink` | `destructive` | Remove existing records on the campaigns relationship of this TargetList record. |
| `targetLists.campaignsExcluding.link` | `espocrm.api.targetLists.campaignsExcluding.link` | `destructive` | Add existing records on the campaignsExcluding relationship of this TargetList record. |
| `targetLists.campaignsExcluding.list` | `espocrm.api.targetLists.campaignsExcluding.list` | `read` | List campaignsExcluding linked to the record. Use offset and maxSize to select a page. |
| `targetLists.campaignsExcluding.unlink` | `espocrm.api.targetLists.campaignsExcluding.unlink` | `destructive` | Remove existing records on the campaignsExcluding relationship of this TargetList record. |
| `targetLists.contacts.link` | `espocrm.api.targetLists.contacts.link` | `destructive` | Add existing records on the contacts relationship of this TargetList record. |
| `targetLists.contacts.list` | `espocrm.api.targetLists.contacts.list` | `read` | List contacts linked to the record. Use offset and maxSize to select a page. |
| `targetLists.contacts.unlink` | `espocrm.api.targetLists.contacts.unlink` | `destructive` | Remove existing records on the contacts relationship of this TargetList record. |
| `targetLists.create` | `espocrm.api.targetLists.create` | `destructive` | Create an TargetList record with the writable fields available to the connected API user. |
| `targetLists.delete` | `espocrm.api.targetLists.delete` | `destructive` | Delete one existing TargetList record by ID. |
| `targetLists.get` | `espocrm.api.targetLists.get` | `read` | Read an existing TargetList record by its EspoCRM ID. |
| `targetLists.leads.link` | `espocrm.api.targetLists.leads.link` | `destructive` | Add existing records on the leads relationship of this TargetList record. |
| `targetLists.leads.list` | `espocrm.api.targetLists.leads.list` | `read` | List leads linked to the record. Use offset and maxSize to select a page. |
| `targetLists.leads.unlink` | `espocrm.api.targetLists.leads.unlink` | `destructive` | Remove existing records on the leads relationship of this TargetList record. |
| `targetLists.list` | `espocrm.api.targetLists.list` | `read` | List targetLists. Use offset and maxSize to select a page. |
| `targetLists.teams.link` | `espocrm.api.targetLists.teams.link` | `destructive` | Add existing records on the teams relationship of this TargetList record. |
| `targetLists.teams.list` | `espocrm.api.targetLists.teams.list` | `read` | List teams linked to the record. Use offset and maxSize to select a page. |
| `targetLists.teams.unlink` | `espocrm.api.targetLists.teams.unlink` | `destructive` | Remove existing records on the teams relationship of this TargetList record. |
| `targetLists.update` | `espocrm.api.targetLists.update` | `destructive` | Update supplied fields on an existing TargetList record. |
| `targetLists.users.link` | `espocrm.api.targetLists.users.link` | `destructive` | Add existing records on the users relationship of this TargetList record. |
| `targetLists.users.list` | `espocrm.api.targetLists.users.list` | `read` | List users linked to the record. Use offset and maxSize to select a page. |
| `targetLists.users.unlink` | `espocrm.api.targetLists.users.unlink` | `destructive` | Remove existing records on the users relationship of this TargetList record. |
| `tasks.collaborators.link` | `espocrm.api.tasks.collaborators.link` | `destructive` | Add existing records on the collaborators relationship of this Task record. |
| `tasks.collaborators.list` | `espocrm.api.tasks.collaborators.list` | `read` | List collaborators linked to the record. Use offset and maxSize to select a page. |
| `tasks.collaborators.unlink` | `espocrm.api.tasks.collaborators.unlink` | `destructive` | Remove existing records on the collaborators relationship of this Task record. |
| `tasks.create` | `espocrm.api.tasks.create` | `destructive` | Create an Task record with the writable fields available to the connected API user. |
| `tasks.delete` | `espocrm.api.tasks.delete` | `destructive` | Delete one existing Task record by ID. |
| `tasks.get` | `espocrm.api.tasks.get` | `read` | Read an existing Task record by its EspoCRM ID. |
| `tasks.list` | `espocrm.api.tasks.list` | `read` | List tasks. Use offset and maxSize to select a page. |
| `tasks.teams.link` | `espocrm.api.tasks.teams.link` | `destructive` | Add existing records on the teams relationship of this Task record. |
| `tasks.teams.list` | `espocrm.api.tasks.teams.list` | `read` | List teams linked to the record. Use offset and maxSize to select a page. |
| `tasks.teams.unlink` | `espocrm.api.tasks.teams.unlink` | `destructive` | Remove existing records on the teams relationship of this Task record. |
| `tasks.update` | `espocrm.api.tasks.update` | `destructive` | Update supplied fields on an existing Task record. |
| `teams.get` | `espocrm.api.teams.get` | `read` | Read an existing Team record by its EspoCRM ID. |
| `teams.list` | `espocrm.api.teams.list` | `read` | List teams. Use offset and maxSize to select a page. |
| `users.accounts.link` | `espocrm.api.users.accounts.link` | `destructive` | Add existing records on the accounts relationship of this User record. |
| `users.accounts.list` | `espocrm.api.users.accounts.list` | `read` | List accounts linked to the record. Use offset and maxSize to select a page. |
| `users.accounts.unlink` | `espocrm.api.users.accounts.unlink` | `destructive` | Remove existing records on the accounts relationship of this User record. |
| `users.calls.link` | `espocrm.api.users.calls.link` | `destructive` | Add existing records on the calls relationship of this User record. |
| `users.calls.list` | `espocrm.api.users.calls.list` | `read` | List calls linked to the record. Use offset and maxSize to select a page. |
| `users.calls.unlink` | `espocrm.api.users.calls.unlink` | `destructive` | Remove existing records on the calls relationship of this User record. |
| `users.emails.link` | `espocrm.api.users.emails.link` | `destructive` | Add existing records on the emails relationship of this User record. |
| `users.emails.list` | `espocrm.api.users.emails.list` | `read` | List emails linked to the record. Use offset and maxSize to select a page. |
| `users.emails.unlink` | `espocrm.api.users.emails.unlink` | `destructive` | Remove existing records on the emails relationship of this User record. |
| `users.get` | `espocrm.api.users.get` | `read` | Read an existing User record by its EspoCRM ID. |
| `users.list` | `espocrm.api.users.list` | `read` | List users. Use offset and maxSize to select a page. |
| `users.meetings.link` | `espocrm.api.users.meetings.link` | `destructive` | Add existing records on the meetings relationship of this User record. |
| `users.meetings.list` | `espocrm.api.users.meetings.list` | `read` | List meetings linked to the record. Use offset and maxSize to select a page. |
| `users.meetings.unlink` | `espocrm.api.users.meetings.unlink` | `destructive` | Remove existing records on the meetings relationship of this User record. |
| `users.targetLists.link` | `espocrm.api.users.targetLists.link` | `destructive` | Add existing records on the targetLists relationship of this User record. |
| `users.targetLists.list` | `espocrm.api.users.targetLists.list` | `read` | List targetLists linked to the record. Use offset and maxSize to select a page. |
| `users.targetLists.unlink` | `espocrm.api.users.targetLists.unlink` | `destructive` | Remove existing records on the targetLists relationship of this User record. |
| `users.tasks.link` | `espocrm.api.users.tasks.link` | `destructive` | Add existing records on the tasks relationship of this User record. |
| `users.tasks.list` | `espocrm.api.users.tasks.list` | `read` | List tasks linked to the record. Use offset and maxSize to select a page. |
| `users.tasks.unlink` | `espocrm.api.users.tasks.unlink` | `destructive` | Remove existing records on the tasks relationship of this User record. |
| `users.teams.link` | `espocrm.api.users.teams.link` | `destructive` | Add existing records on the teams relationship of this User record. |
| `users.teams.list` | `espocrm.api.users.teams.list` | `read` | List teams linked to the record. Use offset and maxSize to select a page. |
| `users.teams.unlink` | `espocrm.api.users.teams.unlink` | `destructive` | Remove existing records on the teams relationship of this User record. |
| `users.update` | `espocrm.api.users.update` | `destructive` | Update supplied fields on an existing User record. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/espocrm

## License

Apache-2.0
