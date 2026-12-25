# @corsair-dev/contentsnare

Collect documents and answers from clients with Content Snare: requests, fields, reviews, comments and templates.

## Install

```bash
pnpm add @corsair-dev/contentsnare
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.get` | `contentsnare.api.account.get` | `read` | Read which team member this connection acts as, with the scopes and expiry of its access. |
| `activities.list` | `contentsnare.api.activities.list` | `read` | List what happened in the requests of the company, newest first. next_cursor gives the next page. |
| `boardColumns.list` | `contentsnare.api.boardColumns.list` | `read` | List the columns of the board. |
| `clientCompanies.list` | `contentsnare.api.clientCompanies.list` | `read` | List the companies of the clients. |
| `clients.changeEmail` | `contentsnare.api.clients.changeEmail` | `destructive` | Change the email address of a client. They sign in with it, and requests go to it. |
| `clients.create` | `contentsnare.api.clients.create` | `write` | Add a client. Send full_name, or first_name and last_name. |
| `clients.delete` | `contentsnare.api.clients.delete` | `destructive` | Delete a client. |
| `clients.get` | `contentsnare.api.clients.get` | `read` | Read one client. |
| `clients.list` | `contentsnare.api.clients.list` | `read` | List the clients of the company. |
| `clients.setCompanies` | `contentsnare.api.clients.setCompanies` | `destructive` | Replace the companies a client belongs to with this list. With remove on every item, only those are taken off and the others stay. |
| `clients.update` | `contentsnare.api.clients.update` | `write` | Change the name, phone or language of a client. What you leave out stays. |
| `comments.addNote` | `contentsnare.api.comments.addNote` | `write` | Write a note for the team on a field. The client does not see it. It also marks the earlier comments of the field as read. |
| `comments.list` | `contentsnare.api.comments.list` | `read` | List the comments of a request, newest first: from clients, internal notes and requests to redo. |
| `comments.listUnread` | `contentsnare.api.comments.listUnread` | `read` | List the comments this team member has not read, for the last 3 days or up to 90. |
| `comments.markAllRead` | `contentsnare.api.comments.markAllRead` | `destructive` | Mark every comment of the company as read for this team member. The API cannot mark them as unread again. |
| `comments.markRead` | `contentsnare.api.comments.markRead` | `write` | Mark comments as read for this team member. |
| `comments.reply` | `contentsnare.api.comments.reply` | `destructive` | Write a comment to the client on a field. Content Snare notifies them. It also marks the earlier comments of the field as read. |
| `communicationSchedules.list` | `contentsnare.api.communicationSchedules.list` | `read` | List the schedules that email reminders to clients. |
| `folders.list` | `contentsnare.api.folders.list` | `read` | List the folders for requests. |
| `pageTemplateColumns.changeOptions` | `contentsnare.api.pageTemplateColumns.changeOptions` | `destructive` | Add, rename, move or remove choices of a table column of a page template. Content Snare refuses to rename or remove one that answers use. |
| `pageTemplateColumns.create` | `contentsnare.api.pageTemplateColumns.create` | `write` | Add a column to a table field of a page template. Requests made before keep their fields. |
| `pageTemplateColumns.delete` | `contentsnare.api.pageTemplateColumns.delete` | `destructive` | Delete a column of a table field of a page template. If it holds values, Content Snare refuses unless force is true, and then deletes them too. |
| `pageTemplateColumns.update` | `contentsnare.api.pageTemplateColumns.update` | `write` | Change a column of a table field of a page template. Requests made before keep their fields. |
| `pageTemplateFields.changeOptions` | `contentsnare.api.pageTemplateFields.changeOptions` | `destructive` | Add, rename, move or remove choices of a field of a page template. Content Snare refuses to rename or remove one that answers or conditions use. |
| `pageTemplateFields.create` | `contentsnare.api.pageTemplateFields.create` | `write` | Add a field to the end of a section of a page template. Requests made before keep their fields. |
| `pageTemplateFields.delete` | `contentsnare.api.pageTemplateFields.delete` | `destructive` | Delete a field of a page template. If it holds answers, Content Snare refuses unless force is true, and then deletes them too. |
| `pageTemplateFields.setAccess` | `contentsnare.api.pageTemplateFields.setAccess` | `destructive` | Decide whether the client sees a field of a page template, and whether its answers are restricted in the team. internal false shows it to the client. |
| `pageTemplateFields.setAnswers` | `contentsnare.api.pageTemplateFields.setAnswers` | `destructive` | Replace every answer of a field in a page template with this list. Answers you leave out are deleted with their comments. An empty list clears the field. |
| `pageTemplateFields.update` | `contentsnare.api.pageTemplateFields.update` | `write` | Change a field of a page template. What you leave out stays. Requests made before keep their fields. |
| `pageTemplates.get` | `contentsnare.api.pageTemplates.get` | `read` | Read one page template with its fields. |
| `pageTemplates.list` | `contentsnare.api.pageTemplates.list` | `read` | List the page templates, oldest first. |
| `requestColumns.changeOptions` | `contentsnare.api.requestColumns.changeOptions` | `destructive` | Add, rename, move or remove choices of a table column of a request. Content Snare refuses to rename or remove one that answers use. |
| `requestColumns.create` | `contentsnare.api.requestColumns.create` | `write` | Add a column to a table field of a request. The client sees it if the request is published. |
| `requestColumns.delete` | `contentsnare.api.requestColumns.delete` | `destructive` | Delete a column of a table field of a request. If it holds values, Content Snare refuses unless force is true, and then deletes them too. |
| `requestColumns.update` | `contentsnare.api.requestColumns.update` | `write` | Change a column of a table field of a request. The client sees it if the request is published. |
| `requestFields.changeOptions` | `contentsnare.api.requestFields.changeOptions` | `destructive` | Add, rename, move or remove choices of a field of a request. Content Snare refuses to rename or remove one that answers or conditions use. |
| `requestFields.create` | `contentsnare.api.requestFields.create` | `write` | Add a field to the end of a section of a request. The client sees it if the request is published. |
| `requestFields.delete` | `contentsnare.api.requestFields.delete` | `destructive` | Delete a field of a request. If it holds answers, Content Snare refuses unless force is true, and then deletes them too. |
| `requestFields.setAccess` | `contentsnare.api.requestFields.setAccess` | `destructive` | Decide whether the client sees a field of a request, and whether its answers are restricted in the team. internal false shows it to the client. |
| `requestFields.setAnswers` | `contentsnare.api.requestFields.setAnswers` | `destructive` | Replace every answer of a field in a request with this list. Answers you leave out are deleted with their comments. An empty list clears the field. |
| `requestFields.update` | `contentsnare.api.requestFields.update` | `write` | Change a field of a request. What you leave out stays. The client sees it if the request is published. |
| `requests.addPage` | `contentsnare.api.requests.addPage` | `write` | Add a page to a request, empty or from a page template. The client sees it if the request is published. |
| `requests.addSection` | `contentsnare.api.requests.addSection` | `write` | Add a section to a page of a request, empty or from a section template. The client sees it if the request is published. |
| `requests.archive` | `contentsnare.api.requests.archive` | `destructive` | Archive a request. The link of the client stops working, and only the status can be changed after that. requests.unpublish brings it back as a draft. |
| `requests.complete` | `contentsnare.api.requests.complete` | `destructive` | Mark a request as completed. The link of the client stops working, and integrations of the company can run on it. |
| `requests.create` | `contentsnare.api.requests.create` | `write` | Create a draft request from a template or from your own pages. The client sees nothing until requests.publish. It is built in the background: read it with requests.get. |
| `requests.delete` | `contentsnare.api.requests.delete` | `destructive` | Delete a request with its answers and files. |
| `requests.duplicate` | `contentsnare.api.requests.duplicate` | `write` | Copy a request into a new draft with its pages, fields and clients. Nothing is sent. Signatures and answers of restricted fields are not copied. |
| `requests.get` | `contentsnare.api.requests.get` | `read` | Read one request with its clients and pages. While build_status is building, read it again after about 10 seconds. |
| `requests.getPage` | `contentsnare.api.requests.getPage` | `read` | Read one page of a request with its sections, fields and answers. The address of an uploaded file can keep working for anyone who has it, so do not pass it on. |
| `requests.list` | `contentsnare.api.requests.list` | `read` | List requests, the forms that collect answers and files from clients. |
| `requests.publish` | `contentsnare.api.requests.publish` | `destructive` | Publish a request. Its clients get access, and an email if it has a reminder schedule. It counts towards the limit of the plan. |
| `requests.runIntegrations` | `contentsnare.api.requests.runIntegrations` | `destructive` | Run the integrations of a request now, such as sending its files to a drive. It can create clients and files in other apps. |
| `requests.setClients` | `contentsnare.api.requests.setClients` | `destructive` | Replace the clients of a request. Clients you leave out lose access. New ones can see its answers. |
| `requests.setLinkAccess` | `contentsnare.api.requests.setLinkAccess` | `destructive` | Decide whether anyone with the link can open a request without signing in, and whether it asks for a PIN. Without a PIN or a sign-in, whoever has the link can read and answer everything as the client. |
| `requests.setOwner` | `contentsnare.api.requests.setOwner` | `destructive` | Make another team member the owner of a request. They get its notifications, and the reminder emails to the client come from them. |
| `requests.setSchedule` | `contentsnare.api.requests.setSchedule` | `destructive` | Change the due date of a request, whether the client loses access after it, and which reminder schedule emails the client. null as communication_template_id stops the reminders. |
| `requests.unpublish` | `contentsnare.api.requests.unpublish` | `destructive` | Set a request back to draft. The client may lose access until you publish it again. |
| `requests.update` | `contentsnare.api.requests.update` | `write` | Change the name, folder, board column or instructions of a request. A published request shows the client the new name and instructions. |
| `requestTemplateColumns.changeOptions` | `contentsnare.api.requestTemplateColumns.changeOptions` | `destructive` | Add, rename, move or remove choices of a table column of a request template. Content Snare refuses to rename or remove one that answers use. |
| `requestTemplateColumns.create` | `contentsnare.api.requestTemplateColumns.create` | `write` | Add a column to a table field of a request template. Requests made before keep their fields. |
| `requestTemplateColumns.delete` | `contentsnare.api.requestTemplateColumns.delete` | `destructive` | Delete a column of a table field of a request template. If it holds values, Content Snare refuses unless force is true, and then deletes them too. |
| `requestTemplateColumns.update` | `contentsnare.api.requestTemplateColumns.update` | `write` | Change a column of a table field of a request template. Requests made before keep their fields. |
| `requestTemplateFields.changeOptions` | `contentsnare.api.requestTemplateFields.changeOptions` | `destructive` | Add, rename, move or remove choices of a field of a request template. Content Snare refuses to rename or remove one that answers or conditions use. |
| `requestTemplateFields.create` | `contentsnare.api.requestTemplateFields.create` | `write` | Add a field to the end of a section of a request template. Requests made before keep their fields. |
| `requestTemplateFields.delete` | `contentsnare.api.requestTemplateFields.delete` | `destructive` | Delete a field of a request template. If it holds answers, Content Snare refuses unless force is true, and then deletes them too. |
| `requestTemplateFields.setAccess` | `contentsnare.api.requestTemplateFields.setAccess` | `destructive` | Decide whether the client sees a field of a request template, and whether its answers are restricted in the team. internal false shows it to the client. |
| `requestTemplateFields.setAnswers` | `contentsnare.api.requestTemplateFields.setAnswers` | `destructive` | Replace every answer of a field in a request template with this list. Answers you leave out are deleted with their comments. An empty list clears the field. |
| `requestTemplateFields.update` | `contentsnare.api.requestTemplateFields.update` | `write` | Change a field of a request template. What you leave out stays. Requests made before keep their fields. |
| `requestTemplates.create` | `contentsnare.api.requestTemplates.create` | `write` | Make a template from a request that is built. |
| `requestTemplates.get` | `contentsnare.api.requestTemplates.get` | `read` | Read one request template with its fields. |
| `requestTemplates.list` | `contentsnare.api.requestTemplates.list` | `read` | List the request templates, oldest first. |
| `requestTemplates.share` | `contentsnare.api.requestTemplates.share` | `destructive` | Make a public link to a request template. Anyone with the link can see it. |
| `review.approvePage` | `contentsnare.api.review.approvePage` | `destructive` | Approve every submitted answer in a page. The client can see the result, and integrations of the company can run on it. |
| `review.approveRequest` | `contentsnare.api.review.approveRequest` | `destructive` | Approve every submitted answer in a request. The client can see the result, and integrations of the company can run on it. |
| `review.approveSection` | `contentsnare.api.review.approveSection` | `destructive` | Approve every submitted answer in a section. The client can see the result, and integrations of the company can run on it. |
| `review.setFieldStatus` | `contentsnare.api.review.setFieldStatus` | `destructive` | Approve the answer to a field, or send it back. redo asks the client to do it again and shows them the comment. Approving or redo can notify the client. Going back from done to redo or todo can unlock the request and make signatures invalid, also those in other fields. |
| `review.submitPage` | `contentsnare.api.review.submitPage` | `destructive` | Hand in the answers of a page for review, as the client would. The client can see the result, and integrations of the company can run on it. |
| `review.submitRequest` | `contentsnare.api.review.submitRequest` | `destructive` | Hand in the answers of a request for review, as the client would. The client can see the result, and integrations of the company can run on it. |
| `review.submitSection` | `contentsnare.api.review.submitSection` | `destructive` | Hand in the answers of a section for review, as the client would. The client can see the result, and integrations of the company can run on it. |
| `sectionTemplateColumns.changeOptions` | `contentsnare.api.sectionTemplateColumns.changeOptions` | `destructive` | Add, rename, move or remove choices of a table column of a section template. Content Snare refuses to rename or remove one that answers use. |
| `sectionTemplateColumns.create` | `contentsnare.api.sectionTemplateColumns.create` | `write` | Add a column to a table field of a section template. Requests made before keep their fields. |
| `sectionTemplateColumns.delete` | `contentsnare.api.sectionTemplateColumns.delete` | `destructive` | Delete a column of a table field of a section template. If it holds values, Content Snare refuses unless force is true, and then deletes them too. |
| `sectionTemplateColumns.update` | `contentsnare.api.sectionTemplateColumns.update` | `write` | Change a column of a table field of a section template. Requests made before keep their fields. |
| `sectionTemplateFields.changeOptions` | `contentsnare.api.sectionTemplateFields.changeOptions` | `destructive` | Add, rename, move or remove choices of a field of a section template. Content Snare refuses to rename or remove one that answers or conditions use. |
| `sectionTemplateFields.create` | `contentsnare.api.sectionTemplateFields.create` | `write` | Add a field to the end of a section of a section template. Requests made before keep their fields. |
| `sectionTemplateFields.delete` | `contentsnare.api.sectionTemplateFields.delete` | `destructive` | Delete a field of a section template. If it holds answers, Content Snare refuses unless force is true, and then deletes them too. |
| `sectionTemplateFields.setAccess` | `contentsnare.api.sectionTemplateFields.setAccess` | `destructive` | Decide whether the client sees a field of a section template, and whether its answers are restricted in the team. internal false shows it to the client. |
| `sectionTemplateFields.setAnswers` | `contentsnare.api.sectionTemplateFields.setAnswers` | `destructive` | Replace every answer of a field in a section template with this list. Answers you leave out are deleted with their comments. An empty list clears the field. |
| `sectionTemplateFields.update` | `contentsnare.api.sectionTemplateFields.update` | `write` | Change a field of a section template. What you leave out stays. Requests made before keep their fields. |
| `sectionTemplates.get` | `contentsnare.api.sectionTemplates.get` | `read` | Read one section template with its fields. |
| `sectionTemplates.list` | `contentsnare.api.sectionTemplates.list` | `read` | List the section templates, oldest first. |
| `teamMembers.delete` | `contentsnare.api.teamMembers.delete` | `destructive` | Take someone out of the team. |
| `teamMembers.get` | `contentsnare.api.teamMembers.get` | `read` | Read one team member. |
| `teamMembers.invite` | `contentsnare.api.teamMembers.invite` | `destructive` | Invite someone to the team by email and give them a role. It can use a paid seat. |
| `teamMembers.list` | `contentsnare.api.teamMembers.list` | `read` | List the team members with their roles. |
| `teamMembers.update` | `contentsnare.api.teamMembers.update` | `destructive` | Change the role of a team member, or turn their access on or off. |
| `webhooks.create` | `contentsnare.api.webhooks.create` | `destructive` | Send events of the company to an address of yours. Names and answers go to it from then on. Content Snare does not sign them. |
| `webhooks.delete` | `contentsnare.api.webhooks.delete` | `destructive` | Delete a webhook. |
| `webhooks.get` | `contentsnare.api.webhooks.get` | `read` | Read one webhook. Only the host of its address shows, because the rest can hold a key. |
| `webhooks.getExamples` | `contentsnare.api.webhooks.getExamples` | `read` | Read example payloads of an event. Nothing is sent. They can hold real data of the company. Of a webhook address only the host shows. |
| `webhooks.list` | `contentsnare.api.webhooks.list` | `read` | List the webhooks of the company. Only the host of each address shows, because the rest can hold a key. |
| `webhooks.update` | `contentsnare.api.webhooks.update` | `destructive` | Change the address or events of a webhook, or turn it on or off. A new address never gets restricted answers: include_confidential_content false turns them off for this webhook. |

## Auth

Auth: API key, OAuth 2.0, Managed OAuth (default OAuth 2.0). Set `authType` on the plugin factory to pick one.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/contentsnare

## License

Apache-2.0
