# @corsair-dev/gocanvas

Manage mobile forms, submissions, dispatches, users, projects and reports in GoCanvas.

## Install

```bash
pnpm add @corsair-dev/gocanvas
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.get` | `gocanvas.api.account.get` | `read` | Read the user this connection acts as, with their company and default department. |
| `account.getCapabilities` | `gocanvas.api.account.getCapabilities` | `read` | Read which GoCanvas features the company and the user have, such as dispatch, workflow and departments. |
| `companyWebhooks.create` | `gocanvas.api.companyWebhooks.create` | `destructive` | Send events that cover every form of the account to an https address, with the answers people gave. GoCanvas does not sign what it sends. Only account admins can. |
| `companyWebhooks.delete` | `gocanvas.api.companyWebhooks.delete` | `destructive` | Delete a webhook that cover every form of the account, so its address stops getting events. GoCanvas hides it, unless hard_delete is true. |
| `companyWebhooks.get` | `gocanvas.api.companyWebhooks.get` | `read` | Read one webhook that cover every form of the account. |
| `companyWebhooks.list` | `gocanvas.api.companyWebhooks.list` | `read` | List the webhooks that cover every form of the account. Only account admins can. Up to 100 a page. |
| `companyWebhooks.update` | `gocanvas.api.companyWebhooks.update` | `destructive` | Change the event, the format or the address of a webhook that cover every form of the account. |
| `customers.create` | `gocanvas.api.customers.create` | `write` | Add a customer, a person or a business. |
| `customers.delete` | `gocanvas.api.customers.delete` | `destructive` | Delete a customer. GoCanvas keeps the data and only hides it, unless hard_delete is true. |
| `customers.get` | `gocanvas.api.customers.get` | `read` | Read one customer. |
| `customers.list` | `gocanvas.api.customers.list` | `read` | List the customers. Customers, projects and sites belong to the project management view of GoCanvas. Up to 100 a page. |
| `customers.update` | `gocanvas.api.customers.update` | `write` | Change a customer, or link sites to it. Send the customer_type with every change. |
| `departments.addUser` | `gocanvas.api.departments.addUser` | `destructive` | Give a user a role in a department, or change the role they have there. It decides what they can see and do. |
| `departments.create` | `gocanvas.api.departments.create` | `write` | Create a department. The name has at most 100 characters, and emoji are refused. |
| `departments.list` | `gocanvas.api.departments.list` | `read` | List the departments of the company. Up to 100 a page. |
| `departments.listUsers` | `gocanvas.api.departments.listUsers` | `read` | List the users of a department with their role in it. Up to 100 a page. |
| `dispatches.create` | `gocanvas.api.dispatches.create` | `destructive` | Send a pre-filled form to someone, now, at a set time or on a repeating schedule. It appears on their phone. Photos and files cannot be pre-filled. |
| `dispatches.delete` | `gocanvas.api.dispatches.delete` | `destructive` | Delete a dispatch, so it leaves the phone of the person who has it. GoCanvas keeps the data and only hides it, unless hard_delete is true. |
| `dispatches.get` | `gocanvas.api.dispatches.get` | `read` | Read one dispatch with its pre-filled answers. |
| `dispatches.list` | `gocanvas.api.dispatches.list` | `read` | List dispatches, the pre-filled forms sent to people in the field. Name a user, a department or a form. Up to 100 a page. |
| `dispatches.markReceived` | `gocanvas.api.dispatches.markReceived` | `write` | Confirm that you received a dispatch that is assigned to you. |
| `forms.assignUser` | `gocanvas.api.forms.assignUser` | `destructive` | Assign a form to a user, so they can fill it in. |
| `forms.create` | `gocanvas.api.forms.create` | `write` | Create a form that stays unpublished. The easiest start is another form: take the sections that forms.get returns with format nested, change them, and leave out its id, type and version. forms.update publishes it. |
| `forms.delete` | `gocanvas.api.forms.delete` | `destructive` | Delete a form. GoCanvas keeps the data and only hides it, unless hard_delete is true. A hard delete also removes its assignments, department shares, workflows, integrations and custom PDFs. |
| `forms.get` | `gocanvas.api.forms.get` | `read` | Read a form with its fields. minimal lists just the fields with the entry IDs that answers need, nested is the full definition. Each published version has its own ID: pass version published with the root_version_id to get the current one. |
| `forms.getBasicPdf` | `gocanvas.api.forms.getBasicPdf` | `read` | Read the source PDF of a basic form with its layout, as forms.create and forms.update take it. The PDF comes as base64 and can be large. |
| `forms.list` | `gocanvas.api.forms.list` | `read` | List the forms you can use. People who manage forms see all of them, others only the ones assigned to them. Up to 100 a page. |
| `forms.listAssignedUsers` | `gocanvas.api.forms.listAssignedUsers` | `read` | List the users a form is assigned to. Up to 100 a page. |
| `forms.listSharedDepartments` | `gocanvas.api.forms.listSharedDepartments` | `read` | List the departments a form is shared with. Up to 100 a page. |
| `forms.shareWithDepartments` | `gocanvas.api.forms.shareWithDepartments` | `destructive` | Share a form with departments, up to 50 at once. |
| `forms.unassignUser` | `gocanvas.api.forms.unassignUser` | `destructive` | Take a form away from a user. They can still finish submissions they hold. |
| `forms.update` | `gocanvas.api.forms.update` | `destructive` | Save a new version of a form, publish it or archive it. Send the name, the status and all sections that forms.get returns with format nested, with your changes, and leave out its id, type and version. Publishing archives the version people use now, and a pdf replaces the one of a basic form. |
| `formWebhooks.create` | `gocanvas.api.formWebhooks.create` | `destructive` | Send events of a form to an https address, with the answers people gave. GoCanvas does not sign what it sends. A form has one webhook for each event. |
| `formWebhooks.delete` | `gocanvas.api.formWebhooks.delete` | `destructive` | Delete a webhook of a form, so its address stops getting events. GoCanvas hides it, unless hard_delete is true. |
| `formWebhooks.get` | `gocanvas.api.formWebhooks.get` | `read` | Read one webhook of a form. |
| `formWebhooks.list` | `gocanvas.api.formWebhooks.list` | `read` | List the webhooks of a form. Company-wide ones are in the list too, with source company. Up to 100 a page. |
| `formWebhooks.sendTest` | `gocanvas.api.formWebhooks.sendTest` | `destructive` | Send a test event to the address of a webhook, and read what it answered. |
| `formWebhooks.update` | `gocanvas.api.formWebhooks.update` | `destructive` | Change the event, the format or the address of a webhook of a form. |
| `groups.addUser` | `gocanvas.api.groups.addUser` | `destructive` | Add a user to a group by ID or by email. They get the forms of the group. |
| `groups.assignForm` | `gocanvas.api.groups.assignForm` | `destructive` | Assign a form to everyone in a group. |
| `groups.create` | `gocanvas.api.groups.create` | `write` | Create an empty group in a department. Add people with groups.addUser and forms with groups.assignForm. |
| `groups.delete` | `gocanvas.api.groups.delete` | `destructive` | Delete a group for good. Its members lose the forms they had through it. |
| `groups.get` | `gocanvas.api.groups.get` | `read` | Read a group with its members and the forms assigned to it. |
| `groups.list` | `gocanvas.api.groups.list` | `read` | List the user groups of a department, or of your default one. Up to 100 a page. |
| `groups.removeForm` | `gocanvas.api.groups.removeForm` | `destructive` | Take a form away from a group. |
| `groups.removeUser` | `gocanvas.api.groups.removeUser` | `destructive` | Take a user out of a group. They lose the forms they had through it. |
| `groups.replaceAssignments` | `gocanvas.api.groups.replaceAssignments` | `destructive` | Replace all members or all forms of a group. The list you send replaces the old one, and an empty list removes everyone or every form. A list you leave out stays. |
| `groups.updateDetails` | `gocanvas.api.groups.updateDetails` | `write` | Rename a group or change its description. |
| `locations.list` | `gocanvas.api.locations.list` | `read` | List where GoCanvas Tracker recorded people over at most seven days, for one user or the whole company. Up to 100 a page. |
| `projects.create` | `gocanvas.api.projects.create` | `write` | Create a project, for a customer and one of its sites if you like. |
| `projects.delete` | `gocanvas.api.projects.delete` | `destructive` | Delete a project. GoCanvas keeps the data and only hides it, unless hard_delete is true. |
| `projects.get` | `gocanvas.api.projects.get` | `read` | Read one project. |
| `projects.list` | `gocanvas.api.projects.list` | `read` | List the projects. Customers, projects and sites belong to the project management view of GoCanvas. Up to 100 a page. |
| `projects.update` | `gocanvas.api.projects.update` | `write` | Change a project. Send its name with every change. |
| `referenceData.create` | `gocanvas.api.referenceData.create` | `write` | Create a table that forms can use. Its name must be new. |
| `referenceData.deleteRows` | `gocanvas.api.referenceData.deleteRows` | `destructive` | Delete rows of a table by their gc_row_index. The rows after them get new indexes, so read the table again before the next change. |
| `referenceData.get` | `gocanvas.api.referenceData.get` | `read` | Read a table with its rows. rows_with_index adds gc_row_index, which referenceData.updateRows and deleteRows need. columns picks columns by number, from 0. |
| `referenceData.list` | `gocanvas.api.referenceData.list` | `read` | List the reference data tables that fill dropdowns in forms, of a department or of your default one. Up to 100 a page. |
| `referenceData.updateRows` | `gocanvas.api.referenceData.updateRows` | `write` | Change or add rows of a table. Forms that use it show the new values. Send all headers, gc_row_index included: a row with the index of a saved one replaces it, and a row with an empty index is added. Emptying a saved row is refused: use referenceData.deleteRows. |
| `referenceImages.download` | `gocanvas.api.referenceImages.download` | `read` | Download an image that a form uses. |
| `referenceImages.list` | `gocanvas.api.referenceImages.list` | `read` | List the images that your assigned forms use. Up to 100 a page. |
| `reports.get` | `gocanvas.api.reports.get` | `read` | Read one report layout of a form with its definition. |
| `reports.list` | `gocanvas.api.reports.list` | `read` | List the report layouts of a form. submissions.downloadReport takes their IDs. Up to 100 a page. |
| `sites.create` | `gocanvas.api.sites.create` | `write` | Add a site, for a customer if you like. |
| `sites.delete` | `gocanvas.api.sites.delete` | `destructive` | Delete a site. GoCanvas keeps the data and only hides it, unless hard_delete is true. |
| `sites.get` | `gocanvas.api.sites.get` | `read` | Read one site. |
| `sites.list` | `gocanvas.api.sites.list` | `read` | List the sites where work is done. Customers, projects and sites belong to the project management view of GoCanvas. Up to 100 a page. |
| `sites.update` | `gocanvas.api.sites.update` | `write` | Change a site. Send its name with every change. |
| `submissions.advanceWorkflow` | `gocanvas.api.submissions.advanceWorkflow` | `destructive` | Hand a submission to the next workflow step, send it back with handoff_rejected, or complete the workflow with a handoff_id of null. The next person is notified as the workflow is set up. |
| `submissions.assign` | `gocanvas.api.submissions.assign` | `destructive` | Give an open submission to a user, claim it with your own user ID, or put it back in the pool with null. A user who cannot take it, or a wrong ID, takes the submission away from the person who has it and puts it back in the pool. A claim that cannot be done changes nothing. Check next_assigned_workflow_user_id in the reply. |
| `submissions.create` | `gocanvas.api.submissions.create` | `destructive` | Fill in a form and send it. That can start its workflow, its webhooks and its emails, and recipients get a copy. You must be assigned to the form. For a photo or file, put a content_guid on the response and send the file with submissions.uploadFile. |
| `submissions.delete` | `gocanvas.api.submissions.delete` | `destructive` | Delete a submission. GoCanvas keeps the data and only hides it, unless hard_delete is true. |
| `submissions.deleteValue` | `gocanvas.api.submissions.deleteValue` | `destructive` | Delete one answer of a submission, with its photo or file. |
| `submissions.downloadPdf` | `gocanvas.api.submissions.downloadPdf` | `read` | Download a submission as a PDF in the form's default layout, such as a finished inspection or work order. |
| `submissions.downloadReport` | `gocanvas.api.submissions.downloadReport` | `read` | Download a submission as a PDF in one of the layouts of its form. |
| `submissions.downloadStandardPdf` | `gocanvas.api.submissions.downloadStandardPdf` | `read` | Download a submission as a PDF in the plain standard layout. |
| `submissions.downloadValue` | `gocanvas.api.submissions.downloadValue` | `read` | Download a photo, video, signature or attachment of a submission. An attachment is ready once GoCanvas has scanned it for viruses. |
| `submissions.get` | `gocanvas.api.submissions.get` | `read` | Read a submission with all its answers. A photo or file shows only that it is there: submissions.downloadValue gets it with the id of the response. |
| `submissions.list` | `gocanvas.api.submissions.list` | `read` | List filled-in forms by form or by user. Without a status you get the completed ones, and without a department those of your default one. Up to 100 a page. |
| `submissions.listDrafts` | `gocanvas.api.submissions.listDrafts` | `read` | List your own drafts that are saved to the cloud, newest first. Up to 100 a page. |
| `submissions.listRevisions` | `gocanvas.api.submissions.listRevisions` | `read` | List the changes made to a submission after it was sent, newest first. Up to 100 a page. |
| `submissions.listUploads` | `gocanvas.api.submissions.listUploads` | `read` | See which photos and files of a submission have arrived. missing means submissions.uploadFile still has to send it. Up to 100 a page. |
| `submissions.replace` | `gocanvas.api.submissions.replace` | `destructive` | Replace all answers of a submission. Every answer you leave out is deleted with its photo or file. Send updated false for each one to keep as it is. When a replace fails, a photo or file it had deleted stays gone. |
| `submissions.saveDraft` | `gocanvas.api.submissions.saveDraft` | `destructive` | Save answers in a submission and keep it a draft. An answer sent without a value is cleared, and a photo or file sent without its content_guid is deleted for good, unless you send updated false. It also brings back a deleted submission. GoCanvas does not say what happens to one that was finished before. |
| `submissions.saveNewDraft` | `gocanvas.api.submissions.saveNewDraft` | `write` | Start a submission and keep it as your own draft. submissions.update finishes it. For a photo or file, put a content_guid on the response and send the file with submissions.uploadFile. |
| `submissions.update` | `gocanvas.api.submissions.update` | `destructive` | Change answers of a submission and finish it. This sends a draft, and it brings back a deleted submission. Answers you leave out stay, an empty value clears one, and delete removes it. A photo or file sent without its content_guid is deleted for good, unless you send updated false. submissions.saveDraft keeps a draft. |
| `submissions.uploadFile` | `gocanvas.api.submissions.uploadFile` | `destructive` | Send the photo or file for a content_guid in a submission, up to 25 MB. The last one that is missing finishes a submission that was already sent, with its workflow and emails. If you are unsure whether it arrived, check submissions.listUploads. |
| `users.changePassword` | `gocanvas.api.users.changePassword` | `destructive` | Set a new password for a user. Only an admin can. It must follow the password policy of the company. |
| `users.create` | `gocanvas.api.users.create` | `destructive` | Add a user, which can use a paid seat. GoCanvas emails them to set a password unless skip_welcome_email is true. account_role gives a role in the whole company. |
| `users.get` | `gocanvas.api.users.get` | `read` | Read one user. |
| `users.list` | `gocanvas.api.users.list` | `read` | List the users of the company. Up to 100 a page. |
| `users.setEnabled` | `gocanvas.api.users.setEnabled` | `destructive` | Let a user sign in, or stop them. Turning one on needs a free seat. |
| `users.update` | `gocanvas.api.users.update` | `write` | Change a user's name or phone number. |
| `workflows.get` | `gocanvas.api.workflows.get` | `read` | Read one workflow with its steps and who is told at each. |
| `workflows.list` | `gocanvas.api.workflows.list` | `read` | List the approval workflows you take part in with their steps, and count the open tasks you can claim. Up to 100 a page. |
| `workflows.listAvailableTasks` | `gocanvas.api.workflows.listAvailableTasks` | `read` | List the open submissions you can claim. submissions.assign with your own user ID claims one. Up to 100 a page. |
| `workflows.listHistory` | `gocanvas.api.workflows.listHistory` | `read` | List what you sent or received through a workflow. filter also takes the client_guid of one submission. Up to 100 a page. |
| `workflows.listSubmissions` | `gocanvas.api.workflows.listSubmissions` | `read` | List the submissions that wait for you, in a workflow or by assignment. Up to 100 a page. |

## Auth

Auth: API key, OAuth 2.0 (default API key). Set `authType` on the plugin factory to pick one.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/gocanvas

## License

Apache-2.0
