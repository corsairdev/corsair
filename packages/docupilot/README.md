# @corsair-dev/docupilot

Generate documents and manage Docupilot templates, deliveries, workflows, files and eSignature envelopes.

## Install

```bash
pnpm add @corsair-dev/docupilot
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `batches.cancel` | `docupilot.api.batches.cancel` | `destructive` | Cancel a bulk generation task in the connected Docupilot workspace. |
| `batches.get` | `docupilot.api.batches.get` | `read` | Get bulk generation task in the connected Docupilot workspace. |
| `batches.getDraft` | `docupilot.api.batches.getDraft` | `read` | Get a task saved as draft in the connected Docupilot workspace. |
| `batches.getMapping` | `docupilot.api.batches.getMapping` | `read` | Get Mapping Data based on Delimiter in the connected Docupilot workspace. |
| `batches.list` | `docupilot.api.batches.list` | `read` | List bulk generation tasks in the connected Docupilot workspace. |
| `contentBlocks.copy` | `docupilot.api.contentBlocks.copy` | `destructive` | Copy content block in the connected Docupilot workspace. |
| `contentBlocks.create` | `docupilot.api.contentBlocks.create` | `destructive` | Create content_block in the connected Docupilot workspace. |
| `contentBlocks.delete` | `docupilot.api.contentBlocks.delete` | `destructive` | Delete a content block in the connected Docupilot workspace. |
| `contentBlocks.download` | `docupilot.api.contentBlocks.download` | `destructive` | Download content block file in the connected Docupilot workspace. |
| `contentBlocks.get` | `docupilot.api.contentBlocks.get` | `read` | Get one content_block in the connected Docupilot workspace. |
| `contentBlocks.getByKey` | `docupilot.api.contentBlocks.getByKey` | `read` | Get content block detail by API name (key) in the connected Docupilot workspace. |
| `contentBlocks.getSchema` | `docupilot.api.contentBlocks.getSchema` | `read` | Get content block schema in the connected Docupilot workspace. |
| `contentBlocks.getTestData` | `docupilot.api.contentBlocks.getTestData` | `read` | Get test data used for testing content block in the connected Docupilot workspace. |
| `contentBlocks.list` | `docupilot.api.contentBlocks.list` | `read` | Get list of content blocks in the connected Docupilot workspace. |
| `contentBlocks.listTemplates` | `docupilot.api.contentBlocks.listTemplates` | `read` | List content block templates in the connected Docupilot workspace. |
| `contentBlocks.preview` | `docupilot.api.contentBlocks.preview` | `destructive` | Preview content block file in the connected Docupilot workspace. |
| `contentBlocks.setEditorVersion` | `docupilot.api.contentBlocks.setEditorVersion` | `write` | Update the content block editor version between v1 and v2 in the connected Docupilot workspace. |
| `contentBlocks.test` | `docupilot.api.contentBlocks.test` | `destructive` | Test a content block in the connected Docupilot workspace. |
| `contentBlocks.update` | `docupilot.api.contentBlocks.update` | `destructive` | Update content_block in the connected Docupilot workspace. |
| `contentBlocks.updateContent` | `docupilot.api.contentBlocks.updateContent` | `destructive` | Update content block data in the connected Docupilot workspace. |
| `deliveries.addAttachments` | `docupilot.api.deliveries.addAttachments` | `destructive` | upload email delivery attachments in the connected Docupilot workspace. |
| `deliveries.create` | `docupilot.api.deliveries.create` | `destructive` | Create delivery in the connected Docupilot workspace. |
| `deliveries.delete` | `docupilot.api.deliveries.delete` | `destructive` | Delete delivery in the connected Docupilot workspace. |
| `deliveries.deleteAttachment` | `docupilot.api.deliveries.deleteAttachment` | `destructive` | delete email delivery attachment in the connected Docupilot workspace. |
| `deliveries.downloadAttachment` | `docupilot.api.deliveries.downloadAttachment` | `destructive` | download delivery attachment in the connected Docupilot workspace. |
| `deliveries.get` | `docupilot.api.deliveries.get` | `read` | Get delivery in the connected Docupilot workspace. |
| `deliveries.list` | `docupilot.api.deliveries.list` | `read` | Get deliveries configured under this template in the connected Docupilot workspace. |
| `deliveries.update` | `docupilot.api.deliveries.update` | `destructive` | Update delivery in the connected Docupilot workspace. |
| `deliveries.upgradeDocusign` | `docupilot.api.deliveries.upgradeDocusign` | `destructive` | Upgrade docusign delivery api version in the connected Docupilot workspace. |
| `documents.generate` | `docupilot.api.documents.generate` | `destructive` | Generate document from template in the connected Docupilot workspace. |
| `documents.getTestData` | `docupilot.api.documents.getTestData` | `read` | Get test data used for testing template in the connected Docupilot workspace. |
| `documents.suggestTestData` | `docupilot.api.documents.suggestTestData` | `read` | Generates a test data used for testing template in the connected Docupilot workspace. |
| `documents.test` | `docupilot.api.documents.test` | `destructive` | Test document generation in the connected Docupilot workspace. |
| `domains.get` | `docupilot.api.domains.get` | `read` | Get one domain in the connected Docupilot workspace. |
| `domains.verify` | `docupilot.api.domains.verify` | `destructive` | verify domain in the connected Docupilot workspace. |
| `envelopeDocuments.add` | `docupilot.api.envelopeDocuments.add` | `destructive` | Add documents to an envelope in the connected Docupilot workspace. |
| `envelopeDocuments.delete` | `docupilot.api.envelopeDocuments.delete` | `destructive` | Delete an envelope document in the connected Docupilot workspace. |
| `envelopeDocuments.download` | `docupilot.api.envelopeDocuments.download` | `destructive` | Download envelope file in the connected Docupilot workspace. |
| `envelopeDocuments.downloadAttachment` | `docupilot.api.envelopeDocuments.downloadAttachment` | `destructive` | Download an individual attachment in the connected Docupilot workspace. |
| `envelopeDocuments.preview` | `docupilot.api.envelopeDocuments.preview` | `destructive` | Preview Envelope in the connected Docupilot workspace. |
| `envelopeDocuments.update` | `docupilot.api.envelopeDocuments.update` | `destructive` | Update envelope document in the connected Docupilot workspace. |
| `envelopeRecipients.create` | `docupilot.api.envelopeRecipients.create` | `destructive` | Create a new envelope recipient in the connected Docupilot workspace. |
| `envelopeRecipients.delete` | `docupilot.api.envelopeRecipients.delete` | `destructive` | Delete an envelope recipient in the connected Docupilot workspace. |
| `envelopeRecipients.downloadAttachments` | `docupilot.api.envelopeRecipients.downloadAttachments` | `destructive` | Download all attachments of an envelope recipient as a zip file in the connected Docupilot workspace. |
| `envelopeRecipients.list` | `docupilot.api.envelopeRecipients.list` | `read` | Get list of envelope recipients in the connected Docupilot workspace. |
| `envelopeRecipients.update` | `docupilot.api.envelopeRecipients.update` | `destructive` | Partial update of envelope recipient in the connected Docupilot workspace. |
| `envelopes.cancel` | `docupilot.api.envelopes.cancel` | `destructive` | Cancel an Envelope in the connected Docupilot workspace. |
| `envelopes.countByStatus` | `docupilot.api.envelopes.countByStatus` | `read` | Get envelope count grouped by status in the connected Docupilot workspace. |
| `envelopes.create` | `docupilot.api.envelopes.create` | `destructive` | Create a new envelope in the connected Docupilot workspace. |
| `envelopes.delete` | `docupilot.api.envelopes.delete` | `destructive` | Delete a envelope permanently from trash in the connected Docupilot workspace. |
| `envelopes.export` | `docupilot.api.envelopes.export` | `destructive` | Export envelope documents in the connected Docupilot workspace. |
| `envelopes.get` | `docupilot.api.envelopes.get` | `read` | details of an envelope in the connected Docupilot workspace. |
| `envelopes.getHistory` | `docupilot.api.envelopes.getHistory` | `read` | envelope history in the connected Docupilot workspace. |
| `envelopes.getResponses` | `docupilot.api.envelopes.getResponses` | `destructive` | Get consolidated field responses for an envelope in the connected Docupilot workspace. |
| `envelopes.getSigningLink` | `docupilot.api.envelopes.getSigningLink` | `destructive` | Get signing link for the envelope (sender self-sign) in the connected Docupilot workspace. |
| `envelopes.list` | `docupilot.api.envelopes.list` | `read` | Get list of envelopes in the connected Docupilot workspace. |
| `envelopes.listTrash` | `docupilot.api.envelopes.listTrash` | `read` | List all envelopes in trash in the connected Docupilot workspace. |
| `envelopes.restore` | `docupilot.api.envelopes.restore` | `destructive` | Restore a envelope from trash in the connected Docupilot workspace. |
| `envelopes.send` | `docupilot.api.envelopes.send` | `destructive` | Send an Envelope in the connected Docupilot workspace. |
| `envelopes.sendCopy` | `docupilot.api.envelopes.sendCopy` | `destructive` | send copy via email in the connected Docupilot workspace. |
| `envelopes.sendReminder` | `docupilot.api.envelopes.sendReminder` | `destructive` | Send a reminder for Envelope Signers in the connected Docupilot workspace. |
| `envelopes.trash` | `docupilot.api.envelopes.trash` | `destructive` | Move envelope to trash in the connected Docupilot workspace. |
| `envelopes.update` | `docupilot.api.envelopes.update` | `destructive` | Update envelope config in the connected Docupilot workspace. |
| `extensions.get` | `docupilot.api.extensions.get` | `read` | Get extension config by unique id in the connected Docupilot workspace. |
| `extensions.run` | `docupilot.api.extensions.run` | `destructive` | Execute extension by unique id in the connected Docupilot workspace. |
| `files.append` | `docupilot.api.files.append` | `destructive` | Append supported files into a single PDF and return the configured output. Processing may consume workspace document credits. |
| `files.convert` | `docupilot.api.files.convert` | `destructive` | Convert source files to the selected format using the workspace document service. Processing may consume workspace document credits. |
| `files.transformPdf` | `docupilot.api.files.transformPdf` | `destructive` | Create an output PDF using the supplied page transformations. Processing may consume workspace document credits. |
| `folders.create` | `docupilot.api.folders.create` | `write` | Create a folder in the connected Docupilot workspace. |
| `folders.delete` | `docupilot.api.folders.delete` | `destructive` | This operation moves all templates under this folder to home directory. |
| `folders.list` | `docupilot.api.folders.list` | `read` | Get list of folders in the connected Docupilot workspace. |
| `folders.update` | `docupilot.api.folders.update` | `write` | Updates a folder in the connected Docupilot workspace. |
| `history.export` | `docupilot.api.history.export` | `destructive` | Create export history task in the connected Docupilot workspace. |
| `history.list` | `docupilot.api.history.list` | `read` | Get created documents history in the connected Docupilot workspace. |
| `history.listExports` | `docupilot.api.history.listExports` | `read` | Get created export history in the connected Docupilot workspace. |
| `history.listMerges` | `docupilot.api.history.listMerges` | `read` | Get created documents merge history in the connected Docupilot workspace. |
| `history.retryDelivery` | `docupilot.api.history.retryDelivery` | `destructive` | retry failed documents delivery in the connected Docupilot workspace. |
| `mergeLinks.create` | `docupilot.api.mergeLinks.create` | `destructive` | Create a link that anyone who knows the path can use to generate documents. |
| `mergeLinks.delete` | `docupilot.api.mergeLinks.delete` | `destructive` | delete a Docupilot mergeLinks resource in the connected Docupilot workspace. |
| `mergeLinks.list` | `docupilot.api.mergeLinks.list` | `destructive` | URL to create document will be {host}/{path}. |
| `organization.get` | `docupilot.api.organization.get` | `read` | get current organization details in the connected Docupilot workspace. |
| `team.list` | `docupilot.api.team.list` | `read` | List all team members in the connected Docupilot workspace. |
| `templates.copy` | `docupilot.api.templates.copy` | `destructive` | Copy template including preferences, deliveries in the connected Docupilot workspace. |
| `templates.create` | `docupilot.api.templates.create` | `destructive` | Create template in the connected Docupilot workspace. |
| `templates.delete` | `docupilot.api.templates.delete` | `destructive` | Delete a template permanently from trash in the connected Docupilot workspace. |
| `templates.download` | `docupilot.api.templates.download` | `destructive` | Download template file in the connected Docupilot workspace. |
| `templates.get` | `docupilot.api.templates.get` | `read` | Get one template in the connected Docupilot workspace. |
| `templates.getSchema` | `docupilot.api.templates.getSchema` | `read` | Get template schema in the connected Docupilot workspace. |
| `templates.list` | `docupilot.api.templates.list` | `read` | Get list of templates in the connected Docupilot workspace. |
| `templates.listAll` | `docupilot.api.templates.listAll` | `read` | Will return all templates without pagination, excluding templates in trashed. |
| `templates.listTrash` | `docupilot.api.templates.listTrash` | `read` | List all templates in trash in the connected Docupilot workspace. |
| `templates.migrateNativeSyntax` | `docupilot.api.templates.migrateNativeSyntax` | `destructive` | Migrate DocuSign template to native signature delivery in the connected Docupilot workspace. |
| `templates.moveMany` | `docupilot.api.templates.moveMany` | `destructive` | Move templates to another folder. |
| `templates.preview` | `docupilot.api.templates.preview` | `destructive` | Preview template in the connected Docupilot workspace. |
| `templates.publish` | `docupilot.api.templates.publish` | `destructive` | Publish latest template version in the connected Docupilot workspace. |
| `templates.restore` | `docupilot.api.templates.restore` | `destructive` | Restore a template from trash in the connected Docupilot workspace. |
| `templates.setEditorVersion` | `docupilot.api.templates.setEditorVersion` | `write` | Update the template editor version between v1 and v2 in the connected Docupilot workspace. |
| `templates.trash` | `docupilot.api.templates.trash` | `destructive` | Move template to trash in the connected Docupilot workspace. |
| `templates.update` | `docupilot.api.templates.update` | `destructive` | Update template in the connected Docupilot workspace. |
| `templates.updateContent` | `docupilot.api.templates.updateContent` | `destructive` | Update template content in the connected Docupilot workspace. |
| `templateVersions.copy` | `docupilot.api.templateVersions.copy` | `destructive` | Copy template from version including preferences, deliveries in the connected Docupilot workspace. |
| `templateVersions.download` | `docupilot.api.templateVersions.download` | `destructive` | Download template version file in the connected Docupilot workspace. |
| `templateVersions.get` | `docupilot.api.templateVersions.get` | `read` | Get one template version in the connected Docupilot workspace. |
| `templateVersions.list` | `docupilot.api.templateVersions.list` | `read` | Get list of template versions in the connected Docupilot workspace. |
| `templateVersions.listMinor` | `docupilot.api.templateVersions.listMinor` | `read` | Get template minor versions in the connected Docupilot workspace. |
| `templateVersions.publish` | `docupilot.api.templateVersions.publish` | `destructive` | Set a template version to live version in the connected Docupilot workspace. |
| `templateVersions.rename` | `docupilot.api.templateVersions.rename` | `write` | Update template version name in the connected Docupilot workspace. |
| `templateVersions.restore` | `docupilot.api.templateVersions.restore` | `destructive` | Restore template version in the connected Docupilot workspace. |
| `templateVersions.toggleStarred` | `docupilot.api.templateVersions.toggleStarred` | `write` | Toggle template version starred in the connected Docupilot workspace. |
| `users.getMe` | `docupilot.api.users.getMe` | `read` | Return profile details for the authenticated Docupilot user. |
| `workflows.run` | `docupilot.api.workflows.run` | `destructive` | Queue a published workflow with its JSON input fields and return its run ID. |
| `workspaces.list` | `docupilot.api.workspaces.list` | `read` | List workspaces available to the authenticated user. |

## Auth

Configure a Docupilot API key and secret before calling the API. Set the key option to base64(apiKey:apiSecret) and configure the workspace ID for workspace-scoped operations.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/docupilot

## License

Apache-2.0
