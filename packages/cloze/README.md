# @corsair-dev/cloze

Keep people, companies and deals up to date in Cloze, log calls, notes and to-dos on their timelines, and read team activity.

## Install

```bash
pnpm add @corsair-dev/cloze
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.getProfile` | `cloze.api.account.getProfile` | `read` | Returns the connected user and their settings. |
| `account.listCustomFields` | `cloze.api.account.listCustomFields` | `read` | Returns custom fields for the user. By default all custom fields are retrieved. An optional relationtype query parameter may be specified: one of person, project and company this returns custom field meta-data that apply to the specific relation type. Please refer to samples for further information. |
| `account.listKeywords` | `cloze.api.account.listKeywords` | `read` | Returns the set of tags that apply to people, companies, or projects. |
| `account.listPeopleSegments` | `cloze.api.account.listPeopleSegments` | `read` | Returns the people and company contact segments available within a cloze user account. |
| `account.listPeopleStages` | `cloze.api.account.listPeopleStages` | `read` | Returns the Cloze stages that apply to people and company contacts. Returns the internal Cloze stage keys along with their user custom label. |
| `account.listProjectSegments` | `cloze.api.account.listProjectSegments` | `read` | Returns the project segments available within a cloze user account. |
| `account.listProjectStages` | `cloze.api.account.listProjectStages` | `read` | Returns the Cloze stages that apply to projects. Returns the internal Cloze project stage keys along with their user custom label. |
| `account.listRecipientLists` | `cloze.api.account.listRecipientLists` | `read` | Returns the tags, audiences, and subscriptions that can be lists of recipients for sending mail merges. |
| `account.listSteps` | `cloze.api.account.listSteps` | `read` | For segments, and stages within each segment, retrieve the steps available for a cloze user account. Optional query parameters may constrain the results by segment, or by segment and stage. Steps are returned as user labels and in Cloze internal step name format. |
| `account.listViews` | `cloze.api.account.listViews` | `read` | Returns the set of views and audiences that apply to people, companies, and projects. Under the covers audiences and views are equivalent, but the term audience is used for people and view for companies and projects. |
| `analytics.queryFunnel` | `cloze.api.analytics.queryFunnel` | `read` | Counts how many people or deals entered each stage in a period, and how long they took. Metrics include leadcount, futurecount, currentcount, pendingcount, woncount and lostcount. Cloze marks this call as beta. |
| `analytics.queryLeads` | `cloze.api.analytics.queryLeads` | `read` | Returns lead qualification data. |
| `analytics.queryMyActivity` | `cloze.api.analytics.queryMyActivity` | `read` | Returns activity data for the user. |
| `analytics.queryProjects` | `cloze.api.analytics.queryProjects` | `read` | Returns for data about projects/deals that are active or in the pipeline. You can select projects according to where their start, active and end dates fall relative to a reporting period, and retrieve various metrics for each. |
| `analytics.queryTeamActivity` | `cloze.api.analytics.queryTeamActivity` | `read` | Returns activity data for the user's team. |
| `analytics.refreshTeamActivity` | `cloze.api.analytics.refreshTeamActivity` | `write` | Refreshes the activity numbers of the team. Cloze skips it when the last one was under 15 minutes ago. |
| `companies.create` | `cloze.api.companies.create` | `write` | Creates a company, or adds to one with the same domain name or other identifier. |
| `companies.delete` | `cloze.api.companies.delete` | `destructive` | Deletes a company. |
| `companies.find` | `cloze.api.companies.find` | `read` | Searches companies by text, stage, segment, step or assignee, with sorting and pages. countonly returns just the number. |
| `companies.get` | `cloze.api.companies.get` | `read` | Returns company based on a unique identifier, for example domain name, twitter, email address or direct identifier. |
| `companies.getMany` | `cloze.api.companies.getMany` | `read` | Returns several companies by email, domain, syncKey or portableId. |
| `companies.listChanges` | `cloze.api.companies.listChanges` | `read` | Returns every company once, then only the ones that changed. Pass cursor back to continue. |
| `companies.listTimeline` | `cloze.api.companies.listTimeline` | `read` | Returns the keys of the messages on the timeline of a company. Read them with messages.getMany. |
| `companies.share` | `cloze.api.companies.share` | `destructive` | Shares a company with the team or a team member, or moves it in the team hierarchy. account set to team submits it to the team, and an email address puts it in the account of that team member. People there can then see it. |
| `companies.update` | `cloze.api.companies.update` | `write` | Updates a company found by domain name, syncKey or another identifier. Only the fields you send change. |
| `messages.getBody` | `cloze.api.messages.getBody` | `read` | Returns the full body of a message for display. Only fetch it when it is needed, since it can be slow. |
| `messages.getMany` | `cloze.api.messages.getMany` | `read` | Returns the content of messages by their keys, which the listTimeline calls return. |
| `messages.listOpens` | `cloze.api.messages.listOpens` | `read` | Returns who opened the emails you sent. While more is true, next holds a link. Send the from value in that link to get the next batch. |
| `people.create` | `cloze.api.people.create` | `write` | Creates a person, or adds to one who already has the same email, phone or other identifier. A new stage or next step can start a Cloze campaign that emails the person. |
| `people.delete` | `cloze.api.people.delete` | `destructive` | Deletes a person. |
| `people.find` | `cloze.api.people.find` | `read` | Searches people by text, stage, segment, step or assignee, with sorting and pages. countonly returns just the number. |
| `people.get` | `cloze.api.people.get` | `read` | Returns person based on a unique identifier (for example, email address, syncKey, or portableId). |
| `people.getMany` | `cloze.api.people.getMany` | `read` | Returns several people by email, domain, syncKey or portableId. |
| `people.listChanges` | `cloze.api.people.listChanges` | `read` | Returns every person once, then only the ones that changed. Pass cursor back to continue. |
| `people.listTimeline` | `cloze.api.people.listTimeline` | `read` | Returns the keys of the messages on the timeline of a person. Read them with messages.getMany. |
| `people.share` | `cloze.api.people.share` | `destructive` | Shares a person with the team or a team member, or moves it in the team hierarchy. account set to team submits it to the team, and an email address puts it in the account of that team member. People there can then see it. |
| `people.startCampaign` | `cloze.api.people.startCampaign` | `destructive` | Starts a Cloze campaign for a person, which can email them. |
| `people.submitForm` | `cloze.api.people.submitForm` | `write` | Adds a person from a web form to your own Cloze, with a note on their timeline. It adds to a person who is already there. Use people.submitFormToAccounts to send it to other accounts. |
| `people.submitFormToAccounts` | `cloze.api.people.submitFormToAccounts` | `destructive` | Submits a web form to the accounts in account or routes, such as a lead management account. The people who use those accounts can then see the person. |
| `people.update` | `cloze.api.people.update` | `write` | Updates a person found by email, phone, syncKey or another identifier. Only the fields you send change. A new stage or next step can start a Cloze campaign that emails the person. |
| `projects.create` | `cloze.api.projects.create` | `write` | Creates a project or deal, or adds to one with the same identifier. A new stage or next step can start a Cloze campaign that emails its people. |
| `projects.delete` | `cloze.api.projects.delete` | `destructive` | Deletes a project or deal. |
| `projects.find` | `cloze.api.projects.find` | `read` | Searches projects by text, stage, segment, step or assignee, with sorting and pages. countonly returns just the number. |
| `projects.findSimilar` | `cloze.api.projects.findSimilar` | `read` | Given a project, find ones that are similar. |
| `projects.get` | `cloze.api.projects.get` | `read` | Returns project based on a unique identifier, for example, twitter, email address or direct identifier. |
| `projects.getHistogram` | `cloze.api.projects.getHistogram` | `read` | Generate a histogram of number of projects in different buckets of the value or other custom fields. The returned histogram buckets are sparse (no bucket with 0 projects is returned). |
| `projects.getMany` | `cloze.api.projects.getMany` | `read` | Returns several projects by app link, syncKey or portableId. |
| `projects.listChanges` | `cloze.api.projects.listChanges` | `read` | Returns every project once, then only the ones that changed. Pass cursor back to continue. |
| `projects.listTimeline` | `cloze.api.projects.listTimeline` | `read` | Returns the keys of the messages on the timeline of a project. Read them with messages.getMany. |
| `projects.share` | `cloze.api.projects.share` | `destructive` | Shares a project with the team or a team member, or moves it in the team hierarchy. account set to team submits it to the team, and an email address puts it in the account of that team member. People there can then see it. projectTeam adds collaborators. |
| `projects.startCampaign` | `cloze.api.projects.startCampaign` | `destructive` | Starts a Cloze campaign for a project, which can email them. |
| `projects.update` | `cloze.api.projects.update` | `write` | Updates a project or deal. Only the fields you send change. A new stage or next step can start a Cloze campaign that emails its people. |
| `team.listMembers` | `cloze.api.team.listMembers` | `read` | Returns a list of the members of the user's current team. Requires View User and Edit Team permissions. |
| `team.listNodes` | `cloze.api.team.listNodes` | `read` | Returns a list of the currently defined subteam nodes within the team Requires View User and Edit Team permissions. |
| `team.listRoles` | `cloze.api.team.listRoles` | `read` | Returns a list of the defined roles in a team Requires View User and Edit Team permissions. |
| `team.updateMember` | `cloze.api.team.updateMember` | `destructive` | Changes the role, place in the team or profile fields of a team member, which changes what they can see. |
| `timeline.addContent` | `cloze.api.timeline.addContent` | `write` | Adds a note, event or outside to-do to the timeline. |
| `timeline.createTodo` | `cloze.api.timeline.createTodo` | `write` | Creates a to-do, for yourself or for the team member in assignee. Send the same uniqueid again to update it. |
| `timeline.logCommunication` | `cloze.api.timeline.logCommunication` | `write` | Adds a call, text, meeting, email or direct message that already took place to the timeline. Nothing is sent. |
| `webhookSubscriptions.create` | `cloze.api.webhookSubscriptions.create` | `destructive` | Sends changes to people, companies, projects or messages to a URL. Cloze does not sign them. |
| `webhookSubscriptions.delete` | `cloze.api.webhookSubscriptions.delete` | `destructive` | Stops a webhook. |
| `webhookSubscriptions.list` | `cloze.api.webhookSubscriptions.list` | `read` | This method lets you list your subscriptions. |

## Auth

In Cloze, choose More, then Settings. Open API Access under Accounts and Services and copy your API key.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/cloze

## License

Apache-2.0
