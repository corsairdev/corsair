# @corsair-dev/safetyculture

Run inspections, actions, issues, assets and training in Mitti, formerly SafetyCulture.

## Install

```bash
pnpm add @corsair-dev/safetyculture
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `actions.create` | `safetyculture.api.actions.create` | `write` | Create an action without telling the assignees. With a due date, Mitti still reminds them of it. actions.createAndNotify tells them at once. |
| `actions.createAndNotify` | `safetyculture.api.actions.createAndNotify` | `destructive` | Create an action and notify the people it is assigned to. |
| `actions.createLink` | `safetyculture.api.actions.createLink` | `destructive` | Make a link that lets people without an account open an action with its photos and files. Anyone who has it can use it, until actions.deleteLink. |
| `actions.deleteLink` | `safetyculture.api.actions.deleteLink` | `destructive` | Delete the link to an action. It stops working. |
| `actions.deleteMany` | `safetyculture.api.actions.deleteMany` | `destructive` | Delete up to 100 actions. |
| `actions.get` | `safetyculture.api.actions.get` | `read` | Read one action. |
| `actions.list` | `safetyculture.api.actions.list` | `read` | List actions, the tasks people get. Filters narrow the list together. |
| `actions.listLabels` | `safetyculture.api.actions.listLabels` | `read` | List the labels for actions. |
| `actions.listTypes` | `safetyculture.api.actions.listTypes` | `read` | List the types of actions with their statuses and fields. |
| `actions.setAsset` | `safetyculture.api.actions.setAsset` | `write` | Link an action to another asset. |
| `actions.setAssignees` | `safetyculture.api.actions.setAssignees` | `destructive` | Replace the people an action is assigned to. Anyone you leave out is taken off it, and an empty list takes everyone off. Mitti can notify the people on it, as each one has set. |
| `actions.setDescription` | `safetyculture.api.actions.setDescription` | `write` | Replace the description of an action. An empty text clears it. |
| `actions.setDueDate` | `safetyculture.api.actions.setDueDate` | `write` | Change when an action is due, or remove its due date with null. |
| `actions.setLabels` | `safetyculture.api.actions.setLabels` | `write` | Replace the labels of an action. An empty list removes all of them. |
| `actions.setPriority` | `safetyculture.api.actions.setPriority` | `write` | Change the priority of an action. Actions you read show the IDs of priorities. |
| `actions.setSite` | `safetyculture.api.actions.setSite` | `write` | Move an action to another site. |
| `actions.setStatus` | `safetyculture.api.actions.setStatus` | `destructive` | Change the status of an action. Mitti can notify the people on it, as each one has set. |
| `actions.setTitle` | `safetyculture.api.actions.setTitle` | `write` | Change the title of an action. |
| `assets.archive` | `safetyculture.api.assets.archive` | `write` | Move an asset to the archive. assets.restore brings it back. |
| `assets.create` | `safetyculture.api.assets.create` | `write` | Create an asset. Its code is unique. |
| `assets.delete` | `safetyculture.api.assets.delete` | `destructive` | Delete an asset for good. assets.archive only hides it. |
| `assets.detach` | `safetyculture.api.assets.detach` | `destructive` | Take an asset, with everything under it, out from below its parent. |
| `assets.get` | `safetyculture.api.assets.get` | `read` | Read one asset. |
| `assets.getByCode` | `safetyculture.api.assets.getByCode` | `read` | Read an asset by its own code, such as the one on its label. |
| `assets.list` | `safetyculture.api.assets.list` | `read` | List assets such as machines and vehicles. |
| `assets.listFields` | `safetyculture.api.assets.listFields` | `read` | List the fields assets can have. |
| `assets.listTypes` | `safetyculture.api.assets.listTypes` | `read` | List the types of assets. |
| `assets.move` | `safetyculture.api.assets.move` | `destructive` | Put an asset, with everything under it, below another asset. |
| `assets.restore` | `safetyculture.api.assets.restore` | `write` | Bring an asset back from the archive. |
| `assets.setFields` | `safetyculture.api.assets.setFields` | `write` | Change field values of an asset. Fields you leave out stay. |
| `companies.get` | `safetyculture.api.companies.get` | `read` | Read one contractor company. |
| `companies.list` | `safetyculture.api.companies.list` | `read` | List the contractor companies with their compliance. |
| `documents.search` | `safetyculture.api.documents.search` | `read` | Find files and folders in Documents by name. |
| `groups.addUser` | `safetyculture.api.groups.addUser` | `destructive` | Add a user to a group. They get the access of the group. |
| `groups.create` | `safetyculture.api.groups.create` | `write` | Create a group. |
| `groups.list` | `safetyculture.api.groups.list` | `read` | List the groups of users. |
| `groups.listUsers` | `safetyculture.api.groups.listUsers` | `read` | List the users of a group. |
| `groups.removeUser` | `safetyculture.api.groups.removeUser` | `destructive` | Remove a user from a group. They lose the access it gave them. This looks the group up first and refuses the ID of the organization, because Mitti would take the person out of the organization. |
| `headsUps.list` | `safetyculture.api.headsUps.list` | `read` | List the Heads Ups, the messages to the team. |
| `headsUps.listUsers` | `safetyculture.api.headsUps.listUsers` | `read` | List who read a Heads Up and who confirmed it. |
| `inspections.archive` | `safetyculture.api.inspections.archive` | `write` | Move an inspection to the archive. inspections.restore brings it back. |
| `inspections.clone` | `safetyculture.api.inspections.clone` | `write` | Copy an inspection with its answers, photos and site. The copy is incomplete, the connected user becomes its inspector, and its access starts from the template. Approvals start over. Actions and the schedule are not copied. |
| `inspections.complete` | `safetyculture.api.inspections.complete` | `destructive` | Mark an inspection as complete. Every required question has to have an answer first: look with inspections.getAnswers. Notifications and automations that wait for it start. When the template has an approval page, this asks for the approval and the status becomes Awaiting approval. An inspection can only be reopened in the Mitti web app, and not after its approval. |
| `inspections.delete` | `safetyculture.api.inspections.delete` | `destructive` | Delete an inspection. inspections.archive only hides it. |
| `inspections.deleteReportLink` | `safetyculture.api.inspections.deleteReportLink` | `destructive` | Delete the public report link of an inspection. It stops working. |
| `inspections.export` | `safetyculture.api.inspections.export` | `read` | Make a PDF or Word report of an inspection. The reply has its status and, when it is ready, an address to download it. Mitti holds the request for up to 60 seconds. When it ends before the report is ready, call it again with the same values: Mitti goes on with the same report. Keep the address private, because Mitti does not say who can open it. |
| `inspections.getAccess` | `safetyculture.api.inspections.getAccess` | `read` | Read who can open an inspection. |
| `inspections.getAnswers` | `safetyculture.api.inspections.getAnswers` | `read` | Read the answers of an inspection, one item for each question. For a choice it gives the ID of the option. An empty list means that Mitti sent nothing: nobody has answered yet, or this is another inspection than you think. |
| `inspections.getAppLink` | `safetyculture.api.inspections.getAppLink` | `read` | Get the link that opens an inspection in the Mitti app. It needs a login. |
| `inspections.getDetails` | `safetyculture.api.inspections.getDetails` | `read` | Read an inspection with its questions, answers and score. |
| `inspections.getLegacy` | `safetyculture.api.inspections.getLegacy` | `read` | Read an inspection in the older format, with the item IDs that inspections.setAnswers takes. Mitti will remove this route some day, without a date so far. |
| `inspections.removeAccess` | `safetyculture.api.inspections.removeAccess` | `destructive` | Take away the direct access of a person to an inspection. Someone who also has access through a group or a site keeps it: check with inspections.getAccess. If they own the inspection, name a new owner. |
| `inspections.restore` | `safetyculture.api.inspections.restore` | `write` | Bring an inspection back from the archive. |
| `inspections.revealReportLink` | `safetyculture.api.inspections.revealReportLink` | `destructive` | Get the public web report link of an inspection. If there is none, this makes one. Anyone who has it can read the report, and it works until it is deleted. |
| `inspections.search` | `safetyculture.api.inspections.search` | `read` | Find inspections that changed in a period. The reply has IDs, starting with audit_. To read on, search in the order asc and set modified_after to the last modified_at. |
| `inspections.setAccess` | `safetyculture.api.inspections.setAccess` | `destructive` | Replace who can open an inspection. Everyone you leave out loses access. Read inspections.getAccess first and send back what should stay, with cross_org and organisation_id for access of another organization: once that is gone, only the Mitti web app can give it again. Mitti calls this route a beta. |
| `inspections.setAnswers` | `safetyculture.api.inspections.setAnswers` | `destructive` | Change answers of an inspection. Answers you leave out stay. An answer and its note are saved together, so this reads the inspection first and sends a saved note along when you send only the answer. A note that someone else changes at that same moment is put back, so let one person or tool answer at a time. A completed inspection changes too. The connected user becomes its author. Send archived as it is now: Mitti brings an archived inspection back when that is left out. |
| `inspections.setOwner` | `safetyculture.api.inspections.setOwner` | `destructive` | Give an inspection another owner. |
| `inspections.setSite` | `safetyculture.api.inspections.setSite` | `write` | Set the site of an inspection. If its title is built from the site, the title changes too. |
| `inspections.share` | `safetyculture.api.inspections.share` | `destructive` | Give people or groups access to an inspection. For someone who has access already nothing changes: inspections.setAccess replaces it. |
| `inspections.start` | `safetyculture.api.inspections.start` | `write` | Start an inspection from a template, with answers if you send them. Its access rules are the ones of the template. |
| `investigations.create` | `safetyculture.api.investigations.create` | `write` | Start an investigation, from issues if you name them. |
| `investigations.delete` | `safetyculture.api.investigations.delete` | `destructive` | Delete an investigation. |
| `investigations.get` | `safetyculture.api.investigations.get` | `read` | Read one investigation. |
| `investigations.list` | `safetyculture.api.investigations.list` | `read` | List the investigations. |
| `investigations.listActions` | `safetyculture.api.investigations.listActions` | `read` | List the actions of an investigation. |
| `investigations.listCategories` | `safetyculture.api.investigations.listCategories` | `read` | List the categories of investigations. |
| `investigations.listIssues` | `safetyculture.api.investigations.listIssues` | `read` | List the issues of an investigation. |
| `issues.addAssignee` | `safetyculture.api.issues.addAssignee` | `destructive` | Assign an issue to a person or group. Mitti can notify the people on it, as each one has set. |
| `issues.create` | `safetyculture.api.issues.create` | `destructive` | Report an issue. Its category decides who can see it and who is notified. Send ai_marking when an AI wrote the text. |
| `issues.createReportLink` | `safetyculture.api.issues.createReportLink` | `destructive` | Make a public link to the report of an issue. Anyone who has it can read the report. |
| `issues.deleteMany` | `safetyculture.api.issues.deleteMany` | `destructive` | Delete up to 100 issues. |
| `issues.get` | `safetyculture.api.issues.get` | `read` | Read one issue. |
| `issues.getAnswers` | `safetyculture.api.issues.getAnswers` | `read` | Read the questions of an issue and what the reporter answered. |
| `issues.list` | `safetyculture.api.issues.list` | `read` | List issues, the things people report. Filters narrow the list together. |
| `issues.listCategories` | `safetyculture.api.issues.listCategories` | `read` | List the categories of issues with their questions. |
| `issues.removeAssignee` | `safetyculture.api.issues.removeAssignee` | `destructive` | Take a person or group off an issue. |
| `issues.setCategory` | `safetyculture.api.issues.setCategory` | `destructive` | Move an issue to another category. Other people can see it then, and others can be notified. |
| `issues.setDescription` | `safetyculture.api.issues.setDescription` | `write` | Replace the description of an issue. An empty text clears it. |
| `issues.setDueDate` | `safetyculture.api.issues.setDueDate` | `write` | Change when an issue is due, or remove its due date with null. |
| `issues.setPriority` | `safetyculture.api.issues.setPriority` | `write` | Change the priority of an issue. Issues you read show the IDs of priorities. |
| `issues.setSite` | `safetyculture.api.issues.setSite` | `write` | Move an issue to another site. |
| `issues.setStatus` | `safetyculture.api.issues.setStatus` | `destructive` | Open or resolve an issue. Mitti can notify the people on it, as each one has set. |
| `issues.setTitle` | `safetyculture.api.issues.setTitle` | `write` | Change the title of an issue. |
| `maintenance.list` | `safetyculture.api.maintenance.list` | `read` | List which assets need service, and when. |
| `maintenance.listHistory` | `safetyculture.api.maintenance.listHistory` | `read` | List the past service of an asset. |
| `maintenance.listPrograms` | `safetyculture.api.maintenance.listPrograms` | `read` | List the maintenance programs. |
| `media.getDownload` | `safetyculture.api.media.getDownload` | `read` | Get a short-lived address to download a photo or file. id and token come from inspections.getDetails, inspections.getAnswers, an action, an issue or a timeline. The ones of inspections.getLegacy do not work here. |
| `permissionSets.assign` | `safetyculture.api.permissionSets.assign` | `destructive` | Give users a permission set. It decides what they may see and change. |
| `permissionSets.list` | `safetyculture.api.permissionSets.list` | `read` | List the permission sets, the roles of users. |
| `responseSets.addResponse` | `safetyculture.api.responseSets.addResponse` | `write` | Add an answer to a shared list. Every template that uses the list shows it. |
| `responseSets.deleteResponse` | `safetyculture.api.responseSets.deleteResponse` | `destructive` | Remove an answer from a shared list. Templates that use the list no longer offer it. |
| `responseSets.get` | `safetyculture.api.responseSets.get` | `read` | Read one shared answer list. |
| `responseSets.list` | `safetyculture.api.responseSets.list` | `read` | List the shared answer lists that templates use. |
| `schedules.create` | `safetyculture.api.schedules.create` | `destructive` | Plan inspections for people, again and again. Mitti reminds the people it is assigned to. Without an end in the rule (UNTIL or COUNT) it never stops. Late work is not allowed unless you send late_submission_rule. |
| `schedules.delete` | `safetyculture.api.schedules.delete` | `destructive` | Delete a schedule for good. |
| `schedules.end` | `safetyculture.api.schedules.end` | `destructive` | End a schedule for good. It cannot start again. |
| `schedules.get` | `safetyculture.api.schedules.get` | `read` | Read one inspection schedule. |
| `schedules.listOccurrences` | `safetyculture.api.schedules.listOccurrences` | `read` | List the inspections that are planned, done or missed. |
| `schedules.pause` | `safetyculture.api.schedules.pause` | `destructive` | Pause a schedule for every site and asset it covers. It makes no new inspections. The ones that exist stay. |
| `schedules.resume` | `safetyculture.api.schedules.resume` | `destructive` | Let a paused schedule make inspections again. The whole schedule starts, also for sites and assets that someone paused on their own. |
| `schedules.setAssignees` | `safetyculture.api.schedules.setAssignees` | `destructive` | Replace who a schedule is assigned to. Its rule for the members of its sites is replaced too: site_members and site_members_in_group bring that back, and need a schedule that is made for sites or assets. |
| `schedules.setRecurrence` | `safetyculture.api.schedules.setRecurrence` | `destructive` | Replace when a schedule repeats. Every part of the old rule is gone. Without late_submission_rule, late work is no longer allowed. |
| `sites.addUsers` | `safetyculture.api.sites.addUsers` | `destructive` | Make users members of sites. They get the access that members of each site have. |
| `sites.create` | `safetyculture.api.sites.create` | `write` | Create a site or an area. Its kind, meta_label, cannot change later. |
| `sites.delete` | `safetyculture.api.sites.delete` | `destructive` | Delete sites or areas with everything below them, for good. |
| `sites.get` | `safetyculture.api.sites.get` | `read` | Read one site or area. |
| `sites.list` | `safetyculture.api.sites.list` | `read` | List sites and the areas above them. |
| `sites.listUsers` | `safetyculture.api.sites.listUsers` | `read` | List the members of a site. |
| `sites.move` | `safetyculture.api.sites.move` | `destructive` | Move sites or areas, with everything in them, below another area. The new parent has to be on the same level as the old one. Who can see them can change. |
| `sites.removeUsers` | `safetyculture.api.sites.removeUsers` | `destructive` | Remove members from a site. |
| `sites.rename` | `safetyculture.api.sites.rename` | `write` | Rename a site or an area. |
| `sites.search` | `safetyculture.api.sites.search` | `read` | Find sites and areas by name. |
| `templates.archive` | `safetyculture.api.templates.archive` | `write` | Move a template to the archive. Mitti does not say what happens to schedules that use it: look at them first. |
| `templates.delete` | `safetyculture.api.templates.delete` | `destructive` | Delete a template. templates.archive only hides it. Mitti does not say what happens to schedules that use it: look at them first. |
| `templates.get` | `safetyculture.api.templates.get` | `read` | Read a template with its questions. |
| `templates.restore` | `safetyculture.api.templates.restore` | `write` | Bring a template back from the archive. |
| `templates.search` | `safetyculture.api.templates.search` | `read` | Find templates that changed in a period. |
| `timeline.addComment` | `safetyculture.api.timeline.addComment` | `destructive` | Comment on an action or issue. Mitti can notify the people on it, as each one has set. |
| `timeline.list` | `safetyculture.api.timeline.list` | `read` | List what happened on an action or issue, with its comments. task_id is the ID of either. |
| `training.listCourses` | `safetyculture.api.training.listCourses` | `read` | List the training courses. |
| `training.listEnrollments` | `safetyculture.api.training.listEnrollments` | `read` | List who is on which course, with due dates. Someone who lost access to a course is not in it any more. |
| `training.listProgress` | `safetyculture.api.training.listProgress` | `read` | List how far each person is with a course they started. People who never began are missing: training.listEnrollments has them. A page can be empty and still have a next one in metadata.next_page. |
| `training.setAssignments` | `safetyculture.api.training.setAssignments` | `destructive` | Assign a course to users, groups or sites, or take it away with isAssigned false. People on it can be asked to do the training. |
| `users.getAttributes` | `safetyculture.api.users.getAttributes` | `read` | Read the custom fields of a user. |
| `users.list` | `safetyculture.api.users.list` | `read` | List the active users of the organization with their status and seat. A page holds 50 unless you set page_size. Go on with next_page_token as page_token until none comes back, or you miss people. |
| `users.save` | `safetyculture.api.users.save` | `destructive` | Add up to 10 users, or change the ones that exist. A new user takes a seat: Mitti can buy extra paid seats by itself when none are left, and charges them on the next invoice. Every new user needs a seat_type, and this checks who is new before it saves. send_email decides whether new users get a welcome email. With validate_only nothing is saved. The reply has a status for each user: one can fail with STATUS_ERRORED while the others are saved. |
| `webhookEndpoints.create` | `safetyculture.api.webhookEndpoints.create` | `destructive` | Send events of the whole organization to an address of yours. |
| `webhookEndpoints.delete` | `safetyculture.api.webhookEndpoints.delete` | `destructive` | Delete a webhook. Events stop. |
| `webhookEndpoints.list` | `safetyculture.api.webhookEndpoints.list` | `read` | List the webhooks of the organization. Only the host of each address shows. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 21 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/safetyculture

## License

Apache-2.0
