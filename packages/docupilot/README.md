# @corsair-dev/docupilot

Generate documents and manage Docupilot templates, deliveries, workflows, files and eSignature envelopes.

## Install

```bash
pnpm add @corsair-dev/docupilot
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `batches.cancel` | `docupilot.api.batches.cancel` | `destructive` | Cancel a bulk generation task. |
| `batches.get` | `docupilot.api.batches.get` | `read` | Get bulk generation task. |
| `batches.getDraft` | `docupilot.api.batches.getDraft` | `read` | Get a task saved as draft. |
| `batches.getMapping` | `docupilot.api.batches.getMapping` | `read` | Get the column mapping for a delimited bulk upload. |
| `batches.list` | `docupilot.api.batches.list` | `read` | List bulk generation tasks. |
| `batches.trigger` | `docupilot.api.batches.trigger` | `destructive` | Queue a prepared batch. Docupilot charges one document per row. Corsair checks the draft before submission and limits this operation to 100 rows. |
| `batches.updateDraft` | `docupilot.api.batches.updateDraft` | `write` | Update the delimiter and field mapping for an existing draft batch. |
| `batches.upload` | `docupilot.api.batches.upload` | `write` | Upload a CSV as a draft batch. The response returns row_count and the suggested field mapping for reviewing the batch before generation. |
| `contentBlocks.copy` | `docupilot.api.contentBlocks.copy` | `write` | Create a copy of an existing reusable content block. |
| `contentBlocks.create` | `docupilot.api.contentBlocks.create` | `write` | Create a reusable content block in a template library. |
| `contentBlocks.delete` | `docupilot.api.contentBlocks.delete` | `destructive` | Delete a content block. |
| `contentBlocks.download` | `docupilot.api.contentBlocks.download` | `read` | Download content block file. |
| `contentBlocks.get` | `docupilot.api.contentBlocks.get` | `read` | Retrieve a reusable content block. |
| `contentBlocks.getByKey` | `docupilot.api.contentBlocks.getByKey` | `read` | Get content block detail by API name (key). |
| `contentBlocks.getSchema` | `docupilot.api.contentBlocks.getSchema` | `read` | Get content block schema. |
| `contentBlocks.getTestData` | `docupilot.api.contentBlocks.getTestData` | `read` | Get test data used for testing content block. |
| `contentBlocks.list` | `docupilot.api.contentBlocks.list` | `read` | Get list of content blocks. |
| `contentBlocks.listTemplates` | `docupilot.api.contentBlocks.listTemplates` | `read` | List content block templates. |
| `contentBlocks.preview` | `docupilot.api.contentBlocks.preview` | `read` | Preview content block file. |
| `contentBlocks.setEditorVersion` | `docupilot.api.contentBlocks.setEditorVersion` | `write` | Update the content block editor version between v1 and v2. |
| `contentBlocks.test` | `docupilot.api.contentBlocks.test` | `destructive` | Test a content block. |
| `contentBlocks.update` | `docupilot.api.contentBlocks.update` | `write` | Update content_block. |
| `contentBlocks.updateContent` | `docupilot.api.contentBlocks.updateContent` | `destructive` | Update content block data. |
| `deliveries.addAttachments` | `docupilot.api.deliveries.addAttachments` | `destructive` | upload email delivery attachments. |
| `deliveries.create` | `docupilot.api.deliveries.create` | `destructive` | Add a configured delivery to a document template. Email deliveries require an account ID and an array of recipient addresses. |
| `deliveries.delete` | `docupilot.api.deliveries.delete` | `destructive` | Remove a delivery from its document template. |
| `deliveries.deleteAttachment` | `docupilot.api.deliveries.deleteAttachment` | `destructive` | delete email delivery attachment. |
| `deliveries.downloadAttachment` | `docupilot.api.deliveries.downloadAttachment` | `read` | download delivery attachment. |
| `deliveries.get` | `docupilot.api.deliveries.get` | `read` | Retrieve delivery metadata for a document template. Callback credentials and webhook destinations are omitted. |
| `deliveries.list` | `docupilot.api.deliveries.list` | `read` | Get deliveries configured under this template. |
| `deliveries.update` | `docupilot.api.deliveries.update` | `destructive` | Replace settings for a template delivery. Email deliveries require an account ID and an array of recipient addresses. |
| `deliveries.upgradeDocusign` | `docupilot.api.deliveries.upgradeDocusign` | `destructive` | Upgrade docusign delivery api version. |
| `documents.generate` | `docupilot.api.documents.generate` | `destructive` | Generate document from template. Each generated or delivered document uses one document from the monthly quota. |
| `documents.getTestData` | `docupilot.api.documents.getTestData` | `read` | Get test data used for testing template. |
| `documents.suggestTestData` | `docupilot.api.documents.suggestTestData` | `read` | Generates a test data used for testing template. |
| `documents.test` | `docupilot.api.documents.test` | `destructive` | Test document generation. |
| `domains.get` | `docupilot.api.domains.get` | `read` | Get a configured domain and its current verification status. |
| `domains.verify` | `docupilot.api.domains.verify` | `write` | Verify a workspace domain using its configured DNS record. |
| `envelopeDocuments.add` | `docupilot.api.envelopeDocuments.add` | `destructive` | Add documents to an envelope. |
| `envelopeDocuments.delete` | `docupilot.api.envelopeDocuments.delete` | `destructive` | Delete an envelope document. |
| `envelopeDocuments.download` | `docupilot.api.envelopeDocuments.download` | `destructive` | Download envelope file. |
| `envelopeDocuments.downloadAttachment` | `docupilot.api.envelopeDocuments.downloadAttachment` | `read` | Download an individual attachment. |
| `envelopeDocuments.preview` | `docupilot.api.envelopeDocuments.preview` | `read` | Download the preview bytes for a document in an eSignature envelope. |
| `envelopeDocuments.update` | `docupilot.api.envelopeDocuments.update` | `destructive` | Update envelope document. |
| `envelopeRecipients.create` | `docupilot.api.envelopeRecipients.create` | `destructive` | Create a new envelope recipient. |
| `envelopeRecipients.delete` | `docupilot.api.envelopeRecipients.delete` | `destructive` | Delete an envelope recipient. |
| `envelopeRecipients.downloadAttachments` | `docupilot.api.envelopeRecipients.downloadAttachments` | `read` | Download all attachments of an envelope recipient as a zip file. |
| `envelopeRecipients.list` | `docupilot.api.envelopeRecipients.list` | `read` | Get list of envelope recipients. |
| `envelopeRecipients.update` | `docupilot.api.envelopeRecipients.update` | `destructive` | Partial update of envelope recipient. |
| `envelopes.cancel` | `docupilot.api.envelopes.cancel` | `destructive` | Cancel an eSignature envelope and stop the signing workflow. |
| `envelopes.countByStatus` | `docupilot.api.envelopes.countByStatus` | `read` | Get envelope count grouped by status. |
| `envelopes.create` | `docupilot.api.envelopes.create` | `destructive` | Create a new envelope. |
| `envelopes.delete` | `docupilot.api.envelopes.delete` | `destructive` | Delete a envelope permanently from trash. |
| `envelopes.export` | `docupilot.api.envelopes.export` | `read` | Export envelope documents. |
| `envelopes.get` | `docupilot.api.envelopes.get` | `read` | details of an envelope. |
| `envelopes.getHistory` | `docupilot.api.envelopes.getHistory` | `read` | List the recorded events and actions for an eSignature envelope. |
| `envelopes.getResponses` | `docupilot.api.envelopes.getResponses` | `read` | Get consolidated field responses for an envelope. |
| `envelopes.getSigningLink` | `docupilot.api.envelopes.getSigningLink` | `destructive` | Get signing link for the envelope (sender self-sign). |
| `envelopes.list` | `docupilot.api.envelopes.list` | `read` | Get list of envelopes. |
| `envelopes.listTrash` | `docupilot.api.envelopes.listTrash` | `read` | List all envelopes in trash. |
| `envelopes.restore` | `docupilot.api.envelopes.restore` | `destructive` | Restore a envelope from trash. |
| `envelopes.send` | `docupilot.api.envelopes.send` | `destructive` | Send an Envelope. Sending an envelope uses one eSignature credit. |
| `envelopes.sendCopy` | `docupilot.api.envelopes.sendCopy` | `destructive` | send copy via email. |
| `envelopes.sendReminder` | `docupilot.api.envelopes.sendReminder` | `destructive` | Send a reminder for Envelope Signers. |
| `envelopes.trash` | `docupilot.api.envelopes.trash` | `destructive` | Move envelope to trash. |
| `envelopes.update` | `docupilot.api.envelopes.update` | `destructive` | Update envelope config. |
| `extensions.get` | `docupilot.api.extensions.get` | `read` | Get extension config by unique id. |
| `extensions.run` | `docupilot.api.extensions.run` | `destructive` | Execute extension by unique id. Each generated or delivered document uses one document from the monthly quota. |
| `files.append` | `docupilot.api.files.append` | `destructive` | Append supported files into a single PDF and return the configured output. Processing may consume workspace document credits. Processing costs one merge credit. Use test=true for a watermarked result without deducting merge credits. |
| `files.convert` | `docupilot.api.files.convert` | `destructive` | Convert source files to the selected format using the workspace document service. Processing may consume workspace document credits. Processing costs one merge credit. Use test=true for a watermarked result without deducting merge credits. |
| `files.transformPdf` | `docupilot.api.files.transformPdf` | `destructive` | Create an output PDF using the supplied page transformations. Processing may consume workspace document credits. Processing costs one merge credit. Use test=true for a watermarked result without deducting merge credits. |
| `folders.create` | `docupilot.api.folders.create` | `write` | Create a folder to organize templates and documents. |
| `folders.delete` | `docupilot.api.folders.delete` | `destructive` | This operation moves all templates under this folder to home directory. |
| `folders.list` | `docupilot.api.folders.list` | `read` | Get list of folders. |
| `folders.update` | `docupilot.api.folders.update` | `write` | Update the settings of an existing workspace folder. |
| `history.export` | `docupilot.api.history.export` | `write` | Create export history task. |
| `history.list` | `docupilot.api.history.list` | `read` | Get created documents history. |
| `history.listExports` | `docupilot.api.history.listExports` | `read` | Get created export history. |
| `history.listMerges` | `docupilot.api.history.listMerges` | `read` | Get created documents merge history. |
| `history.retryDelivery` | `docupilot.api.history.retryDelivery` | `destructive` | Retry delivery of a previously generated document. Each generated or delivered document uses one document from the monthly quota. |
| `mergeLinks.create` | `docupilot.api.mergeLinks.create` | `destructive` | Create a link that anyone who knows the path can use to generate documents. A request to the public merge link uses one document from the monthly quota per generated file. |
| `mergeLinks.delete` | `docupilot.api.mergeLinks.delete` | `destructive` | delete a Docupilot mergeLinks resource. |
| `mergeLinks.list` | `docupilot.api.mergeLinks.list` | `destructive` | URL to create document will be {host}/{path}. |
| `organization.get` | `docupilot.api.organization.get` | `read` | get current organization details. |
| `team.list` | `docupilot.api.team.list` | `read` | List all team members. |
| `templates.copy` | `docupilot.api.templates.copy` | `write` | Copy template including preferences, deliveries. |
| `templates.create` | `docupilot.api.templates.create` | `write` | Create a template to use for subsequent document generation. |
| `templates.delete` | `docupilot.api.templates.delete` | `destructive` | Delete a template permanently from trash. |
| `templates.download` | `docupilot.api.templates.download` | `read` | Download template file. |
| `templates.get` | `docupilot.api.templates.get` | `read` | Get the details of an existing document template. |
| `templates.getSchema` | `docupilot.api.templates.getSchema` | `read` | Get template schema. |
| `templates.list` | `docupilot.api.templates.list` | `read` | Get list of templates. |
| `templates.listAll` | `docupilot.api.templates.listAll` | `read` | Will return all templates without pagination, excluding templates in trashed. |
| `templates.listTrash` | `docupilot.api.templates.listTrash` | `read` | List all templates in trash. |
| `templates.migrateNativeSyntax` | `docupilot.api.templates.migrateNativeSyntax` | `destructive` | Migrate DocuSign template to native signature delivery. |
| `templates.moveMany` | `docupilot.api.templates.moveMany` | `write` | Move templates to another folder. |
| `templates.preview` | `docupilot.api.templates.preview` | `read` | Download the rendered preview bytes for a document template. |
| `templates.publish` | `docupilot.api.templates.publish` | `destructive` | Publish latest template version. |
| `templates.restore` | `docupilot.api.templates.restore` | `destructive` | Restore a template from trash. |
| `templates.setEditorVersion` | `docupilot.api.templates.setEditorVersion` | `write` | Update the template editor version between v1 and v2. |
| `templates.trash` | `docupilot.api.templates.trash` | `destructive` | Move template to trash. |
| `templates.update` | `docupilot.api.templates.update` | `write` | Update the metadata and settings for an existing template. |
| `templates.updateContent` | `docupilot.api.templates.updateContent` | `destructive` | Update template content. |
| `templateVersions.copy` | `docupilot.api.templateVersions.copy` | `destructive` | Copy template from version including preferences, deliveries. |
| `templateVersions.download` | `docupilot.api.templateVersions.download` | `read` | Download template version file. |
| `templateVersions.get` | `docupilot.api.templateVersions.get` | `read` | Get one template version. |
| `templateVersions.list` | `docupilot.api.templateVersions.list` | `read` | Get list of template versions. |
| `templateVersions.listMinor` | `docupilot.api.templateVersions.listMinor` | `read` | Get template minor versions. |
| `templateVersions.publish` | `docupilot.api.templateVersions.publish` | `destructive` | Set a template version to live version. |
| `templateVersions.rename` | `docupilot.api.templateVersions.rename` | `write` | Update template version name. |
| `templateVersions.restore` | `docupilot.api.templateVersions.restore` | `destructive` | Restore template version. |
| `templateVersions.toggleStarred` | `docupilot.api.templateVersions.toggleStarred` | `write` | Toggle template version starred. |
| `users.getMe` | `docupilot.api.users.getMe` | `read` | Return profile details for the authenticated Docupilot user. |
| `wordAddIn.editTemplate` | `docupilot.api.wordAddIn.editTemplate` | `destructive` | Send selected Word content and editing instructions to Docupilot AI and return the proposed edit. The provider does not publish a per-request AI cost for this route. |
| `wordAddIn.listPromptSuggestions` | `docupilot.api.wordAddIn.listPromptSuggestions` | `destructive` | Generate prompt suggestions from a Word document title, headings and optional first page. The provider does not publish a per-request AI cost for this route. |
| `workflows.run` | `docupilot.api.workflows.run` | `destructive` | Queue a published workflow with its JSON input fields and return its run ID. Each generated or delivered document uses one document from the monthly quota. |
| `workspaces.list` | `docupilot.api.workspaces.list` | `read` | List workspaces available to the authenticated user. |

## Auth

Configure a Docupilot API key and secret before calling the API. Store base64(apiKey:apiSecret) and the workspace ID on the connected account. The key option is available for the default tenant.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/docupilot

## License

Apache-2.0
