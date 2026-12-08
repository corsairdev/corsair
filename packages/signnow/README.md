# @corsair-dev/signnow

Manage SignNow documents, templates, signature requests, and event subscriptions.

## Install

```bash
pnpm add @corsair-dev/signnow
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `applications.brand.delete` | `signnow.api.applications.brand.delete` | `destructive` | Unassign brand from application. |
| `applications.brand.get` | `signnow.api.applications.brand.get` | `read` | Get brand of application. |
| `applications.brand.update` | `signnow.api.applications.brand.update` | `destructive` | Assign brand to application. |
| `brands.create` | `signnow.api.brands.create` | `write` | Create brand (POST /v2/brands). |
| `brands.delete` | `signnow.api.brands.delete` | `destructive` | Delete brand (DELETE /v2/brands/{brand_id}). |
| `brands.get` | `signnow.api.brands.get` | `read` | Get brand (GET /v2/brands/{brand_id}). |
| `brands.list` | `signnow.api.brands.list` | `read` | Get all brands (GET /v2/brands). |
| `brands.resourcesEditor.delete` | `signnow.api.brands.resourcesEditor.delete` | `destructive` | Delete editor brand resource. |
| `brands.resourcesEditor.get` | `signnow.api.brands.resourcesEditor.get` | `read` | Get editor brand resource. |
| `brands.resourcesEditor.update` | `signnow.api.brands.resourcesEditor.update` | `write` | Create and edit editor brand resource. |
| `brands.resourcesEmailCcInvite.delete` | `signnow.api.brands.resourcesEmailCcInvite.delete` | `destructive` | Delete invite CC email branding. |
| `brands.resourcesEmailCcInvite.get` | `signnow.api.brands.resourcesEmailCcInvite.get` | `read` | Get invite CC email branding. |
| `brands.resourcesEmailCcInvite.update` | `signnow.api.brands.resourcesEmailCcInvite.update` | `destructive` | Brand invite CC email. |
| `brands.resourcesEmailCcInviteCompleted.delete` | `signnow.api.brands.resourcesEmailCcInviteCompleted.delete` | `destructive` | Delete invite completed CC email branding. |
| `brands.resourcesEmailCcInviteCompleted.get` | `signnow.api.brands.resourcesEmailCcInviteCompleted.get` | `read` | Get invite completed CC email branding. |
| `brands.resourcesEmailCcInviteCompleted.update` | `signnow.api.brands.resourcesEmailCcInviteCompleted.update` | `destructive` | Brand invite completed CC email. |
| `brands.resourcesEmailCcInviteReassign.delete` | `signnow.api.brands.resourcesEmailCcInviteReassign.delete` | `destructive` | Delete reassign CC email branding. |
| `brands.resourcesEmailCcInviteReassign.get` | `signnow.api.brands.resourcesEmailCcInviteReassign.get` | `read` | Get reassign CC email branding. |
| `brands.resourcesEmailCcInviteReassign.update` | `signnow.api.brands.resourcesEmailCcInviteReassign.update` | `destructive` | Brand reassign CC email. |
| `brands.resourcesEmailCcInviteSigned.delete` | `signnow.api.brands.resourcesEmailCcInviteSigned.delete` | `destructive` | Delete freeform signed CC email branding. |
| `brands.resourcesEmailCcInviteSigned.get` | `signnow.api.brands.resourcesEmailCcInviteSigned.get` | `read` | Get freeform signed CC email branding. |
| `brands.resourcesEmailCcInviteSigned.update` | `signnow.api.brands.resourcesEmailCcInviteSigned.update` | `write` | Brand freeform signed CC email. |
| `brands.resourcesEmailCcInviteStepCompleted.delete` | `signnow.api.brands.resourcesEmailCcInviteStepCompleted.delete` | `destructive` | Delete step completed CC email branding. |
| `brands.resourcesEmailCcInviteStepCompleted.get` | `signnow.api.brands.resourcesEmailCcInviteStepCompleted.get` | `read` | Get step completed CC email branding. |
| `brands.resourcesEmailCcInviteStepCompleted.update` | `signnow.api.brands.resourcesEmailCcInviteStepCompleted.update` | `write` | Brand step completed CC email. |
| `brands.resourcesEmailGeneral.delete` | `signnow.api.brands.resourcesEmailGeneral.delete` | `destructive` | Delete email general resource. |
| `brands.resourcesEmailGeneral.get` | `signnow.api.brands.resourcesEmailGeneral.get` | `read` | Get email general resource. |
| `brands.resourcesEmailGeneral.update` | `signnow.api.brands.resourcesEmailGeneral.update` | `write` | Add and edit email general branding. |
| `brands.resourcesEmailInvite.delete` | `signnow.api.brands.resourcesEmailInvite.delete` | `destructive` | Delete email invite resource. |
| `brands.resourcesEmailInvite.get` | `signnow.api.brands.resourcesEmailInvite.get` | `read` | Get email invite resource. |
| `brands.resourcesEmailInvite.update` | `signnow.api.brands.resourcesEmailInvite.update` | `destructive` | Add and edit branding for email invite. |
| `brands.resourcesEmailInviteCanceled.delete` | `signnow.api.brands.resourcesEmailInviteCanceled.delete` | `destructive` | Delete email canceled resource. |
| `brands.resourcesEmailInviteCanceled.get` | `signnow.api.brands.resourcesEmailInviteCanceled.get` | `read` | Get email canceled resource. |
| `brands.resourcesEmailInviteCanceled.update` | `signnow.api.brands.resourcesEmailInviteCanceled.update` | `destructive` | Add and edit branding for canceled invite emails. |
| `brands.resourcesEmailInviteCompleted.delete` | `signnow.api.brands.resourcesEmailInviteCompleted.delete` | `destructive` | Delete email completed resource. |
| `brands.resourcesEmailInviteCompleted.get` | `signnow.api.brands.resourcesEmailInviteCompleted.get` | `read` | Get email completed resource. |
| `brands.resourcesEmailInviteCompleted.update` | `signnow.api.brands.resourcesEmailInviteCompleted.update` | `write` | Add and edit branding for completed emails. |
| `brands.resourcesEmailInviteReassign.delete` | `signnow.api.brands.resourcesEmailInviteReassign.delete` | `destructive` | Delete email reassign resource. |
| `brands.resourcesEmailInviteReassign.get` | `signnow.api.brands.resourcesEmailInviteReassign.get` | `read` | Get email reassign resource. |
| `brands.resourcesEmailInviteReassign.update` | `signnow.api.brands.resourcesEmailInviteReassign.update` | `destructive` | Add and edit branding for reassign emails. |
| `brands.resourcesEmailInviteReminder.delete` | `signnow.api.brands.resourcesEmailInviteReminder.delete` | `destructive` | Delete email reminder resource. |
| `brands.resourcesEmailInviteReminder.get` | `signnow.api.brands.resourcesEmailInviteReminder.get` | `read` | Get email reminder resource. |
| `brands.resourcesEmailInviteReminder.update` | `signnow.api.brands.resourcesEmailInviteReminder.update` | `write` | Add and edit branding for reminder emails. |
| `brands.resourcesEmailLogo.create` | `signnow.api.brands.resourcesEmailLogo.create` | `write` | Create email logo brand resource. |
| `brands.resourcesEmailLogo.delete` | `signnow.api.brands.resourcesEmailLogo.delete` | `destructive` | Delete email logo brand resource. |
| `brands.resourcesEmailLogo.get` | `signnow.api.brands.resourcesEmailLogo.get` | `read` | Get email logo brand resource. |
| `brands.resourcesEmailLogo.update` | `signnow.api.brands.resourcesEmailLogo.update` | `write` | Add and update email logo for brand from URL. |
| `brands.resourcesGeneral.delete` | `signnow.api.brands.resourcesGeneral.delete` | `destructive` | Delete general brand resource. |
| `brands.resourcesGeneral.get` | `signnow.api.brands.resourcesGeneral.get` | `read` | Get general brand resource. |
| `brands.resourcesGeneral.update` | `signnow.api.brands.resourcesGeneral.update` | `write` | Create and edit general brand resource. |
| `brands.resourcesLogo.create` | `signnow.api.brands.resourcesLogo.create` | `write` | Create logo brand resource. |
| `brands.resourcesLogo.delete` | `signnow.api.brands.resourcesLogo.delete` | `destructive` | Delete logo brand resource. |
| `brands.resourcesLogo.get` | `signnow.api.brands.resourcesLogo.get` | `read` | Get logo brand resource. |
| `brands.resourcesLogo.update` | `signnow.api.brands.resourcesLogo.update` | `write` | Add and change logo from URL. |
| `brands.resourcesSendInvite.delete` | `signnow.api.brands.resourcesSendInvite.delete` | `destructive` | Delete send invite brand resource. |
| `brands.resourcesSendInvite.get` | `signnow.api.brands.resourcesSendInvite.get` | `read` | Get send invite brand resource. |
| `brands.resourcesSendInvite.update` | `signnow.api.brands.resourcesSendInvite.update` | `destructive` | Create and edit send invite brand resource. |
| `brands.templateFile.get` | `signnow.api.brands.templateFile.get` | `read` | Get brand template file. |
| `brands.update` | `signnow.api.brands.update` | `write` | Change brand (PUT /v2/brands/{brand_id}). |
| `brands.uploadFile.create` | `signnow.api.brands.uploadFile.create` | `write` | Create brand from template file. |
| `crm.contacts.create` | `signnow.api.crm.contacts.create` | `write` | Create CRM contact (POST /v2/crm/contacts). |
| `crm.contacts.delete` | `signnow.api.crm.contacts.delete` | `destructive` | Remove a CRM contact. |
| `crm.contacts.get` | `signnow.api.crm.contacts.get` | `read` | Get CRM contact info. |
| `crm.contacts.import` | `signnow.api.crm.contacts.import` | `destructive` | Import CRM contacts in bulk. |
| `crm.contacts.list` | `signnow.api.crm.contacts.list` | `read` | Get the list of CRM contacts. |
| `crm.contacts.update` | `signnow.api.crm.contacts.update` | `write` | Update a CRM contact. |
| `crm.contactsGroups.list` | `signnow.api.crm.contactsGroups.list` | `read` | Get contact groups list by contact. |
| `crm.contactsUsers.delete` | `signnow.api.crm.contactsUsers.delete` | `destructive` | Revoke access to shared contact. |
| `crm.contactsUsers.get` | `signnow.api.crm.contactsUsers.get` | `read` | Get users by contact. |
| `crm.contactsUsers.update` | `signnow.api.crm.contactsUsers.update` | `write` | Share contact with other users. |
| `crm.groups.create` | `signnow.api.crm.groups.create` | `write` | Create contact group. |
| `crm.groups.delete` | `signnow.api.crm.groups.delete` | `destructive` | Remove contact group. |
| `crm.groups.get` | `signnow.api.crm.groups.get` | `read` | Get contact group (GET /v2/crm/groups/{group_id}). |
| `crm.groups.list` | `signnow.api.crm.groups.list` | `read` | Get the list of groups. |
| `crm.groups.update` | `signnow.api.crm.groups.update` | `write` | Update contact group. |
| `crm.groupsContacts.delete` | `signnow.api.crm.groupsContacts.delete` | `destructive` | Remove contact from group. |
| `crm.groupsContacts.get` | `signnow.api.crm.groupsContacts.get` | `read` | Get contacts from group. |
| `crm.groupsContacts.update` | `signnow.api.crm.groupsContacts.update` | `write` | Add contact to group. |
| `crm.users.list` | `signnow.api.crm.users.list` | `read` | Get the list of CRM users. |
| `documentGenerations.status.get` | `signnow.api.documentGenerations.status.get` | `read` | Get document generation status. |
| `documentGenerations.upload` | `signnow.api.documentGenerations.upload` | `destructive` | Generate document from uploaded file. |
| `documentGenerations.url.create` | `signnow.api.documentGenerations.url.create` | `destructive` | Generate document from URL. |
| `documentGroups.brand.delete` | `signnow.api.documentGroups.brand.delete` | `destructive` | Unassign brand from doc group. |
| `documentGroups.brand.get` | `signnow.api.documentGroups.brand.get` | `read` | Get brand of doc group. |
| `documentGroups.brand.update` | `signnow.api.documentGroups.brand.update` | `destructive` | Assign brand to doc group. |
| `documentGroups.copy` | `signnow.api.documentGroups.copy` | `write` | Create a copy of doc group. |
| `documentGroups.create` | `signnow.api.documentGroups.create` | `write` | Create document group. |
| `documentGroups.delete` | `signnow.api.documentGroups.delete` | `destructive` | Delete document group. |
| `documentGroups.documentGroupTemplate.create` | `signnow.api.documentGroups.documentGroupTemplate.create` | `write` | Create doc group template from doc group. |
| `documentGroups.downloadall.create` | `signnow.api.documentGroups.downloadall.create` | `write` | Download document group. |
| `documentGroups.embeddedEditor.create` | `signnow.api.documentGroups.embeddedEditor.create` | `destructive` | Create link for doc group. |
| `documentGroups.embeddedInvites.create` | `signnow.api.documentGroups.embeddedInvites.create` | `destructive` | Create embedded invite. |
| `documentGroups.embeddedInvites.delete` | `signnow.api.documentGroups.embeddedInvites.delete` | `destructive` | Delete embedded invites. |
| `documentGroups.embeddedInvitesLink.create` | `signnow.api.documentGroups.embeddedInvitesLink.create` | `destructive` | Generate embedded invite link. |
| `documentGroups.embeddedSending.create` | `signnow.api.documentGroups.embeddedSending.create` | `destructive` | Create link for doc group. |
| `documentGroups.embeddedView.create` | `signnow.api.documentGroups.embeddedView.create` | `destructive` | Create document group embedded view link. |
| `documentGroups.favorites.create` | `signnow.api.documentGroups.favorites.create` | `write` | Mark doc group as favorite. |
| `documentGroups.favorites.delete` | `signnow.api.documentGroups.favorites.delete` | `destructive` | Remove doc group from favorites. |
| `documentGroups.freeFormInvites.cancel` | `signnow.api.documentGroups.freeFormInvites.cancel` | `destructive` | Cancel invites for all signers. |
| `documentGroups.freeFormInvites.create` | `signnow.api.documentGroups.freeFormInvites.create` | `destructive` | Create freeform invite. |
| `documentGroups.freeFormInvitesDocuments.get` | `signnow.api.documentGroups.freeFormInvitesDocuments.get` | `read` | Get freeform invites. |
| `documentGroups.freeFormInvitesUsers.cancel` | `signnow.api.documentGroups.freeFormInvitesUsers.cancel` | `destructive` | Cancel invite for one signer. |
| `documentGroups.freeFormInvitesUsers.resend` | `signnow.api.documentGroups.freeFormInvitesUsers.resend` | `destructive` | Resend freeform invite. |
| `documentGroups.getDocumentGroup` | `signnow.api.documentGroups.getDocumentGroup` | `read` | Get document group (GET /documentgroup/{document_group_id}). |
| `documentGroups.getDocumentGroupInfoV2` | `signnow.api.documentGroups.getDocumentGroupInfoV2` | `read` | Get document group info (v.2). |
| `documentGroups.groupinvite.create` | `signnow.api.documentGroups.groupinvite.create` | `destructive` | Send document group invite. |
| `documentGroups.groupinvite.get` | `signnow.api.documentGroups.groupinvite.get` | `read` | Get doc group invite. |
| `documentGroups.groupinviteCancelinvite.create` | `signnow.api.documentGroups.groupinviteCancelinvite.create` | `destructive` | Cancel doc group invite. |
| `documentGroups.groupinviteInvitestepEmails.get` | `signnow.api.documentGroups.groupinviteInvitestepEmails.get` | `read` | Get emails of the invite step. |
| `documentGroups.groupinviteInvitestepUpdate.create` | `signnow.api.documentGroups.groupinviteInvitestepUpdate.create` | `destructive` | Update doc group invite. |
| `documentGroups.groupinvitePendinginvites.get` | `signnow.api.documentGroups.groupinvitePendinginvites.get` | `read` | Get pending group invites. |
| `documentGroups.groupinviteResendinvites.create` | `signnow.api.documentGroups.groupinviteResendinvites.create` | `destructive` | Resend doc group invite. |
| `documentGroups.historyfull.get` | `signnow.api.documentGroups.historyfull.get` | `read` | Get document group history. |
| `documentGroups.inviteCorrection.create` | `signnow.api.documentGroups.inviteCorrection.create` | `write` | Initiate DG correction. |
| `documentGroups.invitesFullDecline.create` | `signnow.api.documentGroups.invitesFullDecline.create` | `destructive` | Decline group invite. |
| `documentGroups.metadata.delete` | `signnow.api.documentGroups.metadata.delete` | `destructive` | Remove metadata from doc group. |
| `documentGroups.metadata.get` | `signnow.api.documentGroups.metadata.get` | `read` | Get metadata of doc group. |
| `documentGroups.metadata.update` | `signnow.api.documentGroups.metadata.update` | `write` | Add metadata to doc group. |
| `documentGroups.move` | `signnow.api.documentGroups.move` | `write` | Move document group. |
| `documentGroups.prefillTexts.update` | `signnow.api.documentGroups.prefillTexts.update` | `write` | Prefill text fields in doc group. |
| `documentGroups.recipients.get` | `signnow.api.documentGroups.recipients.get` | `read` | Get doc group recipients. |
| `documentGroups.recipients.update` | `signnow.api.documentGroups.recipients.update` | `write` | Edit doc group recipients. |
| `documentGroups.roles.create` | `signnow.api.documentGroups.roles.create` | `write` | Share document group. |
| `documentGroups.roles.delete` | `signnow.api.documentGroups.roles.delete` | `destructive` | Unshare document group from user. |
| `documentGroups.roles.deleteMany` | `signnow.api.documentGroups.roles.deleteMany` | `destructive` | Unshare document group from all users. |
| `documentGroups.roles.get` | `signnow.api.documentGroups.roles.get` | `read` | Get document group users. |
| `documentGroups.roles.update` | `signnow.api.documentGroups.roles.update` | `write` | Update document group role. |
| `documentGroups.scheduledInvite.create` | `signnow.api.documentGroups.scheduledInvite.create` | `destructive` | Create scheduled invite. |
| `documentGroups.scheduledInvite.delete` | `signnow.api.documentGroups.scheduledInvite.delete` | `destructive` | Cancel scheduled invite. |
| `documentGroups.scheduledInvite.send` | `signnow.api.documentGroups.scheduledInvite.send` | `destructive` | Send scheduled invite. |
| `documentGroups.scheduledInvite.update` | `signnow.api.documentGroups.scheduledInvite.update` | `destructive` | Update scheduled invite. |
| `documentGroups.send` | `signnow.api.documentGroups.send` | `destructive` | Complete DG correction. |
| `documentGroups.sendEmail.create` | `signnow.api.documentGroups.sendEmail.create` | `destructive` | Email doc group copy. |
| `documentGroups.signingLinks.create` | `signnow.api.documentGroups.signingLinks.create` | `destructive` | Create/edit signing link for doc group. |
| `documentGroups.updateEditDocumentGroup` | `signnow.api.documentGroups.updateEditDocumentGroup` | `write` | Edit document group. |
| `documentGroups.updateRenameDocumentGroup` | `signnow.api.documentGroups.updateRenameDocumentGroup` | `write` | Rename document group. |
| `documentGroupTemplates.copies.get` | `signnow.api.documentGroupTemplates.copies.get` | `read` | Get doc groups created from template. |
| `documentGroupTemplates.copy` | `signnow.api.documentGroupTemplates.copy` | `write` | Copy doc group template. |
| `documentGroupTemplates.create` | `signnow.api.documentGroupTemplates.create` | `write` | Create doc group template. |
| `documentGroupTemplates.documentGroup.create` | `signnow.api.documentGroupTemplates.documentGroup.create` | `write` | Create doc group from template. |
| `documentGroupTemplates.get` | `signnow.api.documentGroupTemplates.get` | `read` | Get doc group template info. |
| `documentGroupTemplates.move` | `signnow.api.documentGroupTemplates.move` | `write` | Move doc group template. |
| `documentGroupTemplates.recipients.get` | `signnow.api.documentGroupTemplates.recipients.get` | `read` | Get doc group template recipients. |
| `documentGroupTemplates.recipients.update` | `signnow.api.documentGroupTemplates.recipients.update` | `write` | Edit doc group template recipients. |
| `documentGroupTemplates.roles.create` | `signnow.api.documentGroupTemplates.roles.create` | `write` | Share document group template. |
| `documentGroupTemplates.roles.delete` | `signnow.api.documentGroupTemplates.roles.delete` | `destructive` | Unshare document group template from user. |
| `documentGroupTemplates.roles.deleteMany` | `signnow.api.documentGroupTemplates.roles.deleteMany` | `destructive` | Unshare document group template from all users. |
| `documentGroupTemplates.roles.get` | `signnow.api.documentGroupTemplates.roles.get` | `read` | Get document group template roles. |
| `documentGroupTemplates.roles.update` | `signnow.api.documentGroupTemplates.roles.update` | `write` | Update document group template role. |
| `documentGroupTemplates.templates.create` | `signnow.api.documentGroupTemplates.templates.create` | `write` | Add template to doc group template. |
| `documentGroupTemplates.update` | `signnow.api.documentGroupTemplates.update` | `write` | Edit doc group template. |
| `documents.attachment.download` | `signnow.api.documents.attachment.download` | `read` | Download document attachment. |
| `documents.brand.delete` | `signnow.api.documents.brand.delete` | `destructive` | Unassign brand from document. |
| `documents.brand.get` | `signnow.api.documents.brand.get` | `read` | Get brand of document. |
| `documents.brand.update` | `signnow.api.documents.brand.update` | `destructive` | Assign brand to document. |
| `documents.customHistoryEvent.create` | `signnow.api.documents.customHistoryEvent.create` | `write` | Add custom history event. |
| `documents.delete` | `signnow.api.documents.delete` | `destructive` | Delete document (DELETE /document/{document_id}). |
| `documents.download` | `signnow.api.documents.download` | `read` | Download document (GET /document/{document_id}/download). |
| `documents.downloadLink.create` | `signnow.api.documents.downloadLink.create` | `destructive` | Get document download link. |
| `documents.embeddedEditor.create` | `signnow.api.documents.embeddedEditor.create` | `destructive` | Create link for document. |
| `documents.embeddedInvites.create` | `signnow.api.documents.embeddedInvites.create` | `destructive` | Create embedded invite. |
| `documents.embeddedInvites.delete` | `signnow.api.documents.embeddedInvites.delete` | `destructive` | Delete embedded invites. |
| `documents.embeddedInvitesLink.create` | `signnow.api.documents.embeddedInvitesLink.create` | `destructive` | Generate embedded invite link. |
| `documents.embeddedSending.create` | `signnow.api.documents.embeddedSending.create` | `destructive` | Create link for document. |
| `documents.embeddedView.create` | `signnow.api.documents.embeddedView.create` | `destructive` | Create document embedded view link. |
| `documents.favorites.create` | `signnow.api.documents.favorites.create` | `write` | Mark document as favorite. |
| `documents.favorites.delete` | `signnow.api.documents.favorites.delete` | `destructive` | Remove document from favorites. |
| `documents.fieldextract.create` | `signnow.api.documents.fieldextract.create` | `write` | Upload document with tags. |
| `documents.fieldinvitecancel.update` | `signnow.api.documents.fieldinvitecancel.update` | `destructive` | Cancel invite (PUT /document/{document_id}/fieldinvitecancel). |
| `documents.fieldInvitesFullDecline.create` | `signnow.api.documents.fieldInvitesFullDecline.create` | `destructive` | Decline to sign a field invite. |
| `documents.fieldInvitesFullDecline.get` | `signnow.api.documents.fieldInvitesFullDecline.get` | `read` | Get the declined invite. |
| `documents.fields.get` | `signnow.api.documents.fields.get` | `read` | Get fields data from completed document. |
| `documents.freeFormInvites.get` | `signnow.api.documents.freeFormInvites.get` | `read` | Get freeform invites. |
| `documents.get` | `signnow.api.documents.get` | `read` | Get document (GET /document/{document_id}). |
| `documents.historyfull.get` | `signnow.api.documents.historyfull.get` | `read` | Get document history. |
| `documents.integrationObjects.create` | `signnow.api.documents.integrationObjects.create` | `write` | Add smart fields to template. |
| `documents.integrationObjects.delete` | `signnow.api.documents.integrationObjects.delete` | `destructive` | Delete smart fields from template. |
| `documents.integrationObjects.get` | `signnow.api.documents.integrationObjects.get` | `read` | Get smart fields from template. |
| `documents.integrationObjectSmartfields.create` | `signnow.api.documents.integrationObjectSmartfields.create` | `write` | Prefill smart fields. |
| `documents.invites.send` | `signnow.api.documents.invites.send` | `destructive` | Send document invite. |
| `documents.merge` | `signnow.api.documents.merge` | `write` | Merge documents (POST /document/merge). |
| `documents.metadata.get` | `signnow.api.documents.metadata.get` | `read` | Get metadata of a document. |
| `documents.metadata.update` | `signnow.api.documents.metadata.update` | `write` | Add metadata to a document. |
| `documents.move` | `signnow.api.documents.move` | `write` | Move document (POST /document/{document_id}/move). |
| `documents.prefillTexts.update` | `signnow.api.documents.prefillTexts.update` | `write` | Prefill text fields. |
| `documents.roles.delete` | `signnow.api.documents.roles.delete` | `destructive` | Unshare document from user. |
| `documents.roles.deleteMany` | `signnow.api.documents.roles.deleteMany` | `destructive` | Unshare document from all users. |
| `documents.roles.get` | `signnow.api.documents.roles.get` | `read` | Get document users (GET /v2/documents/{document_id}/roles). |
| `documents.scheduledInvite.create` | `signnow.api.documents.scheduledInvite.create` | `destructive` | Create scheduled invite. |
| `documents.scheduledInvite.delete` | `signnow.api.documents.scheduledInvite.delete` | `destructive` | Cancel scheduled invite. |
| `documents.scheduledInvite.send` | `signnow.api.documents.scheduledInvite.send` | `destructive` | Send scheduled invite. |
| `documents.scheduledInvite.update` | `signnow.api.documents.scheduledInvite.update` | `destructive` | Update scheduled invite. |
| `documents.templateRoutingDetail.get` | `signnow.api.documents.templateRoutingDetail.get` | `read` | Get template recipients. |
| `documents.templateRoutingDetail.update` | `signnow.api.documents.templateRoutingDetail.update` | `write` | Edit template recipients. |
| `documents.triggerFieldinvite.create` | `signnow.api.documents.triggerFieldinvite.create` | `destructive` | Replace signer: Step 3 - Send. |
| `documents.update` | `signnow.api.documents.update` | `destructive` | Add payment request field. |
| `documents.upload` | `signnow.api.documents.upload` | `write` | Upload document (POST /document). |
| `documents.url.create` | `signnow.api.documents.url.create` | `write` | Upload document from URL. |
| `favorites.get` | `signnow.api.favorites.get` | `read` | Retrieve all favorites. |
| `faxes.send` | `signnow.api.faxes.send` | `destructive` | Send fax (POST /v2/faxes/send). |
| `fieldInvite.create` | `signnow.api.fieldInvite.create` | `write` | Replace signer: Step 2 - Replace. |
| `fieldInvite.delete` | `signnow.api.fieldInvite.delete` | `destructive` | Replace signer: Step 1 - Delete. |
| `fieldinvite.resend` | `signnow.api.fieldinvite.resend` | `destructive` | Resend email invite. |
| `folders.documents.update` | `signnow.api.folders.documents.update` | `destructive` | Move documents in bulk. |
| `folders.documentTemplatesPinned.get` | `signnow.api.folders.documentTemplatesPinned.get` | `read` | Get pinned templates. |
| `folders.get` | `signnow.api.folders.get` | `read` | Get folder by id (GET /folder/{folder_id}). |
| `import.documentTemplates.create` | `signnow.api.import.documentTemplates.create` | `write` | Import template from DocuSign. |
| `invites.cancel` | `signnow.api.invites.cancel` | `destructive` | Cancel freeform invite. |
| `link.create` | `signnow.api.link.create` | `write` | Add smart fields values to redirect URI. |
| `merchantAccounts.create` | `signnow.api.merchantAccounts.create` | `write` | Connect to personal merchant account. |
| `merchantAccounts.delete` | `signnow.api.merchantAccounts.delete` | `destructive` | Delete personal merchant account. |
| `merchantAccounts.get` | `signnow.api.merchantAccounts.get` | `read` | Get personal merchant account. |
| `organizations.activity.get` | `signnow.api.organizations.activity.get` | `read` | Get organization activity. |
| `organizations.admins.create` | `signnow.api.organizations.admins.create` | `write` | Add moderator or admin. |
| `organizations.admins.delete` | `signnow.api.organizations.admins.delete` | `destructive` | Remove admin/moderator. |
| `organizations.admins.list` | `signnow.api.organizations.admins.list` | `read` | Get the list of admins. |
| `organizations.admins.update` | `signnow.api.organizations.admins.update` | `write` | Change admin/moderator role. |
| `organizations.adminsAccept.create` | `signnow.api.organizations.adminsAccept.create` | `destructive` | Accept invite to be admin. |
| `organizations.adminsDecline.create` | `signnow.api.organizations.adminsDecline.create` | `destructive` | Decline invite to be admin. |
| `organizations.allowedTeamAdmins.create` | `signnow.api.organizations.allowedTeamAdmins.create` | `write` | Set an allowed team admin. |
| `organizations.allowedTeamAdmins.get` | `signnow.api.organizations.allowedTeamAdmins.get` | `read` | Get allowed team admins. |
| `organizations.allowedTeamAdmins.update` | `signnow.api.organizations.allowedTeamAdmins.update` | `write` | Activate/deactivate allowed team admins. |
| `organizations.brand.delete` | `signnow.api.organizations.brand.delete` | `destructive` | Unassign brand from organization. |
| `organizations.brand.get` | `signnow.api.organizations.brand.get` | `read` | Get brand assigned to organization. |
| `organizations.brand.update` | `signnow.api.organizations.brand.update` | `destructive` | Assign brand to organization. |
| `organizations.brands.create` | `signnow.api.organizations.brands.create` | `write` | Create organization brand. |
| `organizations.brands.delete` | `signnow.api.organizations.brands.delete` | `destructive` | Delete an organization brand. |
| `organizations.brands.getOrganizationBrand` | `signnow.api.organizations.brands.getOrganizationBrand` | `read` | Get an organization brand. |
| `organizations.brands.getOrganizationBrands` | `signnow.api.organizations.brands.getOrganizationBrands` | `read` | Get organization brands. |
| `organizations.brands.update` | `signnow.api.organizations.brands.update` | `write` | Update an organization brand. |
| `organizations.brandsResourcesEditor.delete` | `signnow.api.organizations.brandsResourcesEditor.delete` | `destructive` | Delete org editor brand resource. |
| `organizations.brandsResourcesEditor.get` | `signnow.api.organizations.brandsResourcesEditor.get` | `read` | Get org editor brand resource. |
| `organizations.brandsResourcesEditor.update` | `signnow.api.organizations.brandsResourcesEditor.update` | `write` | Create org editor brand resource. |
| `organizations.brandsResourcesEmailGeneral.delete` | `signnow.api.organizations.brandsResourcesEmailGeneral.delete` | `destructive` | Delete org email general brand resource. |
| `organizations.brandsResourcesEmailGeneral.get` | `signnow.api.organizations.brandsResourcesEmailGeneral.get` | `read` | Get org email general brand resource. |
| `organizations.brandsResourcesEmailGeneral.update` | `signnow.api.organizations.brandsResourcesEmailGeneral.update` | `write` | Create org email general brand resource. |
| `organizations.brandsResourcesEmailInvite.delete` | `signnow.api.organizations.brandsResourcesEmailInvite.delete` | `destructive` | Delete org email invite brand resource. |
| `organizations.brandsResourcesEmailInvite.get` | `signnow.api.organizations.brandsResourcesEmailInvite.get` | `read` | Get org email invite brand resource. |
| `organizations.brandsResourcesEmailInvite.update` | `signnow.api.organizations.brandsResourcesEmailInvite.update` | `destructive` | Create org email invite brand resource. |
| `organizations.brandsResourcesEmailInviteCanceled.delete` | `signnow.api.organizations.brandsResourcesEmailInviteCanceled.delete` | `destructive` | Delete org email canceled brand resource. |
| `organizations.brandsResourcesEmailInviteCanceled.get` | `signnow.api.organizations.brandsResourcesEmailInviteCanceled.get` | `read` | Get org email canceled brand resource. |
| `organizations.brandsResourcesEmailInviteCanceled.update` | `signnow.api.organizations.brandsResourcesEmailInviteCanceled.update` | `destructive` | Create org email canceled brand resource. |
| `organizations.brandsResourcesEmailInviteCompleted.delete` | `signnow.api.organizations.brandsResourcesEmailInviteCompleted.delete` | `destructive` | Delete org email completed brand resource. |
| `organizations.brandsResourcesEmailInviteCompleted.get` | `signnow.api.organizations.brandsResourcesEmailInviteCompleted.get` | `read` | Get org email completed brand resource. |
| `organizations.brandsResourcesEmailInviteCompleted.update` | `signnow.api.organizations.brandsResourcesEmailInviteCompleted.update` | `write` | Create org email completed brand resource. |
| `organizations.brandsResourcesEmailInviteReassign.delete` | `signnow.api.organizations.brandsResourcesEmailInviteReassign.delete` | `destructive` | Delete org email reassign brand resource. |
| `organizations.brandsResourcesEmailInviteReassign.get` | `signnow.api.organizations.brandsResourcesEmailInviteReassign.get` | `read` | Get org email reassign brand resource. |
| `organizations.brandsResourcesEmailInviteReassign.update` | `signnow.api.organizations.brandsResourcesEmailInviteReassign.update` | `destructive` | Create org email reassign brand resource. |
| `organizations.brandsResourcesEmailInviteReminder.delete` | `signnow.api.organizations.brandsResourcesEmailInviteReminder.delete` | `destructive` | Delete org email reminder brand resource. |
| `organizations.brandsResourcesEmailInviteReminder.get` | `signnow.api.organizations.brandsResourcesEmailInviteReminder.get` | `read` | Get org email reminder brand resource. |
| `organizations.brandsResourcesEmailInviteReminder.update` | `signnow.api.organizations.brandsResourcesEmailInviteReminder.update` | `write` | Create org email reminder brand resource. |
| `organizations.brandsResourcesGeneral.delete` | `signnow.api.organizations.brandsResourcesGeneral.delete` | `destructive` | Delete org general brand resource. |
| `organizations.brandsResourcesGeneral.get` | `signnow.api.organizations.brandsResourcesGeneral.get` | `read` | Get org general brand resource. |
| `organizations.brandsResourcesGeneral.update` | `signnow.api.organizations.brandsResourcesGeneral.update` | `write` | Create org general brand resource. |
| `organizations.brandsResourcesLogo.create` | `signnow.api.organizations.brandsResourcesLogo.create` | `write` | Create org logo brand resource. |
| `organizations.brandsResourcesLogo.delete` | `signnow.api.organizations.brandsResourcesLogo.delete` | `destructive` | Delete org logo brand resource. |
| `organizations.brandsResourcesLogo.get` | `signnow.api.organizations.brandsResourcesLogo.get` | `read` | Get org logo brand resource. |
| `organizations.create` | `signnow.api.organizations.create` | `write` | Create organization. |
| `organizations.delete` | `signnow.api.organizations.delete` | `destructive` | Delete organization. |
| `organizations.documents.search` | `signnow.api.organizations.documents.search` | `read` | Get user's documents. |
| `organizations.get` | `signnow.api.organizations.get` | `read` | Get admin's organizations. |
| `organizations.logo.create` | `signnow.api.organizations.logo.create` | `write` | Upload organization logo. |
| `organizations.logo.delete` | `signnow.api.organizations.logo.delete` | `destructive` | Delete organization logo. |
| `organizations.members.create` | `signnow.api.organizations.members.create` | `write` | Add members (POST /v2/organizations/{org_id}/members). |
| `organizations.members.delete` | `signnow.api.organizations.members.delete` | `destructive` | Remove members (DELETE /v2/organizations/{org_id}/members/{user_id}). |
| `organizations.members.list` | `signnow.api.organizations.members.list` | `read` | Get the list of members. |
| `organizations.membersAccept.create` | `signnow.api.organizations.membersAccept.create` | `destructive` | Accept invite to organization. |
| `organizations.membersDecline.create` | `signnow.api.organizations.membersDecline.create` | `destructive` | Decline invite to organization. |
| `organizations.membersLastLogins.export` | `signnow.api.organizations.membersLastLogins.export` | `write` | Export last logins of members. |
| `organizations.membersLastLogins.get` | `signnow.api.organizations.membersLastLogins.get` | `read` | Get members' last logins. |
| `organizations.merchantaccount.create` | `signnow.api.organizations.merchantaccount.create` | `write` | Connect to merchant account. |
| `organizations.merchantaccount.delete` | `signnow.api.organizations.merchantaccount.delete` | `destructive` | Delete merchant account. |
| `organizations.merchantaccount.get` | `signnow.api.organizations.merchantaccount.get` | `read` | Get merchant account. |
| `organizations.move` | `signnow.api.organizations.move` | `write` | Move users across organizations. |
| `organizations.settings.get` | `signnow.api.organizations.settings.get` | `read` | Get organization settings. |
| `organizations.settings.update` | `signnow.api.organizations.settings.update` | `write` | Update organization settings. |
| `organizations.update` | `signnow.api.organizations.update` | `write` | Rename organization. |
| `organizations.usersActivity.export` | `signnow.api.organizations.usersActivity.export` | `write` | Export last activity of members. |
| `organizations.usersActivity.get` | `signnow.api.organizations.usersActivity.get` | `read` | Get users' activity. |
| `paidRequestLogs.export` | `signnow.api.paidRequestLogs.export` | `destructive` | Export paid request logs. |
| `paidRequestLogs.get` | `signnow.api.paidRequestLogs.get` | `destructive` | Get paid request logs. |
| `paidRequestMonthlyTotals.get` | `signnow.api.paidRequestMonthlyTotals.get` | `read` | Get monthly request totals. |
| `paidRequestTotals.get` | `signnow.api.paidRequestTotals.get` | `read` | Get paid requests (GET /v2/paid-request-totals). |
| `requestLogs.getLogs` | `signnow.api.requestLogs.getLogs` | `destructive` | Get logs (GET /request-logs). |
| `requestLogs.getRequestLog` | `signnow.api.requestLogs.getRequestLog` | `destructive` | Get request log (GET /request-logs/{request_id}). |
| `search.get` | `signnow.api.search.get` | `read` | Search for documents, templates, and document groups. |
| `sharedEntities.create` | `signnow.api.sharedEntities.create` | `write` | Share document (POST /v2/shared-entities). |
| `signingSessionSettings.create` | `signnow.api.signingSessionSettings.create` | `write` | Customize welcome message. |
| `signingSessionSettings.delete` | `signnow.api.signingSessionSettings.delete` | `destructive` | Reset welcome message to default. |
| `signingSessionSettings.get` | `signnow.api.signingSessionSettings.get` | `read` | Get welcome message. |
| `teams.admin.create` | `signnow.api.teams.admin.create` | `write` | Grant admin permissions. |
| `teams.admin.delete` | `signnow.api.teams.admin.delete` | `destructive` | Cancel admin permissions. |
| `teams.admins.get` | `signnow.api.teams.admins.get` | `read` | Get team admins (GET /v2/teams/{team_id}/admins). |
| `teams.create` | `signnow.api.teams.create` | `write` | Create a team (POST /team). |
| `teams.delete` | `signnow.api.teams.delete` | `destructive` | Delete team (DELETE /team/{team_id}). |
| `teams.getTeam` | `signnow.api.teams.getTeam` | `read` | Get team (GET /team/{team_id}). |
| `teams.getUserSTeams` | `signnow.api.teams.getUserSTeams` | `read` | Get user's teams (GET /v2/teams). |
| `teams.members.get` | `signnow.api.teams.members.get` | `read` | Get team members (GET /v2/teams/{team_id}/members). |
| `teams.request.create` | `signnow.api.teams.request.create` | `destructive` | Invite user to a team. |
| `teams.request.get` | `signnow.api.teams.request.get` | `read` | Get team invite (GET /team/{request_id}/request). |
| `teams.request.updateAcceptOrDeclineInvitationToATeam` | `signnow.api.teams.request.updateAcceptOrDeclineInvitationToATeam` | `write` | Accept or decline invitation to a team. |
| `teams.request.updateTeamInviteStatus` | `signnow.api.teams.request.updateTeamInviteStatus` | `destructive` | Update team invite status. |
| `teams.sharedDocumentFolder.create` | `signnow.api.teams.sharedDocumentFolder.create` | `write` | Enable Documents folder. |
| `teams.sharedDocumentFolder.delete` | `signnow.api.teams.sharedDocumentFolder.delete` | `destructive` | Disable Documents folder. |
| `teams.transferownership.create` | `signnow.api.teams.transferownership.create` | `write` | Change team primary admin. |
| `teams.update` | `signnow.api.teams.update` | `write` | Rename team (PUT /team/{team_id}). |
| `teams.user.delete` | `signnow.api.teams.user.delete` | `destructive` | Delete user from team. |
| `templates.bulkinvite.create` | `signnow.api.templates.bulkinvite.create` | `destructive` | Bulk invite (POST /template/{document_id}/bulkinvite). |
| `templates.copies.list` | `signnow.api.templates.copies.list` | `read` | Get list of documents from template. |
| `templates.copyDocumentFromTemplate` | `signnow.api.templates.copyDocumentFromTemplate` | `write` | Create document from template. |
| `templates.copyDuplicateATemplate` | `signnow.api.templates.copyDuplicateATemplate` | `write` | Duplicate a template. |
| `templates.create` | `signnow.api.templates.create` | `write` | Create template (POST /template). |
| `templates.roles.create` | `signnow.api.templates.roles.create` | `write` | Share template (POST /v2/templates/{template_id}/roles). |
| `templates.roles.delete` | `signnow.api.templates.roles.delete` | `destructive` | Remove access to template. |
| `templates.roles.get` | `signnow.api.templates.roles.get` | `read` | Get user role for template. |
| `templates.roles.update` | `signnow.api.templates.roles.update` | `write` | Update role for template. |
| `trash.delete` | `signnow.api.trash.delete` | `destructive` | Empty trash bin folder. |
| `users.documentgroups.get` | `signnow.api.users.documentgroups.get` | `read` | Get document groups. |
| `users.documentgroupTemplates.get` | `signnow.api.users.documentgroupTemplates.get` | `read` | Get doc group templates. |
| `users.folder.create` | `signnow.api.users.folder.create` | `write` | Create folder (POST /user/folder). |
| `users.folder.delete` | `signnow.api.users.folder.delete` | `destructive` | Delete folder (DELETE /user/folder/{folder_id}). |
| `users.folder.list` | `signnow.api.users.folder.list` | `read` | Get all folders (GET /user/folder). |
| `users.folder.update` | `signnow.api.users.folder.update` | `write` | Rename folder (PUT /user/folder/{folder_id}). |
| `users.getCurrent` | `signnow.api.users.getCurrent` | `read` | Get user info (GET /user). |
| `users.update` | `signnow.api.users.update` | `write` | Change user details. |
| `webhookSubscriptions.activate` | `signnow.api.webhookSubscriptions.activate` | `write` | Activate event subscription. |
| `webhookSubscriptions.callbacks.get` | `signnow.api.webhookSubscriptions.callbacks.get` | `destructive` | Get callback info by ID. |
| `webhookSubscriptions.callbacks.listListOfCallbacks` | `signnow.api.webhookSubscriptions.callbacks.listListOfCallbacks` | `destructive` | Get list of callbacks. |
| `webhookSubscriptions.callbacks.listListOfCallbacksByEventSubscription` | `signnow.api.webhookSubscriptions.callbacks.listListOfCallbacksByEventSubscription` | `destructive` | Get list of callbacks by event subscription. |
| `webhookSubscriptions.callbacks.resend` | `signnow.api.webhookSubscriptions.callbacks.resend` | `destructive` | Resend callback (POST /v2/event-subscriptions/{subscription_id}/callbacks/{callback_id}/resend). |
| `webhookSubscriptions.create` | `signnow.api.webhookSubscriptions.create` | `write` | Create event subscription. |
| `webhookSubscriptions.deactivate` | `signnow.api.webhookSubscriptions.deactivate` | `write` | Deactivate event subscription. |
| `webhookSubscriptions.delete` | `signnow.api.webhookSubscriptions.delete` | `destructive` | Delete event subscription. |
| `webhookSubscriptions.get` | `signnow.api.webhookSubscriptions.get` | `destructive` | Get subscription info. |
| `webhookSubscriptions.list` | `signnow.api.webhookSubscriptions.list` | `destructive` | Get list of event subscriptions. |
| `webhookSubscriptions.update` | `signnow.api.webhookSubscriptions.update` | `write` | Edit event subscription. |

## Auth

Auth: API key, OAuth 2.0 (default OAuth 2.0). Set `authType` on the plugin factory to pick one.

## Webhooks

Handles 100 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/signnow

## License

Apache-2.0
