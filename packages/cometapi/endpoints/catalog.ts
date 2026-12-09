// Generated with endpoints/operation-types.ts from CometApi's OpenAPI spec:
// one entry per operation in cometapi-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { cometapiSchemaEntry } from './openapi-schema';
import { createCometApiOperation as op } from './operations';

export const cometapiEndpointsNested = {
	assetGroups: {
		create: op('assetGroups.create'),
		get: op('assetGroups.get'),
		getVerification: op('assetGroups.getVerification'),
		list: op('assetGroups.list'),
		startVerification: op('assetGroups.startVerification'),
	},
	assets: {
		create: op('assets.create'),
		get: op('assets.get'),
		list: op('assets.list'),
	},
	chat: {
		create: op('chat.create'),
	},
	embeddings: {
		create: op('embeddings.create'),
	},
	flux: {
		generate: op('flux.generate'),
		get: op('flux.get'),
	},
	gemini: {
		generateContent: op('gemini.generateContent'),
	},
	grokVideos: {
		edit: op('grokVideos.edit'),
		generate: op('grokVideos.generate'),
		get: op('grokVideos.get'),
	},
	images: {
		edit: op('images.edit'),
		generate: op('images.generate'),
		get: op('images.get'),
	},
	klingAudio: {
		generateFromText: op('klingAudio.generateFromText'),
		generateFromVideo: op('klingAudio.generateFromVideo'),
		synthesize: op('klingAudio.synthesize'),
	},
	klingImages: {
		expand: op('klingImages.expand'),
		generate: op('klingImages.generate'),
		generateFromImages: op('klingImages.generateFromImages'),
		generateOmni: op('klingImages.generateOmni'),
		getOmni: op('klingImages.getOmni'),
	},
	klingModelRoutes: {
		controlMotion: op('klingModelRoutes.controlMotion'),
		generateFromImage: op('klingModelRoutes.generateFromImage'),
		generateFromText: op('klingModelRoutes.generateFromText'),
		generateOmni: op('klingModelRoutes.generateOmni'),
		get: op('klingModelRoutes.get'),
	},
	klingTasks: {
		get: op('klingTasks.get'),
	},
	klingVideos: {
		addSelection: op('klingVideos.addSelection'),
		animateAvatar: op('klingVideos.animateAvatar'),
		applyEffects: op('klingVideos.applyEffects'),
		clearSelection: op('klingVideos.clearSelection'),
		controlMotion: op('klingVideos.controlMotion'),
		deleteSelection: op('klingVideos.deleteSelection'),
		editElements: op('klingVideos.editElements'),
		extend: op('klingVideos.extend'),
		generateFromImage: op('klingVideos.generateFromImage'),
		generateFromImages: op('klingVideos.generateFromImages'),
		generateFromText: op('klingVideos.generateFromText'),
		generateOmni: op('klingVideos.generateOmni'),
		getOmni: op('klingVideos.getOmni'),
		identifyFace: op('klingVideos.identifyFace'),
		initializeSelection: op('klingVideos.initializeSelection'),
		previewSelection: op('klingVideos.previewSelection'),
		recognizeImage: op('klingVideos.recognizeImage'),
		syncLips: op('klingVideos.syncLips'),
	},
	messages: {
		create: op('messages.create'),
	},
	models: {
		list: op('models.list'),
	},
	moderation: {
		create: op('moderation.create'),
	},
	replicate: {
		createPrediction: op('replicate.createPrediction'),
		getPrediction: op('replicate.getPrediction'),
	},
	responses: {
		create: op('responses.create'),
	},
	runway: {
		animateCharacter: op('runway.animateCharacter'),
		dubVoice: op('runway.dubVoice'),
		generateFromImage: op('runway.generateFromImage'),
		generateFromText: op('runway.generateFromText'),
		generateImage: op('runway.generateImage'),
		generateSound: op('runway.generateSound'),
		get: op('runway.get'),
		isolateVoice: op('runway.isolateVoice'),
		synthesizeSpeech: op('runway.synthesizeSpeech'),
		transformSpeech: op('runway.transformSpeech'),
		transformVideo: op('runway.transformVideo'),
		upscale: op('runway.upscale'),
	},
	speech: {
		create: op('speech.create'),
	},
	transcriptions: {
		create: op('transcriptions.create'),
	},
	translations: {
		create: op('translations.create'),
	},
	usage: {
		get: op('usage.get'),
	},
	videos: {
		download: op('videos.download'),
		generate: op('videos.generate'),
		get: op('videos.get'),
	},
} as const;

export const cometapiEndpointSchemas = {
	'assetGroups.create': cometapiSchemaEntry('assetGroups.create'),
	'assetGroups.get': cometapiSchemaEntry('assetGroups.get'),
	'assetGroups.getVerification': cometapiSchemaEntry(
		'assetGroups.getVerification',
	),
	'assetGroups.list': cometapiSchemaEntry('assetGroups.list'),
	'assetGroups.startVerification': cometapiSchemaEntry(
		'assetGroups.startVerification',
	),
	'assets.create': cometapiSchemaEntry('assets.create'),
	'assets.get': cometapiSchemaEntry('assets.get'),
	'assets.list': cometapiSchemaEntry('assets.list'),
	'chat.create': cometapiSchemaEntry('chat.create'),
	'embeddings.create': cometapiSchemaEntry('embeddings.create'),
	'flux.generate': cometapiSchemaEntry('flux.generate'),
	'flux.get': cometapiSchemaEntry('flux.get'),
	'gemini.generateContent': cometapiSchemaEntry('gemini.generateContent'),
	'grokVideos.edit': cometapiSchemaEntry('grokVideos.edit'),
	'grokVideos.generate': cometapiSchemaEntry('grokVideos.generate'),
	'grokVideos.get': cometapiSchemaEntry('grokVideos.get'),
	'images.edit': cometapiSchemaEntry('images.edit'),
	'images.generate': cometapiSchemaEntry('images.generate'),
	'images.get': cometapiSchemaEntry('images.get'),
	'klingAudio.generateFromText': cometapiSchemaEntry(
		'klingAudio.generateFromText',
	),
	'klingAudio.generateFromVideo': cometapiSchemaEntry(
		'klingAudio.generateFromVideo',
	),
	'klingAudio.synthesize': cometapiSchemaEntry('klingAudio.synthesize'),
	'klingImages.expand': cometapiSchemaEntry('klingImages.expand'),
	'klingImages.generate': cometapiSchemaEntry('klingImages.generate'),
	'klingImages.generateFromImages': cometapiSchemaEntry(
		'klingImages.generateFromImages',
	),
	'klingImages.generateOmni': cometapiSchemaEntry('klingImages.generateOmni'),
	'klingImages.getOmni': cometapiSchemaEntry('klingImages.getOmni'),
	'klingModelRoutes.controlMotion': cometapiSchemaEntry(
		'klingModelRoutes.controlMotion',
	),
	'klingModelRoutes.generateFromImage': cometapiSchemaEntry(
		'klingModelRoutes.generateFromImage',
	),
	'klingModelRoutes.generateFromText': cometapiSchemaEntry(
		'klingModelRoutes.generateFromText',
	),
	'klingModelRoutes.generateOmni': cometapiSchemaEntry(
		'klingModelRoutes.generateOmni',
	),
	'klingModelRoutes.get': cometapiSchemaEntry('klingModelRoutes.get'),
	'klingTasks.get': cometapiSchemaEntry('klingTasks.get'),
	'klingVideos.addSelection': cometapiSchemaEntry('klingVideos.addSelection'),
	'klingVideos.animateAvatar': cometapiSchemaEntry('klingVideos.animateAvatar'),
	'klingVideos.applyEffects': cometapiSchemaEntry('klingVideos.applyEffects'),
	'klingVideos.clearSelection': cometapiSchemaEntry(
		'klingVideos.clearSelection',
	),
	'klingVideos.controlMotion': cometapiSchemaEntry('klingVideos.controlMotion'),
	'klingVideos.deleteSelection': cometapiSchemaEntry(
		'klingVideos.deleteSelection',
	),
	'klingVideos.editElements': cometapiSchemaEntry('klingVideos.editElements'),
	'klingVideos.extend': cometapiSchemaEntry('klingVideos.extend'),
	'klingVideos.generateFromImage': cometapiSchemaEntry(
		'klingVideos.generateFromImage',
	),
	'klingVideos.generateFromImages': cometapiSchemaEntry(
		'klingVideos.generateFromImages',
	),
	'klingVideos.generateFromText': cometapiSchemaEntry(
		'klingVideos.generateFromText',
	),
	'klingVideos.generateOmni': cometapiSchemaEntry('klingVideos.generateOmni'),
	'klingVideos.getOmni': cometapiSchemaEntry('klingVideos.getOmni'),
	'klingVideos.identifyFace': cometapiSchemaEntry('klingVideos.identifyFace'),
	'klingVideos.initializeSelection': cometapiSchemaEntry(
		'klingVideos.initializeSelection',
	),
	'klingVideos.previewSelection': cometapiSchemaEntry(
		'klingVideos.previewSelection',
	),
	'klingVideos.recognizeImage': cometapiSchemaEntry(
		'klingVideos.recognizeImage',
	),
	'klingVideos.syncLips': cometapiSchemaEntry('klingVideos.syncLips'),
	'messages.create': cometapiSchemaEntry('messages.create'),
	'models.list': cometapiSchemaEntry('models.list'),
	'moderation.create': cometapiSchemaEntry('moderation.create'),
	'replicate.createPrediction': cometapiSchemaEntry(
		'replicate.createPrediction',
	),
	'replicate.getPrediction': cometapiSchemaEntry('replicate.getPrediction'),
	'responses.create': cometapiSchemaEntry('responses.create'),
	'runway.animateCharacter': cometapiSchemaEntry('runway.animateCharacter'),
	'runway.dubVoice': cometapiSchemaEntry('runway.dubVoice'),
	'runway.generateFromImage': cometapiSchemaEntry('runway.generateFromImage'),
	'runway.generateFromText': cometapiSchemaEntry('runway.generateFromText'),
	'runway.generateImage': cometapiSchemaEntry('runway.generateImage'),
	'runway.generateSound': cometapiSchemaEntry('runway.generateSound'),
	'runway.get': cometapiSchemaEntry('runway.get'),
	'runway.isolateVoice': cometapiSchemaEntry('runway.isolateVoice'),
	'runway.synthesizeSpeech': cometapiSchemaEntry('runway.synthesizeSpeech'),
	'runway.transformSpeech': cometapiSchemaEntry('runway.transformSpeech'),
	'runway.transformVideo': cometapiSchemaEntry('runway.transformVideo'),
	'runway.upscale': cometapiSchemaEntry('runway.upscale'),
	'speech.create': cometapiSchemaEntry('speech.create'),
	'transcriptions.create': cometapiSchemaEntry('transcriptions.create'),
	'translations.create': cometapiSchemaEntry('translations.create'),
	'usage.get': cometapiSchemaEntry('usage.get'),
	'videos.download': cometapiSchemaEntry('videos.download'),
	'videos.generate': cometapiSchemaEntry('videos.generate'),
	'videos.get': cometapiSchemaEntry('videos.get'),
} satisfies RequiredPluginEndpointSchemas<typeof cometapiEndpointsNested>;

export const cometapiEndpointMeta = {
	'assetGroups.create': {
		riskLevel: 'destructive',
		description:
			'Create a character asset group. Virtual groups become active immediately. Real-person groups begin in pending status and require liveness verification.',
	},
	'assetGroups.get': {
		riskLevel: 'destructive',
		description:
			'Read a group that belongs to the authenticated account. Pending real-person groups include a signed verification URL.',
	},
	'assetGroups.getVerification': {
		riskLevel: 'destructive',
		description:
			'Read the verification status using the expires and signature values from the signed verification URL.',
	},
	'assetGroups.list': {
		riskLevel: 'destructive',
		description:
			'List groups that belong to the authenticated account. Filter by group type or status.',
	},
	'assetGroups.startVerification': {
		riskLevel: 'destructive',
		description:
			'Activate a verification session for a pending real-person group. Use the expires and signature values from the signed verification URL.',
	},
	'assets.create': {
		riskLevel: 'destructive',
		description:
			'Upload one image, video, or audio source to an active group. A real-person group accepts image assets only. Provide exactly one source field. For image assets, use JPEG, PNG, WebP, TIFF, GIF, HEIC, or HEIF, keep each image under 30 MB, keep both dimensions between 300 and 6000 pixels, and keep the width-to-height aspect ratio between 0.4 and 2.5.',
	},
	'assets.get': {
		riskLevel: 'destructive',
		description:
			'Read an asset that belongs to the authenticated account. Wait until status is active before using asset:// in a Seedance request.',
	},
	'assets.list': {
		riskLevel: 'destructive',
		description:
			'List assets that belong to the authenticated account. Filter by group or processing status.',
	},
	'chat.create': {
		riskLevel: 'destructive',
		description:
			'Send conversation messages through the OpenAI-compatible Chat Completions API.',
	},
	'embeddings.create': {
		riskLevel: 'destructive',
		description:
			'Use CometAPI POST /v1/embeddings to create vector embeddings for text input with a selected embedding model.',
	},
	'flux.generate': {
		riskLevel: 'destructive',
		description:
			'Generate an image with a native BFL-format request. Set the JSON boolean `async` to `false` to wait for the finished image in this response. A successful synchronous response contains `status: "Ready"` and `result.sample`. Set `async` to `true` or omit it to submit asynchronously, then poll `GET /flux/v1/get_result?id=...` with the top-level response `id`.',
	},
	'flux.get': {
		riskLevel: 'destructive',
		description:
			'Poll a native FLUX task with the top-level `id` returned by `POST /flux/v1/{model}`. `Ready` is the successful terminal state. Stop on `Error`, `Failed`, `Failure`, `Task not found`, `Request Moderated`, or `Content Moderated`; continue polling other states only within a bounded client timeout.',
	},
	'gemini.generateContent': {
		riskLevel: 'destructive',
		description:
			'Generate and edit images with Gemini Nano Banana models via CometAPI — supports gemini-nano-banana-3, up to 8K resolution, transparent backgrounds, multi-turn editing, and Thinking.',
	},
	'grokVideos.edit': {
		riskLevel: 'destructive',
		description:
			'Start a Grok video editing job from a source MP4 and a natural-language edit instruction. Poll the same query endpoint used by video generation.',
	},
	'grokVideos.generate': {
		riskLevel: 'destructive',
		description:
			'Start a Grok Imagine Video 1.5 job. Save the returned `request_id`, then poll the result endpoint until the top-level status reaches a terminal state.',
	},
	'grokVideos.get': {
		riskLevel: 'destructive',
		description:
			'Use the `request_id` from a generation or edit request to query the top-level task status. The final video URL is temporary.',
	},
	'images.edit': {
		riskLevel: 'destructive',
		description:
			'Upload one or more source images, optionally include a mask, and request an edited result with a text instruction.',
	},
	'images.generate': {
		riskLevel: 'destructive',
		description:
			'Generate images from a text prompt using OpenAI-compatible request shapes on CometAPI. For the latest model-specific output controls and parameter support, refer to the OpenAI image generation guide: https://developers.openai.com/api/docs/guides/image-generation.',
	},
	'images.get': {
		riskLevel: 'destructive',
		description:
			'Poll an async image generation task by task ID. Use the `task_id` returned by an async `POST /v1/images/generations` request.',
	},
	'klingAudio.generateFromText': {
		riskLevel: 'destructive',
		description:
			'Submit a text prompt and duration, then poll the returned task id through the generic Kling query route.',
	},
	'klingAudio.generateFromVideo': {
		riskLevel: 'destructive',
		description:
			'Submit either a Kling `video_id` or an accessible `video_url`, then poll the returned task id through the generic Kling query route.',
	},
	'klingAudio.synthesize': {
		riskLevel: 'destructive',
		description:
			'Call Kling TTS via CometAPI POST /kling/v1/audio/tts to convert text to speech with multilingual voices, plus fixes for voice_id not found errors.',
	},
	'klingImages.expand': {
		riskLevel: 'destructive',
		description:
			'Use Kling Image Expansion API via CometAPI to expand images beyond their original borders with controllable outpainting.',
	},
	'klingImages.generate': {
		riskLevel: 'destructive',
		description:
			'Generate images with Kling via CometAPI: POST /kling/v1/images/generations supports prompt-driven image creation and image-reference generation.',
	},
	'klingImages.generateFromImages': {
		riskLevel: 'destructive',
		description:
			"Use CometAPI's Kling Multi-Image to Image endpoint to generate a new image from subject, scene, and style image references.",
	},
	'klingImages.generateOmni': {
		riskLevel: 'destructive',
		description:
			'Create an asynchronous Kling Omni Image task. Poll `GET /kling/v1/images/omni-image/{task_id}` until the task reaches a terminal state.',
	},
	'klingImages.getOmni': {
		riskLevel: 'destructive',
		description:
			'Get the status and result of a Kling Omni Image task by `task_id`. Use the `task_id` returned by `POST /kling/v1/images/omni-image`.',
	},
	'klingModelRoutes.controlMotion': {
		riskLevel: 'destructive',
		description:
			'Animate a character image with movement from a reference video. Save the returned task ID for status queries.',
	},
	'klingModelRoutes.generateFromImage': {
		riskLevel: 'destructive',
		description:
			'Submit a source image with optional motion text, then receive a task ID for retrieving the generated video.',
	},
	'klingModelRoutes.generateFromText': {
		riskLevel: 'destructive',
		description:
			'Submit a prompt and receive a task ID for retrieving the generated video.',
	},
	'klingModelRoutes.generateOmni': {
		riskLevel: 'destructive',
		description:
			'Submit video inputs and save the returned task ID for status queries.',
	},
	'klingModelRoutes.get': {
		riskLevel: 'destructive',
		description:
			'Retrieve the status and outputs for a task created through a Kling model route by its task ID.',
	},
	'klingTasks.get': {
		riskLevel: 'destructive',
		description:
			'The example uses `videos/text2video`; substitute the action segments that match your task type, such as `images/generations` or `audio/text-to-audio`.',
	},
	'klingVideos.addSelection': {
		riskLevel: 'destructive',
		description:
			'Place normalized point coordinates on a chosen frame within the current session.',
	},
	'klingVideos.animateAvatar': {
		riskLevel: 'destructive',
		description:
			'Submit one avatar image and exactly one audio source. Poll the returned task id through the generic Kling query route.',
	},
	'klingVideos.applyEffects': {
		riskLevel: 'destructive',
		description:
			'Submit an `effect_scene` plus a provider-specific `input` object. `callback_url` and `external_task_id` are optional.',
	},
	'klingVideos.clearSelection': {
		riskLevel: 'destructive',
		description:
			'Clear active element selections in Kling multimodal video editing via CometAPI POST /kling/v1/videos/multi-elements/clear-selection for clean edits.',
	},
	'klingVideos.controlMotion': {
		riskLevel: 'destructive',
		description:
			'Submit a character image and a reference motion video. The response contains a task ID that you can use for status queries.',
	},
	'klingVideos.deleteSelection': {
		riskLevel: 'destructive',
		description:
			'Use Kling Delete Video Selection API to remove selected elements from a multi-elements video edit via CometAPI, supporting multimodal video workflows.',
	},
	'klingVideos.editElements': {
		riskLevel: 'destructive',
		description:
			'Send the `session_id`, `edit_mode`, and final edit prompt after the selection area has already been prepared.',
	},
	'klingVideos.extend': {
		riskLevel: 'destructive',
		description: 'Only videos from supported generation types can be extended.',
	},
	'klingVideos.generateFromImage': {
		riskLevel: 'destructive',
		description:
			'Submit one source image and receive a task id for later polling.',
	},
	'klingVideos.generateFromImages': {
		riskLevel: 'destructive',
		description:
			'Submit 2 to 4 images plus a motion prompt and receive a task id for later polling.',
	},
	'klingVideos.generateFromText': {
		riskLevel: 'destructive',
		description:
			'Generate videos from text prompts with Kling via CometAPI POST /kling/v1/videos/text2video, then track task status and retrieve results by task ID.',
	},
	'klingVideos.generateOmni': {
		riskLevel: 'destructive',
		description:
			'Use CometAPI POST /kling/v1/videos/omni-video to create Kling O1 video tasks and track status with the Omni query route.',
	},
	'klingVideos.getOmni': {
		riskLevel: 'destructive',
		description:
			'Use CometAPI GET /kling/v1/videos/omni-video/{task_id} to get Kling Omni video task status and results by task_id.',
	},
	'klingVideos.identifyFace': {
		riskLevel: 'destructive',
		description:
			'Use Kling Lip-Sync API (POST /kling/v1/videos/identify-face) to detect faces in a video and drive accurate lip-sync video generation workflows.',
	},
	'klingVideos.initializeSelection': {
		riskLevel: 'destructive',
		description:
			'Send exactly one source: either `video_id` from a completed Kling video task, or `video_url` for an already-hosted video. The response opens the session used by later selection-editing calls.',
	},
	'klingVideos.previewSelection': {
		riskLevel: 'destructive',
		description:
			'Use the Preview Selected Video Area endpoint to render a fast preview for chosen regions in Kling multimodal video edits via CometAPI.',
	},
	'klingVideos.recognizeImage': {
		riskLevel: 'destructive',
		description:
			'Submit one image and receive recognition flags such as head, face, cloth, or object segmentation presence.',
	},
	'klingVideos.syncLips': {
		riskLevel: 'destructive',
		description:
			'Submit the `session_id` returned by face identification plus one or more `face_choose` mappings that connect target faces to audio segments.',
	},
	'messages.create': {
		riskLevel: 'destructive',
		description:
			'Send Claude requests in the Anthropic Messages format. The examples cover text and image input, conversation history, adaptive thinking, client tools, prompt caching, streaming, and server tools.',
	},
	'models.list': {
		riskLevel: 'read',
		description:
			'Returns the public CometAPI model catalog. This operation does not require an Authorization header. Use it to discover model IDs, provider names, capability tags, endpoint hints, and public pricing metadata before choosing a model.',
	},
	'moderation.create': {
		riskLevel: 'destructive',
		description:
			'Checks text or multimodal input with a moderation model. The response is OpenAI-compatible and returns one `results` item for each moderated input.',
	},
	'replicate.createPrediction': {
		riskLevel: 'destructive',
		description:
			'Submit a prediction request using a model id in the path and a provider-specific `input` object in the body.',
	},
	'replicate.getPrediction': {
		riskLevel: 'destructive',
		description:
			'Use the prediction id returned by the create endpoint. Keep polling until `output` is populated or `error` is not null.',
	},
	'responses.create': {
		riskLevel: 'destructive',
		description:
			'Send text, images, files, or conversation history to a model with the Responses API.',
	},
	'runway.animateCharacter': {
		riskLevel: 'destructive',
		description:
			'Submit the request and save the returned id. Retrieve task details to read the status and output URLs.',
	},
	'runway.dubVoice': {
		riskLevel: 'destructive',
		description:
			'Translate spoken audio into a target language with the Runway API. Save the returned id and retrieve the task to obtain its output.',
	},
	'runway.generateFromImage': {
		riskLevel: 'destructive',
		description:
			'Submit a JSON request and save the returned id. Use GET /runwayml/v1/tasks/{id} to retrieve the result.',
	},
	'runway.generateFromText': {
		riskLevel: 'destructive',
		description:
			'Submit a JSON request and save the returned id. Use GET /runwayml/v1/tasks/{id} to retrieve the result.',
	},
	'runway.generateImage': {
		riskLevel: 'destructive',
		description:
			'Submit a JSON request and save the returned id. Use GET /runwayml/v1/tasks/{id} to retrieve the result.',
	},
	'runway.generateSound': {
		riskLevel: 'destructive',
		description:
			'Generate sound effects or audio scenes from a text prompt with the Runway API. Save the returned id and retrieve the task to obtain its output.',
	},
	'runway.get': {
		riskLevel: 'destructive',
		description:
			'Retrieve a task created through /runwayml/v1 using an API key from the same CometAPI account. A newly created task may not yet include status.',
	},
	'runway.isolateVoice': {
		riskLevel: 'destructive',
		description:
			'Separate speech from background audio with the Runway API. Save the returned id and retrieve the task to obtain its output.',
	},
	'runway.synthesizeSpeech': {
		riskLevel: 'destructive',
		description:
			'Convert text into speech with a preset voice or reference audio using the Runway API. Save the returned id and retrieve the task to obtain its output.',
	},
	'runway.transformSpeech': {
		riskLevel: 'destructive',
		description:
			'Convert recorded dialogue into a selected voice with the Runway API. Save the returned id and retrieve the task to obtain its output.',
	},
	'runway.transformVideo': {
		riskLevel: 'destructive',
		description:
			'Submit the request and save the returned id. Retrieve task details to read the status and output URLs.',
	},
	'runway.upscale': {
		riskLevel: 'destructive',
		description:
			'Submit the request and save the returned id. Retrieve task details to read the status and output URLs.',
	},
	'speech.create': {
		riskLevel: 'destructive',
		description:
			'Use CometAPI POST /v1/audio/speech to convert text into audio with a selected text-to-speech model and output format.',
	},
	'transcriptions.create': {
		riskLevel: 'destructive',
		description:
			'Use CometAPI POST /v1/audio/transcriptions to transcribe audio into text with a selected transcription model and response format.',
	},
	'translations.create': {
		riskLevel: 'destructive',
		description:
			'Use CometAPI POST /v1/audio/translations to translate spoken audio into English text with a selected translation model and response format.',
	},
	'usage.get': {
		riskLevel: 'read',
		description:
			'Retrieve usage, quota, expiration, and model-limit details for the CometAPI API key sent in the bearer Authorization header.',
	},
	'videos.download': {
		riskLevel: 'destructive',
		description:
			'Download the generated MP4 file after a Flux 3 video task reaches completed status.',
	},
	'videos.generate': {
		riskLevel: 'destructive',
		description:
			'Create a Flux 3 video from text, one reference image URL, or opening and closing frames.',
	},
	'videos.get': {
		riskLevel: 'destructive',
		description:
			'Read the state of a Flux 3 video task that was created through POST /v1/videos.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof cometapiEndpointsNested>;
