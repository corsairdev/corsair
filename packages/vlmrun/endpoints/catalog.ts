// Generated with endpoints/operation-types.ts from VlmRun's OpenAPI spec:
// one entry per operation in vlmrun-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { vlmrunSchemaEntry } from './openapi-schema';
import { createVlmRunOperation as op } from './operations';

export const vlmrunEndpointsNested = {
	agentChat: {
		create: op('agentChat.create'),
	},
	agentExecutions: {
		create: op('agentExecutions.create'),
		get: op('agentExecutions.get'),
		list: op('agentExecutions.list'),
	},
	agents: {
		create: op('agents.create'),
		getModel: op('agents.getModel'),
		list: op('agents.list'),
		listModels: op('agents.listModels'),
		lookup: op('agents.lookup'),
	},
	artifacts: {
		download: op('artifacts.download'),
		list: op('artifacts.list'),
	},
	audio: {
		generate: op('audio.generate'),
	},
	chats: {
		list: op('chats.list'),
		downloadMedia: op('chats.downloadMedia'),
		listMessages: op('chats.listMessages'),
	},
	decisions: {
		create: op('decisions.create'),
		listModels: op('decisions.listModels'),
	},
	documents: {
		generate: op('documents.generate'),
	},
	domains: {
		getSchema: op('domains.getSchema'),
		list: op('domains.list'),
	},
	embeddings: {
		create: op('embeddings.create'),
	},
	evaluations: {
		optimize: op('evaluations.optimize'),
		rerun: op('evaluations.rerun'),
		run: op('evaluations.run'),
	},
	feedback: {
		list: op('feedback.list'),
		submit: op('feedback.submit'),
	},
	files: {
		createUploadUrl: op('files.createUploadUrl'),
		delete: op('files.delete'),
		findByHash: op('files.findByHash'),
		download: op('files.download'),
		get: op('files.get'),
		list: op('files.list'),
		upload: op('files.upload'),
		verifyUpload: op('files.verifyUpload'),
	},
	gatewayChat: {
		create: op('gatewayChat.create'),
	},
	gatewayCompletions: {
		get: op('gatewayCompletions.get'),
	},
	gatewayFiles: {
		download: op('gatewayFiles.download'),
		get: op('gatewayFiles.get'),
		upload: op('gatewayFiles.upload'),
	},
	gatewayModels: {
		get: op('gatewayModels.get'),
		list: op('gatewayModels.list'),
	},
	health: {
		get: op('health.get'),
	},
	hub: {
		getVersion: op('hub.getVersion'),
	},
	images: {
		generate: op('images.generate'),
	},
	models: {
		list: op('models.list'),
	},
	predictions: {
		get: op('predictions.get'),
		getDomain: op('predictions.getDomain'),
		list: op('predictions.list'),
	},
	skills: {
		create: op('skills.create'),
		get: op('skills.get'),
		getDownloadUrl: op('skills.getDownloadUrl'),
		list: op('skills.list'),
		lookup: op('skills.lookup'),
		update: op('skills.update'),
	},
	transcriptions: {
		create: op('transcriptions.create'),
	},
	videos: {
		generate: op('videos.generate'),
	},
} as const;

export const vlmrunEndpointSchemas = {
	'agentChat.create': vlmrunSchemaEntry('agentChat.create'),
	'agentExecutions.create': vlmrunSchemaEntry('agentExecutions.create'),
	'agentExecutions.get': vlmrunSchemaEntry('agentExecutions.get'),
	'agentExecutions.list': vlmrunSchemaEntry('agentExecutions.list'),
	'agents.create': vlmrunSchemaEntry('agents.create'),
	'agents.getModel': vlmrunSchemaEntry('agents.getModel'),
	'agents.list': vlmrunSchemaEntry('agents.list'),
	'agents.listModels': vlmrunSchemaEntry('agents.listModels'),
	'agents.lookup': vlmrunSchemaEntry('agents.lookup'),
	'artifacts.download': vlmrunSchemaEntry('artifacts.download'),
	'artifacts.list': vlmrunSchemaEntry('artifacts.list'),
	'audio.generate': vlmrunSchemaEntry('audio.generate'),
	'chats.list': vlmrunSchemaEntry('chats.list'),
	'chats.downloadMedia': vlmrunSchemaEntry('chats.downloadMedia'),
	'chats.listMessages': vlmrunSchemaEntry('chats.listMessages'),
	'decisions.create': vlmrunSchemaEntry('decisions.create'),
	'decisions.listModels': vlmrunSchemaEntry('decisions.listModels'),
	'documents.generate': vlmrunSchemaEntry('documents.generate'),
	'domains.getSchema': vlmrunSchemaEntry('domains.getSchema'),
	'domains.list': vlmrunSchemaEntry('domains.list'),
	'embeddings.create': vlmrunSchemaEntry('embeddings.create'),
	'evaluations.optimize': vlmrunSchemaEntry('evaluations.optimize'),
	'evaluations.rerun': vlmrunSchemaEntry('evaluations.rerun'),
	'evaluations.run': vlmrunSchemaEntry('evaluations.run'),
	'feedback.list': vlmrunSchemaEntry('feedback.list'),
	'feedback.submit': vlmrunSchemaEntry('feedback.submit'),
	'files.createUploadUrl': vlmrunSchemaEntry('files.createUploadUrl'),
	'files.delete': vlmrunSchemaEntry('files.delete'),
	'files.findByHash': vlmrunSchemaEntry('files.findByHash'),
	'files.download': vlmrunSchemaEntry('files.download'),
	'files.get': vlmrunSchemaEntry('files.get'),
	'files.list': vlmrunSchemaEntry('files.list'),
	'files.upload': vlmrunSchemaEntry('files.upload'),
	'files.verifyUpload': vlmrunSchemaEntry('files.verifyUpload'),
	'gatewayChat.create': vlmrunSchemaEntry('gatewayChat.create'),
	'gatewayCompletions.get': vlmrunSchemaEntry('gatewayCompletions.get'),
	'gatewayFiles.download': vlmrunSchemaEntry('gatewayFiles.download'),
	'gatewayFiles.get': vlmrunSchemaEntry('gatewayFiles.get'),
	'gatewayFiles.upload': vlmrunSchemaEntry('gatewayFiles.upload'),
	'gatewayModels.get': vlmrunSchemaEntry('gatewayModels.get'),
	'gatewayModels.list': vlmrunSchemaEntry('gatewayModels.list'),
	'health.get': vlmrunSchemaEntry('health.get'),
	'hub.getVersion': vlmrunSchemaEntry('hub.getVersion'),
	'images.generate': vlmrunSchemaEntry('images.generate'),
	'models.list': vlmrunSchemaEntry('models.list'),
	'predictions.get': vlmrunSchemaEntry('predictions.get'),
	'predictions.getDomain': vlmrunSchemaEntry('predictions.getDomain'),
	'predictions.list': vlmrunSchemaEntry('predictions.list'),
	'skills.create': vlmrunSchemaEntry('skills.create'),
	'skills.get': vlmrunSchemaEntry('skills.get'),
	'skills.getDownloadUrl': vlmrunSchemaEntry('skills.getDownloadUrl'),
	'skills.list': vlmrunSchemaEntry('skills.list'),
	'skills.lookup': vlmrunSchemaEntry('skills.lookup'),
	'skills.update': vlmrunSchemaEntry('skills.update'),
	'transcriptions.create': vlmrunSchemaEntry('transcriptions.create'),
	'videos.generate': vlmrunSchemaEntry('videos.generate'),
} satisfies RequiredPluginEndpointSchemas<typeof vlmrunEndpointsNested>;

export const vlmrunEndpointMeta = {
	'agentChat.create': {
		riskLevel: 'destructive',
		description:
			'Run an agent chat completion. Billing depends on the model and token usage. Priority requests cost 1.8 times the standard rate when selected.',
	},
	'agentExecutions.create': {
		riskLevel: 'destructive',
		description:
			'Start a paid execution of a selected agent with a prompt and any referenced files. VLM Run bills usage in USD by model tokens and tools without a per-run dollar cap. Priority, where offered, is 1.8 times standard.',
	},
	'agentExecutions.get': {
		riskLevel: 'read',
		description: 'Get agent execution by ID.',
	},
	'agentExecutions.list': {
		riskLevel: 'read',
		description:
			'Get all agent executions for the user organization with pagination.',
	},
	'agents.create': {
		riskLevel: 'destructive',
		description:
			'Save an agent definition in the organization for use in later executions. VLM Run bills usage in USD by model tokens and tools without a per-run dollar cap. Priority, where offered, is 1.8 times standard.',
	},
	'agents.getModel': {
		riskLevel: 'read',
		description:
			'Get model information. The request uses your VLM Run organization key.',
	},
	'agents.list': {
		riskLevel: 'read',
		description: 'List the configured agents accessible to your organization.',
	},
	'agents.listModels': {
		riskLevel: 'read',
		description: 'List all available models.',
	},
	'agents.lookup': {
		riskLevel: 'read',
		description:
			'Find an existing agent using the lookup fields in the request.',
	},
	'artifacts.download': {
		riskLevel: 'read',
		description:
			'Download an existing execution or chat artifact by its object ID or filename.',
	},
	'artifacts.list': {
		riskLevel: 'read',
		description:
			'List paginated artifact metadata for a chat session or agent execution.',
	},
	'audio.generate': {
		riskLevel: 'destructive',
		description:
			'Generate a structured prediction for the given audio file. By default batch mode returns a pending prediction to poll with predictions.get, or you can supply callback_url. Set batch to false to wait for the result in the same request. Billing depends on model and media usage. VLM Run bills usage in USD by model tokens and tools without a per-run dollar cap. Priority, where offered, is 1.8 times standard.',
	},
	'chats.list': {
		riskLevel: 'read',
		description: 'List all chat threads for a user.',
	},
	'chats.downloadMedia': {
		riskLevel: 'read',
		description:
			'Download a linked attachment by session ID and zero-based message and content indexes. Signed links stay inside the SDK. Downloads are limited to 25 MiB.',
	},
	'chats.listMessages': {
		riskLevel: 'read',
		description:
			'List a session’s messages. A private chat you do not own requires its session token. Use chats.downloadMedia for linked attachments and files.download for file IDs.',
	},
	'decisions.create': {
		riskLevel: 'destructive',
		description:
			'Send state and typed questions to a Decision model and receive typed answers with probabilities. VLM Run bills usage in USD by model tokens and tools without a per-run dollar cap. Priority, where offered, is 1.8 times standard. A request that times out may still be charged.',
	},
	'decisions.listModels': {
		riskLevel: 'read',
		description:
			'List models that can answer structured Gateway Decisions requests.',
	},
	'documents.generate': {
		riskLevel: 'destructive',
		description:
			'Generate a structured prediction for the given document. By default batch mode returns a pending prediction to poll with predictions.get, or you can supply callback_url. Set batch to false to wait for the result in the same request. Billing depends on model and media usage. VLM Run bills usage in USD by model tokens and tools without a per-run dollar cap. Priority, where offered, is 1.8 times standard.',
	},
	'domains.getSchema': {
		riskLevel: 'read',
		description:
			'Get the JSON schema for a given domain (document.invoice, document.receipt, etc).',
	},
	'domains.list': {
		riskLevel: 'read',
		description: 'Get the list of supported domains.',
	},
	'embeddings.create': {
		riskLevel: 'destructive',
		description:
			'Generate and return embeddings for text or media using a Gateway model. Billing is based on input usage at the model rate in USD. Authenticated requests have no per-call dollar cap.',
	},
	'evaluations.optimize': {
		riskLevel: 'destructive',
		description:
			'Optimize a skill using evaluation data. Fetches model responses and human corrections for the given skill, runs LLM-based optimization to improve the prompt and JSON schema, and saves a new skill version with the same name.',
	},
	'evaluations.rerun': {
		riskLevel: 'destructive',
		description:
			'Re-run an evaluation with a different skill. If skill_id is omitted the source skill is optimized first. Returns the skill_id immediately while processing continues in the background.',
	},
	'evaluations.run': {
		riskLevel: 'destructive',
		description:
			'Run evaluation with pluggable evaluators (field_accuracy, fuzzy_field_match, llm_judge, equals_expected). Set infer_corrections=true for notes-only feedback. Returns immediately with status=running.',
	},
	'feedback.list': {
		riskLevel: 'read',
		description: 'Get all feedbacks for a specific entity by its ID.',
	},
	'feedback.submit': {
		riskLevel: 'write',
		description: 'Submit feedback for a request, execution, or chat by its ID.',
	},
	'files.createUploadUrl': {
		riskLevel: 'destructive',
		description: 'Generate a presigned URL for file upload.',
	},
	'files.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a file by ID. Only available for Pro and Enterprise users.',
	},
	'files.findByHash': {
		riskLevel: 'read',
		description:
			'Look up file metadata by its hash. Use its file ID with files.download to retrieve bytes.',
	},
	'files.download': {
		riskLevel: 'read',
		description:
			'Retrieve the existing file as bytes using a fresh signed URL internally. Downloads are limited to 25 MiB.',
	},
	'files.get': {
		riskLevel: 'read',
		description:
			'Get file metadata by ID. Use files.download to retrieve its bytes.',
	},
	'files.list': {
		riskLevel: 'read',
		description:
			'List the account’s uploaded files using skip and limit. The response omits signed links.',
	},
	'files.upload': {
		riskLevel: 'destructive',
		description:
			'Upload a file. The request uses your VLM Run organization key.',
	},
	'files.verifyUpload': {
		riskLevel: 'read',
		description:
			'Verify an upload and read the file metadata. The response omits the signed link.',
	},
	'gatewayChat.create': {
		riskLevel: 'destructive',
		description:
			'Generate a non-streamed chat completion with a Gateway vision or language model. The selected gateway model bills the request in USD by input and output usage. Authenticated requests have no per-call dollar cap. A request that times out may still be charged.',
	},
	'gatewayCompletions.get': {
		riskLevel: 'read',
		description:
			'Read usage and cost details for a completion served by the Gateway.',
	},
	'gatewayFiles.download': {
		riskLevel: 'read',
		description:
			'Retrieve the existing file as bytes using a fresh signed URL internally. Downloads are limited to 25 MiB.',
	},
	'gatewayFiles.get': {
		riskLevel: 'read',
		description:
			'Get metadata for a Gateway file by ID. Use gatewayFiles.download to retrieve its bytes.',
	},
	'gatewayFiles.upload': {
		riskLevel: 'destructive',
		description:
			'Upload a file to use as a model input in a new Gateway request.',
	},
	'gatewayModels.get': {
		riskLevel: 'read',
		description:
			'Retrieve capabilities and configuration for a Gateway model ID.',
	},
	'gatewayModels.list': {
		riskLevel: 'read',
		description:
			'List the model IDs and capabilities available on the VLM Run Gateway.',
	},
	'health.get': {
		riskLevel: 'read',
		description: 'Check the VLM Run Agents service health.',
	},
	'hub.getVersion': {
		riskLevel: 'read',
		description:
			'Read the version and basic metadata of the hosted schema hub.',
	},
	'images.generate': {
		riskLevel: 'destructive',
		description:
			'Generate a structured prediction for the given image. The default waits for the result in the same request. Set batch to true to return a pending prediction for predictions.get or set callback_url to receive completion. Billing depends on model and media usage. VLM Run bills usage in USD by model tokens and tools without a per-run dollar cap. Priority, where offered, is 1.8 times standard.',
	},
	'models.list': {
		riskLevel: 'read',
		description: 'Get the list of supported models.',
	},
	'predictions.get': {
		riskLevel: 'read',
		description: 'Get prediction JSON by request ID.',
	},
	'predictions.getDomain': {
		riskLevel: 'read',
		description:
			'Get the domain name and additional info for a prediction by its ID.',
	},
	'predictions.list': {
		riskLevel: 'read',
		description: 'Get all predictions uploaded by the user with pagination.',
	},
	'skills.create': {
		riskLevel: 'destructive',
		description:
			'Create a skill from a file, prompt, or chat session. Three creation modes (provide exactly one source): A. file_id: Use an already-uploaded skill zip (must contain SKILL.md). B. prompt (+ optional json_schema): Auto-generate SKILL.md and schema.json, package and upload. C. session_id: Retrieve chat history as the prompt, auto-generate SKILL.md. All modes produce a skill zip stored in GCS and deduplicate by content hash.',
	},
	'skills.get': {
		riskLevel: 'read',
		description:
			"Get a skill by ID. - Authenticated user: can access their org's skills and public skills. - Guest / unauthenticated user: can only access public skills.",
	},
	'skills.getDownloadUrl': {
		riskLevel: 'destructive',
		description: 'Get a presigned download URL for a skill zip file.',
	},
	'skills.list': {
		riskLevel: 'read',
		description:
			"List all skills from the database. - Authenticated user: returns their org's skills + public skills. - Guest user: returns public skills only (guest org has no skills). Query parameters: - limit/offset: Pagination controls. - order_by: Sort field (created_at, updated_at, name). Default: created_at. - descending: Sort direction. Default: true. - grouped: When true, returns only the latest version of each skill name.",
	},
	'skills.lookup': {
		riskLevel: 'read',
		description: 'Lookup a skill by ID, name, or name+version.',
	},
	'skills.update': {
		riskLevel: 'destructive',
		description:
			'Create a new version of an existing skill. This creates a NEW database record with: - A new unique ID - The same name as the original skill - A new auto-generated version (format: YYYYMMDD-<8-char-sha256>) Workflow: 1. Upload new skill zip via POST /v1/files -> get file_id 2. Call this endpoint with the original skill_id and new file_id to create a new version.',
	},
	'transcriptions.create': {
		riskLevel: 'destructive',
		description:
			'Upload a supported audio file and transcribe it with a Gateway model. Billing is based on input audio duration at the model rate in USD. Authenticated requests have no per-call dollar cap. A request that times out may still be charged.',
	},
	'videos.generate': {
		riskLevel: 'destructive',
		description:
			'Generate a structured prediction for the given video file. By default batch mode returns a pending prediction to poll with predictions.get, or you can supply callback_url. Set batch to false to wait for the result in the same request. Billing depends on model and media usage. VLM Run bills usage in USD by model tokens and tools without a per-run dollar cap. Priority, where offered, is 1.8 times standard.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof vlmrunEndpointsNested>;
