# @corsair-dev/qualtrics

Create and maintain Qualtrics surveys, inspect their response schema, and export responses.

## Install

```bash
pnpm add @corsair-dev/qualtrics
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `blocks.create` | `qualtrics.api.blocks.create` | `write` | Create a survey block and set its questions and options. |
| `blocks.delete` | `qualtrics.api.blocks.delete` | `destructive` | Permanently delete a block from the survey definition. |
| `blocks.get` | `qualtrics.api.blocks.get` | `read` | Read the elements and options of one survey block. |
| `blocks.update` | `qualtrics.api.blocks.update` | `destructive` | Update a survey block and set its questions and options. |
| `definitions.get` | `qualtrics.api.definitions.get` | `read` | Get a survey definition, including questions and blocks. Request qsf to retrieve the QSF representation. |
| `flows.get` | `qualtrics.api.flows.get` | `read` | Read the survey flow that controls which blocks a respondent sees. |
| `languages.get` | `qualtrics.api.languages.get` | `read` | List the languages available in a survey. |
| `languages.update` | `qualtrics.api.languages.update` | `destructive` | Replace the set of enabled survey languages. |
| `metadata.get` | `qualtrics.api.metadata.get` | `read` | Get the name, language, owner, status, and lifecycle dates of a survey. |
| `metadata.update` | `qualtrics.api.metadata.update` | `destructive` | Update survey metadata, including its name, status, and lifecycle dates. Status can activate a survey. |
| `options.get` | `qualtrics.api.options.get` | `read` | Read the survey presentation and response options. Credential fields are removed. |
| `questions.create` | `qualtrics.api.questions.create` | `write` | Create a survey question, including its text and choices. |
| `questions.delete` | `qualtrics.api.questions.delete` | `destructive` | Delete a question from a survey permanently. |
| `questions.get` | `qualtrics.api.questions.get` | `read` | Fetch a survey question by its QID. |
| `questions.list` | `qualtrics.api.questions.list` | `read` | List questions in a survey definition. |
| `questions.update` | `qualtrics.api.questions.update` | `destructive` | Update a survey question, including its text and choices. |
| `quotaGroups.delete` | `qualtrics.api.quotaGroups.delete` | `destructive` | Delete a survey quota group. |
| `quotaGroups.get` | `qualtrics.api.quotaGroups.get` | `read` | Fetch the thresholds and quota membership of one quota group. |
| `quotaGroups.list` | `qualtrics.api.quotaGroups.list` | `read` | List quota groups. Continue from nextPage with skipToken. |
| `quotas.delete` | `qualtrics.api.quotas.delete` | `destructive` | Delete a quota and its recorded count. |
| `quotas.get` | `qualtrics.api.quotas.get` | `read` | Fetch a quota and its current count from a survey. |
| `quotas.list` | `qualtrics.api.quotas.list` | `read` | Page through survey quotas using pageSize and skipToken. |
| `responseExports.download` | `qualtrics.api.responseExports.download` | `read` | Download the file for a completed response export. |
| `responseExports.getProgress` | `qualtrics.api.responseExports.getProgress` | `read` | Poll a survey response export. When status is complete, pass fileId to responseExports.download. |
| `responseExports.listFilters` | `qualtrics.api.responseExports.listFilters` | `read` | List the survey response export filters. |
| `responseExports.start` | `qualtrics.api.responseExports.start` | `write` | Start preparing a survey response export. Use the returned progressId to poll responseExports.getProgress. |
| `responseFiles.delete` | `qualtrics.api.responseFiles.delete` | `destructive` | Delete an attachment uploaded with a survey response. |
| `responseFiles.download` | `qualtrics.api.responseFiles.download` | `read` | Download a file uploaded with a survey response. |
| `responseImports.getProgress` | `qualtrics.api.responseImports.getProgress` | `read` | Get the current status and percentage of a survey response import. |
| `responseImports.start` | `qualtrics.api.responseImports.start` | `destructive` | Import survey responses from a CSV file URL. An existing import can produce HTTP 429. |
| `responses.delete` | `qualtrics.api.responses.delete` | `destructive` | Permanently delete a response. Set decrementQuotas to adjust its associated counts. |
| `responses.get` | `qualtrics.api.responses.get` | `read` | Retrieve one completed response with its values, labels, and displayed fields. |
| `responses.getSchema` | `qualtrics.api.responses.getSchema` | `read` | Retrieve the custom JSON schema for a survey response. |
| `responses.update` | `qualtrics.api.responses.update` | `destructive` | Update embedded data for an existing response, optionally setting a new recorded date. |
| `subscriptions.delete` | `qualtrics.api.subscriptions.delete` | `destructive` | Remove a Qualtrics event subscription. |
| `subscriptions.get` | `qualtrics.api.subscriptions.get` | `read` | Read the topics and delivery settings for an event subscription. |
| `subscriptions.list` | `qualtrics.api.subscriptions.list` | `read` | List existing Qualtrics event subscriptions using offset. |
| `surveys.create` | `qualtrics.api.surveys.create` | `write` | Create a survey project and its initial question block. |
| `surveys.delete` | `qualtrics.api.surveys.delete` | `destructive` | Permanently delete a survey and its responses. |
| `surveys.get` | `qualtrics.api.surveys.get` | `read` | Fetch a survey and its top-level metadata. |
| `surveys.list` | `qualtrics.api.surveys.list` | `read` | List surveys the API user can access. Use offset from the nextPage link to load the next page. |
| `surveys.update` | `qualtrics.api.surveys.update` | `destructive` | Change the survey name, activation, expiration, or owner. Activation or ownership changes affect other users. |
| `translations.get` | `qualtrics.api.translations.get` | `read` | Retrieve the survey translations for a language. |
| `versions.create` | `qualtrics.api.versions.create` | `destructive` | Save a new version. Published can publish it immediately. |
| `versions.get` | `qualtrics.api.versions.get` | `read` | Fetch one version of the survey definition. |
| `versions.list` | `qualtrics.api.versions.list` | `read` | List stored versions of a survey definition. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 5 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/qualtrics

## License

Apache-2.0
