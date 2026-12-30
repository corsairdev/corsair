# @corsair-dev/assemblyai

Transcribe recordings, search transcripts, generate speech, and use the AssemblyAI LLM Gateway across 28 operations.

## Install

```bash
pnpm add @corsair-dev/assemblyai
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `dictation.transcribeRecording` | `assemblyai.api.dictation.transcribeRecording` | `destructive` | Transcribe a finished recording. |
| `dictation.warm` | `assemblyai.api.dictation.warm` | `read` | Pre-warm a connection. |
| `gateway.createChatCompletion` | `assemblyai.api.gateway.createChatCompletion` | `destructive` | Create a chat completion. |
| `gateway.createDecision` | `assemblyai.api.gateway.createDecision` | `destructive` | Answers a list of typed questions about one input. |
| `gateway.createSavedPrompt` | `assemblyai.api.gateway.createSavedPrompt` | `write` | Create a saved prompt. |
| `gateway.createSpeechUnderstanding` | `assemblyai.api.gateway.createSpeechUnderstanding` | `destructive` | Process speech understanding. |
| `gateway.deleteSavedPrompt` | `assemblyai.api.gateway.deleteSavedPrompt` | `destructive` | Delete a saved prompt. |
| `gateway.getSavedPrompt` | `assemblyai.api.gateway.getSavedPrompt` | `read` | <Note>To use our EU server for LLM Gateway, replace `llm-gateway.assemblyai.com` with `llm-gateway.eu.assemblyai.com`.</Note> Returns one of your account's saved prompts. |
| `gateway.listAvailableModels` | `assemblyai.api.gateway.listAvailableModels` | `read` | List available models. |
| `gateway.updateSavedPrompt` | `assemblyai.api.gateway.updateSavedPrompt` | `write` | Update a saved prompt. |
| `speech.generate` | `assemblyai.api.speech.generate` | `destructive` | Synthesize `text` and return the audio as the response body. |
| `speech.generateOpenAi` | `assemblyai.api.speech.generateOpenAi` | `destructive` | Create speech (OpenAI compatible). |
| `speech.getWordTimings` | `assemblyai.api.speech.getWordTimings` | `destructive` | Stream speech with word timings. |
| `speech.listOpenAiModels` | `assemblyai.api.speech.listOpenAiModels` | `read` | List models (OpenAI compatible). |
| `speech.listOpenRouterModels` | `assemblyai.api.speech.listOpenRouterModels` | `read` | List models (OpenRouter). |
| `sync.transcribe` | `assemblyai.api.sync.transcribe` | `destructive` | Transcribe a short audio file. |
| `sync.warm` | `assemblyai.api.sync.warm` | `read` | Pre-warm a connection. |
| `tokens.create` | `assemblyai.api.tokens.create` | `destructive` | Generate temporary streaming token. |
| `transcripts.create` | `assemblyai.api.transcripts.create` | `destructive` | <Note>To use our EU server for transcription, replace `api.assemblyai.com` with `api.eu.assemblyai.com`.</Note> Create a transcript from a media file that is accessible via a URL. |
| `transcripts.delete` | `assemblyai.api.transcripts.delete` | `destructive` | <Note>To delete your transcriptions on our EU server, replace `api.assemblyai.com` with `api.eu.assemblyai.com`.</Note> Remove the data from the transcript and mark it as deleted. |
| `transcripts.get` | `assemblyai.api.transcripts.get` | `read` | <Note>To retrieve your transcriptions on our EU server, replace `api.assemblyai.com` with `api.eu.assemblyai.com`.</Note> Get the transcript resource. |
| `transcripts.getRedactedAudio` | `assemblyai.api.transcripts.getRedactedAudio` | `read` | <Note>To retrieve the redacted audio on the EU server, replace `api.assemblyai.com` with `api.eu.assemblyai.com` in the `GET` request above.</Note> <Note>Redacted audio files are only available for 24 hours. |
| `transcripts.getSubtitles` | `assemblyai.api.transcripts.getSubtitles` | `read` | Get subtitles for transcript. |
| `transcripts.list` | `assemblyai.api.transcripts.list` | `read` | <Note>To retrieve your transcriptions on our EU server, replace `api.assemblyai.com` with `api.eu.assemblyai.com`.</Note> Retrieve a list of transcripts you created. |
| `transcripts.listParagraphs` | `assemblyai.api.transcripts.listParagraphs` | `read` | Get paragraphs in transcript. |
| `transcripts.listSentences` | `assemblyai.api.transcripts.listSentences` | `read` | Get sentences in transcript. |
| `transcripts.searchWords` | `assemblyai.api.transcripts.searchWords` | `read` | Search words in transcript. |
| `transcripts.upload` | `assemblyai.api.transcripts.upload` | `write` | Upload a media file to AssemblyAI's servers. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 2 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/assemblyai

## License

Apache-2.0
