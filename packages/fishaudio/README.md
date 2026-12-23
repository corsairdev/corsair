# @corsair-dev/fishaudio

Generate and transcribe speech and manage Fish Audio voice models and phone agents with 105 operations.

## Install

```bash
pnpm add @corsair-dev/fishaudio
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `agents.clone` | `fishaudio.api.agents.clone` | `write` | Clone Agent on the Fish Audio account. |
| `agents.create` | `fishaudio.api.agents.create` | `write` | Create Agent on the Fish Audio account. |
| `agents.delete` | `fishaudio.api.agents.delete` | `destructive` | Delete Agent on the Fish Audio account. |
| `agents.deployments.list` | `fishaudio.api.agents.deployments.list` | `read` | List Deployments on the Fish Audio account. |
| `agents.get` | `fishaudio.api.agents.get` | `read` | Get Agent on the Fish Audio account. |
| `agents.getConfig` | `fishaudio.api.agents.getConfig` | `read` | Get Draft Config on the Fish Audio account. |
| `agents.getWidget` | `fishaudio.api.agents.getWidget` | `read` | Get Widget Config on the Fish Audio account. |
| `agents.list` | `fishaudio.api.agents.list` | `read` | List Agents on the Fish Audio account. |
| `agents.publish` | `fishaudio.api.agents.publish` | `destructive` | Publish Agent on the Fish Audio account. |
| `agents.testBatches.cancel` | `fishaudio.api.agents.testBatches.cancel` | `write` | Cancel Test Batch on the Fish Audio account. |
| `agents.testBatches.get` | `fishaudio.api.agents.testBatches.get` | `read` | Get Test Batch on the Fish Audio account. |
| `agents.testBatches.list` | `fishaudio.api.agents.testBatches.list` | `read` | List Test Batches on the Fish Audio account. |
| `agents.testBatches.update` | `fishaudio.api.agents.testBatches.update` | `write` | Update Test Batch on the Fish Audio account. |
| `agents.testLlm` | `fishaudio.api.agents.testLlm` | `destructive` | Test Custom LLM Endpoint. |
| `agents.tests.delete` | `fishaudio.api.agents.tests.delete` | `destructive` | Detach Test on the Fish Audio account. |
| `agents.tests.replace` | `fishaudio.api.agents.tests.replace` | `write` | Attach Test on the Fish Audio account. |
| `agents.tests.run` | `fishaudio.api.agents.tests.run` | `destructive` | Run Tests on the Fish Audio account. |
| `agents.tools.list` | `fishaudio.api.agents.tools.list` | `read` | List Test Tools on the Fish Audio account. |
| `agents.update` | `fishaudio.api.agents.update` | `write` | Update Agent on the Fish Audio account. |
| `agents.updateConfig` | `fishaudio.api.agents.updateConfig` | `destructive` | Update Draft Config on the Fish Audio account. |
| `agents.versions.get` | `fishaudio.api.agents.versions.get` | `read` | Get Agent Version on the Fish Audio account. |
| `agents.versions.list` | `fishaudio.api.agents.versions.list` | `read` | List Agent Versions on the Fish Audio account. |
| `agents.versions.rollback` | `fishaudio.api.agents.versions.rollback` | `destructive` | Roll Back To Version. |
| `agents.versions.update` | `fishaudio.api.agents.versions.update` | `write` | Update Version Labels. |
| `apiKeys.get` | `fishaudio.api.apiKeys.get` | `read` | Introspect the calling API key. |
| `auditLogs.list` | `fishaudio.api.auditLogs.list` | `read` | List audit events on the Fish Audio account. |
| `availablePhoneNumbers.list` | `fishaudio.api.availablePhoneNumbers.list` | `read` | Search Available Phone Numbers. |
| `backgroundSounds.create` | `fishaudio.api.backgroundSounds.create` | `write` | Create Background Sound. |
| `backgroundSounds.delete` | `fishaudio.api.backgroundSounds.delete` | `destructive` | Delete Background Sound. |
| `backgroundSounds.list` | `fishaudio.api.backgroundSounds.list` | `read` | List Background Sounds. |
| `knowledgeFolders.create` | `fishaudio.api.knowledgeFolders.create` | `write` | Create Knowledge Folder. |
| `knowledgeFolders.delete` | `fishaudio.api.knowledgeFolders.delete` | `destructive` | Delete Knowledge Folder. |
| `knowledgeFolders.list` | `fishaudio.api.knowledgeFolders.list` | `read` | List Knowledge Folders. |
| `knowledgeFolders.update` | `fishaudio.api.knowledgeFolders.update` | `write` | Rename Knowledge Folder. |
| `knowledgeSources.create` | `fishaudio.api.knowledgeSources.create` | `write` | Create Knowledge Source. |
| `knowledgeSources.delete` | `fishaudio.api.knowledgeSources.delete` | `destructive` | Delete Knowledge Source. |
| `knowledgeSources.get` | `fishaudio.api.knowledgeSources.get` | `read` | Get Knowledge Source. |
| `knowledgeSources.list` | `fishaudio.api.knowledgeSources.list` | `read` | List Knowledge Sources. |
| `knowledgeSources.listAgents` | `fishaudio.api.knowledgeSources.listAgents` | `read` | List Agents Using Knowledge Source. |
| `knowledgeSources.update` | `fishaudio.api.knowledgeSources.update` | `write` | Update Knowledge Source. |
| `llmModels.list` | `fishaudio.api.llmModels.list` | `read` | List LLM Models on the Fish Audio account. |
| `phoneCalls.place` | `fishaudio.api.phoneCalls.place` | `destructive` | Create Phone Call on the Fish Audio account. |
| `phoneNumbers.create` | `fishaudio.api.phoneNumbers.create` | `destructive` | Purchase or Import Phone Number. |
| `phoneNumbers.delete` | `fishaudio.api.phoneNumbers.delete` | `destructive` | Release Phone Number. |
| `phoneNumbers.get` | `fishaudio.api.phoneNumbers.get` | `read` | Get Phone Number on the Fish Audio account. |
| `phoneNumbers.list` | `fishaudio.api.phoneNumbers.list` | `read` | List Phone Numbers on the Fish Audio account. |
| `phoneNumbers.update` | `fishaudio.api.phoneNumbers.update` | `destructive` | Update Phone Number on the Fish Audio account. |
| `phoneNumbers.updateSip` | `fishaudio.api.phoneNumbers.updateSip` | `destructive` | Update SIP Number Config. |
| `pronunciationDictionaries.create` | `fishaudio.api.pronunciationDictionaries.create` | `write` | Create a pronunciation dictionary. |
| `pronunciationDictionaries.delete` | `fishaudio.api.pronunciationDictionaries.delete` | `destructive` | Delete (archive) a pronunciation dictionary. |
| `pronunciationDictionaries.get` | `fishaudio.api.pronunciationDictionaries.get` | `read` | Get a pronunciation dictionary. |
| `pronunciationDictionaries.list` | `fishaudio.api.pronunciationDictionaries.list` | `read` | List pronunciation dictionaries. |
| `pronunciationDictionaries.update` | `fishaudio.api.pronunciationDictionaries.update` | `write` | Update a pronunciation dictionary. |
| `pronunciationDictionaries.versions.compare` | `fishaudio.api.pronunciationDictionaries.versions.compare` | `read` | Compare two versions. |
| `pronunciationDictionaries.versions.delete` | `fishaudio.api.pronunciationDictionaries.versions.delete` | `destructive` | Delete (archive) a version. |
| `pronunciationDictionaries.versions.get` | `fishaudio.api.pronunciationDictionaries.versions.get` | `read` | Get a version on the Fish Audio account. |
| `pronunciationDictionaries.versions.list` | `fishaudio.api.pronunciationDictionaries.versions.list` | `read` | List versions on the Fish Audio account. |
| `pronunciationDictionaries.versions.publish` | `fishaudio.api.pronunciationDictionaries.versions.publish` | `destructive` | Publish a version on the Fish Audio account. |
| `sessions.create` | `fishaudio.api.sessions.create` | `destructive` | Create Agent Session. |
| `sessions.end` | `fishaudio.api.sessions.end` | `destructive` | End Agent Session on the Fish Audio account. |
| `sessions.get` | `fishaudio.api.sessions.get` | `read` | Get Agent Session on the Fish Audio account. |
| `sessions.getRecording` | `fishaudio.api.sessions.getRecording` | `destructive` | Get Agent Session Recording. |
| `sessions.list` | `fishaudio.api.sessions.list` | `read` | List Agent Sessions on the Fish Audio account. |
| `sessions.listen` | `fishaudio.api.sessions.listen` | `destructive` | Listen to Live Agent Session. |
| `sessions.rerunAnalysis` | `fishaudio.api.sessions.rerunAnalysis` | `destructive` | Rerun Session Analysis. |
| `speech.infill` | `fishaudio.api.speech.infill` | `destructive` | Audio Infill on the Fish Audio account. |
| `speech.synthesize` | `fishaudio.api.speech.synthesize` | `destructive` | Text to Speech on the Fish Audio account. |
| `speech.synthesizeWithTimestamps` | `fishaudio.api.speech.synthesizeWithTimestamps` | `destructive` | Text to Speech Stream with Timestamps. |
| `speech.transcribe` | `fishaudio.api.speech.transcribe` | `destructive` | Speech to Text on the Fish Audio account. |
| `testFolders.create` | `fishaudio.api.testFolders.create` | `write` | Create Test Folder on the Fish Audio account. |
| `testFolders.delete` | `fishaudio.api.testFolders.delete` | `destructive` | Delete Test Folder on the Fish Audio account. |
| `testFolders.list` | `fishaudio.api.testFolders.list` | `read` | List Test Folders on the Fish Audio account. |
| `testFolders.update` | `fishaudio.api.testFolders.update` | `write` | Rename Test Folder on the Fish Audio account. |
| `testRuns.get` | `fishaudio.api.testRuns.get` | `read` | Get Test Run on the Fish Audio account. |
| `testRuns.list` | `fishaudio.api.testRuns.list` | `read` | List Test Runs on the Fish Audio account. |
| `tests.create` | `fishaudio.api.tests.create` | `write` | Create Test on the Fish Audio account. |
| `tests.delete` | `fishaudio.api.tests.delete` | `destructive` | Delete Test on the Fish Audio account. |
| `tests.get` | `fishaudio.api.tests.get` | `read` | Get Test on the Fish Audio account. |
| `tests.list` | `fishaudio.api.tests.list` | `read` | List Tests on the Fish Audio account. |
| `tests.update` | `fishaudio.api.tests.update` | `write` | Update Test on the Fish Audio account. |
| `testSettings.get` | `fishaudio.api.testSettings.get` | `read` | Get Test Settings on the Fish Audio account. |
| `testSettings.update` | `fishaudio.api.testSettings.update` | `write` | Update Test Settings. |
| `tokens.mint` | `fishaudio.api.tokens.mint` | `destructive` | Mint a short-lived single-use ephemeral token (`ek-fish-...`). |
| `tools.create` | `fishaudio.api.tools.create` | `write` | Create Tool on the Fish Audio account. |
| `tools.delete` | `fishaudio.api.tools.delete` | `destructive` | Delete Tool on the Fish Audio account. |
| `tools.deletePreviousSecret` | `fishaudio.api.tools.deletePreviousSecret` | `destructive` | Revoke Previous Tool Signing Secret. |
| `tools.deleteSigningSecret` | `fishaudio.api.tools.deleteSigningSecret` | `destructive` | Disable Tool Signing. |
| `tools.get` | `fishaudio.api.tools.get` | `read` | Get Tool on the Fish Audio account. |
| `tools.list` | `fishaudio.api.tools.list` | `read` | List Tools on the Fish Audio account. |
| `tools.listAgents` | `fishaudio.api.tools.listAgents` | `read` | List Agents Using Tool. |
| `tools.rotateSigningSecret` | `fishaudio.api.tools.rotateSigningSecret` | `destructive` | Rotate Tool Signing Secret. |
| `tools.test` | `fishaudio.api.tools.test` | `destructive` | Test Tool on the Fish Audio account. |
| `tools.update` | `fishaudio.api.tools.update` | `write` | Update Tool on the Fish Audio account. |
| `voices.create` | `fishaudio.api.voices.create` | `destructive` | Create Model for Users via API. |
| `voices.delete` | `fishaudio.api.voices.delete` | `destructive` | Delete Model on the Fish Audio account. |
| `voices.design` | `fishaudio.api.voices.design` | `destructive` | Voice Design on the Fish Audio account. |
| `voices.get` | `fishaudio.api.voices.get` | `read` | Get Model on the Fish Audio account. |
| `voices.list` | `fishaudio.api.voices.list` | `read` | List Models on the Fish Audio account. |
| `voices.update` | `fishaudio.api.voices.update` | `destructive` | Update Model on the Fish Audio account. |
| `wallet.getCredits` | `fishaudio.api.wallet.getCredits` | `read` | Get API Credit on the Fish Audio account. |
| `wallet.getPackage` | `fishaudio.api.wallet.getPackage` | `read` | Get User Package on the Fish Audio account. |
| `whatsappAccounts.create` | `fishaudio.api.whatsappAccounts.create` | `destructive` | Connect WhatsApp Number. |
| `whatsappAccounts.delete` | `fishaudio.api.whatsappAccounts.delete` | `destructive` | Disconnect WhatsApp Account. |
| `whatsappAccounts.get` | `fishaudio.api.whatsappAccounts.get` | `read` | Get WhatsApp Account. |
| `whatsappAccounts.list` | `fishaudio.api.whatsappAccounts.list` | `read` | List WhatsApp Accounts. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 4 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/fishaudio

## License

Apache-2.0
