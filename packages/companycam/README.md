# @corsair-dev/companycam

Manage CompanyCam jobs, project photos, documents, checklists, customers, and subscriptions.

## Install

```bash
pnpm add @corsair-dev/companycam
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `accessTokens.verify` | `companycam.api.accessTokens.verify` | `write` | Verify access tokens in the connected CompanyCam account. |
| `boardProjects.move` | `companycam.api.boardProjects.move` | `destructive` | Move board projects in the connected CompanyCam account. |
| `boards.create` | `companycam.api.boards.create` | `write` | Create boards in the connected CompanyCam account. |
| `boards.get` | `companycam.api.boards.get` | `read` | Retrieve boards by the documented scope or identifier. |
| `boards.list` | `companycam.api.boards.list` | `read` | List boards available to the connected CompanyCam account. |
| `checklistTemplates.create` | `companycam.api.checklistTemplates.create` | `write` | Create checklist templates in the connected CompanyCam account. |
| `checklistTemplates.delete` | `companycam.api.checklistTemplates.delete` | `destructive` | Remove checklist templates selected by the supplied identifiers. |
| `checklistTemplates.get` | `companycam.api.checklistTemplates.get` | `read` | Retrieve checklist templates by the documented scope or identifier. |
| `checklistTemplates.list` | `companycam.api.checklistTemplates.list` | `read` | List checklist templates available to the connected CompanyCam account. |
| `checklistTemplates.update` | `companycam.api.checklistTemplates.update` | `write` | Update checklist templates in the connected CompanyCam account. |
| `companies.get` | `companycam.api.companies.get` | `read` | Retrieve companies by the documented scope or identifier. |
| `companies.getCurrent` | `companycam.api.companies.getCurrent` | `read` | Retrieve companies by the documented scope or identifier. |
| `conditionalChecklists.list` | `companycam.api.conditionalChecklists.list` | `read` | List conditional checklists available to the connected CompanyCam account. |
| `customerContacts.create` | `companycam.api.customerContacts.create` | `write` | Create customer contacts in the connected CompanyCam account. |
| `customerContacts.delete` | `companycam.api.customerContacts.delete` | `destructive` | Remove customer contacts selected by the supplied identifiers. |
| `customerContacts.list` | `companycam.api.customerContacts.list` | `read` | List customer contacts available to the connected CompanyCam account. |
| `customerContacts.update` | `companycam.api.customerContacts.update` | `write` | Update customer contacts in the connected CompanyCam account. |
| `customers.create` | `companycam.api.customers.create` | `write` | Create customers in the connected CompanyCam account. |
| `customers.delete` | `companycam.api.customers.delete` | `destructive` | Remove customers selected by the supplied identifiers. |
| `customers.get` | `companycam.api.customers.get` | `read` | Retrieve customers by the documented scope or identifier. |
| `customers.list` | `companycam.api.customers.list` | `read` | List customers available to the connected CompanyCam account. |
| `customers.update` | `companycam.api.customers.update` | `write` | Update customers in the connected CompanyCam account. |
| `customFieldDefinitions.create` | `companycam.api.customFieldDefinitions.create` | `destructive` | Create custom field definitions in the connected CompanyCam account. |
| `customFieldDefinitions.delete` | `companycam.api.customFieldDefinitions.delete` | `destructive` | Remove custom field definitions selected by the supplied identifiers. |
| `customFieldDefinitions.list` | `companycam.api.customFieldDefinitions.list` | `read` | List custom field definitions available to the connected CompanyCam account. |
| `customFieldDefinitions.update` | `companycam.api.customFieldDefinitions.update` | `destructive` | Update custom field definitions in the connected CompanyCam account. |
| `documentFolders.delete` | `companycam.api.documentFolders.delete` | `destructive` | Remove document folders selected by the supplied identifiers. |
| `documentFolders.get` | `companycam.api.documentFolders.get` | `read` | Retrieve document folders by the documented scope or identifier. |
| `documentFolders.list` | `companycam.api.documentFolders.list` | `read` | List document folders available to the connected CompanyCam account. |
| `documentFolders.update` | `companycam.api.documentFolders.update` | `write` | Update document folders in the connected CompanyCam account. |
| `documents.get` | `companycam.api.documents.get` | `read` | Retrieve documents by the documented scope or identifier. |
| `documents.getContent` | `companycam.api.documents.getContent` | `read` | Retrieve documents by the documented scope or identifier. |
| `documents.list` | `companycam.api.documents.list` | `read` | List documents available to the connected CompanyCam account. |
| `documents.restore` | `companycam.api.documents.restore` | `write` | Restore documents in the connected CompanyCam account. |
| `documents.update` | `companycam.api.documents.update` | `write` | Update documents in the connected CompanyCam account. |
| `groupProjects.create` | `companycam.api.groupProjects.create` | `write` | Create group projects in the connected CompanyCam account. |
| `groupProjects.delete` | `companycam.api.groupProjects.delete` | `destructive` | Remove group projects selected by the supplied identifiers. |
| `groupProjects.list` | `companycam.api.groupProjects.list` | `read` | List group projects available to the connected CompanyCam account. |
| `groups.create` | `companycam.api.groups.create` | `destructive` | Create groups in the connected CompanyCam account. |
| `groups.delete` | `companycam.api.groups.delete` | `destructive` | Remove groups selected by the supplied identifiers. |
| `groups.get` | `companycam.api.groups.get` | `read` | Retrieve groups by the documented scope or identifier. |
| `groups.list` | `companycam.api.groups.list` | `read` | List groups available to the connected CompanyCam account. |
| `groups.update` | `companycam.api.groups.update` | `destructive` | Update groups in the connected CompanyCam account. |
| `integrations.list` | `companycam.api.integrations.list` | `read` | List integrations available to the connected CompanyCam account. |
| `invoiceLineItems.create` | `companycam.api.invoiceLineItems.create` | `destructive` | Create invoice line items in the connected CompanyCam account. |
| `invoiceLineItems.delete` | `companycam.api.invoiceLineItems.delete` | `destructive` | Remove invoice line items selected by the supplied identifiers. |
| `invoiceLineItems.get` | `companycam.api.invoiceLineItems.get` | `read` | Retrieve invoice line items by the documented scope or identifier. |
| `invoiceLineItems.list` | `companycam.api.invoiceLineItems.list` | `read` | List invoice line items available to the connected CompanyCam account. |
| `invoiceLineItems.update` | `companycam.api.invoiceLineItems.update` | `destructive` | Update invoice line items in the connected CompanyCam account. |
| `invoices.create` | `companycam.api.invoices.create` | `destructive` | Create invoices in the connected CompanyCam account. |
| `invoices.delete` | `companycam.api.invoices.delete` | `destructive` | Remove invoices selected by the supplied identifiers. |
| `invoices.get` | `companycam.api.invoices.get` | `read` | Retrieve invoices by the documented scope or identifier. |
| `invoices.list` | `companycam.api.invoices.list` | `read` | List invoices available to the connected CompanyCam account. |
| `invoices.markPaid` | `companycam.api.invoices.markPaid` | `destructive` | MarkPaid invoices in the connected CompanyCam account. |
| `invoices.open` | `companycam.api.invoices.open` | `destructive` | Open invoices in the connected CompanyCam account. |
| `invoices.send` | `companycam.api.invoices.send` | `destructive` | Send invoices in the connected CompanyCam account. |
| `invoices.update` | `companycam.api.invoices.update` | `destructive` | Update invoices in the connected CompanyCam account. |
| `invoices.void` | `companycam.api.invoices.void` | `destructive` | Void invoices in the connected CompanyCam account. |
| `labels.list` | `companycam.api.labels.list` | `read` | List labels available to the connected CompanyCam account. |
| `legacyChecklists.list` | `companycam.api.legacyChecklists.list` | `read` | List legacy checklists available to the connected CompanyCam account. |
| `legacyChecklistTemplates.get` | `companycam.api.legacyChecklistTemplates.get` | `read` | Retrieve legacy checklist templates by the documented scope or identifier. |
| `legacyChecklistTemplates.list` | `companycam.api.legacyChecklistTemplates.list` | `read` | List legacy checklist templates available to the connected CompanyCam account. |
| `pages.delete` | `companycam.api.pages.delete` | `destructive` | Remove pages selected by the supplied identifiers. |
| `pages.get` | `companycam.api.pages.get` | `read` | Retrieve pages by the documented scope or identifier. |
| `pages.list` | `companycam.api.pages.list` | `read` | List pages available to the connected CompanyCam account. |
| `pages.update` | `companycam.api.pages.update` | `write` | Update pages in the connected CompanyCam account. |
| `phaseProjects.list` | `companycam.api.phaseProjects.list` | `read` | List phase projects available to the connected CompanyCam account. |
| `photoComments.create` | `companycam.api.photoComments.create` | `destructive` | Create photo comments in the connected CompanyCam account. |
| `photoComments.list` | `companycam.api.photoComments.list` | `read` | List photo comments available to the connected CompanyCam account. |
| `photoDescriptions.create` | `companycam.api.photoDescriptions.create` | `destructive` | Create photo descriptions in the connected CompanyCam account. |
| `photos.delete` | `companycam.api.photos.delete` | `destructive` | Remove photos selected by the supplied identifiers. |
| `photos.get` | `companycam.api.photos.get` | `read` | Retrieve photos by the documented scope or identifier. |
| `photos.list` | `companycam.api.photos.list` | `read` | List photos available to the connected CompanyCam account. |
| `photos.restore` | `companycam.api.photos.restore` | `destructive` | Restore photos in the connected CompanyCam account. |
| `photos.update` | `companycam.api.photos.update` | `destructive` | Update photos in the connected CompanyCam account. |
| `photoTags.create` | `companycam.api.photoTags.create` | `destructive` | Create photo tags in the connected CompanyCam account. |
| `photoTags.list` | `companycam.api.photoTags.list` | `read` | List photo tags available to the connected CompanyCam account. |
| `priceBookItems.create` | `companycam.api.priceBookItems.create` | `write` | Create price book items in the connected CompanyCam account. |
| `priceBookItems.delete` | `companycam.api.priceBookItems.delete` | `destructive` | Remove price book items selected by the supplied identifiers. |
| `priceBookItems.get` | `companycam.api.priceBookItems.get` | `read` | Retrieve price book items by the documented scope or identifier. |
| `priceBookItems.list` | `companycam.api.priceBookItems.list` | `read` | List price book items available to the connected CompanyCam account. |
| `priceBookItems.update` | `companycam.api.priceBookItems.update` | `write` | Update price book items in the connected CompanyCam account. |
| `projectAssignedUsers.delete` | `companycam.api.projectAssignedUsers.delete` | `destructive` | Remove project assigned users selected by the supplied identifiers. |
| `projectAssignedUsers.list` | `companycam.api.projectAssignedUsers.list` | `read` | List project assigned users available to the connected CompanyCam account. |
| `projectAssignedUsers.update` | `companycam.api.projectAssignedUsers.update` | `destructive` | Update project assigned users in the connected CompanyCam account. |
| `projectChecklists.attachMedia` | `companycam.api.projectChecklists.attachMedia` | `write` | AttachMedia project checklists in the connected CompanyCam account. |
| `projectChecklists.create` | `companycam.api.projectChecklists.create` | `write` | Create project checklists in the connected CompanyCam account. |
| `projectChecklists.createFromTemplate` | `companycam.api.projectChecklists.createFromTemplate` | `write` | CreateFromTemplate project checklists in the connected CompanyCam account. |
| `projectChecklists.delete` | `companycam.api.projectChecklists.delete` | `destructive` | Remove project checklists selected by the supplied identifiers. |
| `projectChecklists.detachMedia` | `companycam.api.projectChecklists.detachMedia` | `destructive` | Remove project checklists selected by the supplied identifiers. |
| `projectChecklists.get` | `companycam.api.projectChecklists.get` | `read` | Retrieve project checklists by the documented scope or identifier. |
| `projectChecklists.list` | `companycam.api.projectChecklists.list` | `read` | List project checklists available to the connected CompanyCam account. |
| `projectChecklists.reorderMedia` | `companycam.api.projectChecklists.reorderMedia` | `write` | ReorderMedia project checklists in the connected CompanyCam account. |
| `projectChecklists.update` | `companycam.api.projectChecklists.update` | `write` | Update project checklists in the connected CompanyCam account. |
| `projectChecklists.updateAssignees` | `companycam.api.projectChecklists.updateAssignees` | `destructive` | UpdateAssignees project checklists in the connected CompanyCam account. |
| `projectChecklists.updateDetails` | `companycam.api.projectChecklists.updateDetails` | `write` | UpdateDetails project checklists in the connected CompanyCam account. |
| `projectChecklists.updateFieldAssignees` | `companycam.api.projectChecklists.updateFieldAssignees` | `destructive` | UpdateFieldAssignees project checklists in the connected CompanyCam account. |
| `projectChecklists.updateStructure` | `companycam.api.projectChecklists.updateStructure` | `destructive` | UpdateStructure project checklists in the connected CompanyCam account. |
| `projectCollaborators.list` | `companycam.api.projectCollaborators.list` | `read` | List project collaborators available to the connected CompanyCam account. |
| `projectComments.create` | `companycam.api.projectComments.create` | `destructive` | Create project comments in the connected CompanyCam account. |
| `projectComments.list` | `companycam.api.projectComments.list` | `read` | List project comments available to the connected CompanyCam account. |
| `projectCustomer.delete` | `companycam.api.projectCustomer.delete` | `destructive` | Remove project customer selected by the supplied identifiers. |
| `projectCustomer.get` | `companycam.api.projectCustomer.get` | `read` | Retrieve project customer by the documented scope or identifier. |
| `projectCustomer.update` | `companycam.api.projectCustomer.update` | `write` | Update project customer in the connected CompanyCam account. |
| `projectCustomFields.delete` | `companycam.api.projectCustomFields.delete` | `destructive` | Remove project custom fields selected by the supplied identifiers. |
| `projectCustomFields.list` | `companycam.api.projectCustomFields.list` | `read` | List project custom fields available to the connected CompanyCam account. |
| `projectCustomFields.update` | `companycam.api.projectCustomFields.update` | `destructive` | Update project custom fields in the connected CompanyCam account. |
| `projectDocumentFolders.create` | `companycam.api.projectDocumentFolders.create` | `write` | Create project document folders in the connected CompanyCam account. |
| `projectDocuments.create` | `companycam.api.projectDocuments.create` | `write` | Create project documents in the connected CompanyCam account. |
| `projectDocuments.list` | `companycam.api.projectDocuments.list` | `read` | List project documents available to the connected CompanyCam account. |
| `projectGroups.create` | `companycam.api.projectGroups.create` | `write` | Create project groups in the connected CompanyCam account. |
| `projectGroups.delete` | `companycam.api.projectGroups.delete` | `destructive` | Remove project groups selected by the supplied identifiers. |
| `projectGroups.get` | `companycam.api.projectGroups.get` | `read` | Retrieve project groups by the documented scope or identifier. |
| `projectGroups.list` | `companycam.api.projectGroups.list` | `read` | List project groups available to the connected CompanyCam account. |
| `projectGroups.update` | `companycam.api.projectGroups.update` | `write` | Update project groups in the connected CompanyCam account. |
| `projectInvitations.create` | `companycam.api.projectInvitations.create` | `destructive` | Create project invitations in the connected CompanyCam account. |
| `projectInvitations.list` | `companycam.api.projectInvitations.list` | `read` | List project invitations available to the connected CompanyCam account. |
| `projectLabels.create` | `companycam.api.projectLabels.create` | `write` | Create project labels in the connected CompanyCam account. |
| `projectLabels.delete` | `companycam.api.projectLabels.delete` | `destructive` | Remove project labels selected by the supplied identifiers. |
| `projectLabels.list` | `companycam.api.projectLabels.list` | `read` | List project labels available to the connected CompanyCam account. |
| `projectLegacyChecklists.get` | `companycam.api.projectLegacyChecklists.get` | `read` | Retrieve project legacy checklists by the documented scope or identifier. |
| `projectLegacyChecklists.list` | `companycam.api.projectLegacyChecklists.list` | `read` | List project legacy checklists available to the connected CompanyCam account. |
| `projectPages.create` | `companycam.api.projectPages.create` | `write` | Create project pages in the connected CompanyCam account. |
| `projectPages.list` | `companycam.api.projectPages.list` | `read` | List project pages available to the connected CompanyCam account. |
| `projectPhotos.create` | `companycam.api.projectPhotos.create` | `destructive` | Create project photos in the connected CompanyCam account. |
| `projectPhotos.list` | `companycam.api.projectPhotos.list` | `read` | List project photos available to the connected CompanyCam account. |
| `projectPhotos.upload` | `companycam.api.projectPhotos.upload` | `destructive` | Upload a photo file directly to a project. Pass the capture timestamp when it differs from upload time. |
| `projectPhotoTags.list` | `companycam.api.projectPhotoTags.list` | `read` | List project photo tags available to the connected CompanyCam account. |
| `projectProjectTasks.create` | `companycam.api.projectProjectTasks.create` | `write` | Create project project tasks in the connected CompanyCam account. |
| `projectProjectTasks.delete` | `companycam.api.projectProjectTasks.delete` | `destructive` | Remove project project tasks selected by the supplied identifiers. |
| `projectProjectTasks.get` | `companycam.api.projectProjectTasks.get` | `read` | Retrieve project project tasks by the documented scope or identifier. |
| `projectProjectTasks.list` | `companycam.api.projectProjectTasks.list` | `read` | List project project tasks available to the connected CompanyCam account. |
| `projectProjectTasks.update` | `companycam.api.projectProjectTasks.update` | `write` | Update project project tasks in the connected CompanyCam account. |
| `projectProjectTemplate.get` | `companycam.api.projectProjectTemplate.get` | `read` | Retrieve project project template by the documented scope or identifier. |
| `projectProjectTemplate.update` | `companycam.api.projectProjectTemplate.update` | `write` | Update project project template in the connected CompanyCam account. |
| `projects.archive` | `companycam.api.projects.archive` | `destructive` | Archive projects in the connected CompanyCam account. |
| `projects.create` | `companycam.api.projects.create` | `write` | Create projects in the connected CompanyCam account. |
| `projects.delete` | `companycam.api.projects.delete` | `destructive` | Remove projects selected by the supplied identifiers. |
| `projects.get` | `companycam.api.projects.get` | `read` | Retrieve projects by the documented scope or identifier. |
| `projects.list` | `companycam.api.projects.list` | `read` | List projects available to the connected CompanyCam account. |
| `projects.restore` | `companycam.api.projects.restore` | `write` | Restore projects in the connected CompanyCam account. |
| `projects.search` | `companycam.api.projects.search` | `read` | Retrieve projects by the documented scope or identifier. |
| `projects.unarchive` | `companycam.api.projects.unarchive` | `write` | Unarchive projects in the connected CompanyCam account. |
| `projects.update` | `companycam.api.projects.update` | `write` | Updates a project's name, address, coordinates, geofence or primary contact. `primary_contact` on a project linked to a customer updates that customer's primary contact, and the customer email when the contact's email changes, instead of a project-only contact, so every project linked to that customer returns the change. That requires the `customers:write` scope and permission to manage the customer (the Manage CRM permission, or being the user who created the customer); otherwise the call returns 403 and nothing is changed. Projects without a customer keep their own contact and need no extra scope. A blank `primary_contact` is ignored. |
| `projects.updateDescription` | `companycam.api.projects.updateDescription` | `write` | UpdateDescription projects in the connected CompanyCam account. |
| `projectTemplates.create` | `companycam.api.projectTemplates.create` | `write` | Create project templates in the connected CompanyCam account. |
| `projectTemplates.get` | `companycam.api.projectTemplates.get` | `read` | Retrieve project templates by the documented scope or identifier. |
| `projectTemplates.list` | `companycam.api.projectTemplates.list` | `read` | List project templates available to the connected CompanyCam account. |
| `projectTemplates.update` | `companycam.api.projectTemplates.update` | `write` | Update project templates in the connected CompanyCam account. |
| `projectVideos.list` | `companycam.api.projectVideos.list` | `read` | List project videos available to the connected CompanyCam account. |
| `proposalLineItems.create` | `companycam.api.proposalLineItems.create` | `destructive` | Create proposal line items in the connected CompanyCam account. |
| `proposalLineItems.delete` | `companycam.api.proposalLineItems.delete` | `destructive` | Remove proposal line items selected by the supplied identifiers. |
| `proposalLineItems.get` | `companycam.api.proposalLineItems.get` | `read` | Retrieve proposal line items by the documented scope or identifier. |
| `proposalLineItems.list` | `companycam.api.proposalLineItems.list` | `read` | List proposal line items available to the connected CompanyCam account. |
| `proposalLineItems.saveToPriceBook` | `companycam.api.proposalLineItems.saveToPriceBook` | `destructive` | SaveToPriceBook proposal line items in the connected CompanyCam account. |
| `proposalLineItems.update` | `companycam.api.proposalLineItems.update` | `destructive` | Update proposal line items in the connected CompanyCam account. |
| `proposalPhotos.create` | `companycam.api.proposalPhotos.create` | `destructive` | Create proposal photos in the connected CompanyCam account. |
| `proposalPhotos.delete` | `companycam.api.proposalPhotos.delete` | `destructive` | Remove proposal photos selected by the supplied identifiers. |
| `proposalPhotos.list` | `companycam.api.proposalPhotos.list` | `read` | List proposal photos available to the connected CompanyCam account. |
| `proposals.create` | `companycam.api.proposals.create` | `destructive` | Create proposals in the connected CompanyCam account. |
| `proposals.delete` | `companycam.api.proposals.delete` | `destructive` | Remove proposals selected by the supplied identifiers. |
| `proposals.duplicate` | `companycam.api.proposals.duplicate` | `destructive` | Duplicate proposals in the connected CompanyCam account. |
| `proposals.get` | `companycam.api.proposals.get` | `read` | Retrieve proposals by the documented scope or identifier. |
| `proposals.list` | `companycam.api.proposals.list` | `read` | List proposals available to the connected CompanyCam account. |
| `proposals.send` | `companycam.api.proposals.send` | `destructive` | Send proposals in the connected CompanyCam account. |
| `proposals.update` | `companycam.api.proposals.update` | `destructive` | Update proposals in the connected CompanyCam account. |
| `tags.create` | `companycam.api.tags.create` | `write` | Create tags in the connected CompanyCam account. |
| `tags.delete` | `companycam.api.tags.delete` | `destructive` | Remove tags selected by the supplied identifiers. |
| `tags.get` | `companycam.api.tags.get` | `read` | Retrieve tags by the documented scope or identifier. |
| `tags.list` | `companycam.api.tags.list` | `read` | List tags available to the connected CompanyCam account. |
| `tags.update` | `companycam.api.tags.update` | `write` | Update tags in the connected CompanyCam account. |
| `timeEntries.get` | `companycam.api.timeEntries.get` | `read` | Retrieve time entries by the documented scope or identifier. |
| `timeEntries.list` | `companycam.api.timeEntries.list` | `read` | List time entries available to the connected CompanyCam account. |
| `timeEntries.summarize` | `companycam.api.timeEntries.summarize` | `read` | Retrieve time entries by the documented scope or identifier. |
| `uploads.send` | `companycam.api.uploads.send` | `destructive` | Uploads a file using a signed upload destination and returns its upload ID. Supply that ID to a document or photo creation operation. |
| `users.create` | `companycam.api.users.create` | `destructive` | Create users in the connected CompanyCam account. |
| `users.delete` | `companycam.api.users.delete` | `destructive` | Remove users selected by the supplied identifiers. |
| `users.get` | `companycam.api.users.get` | `read` | Retrieve users by the documented scope or identifier. |
| `users.getCurrent` | `companycam.api.users.getCurrent` | `read` | Retrieve users by the documented scope or identifier. |
| `users.list` | `companycam.api.users.list` | `read` | List users available to the connected CompanyCam account. |
| `users.reactivate` | `companycam.api.users.reactivate` | `destructive` | Reactivate users in the connected CompanyCam account. |
| `users.update` | `companycam.api.users.update` | `destructive` | Update users in the connected CompanyCam account. |
| `videos.get` | `companycam.api.videos.get` | `read` | Retrieve videos by the documented scope or identifier. |
| `videos.list` | `companycam.api.videos.list` | `read` | List videos available to the connected CompanyCam account. |
| `webhookDeliveries.get` | `companycam.api.webhookDeliveries.get` | `read` | Retrieve webhook deliveries by the documented scope or identifier. |
| `webhookDeliveries.list` | `companycam.api.webhookDeliveries.list` | `read` | List webhook deliveries available to the connected CompanyCam account. |
| `webhooks.create` | `companycam.api.webhooks.create` | `destructive` | Create webhooks in the connected CompanyCam account. |
| `webhooks.delete` | `companycam.api.webhooks.delete` | `destructive` | Remove webhooks selected by the supplied identifiers. |
| `webhooks.get` | `companycam.api.webhooks.get` | `read` | Retrieve webhooks by the documented scope or identifier. |
| `webhooks.list` | `companycam.api.webhooks.list` | `read` | List webhooks available to the connected CompanyCam account. |
| `webhooks.update` | `companycam.api.webhooks.update` | `destructive` | Update webhooks in the connected CompanyCam account. |
| `workTypes.list` | `companycam.api.workTypes.list` | `read` | List work types available to the connected CompanyCam account. |

## Auth

Auth: API key, OAuth 2.0 (default API key). Set `authType` on the plugin factory to pick one.

## Webhooks

Handles 69 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/companycam

## License

Apache-2.0
