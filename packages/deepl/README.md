# @corsair-dev/deepl

Translate text and documents, manage glossaries and translation memories, and inspect DeepL usage across 68 operations.

## Install

```bash
pnpm add @corsair-dev/deepl
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `admin.getAnalytics` | `deepl.api.admin.getAnalytics` | `read` | Get usage statistics as an admin. |
| `admin.getLanguagePairAnalytics` | `deepl.api.admin.getLanguagePairAnalytics` | `read` | Get language pair usage statistics as an admin. |
| `admin.listCustomTagAnalytics` | `deepl.api.admin.listCustomTagAnalytics` | `read` | Get custom tag usage statistics as an admin. |
| `bilingualGlossaries.create` | `deepl.api.bilingualGlossaries.create` | `write` | **For new integrations we recommend `POST /v3/glossaries`**, which supports multiple language pairs in a single glossary. |
| `bilingualGlossaries.delete` | `deepl.api.bilingualGlossaries.delete` | `destructive` | Deletes the specified glossary. |
| `bilingualGlossaries.get` | `deepl.api.bilingualGlossaries.get` | `read` | Retrieve Glossary Details. |
| `bilingualGlossaries.getEntries` | `deepl.api.bilingualGlossaries.getEntries` | `read` | Retrieve Glossary Entries. |
| `bilingualGlossaries.list` | `deepl.api.bilingualGlossaries.list` | `read` | List all glossaries and their meta-information, but not the glossary entries. |
| `developerKeys.create` | `deepl.api.developerKeys.create` | `destructive` | Create a developer key as an admin. |
| `developerKeys.deactivate` | `deepl.api.developerKeys.deactivate` | `destructive` | Deactivate a developer key as an admin. |
| `developerKeys.list` | `deepl.api.developerKeys.list` | `read` | Get all developer keys as an admin. |
| `developerKeys.rename` | `deepl.api.developerKeys.rename` | `write` | Rename a developer key as an admin. |
| `developerKeys.setUsageLimits` | `deepl.api.developerKeys.setUsageLimits` | `write` | Set developer key usage limits as an admin. |
| `documents.download` | `deepl.api.documents.download` | `destructive` | Download Translated Document. |
| `documents.getStatus` | `deepl.api.documents.getStatus` | `read` | Check Document Status. |
| `documents.translate` | `deepl.api.documents.translate` | `destructive` | Upload and Translate a Document. |
| `exampleDocuments.delete` | `deepl.api.exampleDocuments.delete` | `destructive` | Delete an example document. |
| `exampleDocuments.get` | `deepl.api.exampleDocuments.get` | `read` | Retrieve an example document. |
| `exampleDocuments.getJob` | `deepl.api.exampleDocuments.getJob` | `read` | Retrieve an import job. |
| `exampleDocuments.list` | `deepl.api.exampleDocuments.list` | `read` | List example documents. |
| `exampleDocuments.startImport` | `deepl.api.exampleDocuments.startImport` | `write` | Import an example document. |
| `glossaries.create` | `deepl.api.glossaries.create` | `write` | Create a glossary containing one or more dictionaries, each holding entries for a single source and target language pair. |
| `glossaries.delete` | `deepl.api.glossaries.delete` | `destructive` | Deletes the specified glossary. |
| `glossaries.deleteDictionary` | `deepl.api.glossaries.deleteDictionary` | `destructive` | Deletes the dictionary associated with the given language pair with the given glossary ID. |
| `glossaries.get` | `deepl.api.glossaries.get` | `read` | Retrieve Glossary Details. |
| `glossaries.getEntries` | `deepl.api.glossaries.getEntries` | `read` | Retrieve Glossary Entries. |
| `glossaries.list` | `deepl.api.glossaries.list` | `read` | List all glossaries and their meta-information, but not the glossary entries. |
| `glossaries.replaceDictionary` | `deepl.api.glossaries.replaceDictionary` | `write` | Replaces or creates a dictionary in the glossary with the specified entries. |
| `glossaries.update` | `deepl.api.glossaries.update` | `write` | Edit glossary details. |
| `languages.list` | `deepl.api.languages.list` | `read` | Returns languages supported by the specified DeepL API resource. |
| `languages.listResources` | `deepl.api.languages.listResources` | `read` | Retrieve Language Resources. |
| `qualityEvaluations.get` | `deepl.api.qualityEvaluations.get` | `read` | Poll for the evaluation result. |
| `spokenTerms.create` | `deepl.api.spokenTerms.create` | `write` | Create Spoken Terms collection. |
| `spokenTerms.delete` | `deepl.api.spokenTerms.delete` | `destructive` | Delete Spoken Terms collection. |
| `spokenTerms.deleteList` | `deepl.api.spokenTerms.deleteList` | `destructive` | Delete a term list for a specific language from the Spoken Terms collection. |
| `spokenTerms.get` | `deepl.api.spokenTerms.get` | `read` | Retrieve Spoken Terms collection details. |
| `spokenTerms.getEntries` | `deepl.api.spokenTerms.getEntries` | `read` | Retrieve Spoken Terms entries. |
| `spokenTerms.list` | `deepl.api.spokenTerms.list` | `read` | List all Spoken Terms collections. |
| `spokenTerms.replaceList` | `deepl.api.spokenTerms.replaceList` | `write` | Replace or create a term list. |
| `spokenTerms.update` | `deepl.api.spokenTerms.update` | `write` | Edit Spoken Terms collection details. |
| `styleProfiles.create` | `deepl.api.styleProfiles.create` | `write` | Create a style profile. |
| `styleProfiles.delete` | `deepl.api.styleProfiles.delete` | `destructive` | Delete a style profile. |
| `styleProfiles.get` | `deepl.api.styleProfiles.get` | `read` | Retrieve a style profile. |
| `styleProfiles.list` | `deepl.api.styleProfiles.list` | `read` | Retrieve a list of style profiles available to the authenticated account, newest first. |
| `styleProfiles.update` | `deepl.api.styleProfiles.update` | `write` | Update a style profile. |
| `styleRules.create` | `deepl.api.styleRules.create` | `write` | Create a style rule list. |
| `styleRules.createInstruction` | `deepl.api.styleRules.createInstruction` | `write` | Create a custom instruction. |
| `styleRules.delete` | `deepl.api.styleRules.delete` | `destructive` | Delete a style rule list. |
| `styleRules.deleteInstruction` | `deepl.api.styleRules.deleteInstruction` | `destructive` | Delete a custom instruction. |
| `styleRules.get` | `deepl.api.styleRules.get` | `read` | Get a style rule list. |
| `styleRules.getInstruction` | `deepl.api.styleRules.getInstruction` | `read` | Get a custom instruction. |
| `styleRules.list` | `deepl.api.styleRules.list` | `read` | Retrieve style rule lists. |
| `styleRules.update` | `deepl.api.styleRules.update` | `write` | Update a style rule list's name. |
| `styleRules.updateConfiguredRules` | `deepl.api.styleRules.updateConfiguredRules` | `write` | Replace configured rules for a style rule list. |
| `styleRules.updateInstruction` | `deepl.api.styleRules.updateInstruction` | `write` | Replace a custom instruction. |
| `text.correct` | `deepl.api.text.correct` | `destructive` | Fix spelling and grammar errors in one or more texts. |
| `text.rephrase` | `deepl.api.text.rephrase` | `destructive` | Rewrite one or more texts to improve fluency and readability, optionally targeting a specific writing style or tone. |
| `text.translate` | `deepl.api.text.translate` | `destructive` | Translate one or more text strings into a target language. |
| `translationMemories.delete` | `deepl.api.translationMemories.delete` | `destructive` | Delete a translation memory. |
| `translationMemories.get` | `deepl.api.translationMemories.get` | `read` | Retrieve a translation memory. |
| `translationMemories.getJob` | `deepl.api.translationMemories.getJob` | `read` | Retrieve an import or export job. |
| `translationMemories.list` | `deepl.api.translationMemories.list` | `read` | List translation memories. |
| `translationMemories.listSegments` | `deepl.api.translationMemories.listSegments` | `read` | List translation memory segments. |
| `translationMemories.startExport` | `deepl.api.translationMemories.startExport` | `write` | Export a translation memory. |
| `translationMemories.startImport` | `deepl.api.translationMemories.startImport` | `write` | Import a translation memory. |
| `usage.get` | `deepl.api.usage.get` | `read` | Check Usage and Limits. |
| `voice.createRealtimeSession` | `deepl.api.voice.createRealtimeSession` | `destructive` | Create a real-time voice session and return the WebSocket URL and ephemeral token used to stream audio. |
| `voice.reconnect` | `deepl.api.voice.reconnect` | `destructive` | Request Reconnection. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/deepl

## License

Apache-2.0
