# @corsair-dev/oneflow

Manage contracts, participants, workspaces, contacts, templates and contract data.

## Install

```bash
pnpm add @corsair-dev/oneflow
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `accounts.getAccountRelatedInformation` | `oneflow.api.accounts.getAccountRelatedInformation` | `read` | Get account-related information. |
| `accounts.getIntegrationExtensions` | `oneflow.api.accounts.getIntegrationExtensions` | `read` | Get integration extensions. |
| `contacts.createContact` | `oneflow.api.contacts.createContact` | `write` | Create a contact. |
| `contacts.deleteContact` | `oneflow.api.contacts.deleteContact` | `destructive` | Delete a contact by ID. |
| `contacts.getContact` | `oneflow.api.contacts.getContact` | `read` | Get a contact by ID. |
| `contacts.getContactsInWorkspace` | `oneflow.api.contacts.getContactsInWorkspace` | `read` | Get Contacts in a workspace. |
| `contacts.updateContact` | `oneflow.api.contacts.updateContact` | `write` | Update a contact by ID. |
| `contracts.addProductToProductGroup` | `oneflow.api.contracts.addProductToProductGroup` | `write` | Add a product to a product group. |
| `contracts.aiExtractInImportedContract` | `oneflow.api.contracts.aiExtractInImportedContract` | `destructive` | AI Extract in an imported contract by ID. |
| `contracts.copyContract` | `oneflow.api.contracts.copyContract` | `write` | Copy a contract. |
| `contracts.createAccessLink` | `oneflow.api.contracts.createAccessLink` | `destructive` | Create an access link. |
| `contracts.createComment` | `oneflow.api.contracts.createComment` | `destructive` | Create a contract comment and notify any listed participants. |
| `contracts.createContract` | `oneflow.api.contracts.createContract` | `write` | Create a contract. |
| `contracts.createLink` | `oneflow.api.contracts.createLink` | `destructive` | Create a link. |
| `contracts.createParticipant` | `oneflow.api.contracts.createParticipant` | `destructive` | Create a participant. |
| `contracts.createParty` | `oneflow.api.contracts.createParty` | `destructive` | Create a party. |
| `contracts.createReminder` | `oneflow.api.contracts.createReminder` | `destructive` | Create a reminder. |
| `contracts.createTemplateFromContract` | `oneflow.api.contracts.createTemplateFromContract` | `write` | Create a template from a contract. |
| `contracts.declineContract` | `oneflow.api.contracts.declineContract` | `destructive` | Decline a contract by ID. |
| `contracts.deleteContract` | `oneflow.api.contracts.deleteContract` | `destructive` | Delete a contract by ID. |
| `contracts.deleteContractLinkByLinkId` | `oneflow.api.contracts.deleteContractLinkByLinkId` | `destructive` | Delete a contract link by link ID. |
| `contracts.deleteParticipant` | `oneflow.api.contracts.deleteParticipant` | `destructive` | Delete a participant by ID. |
| `contracts.deleteParty` | `oneflow.api.contracts.deleteParty` | `destructive` | Delete a party by ID. |
| `contracts.deleteProductInProductGroup` | `oneflow.api.contracts.deleteProductInProductGroup` | `destructive` | Delete a product in a product group. |
| `contracts.deleteReminder` | `oneflow.api.contracts.deleteReminder` | `destructive` | Delete a reminder by ID. |
| `contracts.getContract` | `oneflow.api.contracts.getContract` | `read` | Get a contract by ID. |
| `contracts.getContractComment` | `oneflow.api.contracts.getContractComment` | `read` | Get a contract comment by ID. |
| `contracts.getContractDataField` | `oneflow.api.contracts.getContractDataField` | `read` | Get a contract data field by ID. |
| `contracts.getContractDataFields` | `oneflow.api.contracts.getContractDataFields` | `read` | Get contract data fields. |
| `contracts.getContractEvent` | `oneflow.api.contracts.getContractEvent` | `read` | Get a contract event by ID. |
| `contracts.getContractFile` | `oneflow.api.contracts.getContractFile` | `read` | Get a contract file by ID. |
| `contracts.getContractFiles` | `oneflow.api.contracts.getContractFiles` | `read` | Get contract files. |
| `contracts.getContractImageGroup` | `oneflow.api.contracts.getContractImageGroup` | `read` | Get a contract image group by ID. |
| `contracts.getContractImageGroupsWithImages` | `oneflow.api.contracts.getContractImageGroupsWithImages` | `read` | Get contract image groups with images. |
| `contracts.getContracts` | `oneflow.api.contracts.getContracts` | `read` | Get contracts. |
| `contracts.getParticipant` | `oneflow.api.contracts.getParticipant` | `read` | Get a participant by ID. |
| `contracts.getParties` | `oneflow.api.contracts.getParties` | `read` | Get parties. |
| `contracts.getParty` | `oneflow.api.contracts.getParty` | `read` | Get a party by ID. |
| `contracts.getProduct` | `oneflow.api.contracts.getProduct` | `read` | Get a product by ID. |
| `contracts.getProductGroup` | `oneflow.api.contracts.getProductGroup` | `read` | Get a product group by ID. |
| `contracts.getProductGroupsInContract` | `oneflow.api.contracts.getProductGroupsInContract` | `read` | Get product groups in a contract. |
| `contracts.getProductInProductGroup` | `oneflow.api.contracts.getProductInProductGroup` | `read` | Get a product in a product group. |
| `contracts.getProductsInContract` | `oneflow.api.contracts.getProductsInContract` | `read` | Get products in a contract. |
| `contracts.getReminder` | `oneflow.api.contracts.getReminder` | `read` | Get a reminder by ID. |
| `contracts.getReminders` | `oneflow.api.contracts.getReminders` | `read` | Get reminders. |
| `contracts.importContract` | `oneflow.api.contracts.importContract` | `write` | Import a contract. |
| `contracts.listContractComments` | `oneflow.api.contracts.listContractComments` | `read` | List contract comments. |
| `contracts.markContractAsSigned` | `oneflow.api.contracts.markContractAsSigned` | `destructive` | Mark contract as signed by ID. |
| `contracts.moveContract` | `oneflow.api.contracts.moveContract` | `write` | Move a contract by ID. |
| `contracts.publishContract` | `oneflow.api.contracts.publishContract` | `destructive` | Publish a contract by ID. |
| `contracts.startDraftApprovalWorkflowOfContract` | `oneflow.api.contracts.startDraftApprovalWorkflowOfContract` | `destructive` | Start draft approval workflow of a contract. |
| `contracts.updateContract` | `oneflow.api.contracts.updateContract` | `destructive` | Update a contract by ID. |
| `contracts.updateContractDataFieldValue` | `oneflow.api.contracts.updateContractDataFieldValue` | `destructive` | Update a contract data field value. |
| `contracts.updateContractDataFieldValues` | `oneflow.api.contracts.updateContractDataFieldValues` | `destructive` | Update contract data field values. |
| `contracts.updateImageGroup` | `oneflow.api.contracts.updateImageGroup` | `write` | Update an image group by ID. |
| `contracts.updateListOfProductGroups` | `oneflow.api.contracts.updateListOfProductGroups` | `write` | Update a list of product groups. |
| `contracts.updateParticipant` | `oneflow.api.contracts.updateParticipant` | `destructive` | Update a participant by ID. |
| `contracts.updateParty` | `oneflow.api.contracts.updateParty` | `destructive` | Update a party by ID. |
| `contracts.updateProduct` | `oneflow.api.contracts.updateProduct` | `write` | Update a product by ID. |
| `contracts.updateProductGroup` | `oneflow.api.contracts.updateProductGroup` | `write` | Update a product group by ID. |
| `contracts.updateProductInProductGroup` | `oneflow.api.contracts.updateProductInProductGroup` | `write` | Update a product in a product group. |
| `contracts.updateReminder` | `oneflow.api.contracts.updateReminder` | `destructive` | Update a reminder by ID. |
| `folders.createFolder` | `oneflow.api.folders.createFolder` | `write` | Create a folder. |
| `folders.deleteFolder` | `oneflow.api.folders.deleteFolder` | `destructive` | Delete a folder by ID. |
| `folders.getFolders` | `oneflow.api.folders.getFolders` | `read` | Get Folders. |
| `folders.updateFolder` | `oneflow.api.folders.updateFolder` | `write` | Update a folder by ID. |
| `integrationBlueprints.createIntegrationBlueprint` | `oneflow.api.integrationBlueprints.createIntegrationBlueprint` | `write` | Create an integration blueprint. |
| `integrationBlueprints.createIntegrationBlueprintField` | `oneflow.api.integrationBlueprints.createIntegrationBlueprintField` | `write` | Create an integration blueprint field. |
| `integrationBlueprints.deleteIntegrationBlueprint` | `oneflow.api.integrationBlueprints.deleteIntegrationBlueprint` | `destructive` | Delete an integration blueprint by ID. |
| `integrationBlueprints.deleteIntegrationBlueprintField` | `oneflow.api.integrationBlueprints.deleteIntegrationBlueprintField` | `destructive` | Delete an integration blueprint field by ID. |
| `integrationBlueprints.getIntegrationBlueprint` | `oneflow.api.integrationBlueprints.getIntegrationBlueprint` | `read` | Get an integration blueprint by ID. |
| `integrationBlueprints.getIntegrationBlueprintFields` | `oneflow.api.integrationBlueprints.getIntegrationBlueprintFields` | `read` | Get integration blueprint fields. |
| `integrationBlueprints.getIntegrationBlueprints` | `oneflow.api.integrationBlueprints.getIntegrationBlueprints` | `read` | Get integration blueprints. |
| `integrationBlueprints.updateIntegrationBlueprint` | `oneflow.api.integrationBlueprints.updateIntegrationBlueprint` | `write` | Update an integration blueprint by ID. |
| `integrationBlueprints.updateIntegrationBlueprintField` | `oneflow.api.integrationBlueprints.updateIntegrationBlueprintField` | `write` | Update an integration blueprint field by ID. |
| `integrationBlueprints.updateIntegrationBlueprintFields` | `oneflow.api.integrationBlueprints.updateIntegrationBlueprintFields` | `write` | Update integration blueprint fields. |
| `logs.getLogs` | `oneflow.api.logs.getLogs` | `read` | Get logs. |
| `ping.checkApiAvailability` | `oneflow.api.ping.checkApiAvailability` | `read` | Check API availability. |
| `playbooks.getPlaybook` | `oneflow.api.playbooks.getPlaybook` | `read` | Get a playbook by ID. |
| `playbooks.getPlaybooks` | `oneflow.api.playbooks.getPlaybooks` | `read` | Get playbooks. |
| `tags.createTag` | `oneflow.api.tags.createTag` | `write` | Create a tag. |
| `tags.deleteTag` | `oneflow.api.tags.deleteTag` | `destructive` | Delete a tag by ID. |
| `tags.getTag` | `oneflow.api.tags.getTag` | `read` | Get a tag by ID. |
| `tags.getTags` | `oneflow.api.tags.getTags` | `read` | Get tags. |
| `tags.updateTag` | `oneflow.api.tags.updateTag` | `write` | Update a tag by ID. |
| `templates.getTemplate` | `oneflow.api.templates.getTemplate` | `read` | Get a template by ID. |
| `templates.getTemplateFile` | `oneflow.api.templates.getTemplateFile` | `read` | Get a template file by ID. |
| `templates.getTemplates` | `oneflow.api.templates.getTemplates` | `read` | Get templates. |
| `templateTypes.createTemplateType` | `oneflow.api.templateTypes.createTemplateType` | `write` | Create a template type. |
| `templateTypes.deleteTemplateTypeDataField` | `oneflow.api.templateTypes.deleteTemplateTypeDataField` | `destructive` | Delete a template type data field by ID. |
| `templateTypes.getTemplateType` | `oneflow.api.templateTypes.getTemplateType` | `read` | Get template type by ID. |
| `templateTypes.getTemplateTypes` | `oneflow.api.templateTypes.getTemplateTypes` | `read` | Get template types. |
| `templateTypes.updateTemplateTypeDataFields` | `oneflow.api.templateTypes.updateTemplateTypeDataFields` | `write` | Update template type data fields. |
| `users.getUsersInAccount` | `oneflow.api.users.getUsersInAccount` | `read` | Get users in an account. |
| `webhooks.createWebhook` | `oneflow.api.webhooks.createWebhook` | `destructive` | Create a webhook. |
| `webhooks.deleteWebhook` | `oneflow.api.webhooks.deleteWebhook` | `destructive` | Delete a webhook by ID. |
| `webhooks.getWebhook` | `oneflow.api.webhooks.getWebhook` | `read` | Get a webhook by ID. |
| `webhooks.getWebhooks` | `oneflow.api.webhooks.getWebhooks` | `read` | Get webhooks. |
| `webhooks.updateWebhook` | `oneflow.api.webhooks.updateWebhook` | `destructive` | Update a webhook by ID. |
| `workspaces.getWorkspace` | `oneflow.api.workspaces.getWorkspace` | `read` | Get a workspace by ID. |
| `workspaces.getWorkspaces` | `oneflow.api.workspaces.getWorkspaces` | `read` | Get workspaces. |

## Auth

Store the Oneflow API token and user email for each connected account.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/oneflow

## License

Apache-2.0
