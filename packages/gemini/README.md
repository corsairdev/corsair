# @corsair-dev/gemini

Corsair plugin for the **Gemini API** (`https://generativelanguage.googleapis.com/v1beta`): text, images, speech, video, decisions, embeddings, and agents through the Interactions API.

## Auth setup

`api_key` (the default): create a key in [Google AI Studio](https://aistudio.google.com/apikey) and pass it as `key`, or store it as the account's API key. It is sent as `x-goog-api-key`.

On a prepaid project with no balance, everything that runs a model or uploads a file answers HTTP 402. Listing models and voices and counting tokens still work.

`managed_pricing`: `decisions.create`, `images.generateImage` and new videos run on Corsair's key, billed in Corsair credits. That project is shared by every customer, so uploaded files, `interactions`, 4K video, `gemini-3-pro-image` and editing an earlier video need your own key.

## Operations

| Operation | Request |
| --- | --- |
| `content.generateContent` | `POST /models/{model}:generateContent` |
| `content.countTokens` | `POST /models/{model}:countTokens` |
| `content.embedContent` | `POST /models/{model}:embedContent` |
| `content.batchEmbedContents` | `POST /models/{model}:batchEmbedContents` |
| `decisions.create` | `POST /decisions` |
| `interactions.create` | `POST /interactions` |
| `interactions.get` | `GET /interactions/{id}` |
| `interactions.cancel` | `POST /interactions/{id}/cancel` |
| `interactions.delete` | `DELETE /interactions/{id}` |
| `images.generateImage` | `POST /models/{model}:generateContent` |
| `audio.generateSpeech` | `POST /interactions` |
| `audio.listVoices` | `GET /voices` |
| `videos.generateVideos` | `POST /interactions` |
| `videos.getVideosOperation` | `GET /interactions/{id}` |
| `videos.waitForVideo` | `GET /interactions/{id}`, until it ends |
| `files.upload` | `POST /upload/v1beta/files` |
| `files.list`, `files.get`, `files.delete` | `/files` |
| `models.listModels`, `models.getModel` | `GET /models` |

## Default models

| For | Default |
| --- | --- |
| Text | `gemini-3.5-flash-lite` |
| Decisions | `gemini-decision-2` |
| Embeddings | `gemini-embedding-001` |
| Images | `gemini-nano-banana-3` |
| Speech | `gemini-3.8-flash-lite-tts` |
| Video | `gemini-omni-1.2-flash` |

Any other model id is passed to Google as it is. Embeddings stay on `gemini-embedding-001` because vectors from `gemini-embedding-2` can't be compared with ones already stored.

## Video

Google shut Veo down on the Gemini API. Video now comes from Gemini Omni:

```ts
const { interactionId } = await corsair.gemini.api.videos.generateVideos({
	prompt: 'A marble rolling along a wooden track',
	durationSeconds: 5,
});
const { data } = await corsair.gemini.api.videos.waitForVideo({ interactionId });

// Change the video that came back.
await corsair.gemini.api.videos.generateVideos({
	prompt: 'Make it night',
	previousInteractionId: interactionId,
});
```

## Good to know

- `text` on `generateContent` and `interactions` joins the answer's text and leaves out the model's thoughts. `stripFences: true` also removes one outer code fence.
- Thinking counts towards `maxOutputTokens`. With a low limit an answer can end with `finishReason: MAX_TOKENS` and no `text`.
- To continue a conversation that called a function, send each part back with its `thoughtSignature`.
- `interactions` fields are snake_case, as Google names them.

## Tests

```bash
pnpm --filter @corsair-dev/gemini test
```

With `GEMINI_API_KEY` set, the free live tests run too. `GEMINI_LIVE_PAID=1` adds the ones that cost money: an answer, a decision, embeddings, an image, a sentence of speech and a 3-second video.
